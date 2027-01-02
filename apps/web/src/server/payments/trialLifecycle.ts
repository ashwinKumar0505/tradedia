import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
  TRIAL_RENEWAL_CYCLE,
  TRIAL_TARGET_TIER,
} from '../../lib/subscription';
import { normalizeEmailAddress } from '../auth/authService';
import { resolveAuthoritativeUserTier } from '../entitlements/entitlementService';
import type { DurablePaymentIntent, DurableStore, DurableUserAccount } from '../storage/durableStore';
import { defaultStore } from '../storage/durableStore';
import { computeCommittedCapital, creditLedgerOnPlanUpgrade } from '../trading/ledgerCapital';

export interface TrialConfig {
  upfrontINR: number;
  upfrontPaise: number;
  durationDays: number;
  durationMs: number;
  targetTier: typeof TRIAL_TARGET_TIER;
  renewalCycle: typeof TRIAL_RENEWAL_CYCLE;
  renewalAmountINR: number;
}

export function resolveTrialConfig(
  env: Record<string, string | undefined> = process.env
): TrialConfig {
  const rawUpfront = env.TRIAL_UPFRONT_INR;
  const parsedUpfront = rawUpfront !== undefined && rawUpfront.trim() !== '' ? Number(rawUpfront) : NaN;
  const upfrontINR =
    Number.isFinite(parsedUpfront) && parsedUpfront >= 0
      ? Math.floor(parsedUpfront)
      : DEFAULT_TRIAL_UPFRONT_INR;

  const rawDays = env.TRIAL_DURATION_DAYS;
  const parsedDays = rawDays !== undefined && rawDays.trim() !== '' ? Number(rawDays) : NaN;
  const durationDays =
    Number.isFinite(parsedDays) && parsedDays >= 1
      ? Math.floor(parsedDays)
      : DEFAULT_TRIAL_DURATION_DAYS;

  return {
    upfrontINR,
    upfrontPaise: upfrontINR * 100,
    durationDays,
    durationMs: durationDays * 86_400_000,
    targetTier: TRIAL_TARGET_TIER,
    renewalCycle: TRIAL_RENEWAL_CYCLE,
    renewalAmountINR: SUBSCRIPTION_PLANS[TRIAL_TARGET_TIER].monthlyPrice,
  };
}

export function isUserEligibleForTrial(
  user: DurableUserAccount | undefined,
  store: DurableStore = defaultStore,
  now = Date.now()
): { eligible: boolean; reason?: string } {
  if (!user) return { eligible: false, reason: 'User account not found.' };
  const { tier } = resolveAuthoritativeUserTier(user, now);
  if (tier !== 'free') {
    return { eligible: false, reason: 'The 7-day Advanced trial is available only for Free Starter accounts.' };
  }
  const email = normalizeEmailAddress(user.email);
  const state = store.getState();
  if (
    user.trialUsedAt ||
    user.trialStartedAt ||
    user.trialConvertedAt ||
    (email && Boolean(state.trialUsedEmails[email]))
  ) {
    return { eligible: false, reason: 'This account has already used its one-time 7-day Advanced trial.' };
  }
  const hasPriorPaidIntent = Object.values(state.paymentIntents).some(
    (intent) => intent.userId === user.uid && intent.status === 'verified'
  );
  if (hasPriorPaidIntent || user.razorpaySubscriptionId) {
    return { eligible: false, reason: 'The 7-day Advanced trial is available for first-time subscribers only.' };
  }
  return { eligible: true };
}

