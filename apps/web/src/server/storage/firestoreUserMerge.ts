import type { BillingCycle, SubscriptionTier } from '../../lib/subscription';
import { getCycleDurationMs, type PaidBillingCycle } from '../../utils/pricing';
import type { DurablePaymentIntent, DurableUserAccount, StoreSchema } from './durableTypes';

const SUBSCRIPTION_PROTECTED_FIELDS: ReadonlyArray<keyof DurableUserAccount> = [
  'subscriptionTier',
  'subscriptionBillingCycle',
  'subscriptionStatus',
  'subscriptionUpdatedAt',
  'subscriptionExpiresAt',
  'subscriptionAutoPay',
  'subscriptionUpiMandateId',
  'razorpayPaymentId',
  'razorpayOrderId',
  'razorpaySubscriptionId',
  'lastSubscriptionEventTs',
  'trialStartedAt',
  'trialEndsAt',
  'trialUsedAt',
  'trialConvertedAt',
  'trialPortfolioResetPending',
  'trialUpfrontAmountINR',
  'paidTopUpCredit',
];

/**
 * Protects newer remote subscription & trial state from being clobbered by a stale server instance
 * (e.g. rolling deploy overlap or concurrent process flushing older in-memory user data).
 */
export function mergeNewerRemoteSubscriptionState(
  localUser: DurableUserAccount,
  remoteUser: DurableUserAccount
): boolean {
  const localSubUpdated = localUser.subscriptionUpdatedAt || 0;
  const remoteSubUpdated = remoteUser.subscriptionUpdatedAt || 0;
  const localEventTs = localUser.lastSubscriptionEventTs || 0;
  const remoteEventTs = remoteUser.lastSubscriptionEventTs || 0;

  const remoteIsNewer =
    remoteSubUpdated > localSubUpdated ||
    remoteEventTs > localEventTs ||
    (Boolean(remoteUser.trialUsedAt) && !localUser.trialUsedAt);

  if (!remoteIsNewer) return false;

  const target = localUser as unknown as Record<string, unknown>;
  const source = remoteUser as unknown as Record<string, unknown>;
  for (const field of SUBSCRIPTION_PROTECTED_FIELDS) {
    if (source[field] !== undefined) {
      target[field] = source[field];
    }
  }
  if (remoteSubUpdated > localSubUpdated && source.trialConvertedAt === undefined) {
    delete target.trialConvertedAt;
  }
  return true;
}

/**
 * Self-heals any user document whose subscription fields were clobbered back to `free`
 * despite a newer verified, unexpired payment intent existing in `payment_intents`.
 */
export function reconcileClobberedUsersFromVerifiedIntents(
  state: StoreSchema,
  now = Date.now()
): string[] {
  const healedUids: string[] = [];
  const newestByUser = new Map<string, DurablePaymentIntent>();

  for (const intent of Object.values(state.paymentIntents)) {
    if (intent.status !== 'verified' || !intent.userId || !intent.verifiedAt) continue;
    const prev = newestByUser.get(intent.userId);
    if (!prev || (intent.verifiedAt || 0) > (prev.verifiedAt || 0)) {
      newestByUser.set(intent.userId, intent);
    }
  }

  for (const [uid, intent] of newestByUser) {
    const user = state.users[uid];
    if (!user) continue;
    const verifiedAt = intent.verifiedAt || 0;
    const userSubUpdated = user.subscriptionUpdatedAt || 0;
    if (user.subscriptionTier !== 'free' || user.subscriptionStatus !== 'active') continue;
    if (userSubUpdated >= verifiedAt) continue;

    if (intent.isTrial && intent.trialEndsAt && intent.trialEndsAt > now) {
      user.subscriptionTier = intent.tier as SubscriptionTier;
      user.subscriptionBillingCycle = intent.billingCycle as BillingCycle;
      user.subscriptionStatus = 'trialing';
      user.subscriptionUpdatedAt = verifiedAt;
      user.subscriptionExpiresAt = intent.trialEndsAt;
      user.subscriptionAutoPay = intent.paymentType === 'subscription';
      user.razorpayOrderId = intent.intentId;
      if (intent.paymentType === 'subscription') user.razorpaySubscriptionId = intent.intentId;
      if (intent.razorpayPaymentId) user.razorpayPaymentId = intent.razorpayPaymentId;
      user.trialStartedAt = verifiedAt;
      user.trialUsedAt = verifiedAt;
      user.trialEndsAt = intent.trialEndsAt;
      user.trialUpfrontAmountINR = intent.expectedAmountPaise / 100;
      user.trialPortfolioResetPending = false;
      user.updatedAt = Math.max(user.updatedAt || 0, now);
      healedUids.push(uid);
    } else if (!intent.isTrial) {
      const cycleMs = getCycleDurationMs((intent.billingCycle || 'monthly') as PaidBillingCycle);
      const expiresAt = verifiedAt + cycleMs;
      if (expiresAt > now) {
        user.subscriptionTier = intent.tier as SubscriptionTier;
        user.subscriptionBillingCycle = intent.billingCycle as BillingCycle;
        user.subscriptionStatus = 'active';
        user.subscriptionUpdatedAt = verifiedAt;
        user.subscriptionExpiresAt = expiresAt;
        user.subscriptionAutoPay = intent.paymentType === 'subscription';
        user.razorpayOrderId = intent.intentId;
        if (intent.paymentType === 'subscription') user.razorpaySubscriptionId = intent.intentId;
        if (intent.razorpayPaymentId) user.razorpayPaymentId = intent.razorpayPaymentId;
        user.trialPortfolioResetPending = false;
        user.updatedAt = Math.max(user.updatedAt || 0, now);
        healedUids.push(uid);
      }
    }
  }

  return healedUids;
}
