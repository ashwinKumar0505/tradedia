import crypto from 'crypto';
import { SUBSCRIPTION_PLANS, type BillingCycle, type SubscriptionTier } from '../../lib/subscription';
import { getCycleDurationMs } from '../../utils/pricing';
import type { DurableStore } from '../storage/durableStore';
import { defaultStore } from '../storage/durableStore';
import { creditLedgerOnPlanUpgrade } from '../trading/tradingLedger';
import { verifyHmacSignature } from './razorpayConfig';
import { activateUserTrial, hasExcessFreeTierPortfolio, reconcileTrialExpiryIfNeeded } from './trialLifecycle';

export async function processRazorpayWebhook(params: {
  rawBody: Buffer | undefined;
  signature: string | undefined;
  eventIdHeader?: string;
  payload: Record<string, unknown>;
  store?: DurableStore;
  env?: Record<string, string | undefined>;
  now?: number;
}): Promise<{ status: number; received: boolean; duplicate?: boolean; event?: string; message?: string }> {
  const now = params.now ?? Date.now();
  const store = params.store ?? defaultStore;
  const env = params.env ?? process.env;
  const webhookSecret = (env.RAZORPAY_WEBHOOK_SECRET || '').trim();

  if (!webhookSecret) {
    return { status: 503, received: false, message: 'Webhook secret is not configured; unverifiable webhooks are rejected.' };
  }
  if (!params.rawBody || !params.signature) {
    return { status: 400, received: false, message: 'Missing webhook signature or raw request body.' };
  }
  if (!verifyHmacSignature(params.rawBody, webhookSecret, params.signature)) {
    return { status: 400, received: false, message: 'Invalid Razorpay webhook signature.' };
  }

  const event = typeof params.payload?.event === 'string' ? params.payload.event : '';
  if (!event) {
    return { status: 400, received: false, message: 'Missing webhook event type.' };
  }

  const payloadObj = (params.payload.payload || {}) as Record<string, { entity?: Record<string, unknown> }>;
  const subEntity = payloadObj.subscription?.entity;
  const payEntity = payloadObj.payment?.entity;
  const refundEntity = payloadObj.refund?.entity;

  const entityId = String(subEntity?.id || refundEntity?.id || payEntity?.id || 'unknown');
  const eventCreatedAt = typeof params.payload.created_at === 'number' ? params.payload.created_at * 1000 : now;
  const dedupKey =
    (params.eventIdHeader || '').trim() ||
    `wh_${event}_${entityId}_${params.payload.created_at || crypto.createHash('sha256').update(params.rawBody).digest('hex').slice(0, 16)}`;

  const state = store.getState();
  if (state.processedWebhooks[dedupKey]) {
    return { status: 200, received: true, duplicate: true, event };
  }

  const notes = ((subEntity?.notes || payEntity?.notes || {}) as Record<string, unknown>) || {};
  const subId = String(subEntity?.id || payEntity?.subscription_id || '');
  const orderId = String(payEntity?.order_id || '');
  const paymentId = String(payEntity?.id || refundEntity?.payment_id || '');

  const intent =
    (subId && state.paymentIntents[subId]) ||
    (orderId && state.paymentIntents[orderId]) ||
    (paymentId ? Object.values(state.paymentIntents).find((i) => i.razorpayPaymentId === paymentId) : undefined);

  const userId =
    intent?.userId ||
    (typeof notes.userId === 'string' && state.users[notes.userId] ? notes.userId : '') ||
    Object.values(state.users).find(
      (u) => (subId && u.razorpaySubscriptionId === subId) || (paymentId && u.razorpayPaymentId === paymentId)
    )?.uid ||
    '';

  state.processedWebhooks[dedupKey] = { event, processedAt: now };

  if (!userId || !state.users[userId]) {
    store.appendAudit({
      userId: userId || 'unmatched',
      category: 'WEBHOOK',
      action: `WEBHOOK_UNMATCHED_${event.toUpperCase()}`,
      details: { event, entityId, subId, orderId, paymentId },
      timestamp: now,
    });
    store.persist();
    return { status: 200, received: true, event };
  }

  return store.withLock(`user:${userId}`, () => {
    const user = state.users[userId];
    const isOlderSubscriptionEvent =
      user.lastSubscriptionEventTs !== undefined &&
      eventCreatedAt < user.lastSubscriptionEventTs &&
      event.startsWith('subscription.');

    if (!isOlderSubscriptionEvent && event.startsWith('subscription.')) {
      user.lastSubscriptionEventTs = eventCreatedAt;
    }

    const currentEndMs = typeof subEntity?.current_end === 'number' ? subEntity.current_end * 1000 : null;
    const startAtMs = typeof subEntity?.start_at === 'number' ? subEntity.start_at * 1000 : null;
    const isTrialSub = Boolean(intent?.isTrial || notes.isTrial === 'true');
    const targetTier =
      intent?.tier ||
      (notes.tier === 'advanced' ? 'advanced' : notes.tier === 'beginner' ? 'beginner' : user.subscriptionTier);

    if (event === 'payment.captured') {
      if (intent && intent.status !== 'verified' && paymentId && !state.processedPayments[paymentId]) {
        intent.status = 'verified';
        intent.razorpayPaymentId = paymentId;
        intent.verifiedAt = now;
        state.processedPayments[paymentId] = { intentId: intent.intentId, userId, verifiedAt: now };
        if (intent.isTrial) {
          activateUserTrial({ user, intent, subscriptionId: subId || intent.intentId, paymentId, store, now });
        } else {
          const cycleMs = getCycleDurationMs(intent.billingCycle);
          if (user.trialUsedAt && !user.trialConvertedAt && intent.tier === 'advanced') {
            user.trialConvertedAt = now;
          }
          user.subscriptionTier = intent.tier as SubscriptionTier;
          user.subscriptionBillingCycle = intent.billingCycle as BillingCycle;
          user.subscriptionStatus = 'active';
          user.subscriptionExpiresAt = currentEndMs || now + cycleMs;
          user.subscriptionUpdatedAt = now;
          user.trialPortfolioResetPending = false;
          user.razorpayPaymentId = paymentId;
          creditLedgerOnPlanUpgrade(userId, intent.tier as SubscriptionTier, store, now);
        }
      }
    } else if (event === 'payment.failed') {
      if (intent && intent.status === 'created') intent.status = 'failed';
      reconcileTrialExpiryIfNeeded(user, store, now);
    } else if (event === 'subscription.authenticated' && !isOlderSubscriptionEvent) {
      if (isTrialSub) {
        if (intent && intent.status === 'created') {
          intent.status = 'verified';
          intent.verifiedAt = now;
          if (paymentId) intent.razorpayPaymentId = paymentId;
        }
        activateUserTrial({
          user, intent, subscriptionId: subId || undefined, paymentId: paymentId || undefined,
          trialEndsAt: intent?.trialEndsAt ?? (startAtMs && startAtMs > now ? startAtMs : undefined),
          store, now,
        });
      }
    } else if (event === 'subscription.activated' && !isOlderSubscriptionEvent) {
      if (targetTier === 'beginner' || targetTier === 'advanced') {
        if (user.subscriptionStatus === 'trialing' || (user.trialUsedAt && !user.trialConvertedAt)) {
          user.trialConvertedAt = now;
        }
        user.subscriptionTier = targetTier;
        user.subscriptionStatus = 'active';
        user.subscriptionAutoPay = true;
        user.trialPortfolioResetPending = false;
        if (currentEndMs) user.subscriptionExpiresAt = currentEndMs;
        user.subscriptionUpdatedAt = now;
        creditLedgerOnPlanUpgrade(userId, targetTier, store, now);
      }
    } else if ((event === 'subscription.charged' || event === 'subscription.renewed') && !isOlderSubscriptionEvent) {
      if (targetTier === 'beginner' || targetTier === 'advanced') user.subscriptionTier = targetTier;
      if (user.subscriptionStatus === 'trialing' || (user.trialUsedAt && !user.trialConvertedAt)) {
        user.trialConvertedAt = now;
      }
      user.subscriptionStatus = 'active';
      user.subscriptionAutoPay = true;
      user.trialPortfolioResetPending = false;
      const fallbackCycleMs = getCycleDurationMs(user.subscriptionBillingCycle || 'monthly') || 30 * 86400000;
      user.subscriptionExpiresAt = currentEndMs || Math.max(now, user.subscriptionExpiresAt || now) + fallbackCycleMs;
      user.subscriptionUpdatedAt = now;
      if (paymentId) {
        user.razorpayPaymentId = paymentId;
        const paidAmountPaise = typeof payEntity?.amount === 'number' ? payEntity.amount : null;
        if (!state.billingHistory[userId]) state.billingHistory[userId] = [];
        const hasBill = state.billingHistory[userId].some((b) => b.paymentId === paymentId || b.id === paymentId);
        if (!hasBill && (targetTier === 'beginner' || targetTier === 'advanced')) {
          const planName = SUBSCRIPTION_PLANS[targetTier].name;
          const amountINR =
            paidAmountPaise !== null
              ? paidAmountPaise / 100
              : SUBSCRIPTION_PLANS[targetTier].monthlyPrice;
          state.billingHistory[userId].unshift({
            id: paymentId, userId, paymentId, orderId: orderId || subId || null,
            subscriptionId: subId || null, planName, tier: targetTier,
            billingCycle: user.subscriptionBillingCycle || 'monthly',
            amountINR, currency: 'INR', status: 'captured', createdAt: now,
            receiptUrl: null, description: `${planName} recurring charge`,
          });
        }
      }
    } else if ((event === 'subscription.pending' || event === 'subscription.halted') && !isOlderSubscriptionEvent) {
      user.subscriptionStatus = event === 'subscription.halted' ? 'halted' : 'past_due';
      user.subscriptionAutoPay = false;
      user.subscriptionUpdatedAt = now;
      if (!reconcileTrialExpiryIfNeeded(user, store, now) && user.subscriptionExpiresAt && user.subscriptionExpiresAt < now) {
        user.subscriptionTier = 'free';
        if (hasExcessFreeTierPortfolio(user, store)) user.trialPortfolioResetPending = true;
      }
    } else if (event === 'subscription.cancelled' && !isOlderSubscriptionEvent) {
      const wasTrial = user.subscriptionStatus === 'trialing' || Boolean(user.trialEndsAt && !user.trialConvertedAt);
      user.subscriptionStatus = 'cancelled';
      user.subscriptionAutoPay = false;
      if (currentEndMs) user.subscriptionExpiresAt = currentEndMs;
      else if (wasTrial && user.trialEndsAt) user.subscriptionExpiresAt = user.trialEndsAt;
      user.subscriptionUpdatedAt = now;
      if (!reconcileTrialExpiryIfNeeded(user, store, now) && user.subscriptionExpiresAt && user.subscriptionExpiresAt <= now) {
        user.subscriptionTier = 'free';
        user.subscriptionBillingCycle = 'free';
        user.subscriptionStatus = 'expired';
        if (hasExcessFreeTierPortfolio(user, store)) user.trialPortfolioResetPending = true;
      }
    } else if ((event === 'subscription.completed' || event === 'subscription.expired') && !isOlderSubscriptionEvent) {
      if (!reconcileTrialExpiryIfNeeded(user, store, now)) {
        if (!currentEndMs || currentEndMs <= now) {
          user.subscriptionTier = 'free';
          user.subscriptionBillingCycle = 'free';
          user.subscriptionStatus = 'expired';
          user.subscriptionAutoPay = false;
          if (hasExcessFreeTierPortfolio(user, store)) user.trialPortfolioResetPending = true;
        } else {
          user.subscriptionStatus = 'cancelled';
          user.subscriptionAutoPay = false;
          user.subscriptionExpiresAt = currentEndMs;
        }
        user.subscriptionUpdatedAt = now;
      }
    } else if (event === 'refund.processed' || event === 'payment.refunded') {
      if (intent) intent.status = 'refunded';
      user.subscriptionTier = 'free';
      user.subscriptionBillingCycle = 'free';
      user.subscriptionStatus = 'expired';
      user.subscriptionAutoPay = false;
      user.subscriptionExpiresAt = now;
      user.subscriptionUpdatedAt = now;
      if ((user.trialStartedAt && !user.trialConvertedAt) || hasExcessFreeTierPortfolio(user, store)) {
        user.trialPortfolioResetPending = true;
      }
    }

    user.updatedAt = now;
    store.appendAudit({
      userId,
      category: 'WEBHOOK',
      action: `WEBHOOK_${event.toUpperCase()}`,
      details: { dedupKey, entityId, subId, paymentId, ignoredOutOfOrder: isOlderSubscriptionEvent },
      timestamp: now,
    });

    return { status: 200, received: true, event };
  });
}
