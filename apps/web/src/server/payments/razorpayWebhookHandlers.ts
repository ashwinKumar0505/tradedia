import { SUBSCRIPTION_PLANS, type BillingCycle, type SubscriptionTier } from '../../lib/subscription';
import { getCycleDurationMs } from '../../utils/pricing';
import type { DurablePaymentIntent, DurableStore, DurableUserAccount } from '../storage/durableStore';
import { creditLedgerOnPlanUpgrade } from '../trading/tradingLedger';
import {
  activateUserTrial,
  hasExcessFreeTierPortfolio,
  reconcileTrialExpiryIfNeeded,
} from './trialLifecycle';

export interface SubscriptionWebhookContext {
  event: string;
  user: DurableUserAccount;
  userId: string;
  subId: string;
  orderId: string;
  paymentId: string;
  intent: DurablePaymentIntent | undefined;
  subEntity: Record<string, unknown> | undefined;
  payEntity: Record<string, unknown> | undefined;
  notes: Record<string, unknown>;
  isOlderSubscriptionEvent: boolean;
  store: DurableStore;
  now: number;
}

function hasCapturedRecurringChargeForSub(user: DurableUserAccount, subId: string, store: DurableStore): boolean {
  if (!subId) return false;
  const trialUpfront = user.trialUpfrontAmountINR ?? 9;
  const history = store.getState().billingHistory[user.uid] || [];
  return history.some((item) => item.subscriptionId === subId && item.status === 'captured' && item.amountINR > trialUpfront);
}

function downgradeUnpaidUserNow(
  user: DurableUserAccount,
  store: DurableStore,
  now: number,
  status: 'expired' | 'halted' = 'expired'
): void {
  user.subscriptionTier = 'free';
  user.subscriptionBillingCycle = 'free';
  user.subscriptionStatus = status;
  user.subscriptionAutoPay = false;
  user.subscriptionUpdatedAt = now;
  if ((user.trialStartedAt && !user.trialConvertedAt) || hasExcessFreeTierPortfolio(user, store)) {
    user.trialPortfolioResetPending = true;
  }
}

function clampUnpaidExpiry(user: DurableUserAccount, hasTrialHistory: boolean, now: number): void {
  if (hasTrialHistory) {
    delete user.trialConvertedAt;
    user.subscriptionExpiresAt = user.trialEndsAt ?? Math.min(user.subscriptionExpiresAt ?? now, now);
  } else {
    user.subscriptionExpiresAt = Math.min(user.subscriptionExpiresAt ?? now, now);
  }
}

function recordRecurringCharge(ctx: SubscriptionWebhookContext, targetTier: SubscriptionTier): void {
  const { user, userId, subId, orderId, paymentId, payEntity, store, now } = ctx;
  if (!paymentId) return;
  user.razorpayPaymentId = paymentId;
  const state = store.getState();
  if (!state.billingHistory[userId]) state.billingHistory[userId] = [];
  const hasBill = state.billingHistory[userId].some((b) => b.paymentId === paymentId || b.id === paymentId);
  if (hasBill || (targetTier !== 'beginner' && targetTier !== 'advanced')) return;
  const paidAmountPaise = typeof payEntity?.amount === 'number' ? payEntity.amount : null;
  const planName = SUBSCRIPTION_PLANS[targetTier].name;
  state.billingHistory[userId].unshift({
    id: paymentId, userId, paymentId, orderId: orderId || subId || null, subscriptionId: subId || null,
    planName, tier: targetTier, billingCycle: user.subscriptionBillingCycle || 'monthly',
    amountINR: paidAmountPaise !== null ? paidAmountPaise / 100 : SUBSCRIPTION_PLANS[targetTier].monthlyPrice,
    currency: 'INR', status: 'captured', createdAt: now, receiptUrl: null,
    description: `${planName} recurring charge`,
  });
}