export function activateUserTrial(params: {
  user: DurableUserAccount;
  intent?: DurablePaymentIntent;
  subscriptionId?: string;
  paymentId?: string;
  trialDays?: number;
  trialEndsAt?: number;
  upfrontAmountINR?: number;
  store?: DurableStore;
  now?: number;
}): { trialEndsAt: number; upfrontAmountINR: number } {
  const store = params.store ?? defaultStore;
  const now = params.now ?? Date.now();
  const state = store.getState();
  const cfg = resolveTrialConfig();
  const trialDays = params.trialDays ?? params.intent?.trialDays ?? cfg.durationDays;
  const trialEndsAt = params.trialEndsAt ?? params.intent?.trialEndsAt ?? now + trialDays * 86_400_000;
  const upfrontAmountINR =
    params.upfrontAmountINR ??
    (params.intent ? params.intent.expectedAmountPaise / 100 : cfg.upfrontINR);
  const user = params.user;
  const subId = params.subscriptionId || params.intent?.intentId || user.razorpaySubscriptionId;

  user.subscriptionTier = TRIAL_TARGET_TIER;
  user.subscriptionBillingCycle = TRIAL_RENEWAL_CYCLE;
  user.subscriptionStatus = 'trialing';
  user.subscriptionUpdatedAt = now;
  user.subscriptionExpiresAt = trialEndsAt;
  user.subscriptionAutoPay = Boolean(subId);
  if (params.paymentId) user.razorpayPaymentId = params.paymentId;
  if (subId) {
    user.razorpayOrderId = subId;
    user.razorpaySubscriptionId = subId;
  }
  user.trialStartedAt = user.trialStartedAt ?? now;
  user.trialEndsAt = trialEndsAt;
  user.trialUsedAt = user.trialUsedAt ?? now;
  user.trialUpfrontAmountINR = upfrontAmountINR;
  user.trialPortfolioResetPending = false;
  user.updatedAt = now;

  const email = normalizeEmailAddress(user.email);
  if (email) state.trialUsedEmails[email] = user.trialUsedAt;

  creditLedgerOnPlanUpgrade(user.uid, TRIAL_TARGET_TIER, store, now);

  if (!state.billingHistory[user.uid]) state.billingHistory[user.uid] = [];
  const billId = params.paymentId || `trial_${subId || user.uid}_${user.trialStartedAt}`;
  const alreadyLogged = state.billingHistory[user.uid].some(
    (item) => item.id === billId || (params.paymentId && item.paymentId === params.paymentId)
  );
  if (!alreadyLogged) {
    const renewPrice = SUBSCRIPTION_PLANS[TRIAL_TARGET_TIER].monthlyPrice;
    state.billingHistory[user.uid].unshift({
      id: billId,
      userId: user.uid,
      paymentId: params.paymentId ?? null,
      orderId: subId ?? null,
      subscriptionId: subId ?? null,
      planName: `${SUBSCRIPTION_PLANS[TRIAL_TARGET_TIER].name} (${trialDays}-Day Trial)`,
      tier: TRIAL_TARGET_TIER,
      billingCycle: TRIAL_RENEWAL_CYCLE,
      amountINR: upfrontAmountINR,
      currency: 'INR',
      status: 'trial_active',
      createdAt: now,
      receiptUrl: null,
      description: `${trialDays}-Day Advanced Trial (₹${upfrontAmountINR}) · Renews at ₹${renewPrice}/mo`,
    });
  }

  return { trialEndsAt, upfrontAmountINR };
}

export function hasExcessFreeTierPortfolio(
  user: DurableUserAccount | undefined,
  store: DurableStore = defaultStore
): boolean {
  if (!user) return false;
  const ledger = store.getState().tradingLedgers[user.uid];
  if (!ledger) return false;
  const freeMax =
    SUBSCRIPTION_PLANS.free.maxWalletLimit + (ledger.paidTopUpCredit || user.paidTopUpCredit || 0);
  const committed = computeCommittedCapital(ledger).totalCommitted;
  return (
    committed > freeMax ||
    ledger.balance > freeMax ||
    ledger.initialBalance > freeMax
  );
}

export function reconcileTrialExpiryIfNeeded(
  user: DurableUserAccount | undefined,
  store: DurableStore = defaultStore,
  now = Date.now()
): boolean {
  if (!user) return false;

  const isUnconvertedTrial = Boolean(user.trialStartedAt && user.trialEndsAt && !user.trialConvertedAt);
  const trialEnded = Boolean(isUnconvertedTrial && user.trialEndsAt! <= now);
  const paidExpired = Boolean(
    user.subscriptionTier !== 'free' &&
      ((user.subscriptionExpiresAt && user.subscriptionExpiresAt <= now) ||
        user.subscriptionStatus === 'expired')
  );

  const ledger = store.getState().tradingLedgers[user.uid];
  const freeMax =
    SUBSCRIPTION_PLANS.free.maxWalletLimit + (ledger?.paidTopUpCredit || user.paidTopUpCredit || 0);
  const committed = ledger ? computeCommittedCapital(ledger).totalCommitted : 0;
  const hasExcessCapital = Boolean(
    ledger && (committed > freeMax || ledger.balance > freeMax || ledger.initialBalance > freeMax)
  );
  const hasPaidCapitalBaseline = Boolean(ledger && ledger.initialBalance > freeMax);
  const hasExcessTrialPortfolio = Boolean(
    ledger && (hasExcessCapital || ledger.holdings.length > 0 || ledger.positions.length > 0)
  );

  let changed = false;

  // 1. Active trial or paid subscription whose expiry time has passed -> downgrade to Free & gate if needed
  if (trialEnded || paidExpired) {
    const needsDowngrade =
      user.subscriptionTier !== 'free' ||
      user.subscriptionStatus === 'trialing' ||
      (user.subscriptionStatus === 'cancelled' &&
        Boolean(user.subscriptionExpiresAt && user.subscriptionExpiresAt <= now));

    if (needsDowngrade) {
      const previousTier = user.subscriptionTier;
      const shouldGatePortfolio = trialEnded || hasExcessCapital;
      user.subscriptionTier = 'free';
      user.subscriptionBillingCycle = 'free';
      user.subscriptionStatus = 'expired';
      user.subscriptionAutoPay = false;
      user.subscriptionUpdatedAt = now;
      if (shouldGatePortfolio) {
        user.trialPortfolioResetPending = true;
      }
      user.updatedAt = now;
      store.appendAudit({
        userId: user.uid,
        category: 'SUBSCRIPTION',
        action: trialEnded
          ? 'TRIAL_EXPIRED_PENDING_PORTFOLIO_RESOLUTION'
          : 'PAID_PLAN_EXPIRED_PENDING_PORTFOLIO_RESOLUTION',
        details: {
          previousTier,
          trialEndsAt: user.trialEndsAt ?? null,
          subscriptionExpiresAt: user.subscriptionExpiresAt ?? null,
          committedCapital: committed,
          portfolioGateActivated: shouldGatePortfolio,
        },
        timestamp: now,
      });
      changed = true;
    } else if (user.trialPortfolioResetPending === undefined && trialEnded && hasExcessTrialPortfolio) {
      user.trialPortfolioResetPending = true;
      user.updatedAt = now;
      changed = true;
    }
  }

  // 2. Catch already-expired / downgraded / halted Free-effective accounts that still hold paid-tier capital (> ₹1L)
  const effectiveTier = resolveAuthoritativeUserTier(user, now).tier;
  if (!changed && effectiveTier === 'free' && !user.trialPortfolioResetPending) {
    const isExpiredOrHalted =
      user.subscriptionStatus === 'expired' || user.subscriptionStatus === 'halted';
    const shouldCatchDriftedFreeAccount =
      hasPaidCapitalBaseline ||
      (user.trialPortfolioResetPending === undefined && isExpiredOrHalted && hasExcessCapital);

    if (shouldCatchDriftedFreeAccount) {
      user.trialPortfolioResetPending = true;
      user.updatedAt = now;
      store.appendAudit({
        userId: user.uid,
        category: 'SUBSCRIPTION',
        action: 'EXPIRED_FREE_EXCESS_CAPITAL_GATED',
        details: {
          balance: ledger?.balance ?? 0,
          initialBalance: ledger?.initialBalance ?? 0,
          committedCapital: committed,
          freeMax,
        },
        timestamp: now,
      });
      changed = true;
    }
  }

  if (changed) store.persist();
  return changed;
}

export function reconcileAllExpiredSubscriptions(
  store: DurableStore = defaultStore,
  now = Date.now()
): number {
  let updatedCount = 0;
  for (const user of Object.values(store.getState().users)) {
    if (reconcileTrialExpiryIfNeeded(user, store, now)) {
      updatedCount += 1;
    }
  }
  return updatedCount;
}