export function applyWebhookEventToUser(ctx: SubscriptionWebhookContext): { skippedUnpaidActivation?: boolean } {
  const { event, user, userId, subId, paymentId, intent, subEntity, notes, isOlderSubscriptionEvent, store, now } = ctx;
  const state = store.getState();
  const currentEndMs = typeof subEntity?.current_end === 'number' ? subEntity.current_end * 1000 : null;
  const startAtMs = typeof subEntity?.start_at === 'number' ? subEntity.start_at * 1000 : null;
  const paidCount = typeof subEntity?.paid_count === 'number' ? subEntity.paid_count : null;
  const isTrialSub = Boolean(intent?.isTrial || notes.isTrial === 'true');
  const hasTrialHistory = isTrialSub || Boolean(user.trialStartedAt || user.trialEndsAt);
  const hasPaidRecurring = hasCapturedRecurringChargeForSub(user, subId, store);
  const targetTier: SubscriptionTier =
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
        if (user.trialUsedAt && !user.trialConvertedAt && intent.tier === 'advanced') user.trialConvertedAt = now;
        user.subscriptionTier = intent.tier as SubscriptionTier;
        user.subscriptionBillingCycle = intent.billingCycle as BillingCycle;
        user.subscriptionStatus = 'active';
        user.subscriptionExpiresAt = currentEndMs || now + getCycleDurationMs(intent.billingCycle);
        user.subscriptionUpdatedAt = now;
        user.trialPortfolioResetPending = false;
        user.razorpayPaymentId = paymentId;
        creditLedgerOnPlanUpgrade(userId, intent.tier as SubscriptionTier, store, now);
      }
    }
    return {};
  }

  if (event === 'payment.failed') {
    if (intent && intent.status === 'created') intent.status = 'failed';
    reconcileTrialExpiryIfNeeded(user, store, now);
    return {};
  }

  if (event === 'subscription.authenticated' && !isOlderSubscriptionEvent) {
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
    return {};
  }

  if (event === 'subscription.activated' && !isOlderSubscriptionEvent) {
    // Razorpay emits subscription.activated when a cycle invoice is issued (often paid_count=0 before capture).
    const isUnconvertedTrial =
      isTrialSub || user.subscriptionStatus === 'trialing' || Boolean(user.trialStartedAt && !user.trialConvertedAt);
    const hasConfirmedRecurringPayment = paidCount !== null ? paidCount >= 1 : !isUnconvertedTrial;
    if (!hasConfirmedRecurringPayment) {
      reconcileTrialExpiryIfNeeded(user, store, now);
      return { skippedUnpaidActivation: true };
    }
    if (targetTier === 'beginner' || targetTier === 'advanced') {
      if (user.subscriptionStatus === 'trialing' || (user.trialUsedAt && !user.trialConvertedAt)) user.trialConvertedAt = now;
      user.subscriptionTier = targetTier;
      user.subscriptionStatus = 'active';
      user.subscriptionAutoPay = true;
      user.trialPortfolioResetPending = false;
      if (currentEndMs) user.subscriptionExpiresAt = currentEndMs;
      user.subscriptionUpdatedAt = now;
      creditLedgerOnPlanUpgrade(userId, targetTier, store, now);
    }
    return {};
  }

  if ((event === 'subscription.charged' || event === 'subscription.renewed') && !isOlderSubscriptionEvent) {
    if (paidCount === 0) return { skippedUnpaidActivation: true };
    if (targetTier === 'beginner' || targetTier === 'advanced') user.subscriptionTier = targetTier;
    if (user.subscriptionStatus === 'trialing' || (user.trialUsedAt && !user.trialConvertedAt)) user.trialConvertedAt = now;
    user.subscriptionStatus = 'active';
    user.subscriptionAutoPay = true;
    user.trialPortfolioResetPending = false;
    const fallbackCycleMs = getCycleDurationMs(user.subscriptionBillingCycle || 'monthly') || 30 * 86400000;
    user.subscriptionExpiresAt = currentEndMs || Math.max(now, user.subscriptionExpiresAt || now) + fallbackCycleMs;
    user.subscriptionUpdatedAt = now;
    recordRecurringCharge(ctx, targetTier);
    return {};
  }

  if ((event === 'subscription.pending' || event === 'subscription.halted') && !isOlderSubscriptionEvent) {
    if (paidCount === 0 && !hasPaidRecurring) clampUnpaidExpiry(user, hasTrialHistory, now);
    if (event === 'subscription.halted') {
      downgradeUnpaidUserNow(user, store, now, 'halted');
      return {};
    }
    user.subscriptionStatus = 'past_due';
    user.subscriptionAutoPay = false;
    user.subscriptionUpdatedAt = now;
    if (!reconcileTrialExpiryIfNeeded(user, store, now) && user.subscriptionExpiresAt && user.subscriptionExpiresAt <= now) {
      downgradeUnpaidUserNow(user, store, now, 'expired');
    }
    return {};
  }

  if (event === 'subscription.cancelled' && !isOlderSubscriptionEvent) {
    const wasUnconvertedTrial = user.subscriptionStatus === 'trialing' || Boolean(user.trialEndsAt && !user.trialConvertedAt);
    user.subscriptionStatus = 'cancelled';
    user.subscriptionAutoPay = false;
    if (paidCount === 0 && !hasPaidRecurring) {
      clampUnpaidExpiry(user, hasTrialHistory, now);
    } else if (wasUnconvertedTrial && user.trialEndsAt && paidCount === null) {
      user.subscriptionExpiresAt = user.trialEndsAt;
    } else if (currentEndMs) {
      user.subscriptionExpiresAt = currentEndMs;
    } else if (wasUnconvertedTrial && user.trialEndsAt) {
      user.subscriptionExpiresAt = user.trialEndsAt;
    }
    user.subscriptionUpdatedAt = now;
    if (!reconcileTrialExpiryIfNeeded(user, store, now) && user.subscriptionExpiresAt && user.subscriptionExpiresAt <= now) {
      downgradeUnpaidUserNow(user, store, now, 'expired');
    }
    return {};
  }

  if ((event === 'subscription.completed' || event === 'subscription.expired') && !isOlderSubscriptionEvent) {
    if (paidCount === 0 && !hasPaidRecurring) clampUnpaidExpiry(user, hasTrialHistory, now);
    if (!reconcileTrialExpiryIfNeeded(user, store, now)) {
      const effectiveEnd = paidCount === 0 && !hasPaidRecurring ? user.subscriptionExpiresAt : currentEndMs;
      if (!effectiveEnd || effectiveEnd <= now) {
        downgradeUnpaidUserNow(user, store, now, 'expired');
      } else {
        user.subscriptionStatus = 'cancelled';
        user.subscriptionAutoPay = false;
        user.subscriptionExpiresAt = effectiveEnd;
        user.subscriptionUpdatedAt = now;
      }
    }
    return {};
  }

  if (event === 'refund.processed' || event === 'payment.refunded') {
    if (intent) intent.status = 'refunded';
    user.subscriptionExpiresAt = now;
    downgradeUnpaidUserNow(user, store, now, 'expired');
  }
  return {};
}
