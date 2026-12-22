import type { SubscriptionTier } from '../../lib/subscription';
import { normalizeEmailAddress } from '../auth/authService';
import { resolveAuthoritativeUserTier } from '../entitlements/entitlementService';
import type { DurableStore, DurableUserAccount } from '../storage/durableStore';
import type { AdminTrialStatus, CanonicalUserSummary, SubscriptionStatusValue } from './adminTypes';

const TIER_RANK: Record<string, number> = { free: 0, beginner: 1, advanced: 2 };

export function resolveEffectiveSubscriptionStatus(
  user: DurableUserAccount,
  now = Date.now()
): SubscriptionStatusValue {
  if (
    user.subscriptionTier !== 'free' &&
    user.subscriptionExpiresAt &&
    user.subscriptionExpiresAt <= now
  ) {
    return 'expired';
  }
  return user.subscriptionStatus || 'active';
}

function compareCandidatePriority(
  next: DurableUserAccount,
  prev: DurableUserAccount,
  now: number
): number {
  const nextRank = TIER_RANK[resolveAuthoritativeUserTier(next, now).tier] ?? 0;
  const prevRank = TIER_RANK[resolveAuthoritativeUserTier(prev, now).tier] ?? 0;
  if (nextRank !== prevRank) return nextRank - prevRank;
  const nextTs = next.subscriptionUpdatedAt || next.updatedAt || 0;
  const prevTs = prev.subscriptionUpdatedAt || prev.updatedAt || 0;
  if (nextTs !== prevTs) return nextTs - prevTs;
  return prev.uid.localeCompare(next.uid);
}

/**
 * Returns deduplicated canonical Tradedia user records directly from DurableStore
 * without creating a second long-lived in-memory user map.
 */
export function resolveCanonicalUserAccounts(
  store: DurableStore,
  now = Date.now()
): DurableUserAccount[] {
  const state = store.getState();
  const byEmail = new Map<string, DurableUserAccount>();

  for (const user of Object.values(state.users)) {
    const email = normalizeEmailAddress(user.email);
    if (!user.uid || !email) continue;

    const indexedUid = state.emailIndex[email];
    const indexedUser = indexedUid ? state.users[indexedUid] : undefined;
    if (
      indexedUser &&
      normalizeEmailAddress(indexedUser.email) === email
    ) {
      byEmail.set(email, indexedUser);
      continue;
    }

    const existing = byEmail.get(email);
    if (!existing || compareCandidatePriority(user, existing, now) > 0) {
      byEmail.set(email, user);
    }
  }

  return Array.from(byEmail.values());
}

export function resolveUserTrialStatus(
  user: DurableUserAccount,
  effectivePackage: SubscriptionTier,
  now = Date.now()
): { isOnTrial: boolean; trialStatus: AdminTrialStatus } {
  const hasTrial = Boolean(user.trialStartedAt || user.trialUsedAt);
  if (!hasTrial) return { isOnTrial: false, trialStatus: 'none' };
  if (user.trialConvertedAt) return { isOnTrial: false, trialStatus: 'trial_converted' };

  const trialEnd = user.trialEndsAt ?? user.subscriptionExpiresAt ?? 0;
  const trialUnexpired = effectivePackage === 'advanced' && trialEnd > now;
  if (trialUnexpired) {
    return {
      isOnTrial: true,
      trialStatus: user.subscriptionStatus === 'cancelled' ? 'trial_cancelled' : 'active_trial',
    };
  }
  return { isOnTrial: false, trialStatus: 'trial_expired' };
}

export function toCanonicalUserSummary(
  user: DurableUserAccount,
  now = Date.now()
): CanonicalUserSummary {
  const { tier: effectivePackage } = resolveAuthoritativeUserTier(user, now);
  const subscriptionStatus = resolveEffectiveSubscriptionStatus(user, now);
  const { isOnTrial, trialStatus } = resolveUserTrialStatus(user, effectivePackage, now);
  const createdAt =
    typeof user.createdAt === 'number' && Number.isFinite(user.createdAt) ? user.createdAt : 0;

  return {
    uid: user.uid,
    name: (user.name || '').trim() || user.email.split('@')[0] || 'Trader',
    email: normalizeEmailAddress(user.email),
    effectivePackage,
    rawPackage: user.subscriptionTier || 'free',
    subscriptionStatus,
    subscriptionBillingCycle: user.subscriptionBillingCycle || 'free',
    subscriptionExpiresAt:
      typeof user.subscriptionExpiresAt === 'number' && Number.isFinite(user.subscriptionExpiresAt)
        ? user.subscriptionExpiresAt
        : null,
    subscriptionAutoPay: Boolean(user.subscriptionAutoPay),
    isOnTrial,
    trialStatus,
    trialStartedAt:
      typeof user.trialStartedAt === 'number' && Number.isFinite(user.trialStartedAt)
        ? user.trialStartedAt
        : null,
    trialEndsAt:
      typeof user.trialEndsAt === 'number' && Number.isFinite(user.trialEndsAt)
        ? user.trialEndsAt
        : null,
    trialConvertedAt:
      typeof user.trialConvertedAt === 'number' && Number.isFinite(user.trialConvertedAt)
        ? user.trialConvertedAt
        : null,
    trialUpfrontAmountINR:
      typeof user.trialUpfrontAmountINR === 'number' && Number.isFinite(user.trialUpfrontAmountINR)
        ? user.trialUpfrontAmountINR
        : null,
    trialPortfolioResetPending: Boolean(user.trialPortfolioResetPending),
    authProvider: user.authProvider === 'google' ? 'google' : 'email',
    createdAt,
    lastActiveAt:
      typeof user.lastActiveAt === 'number' && Number.isFinite(user.lastActiveAt)
        ? user.lastActiveAt
        : null,
    firstPaperTradeAt:
      typeof user.firstPaperTradeAt === 'number' && Number.isFinite(user.firstPaperTradeAt)
        ? user.firstPaperTradeAt
        : null,
    lastPaperTradeAt:
      typeof user.lastPaperTradeAt === 'number' && Number.isFinite(user.lastPaperTradeAt)
        ? user.lastPaperTradeAt
        : null,
    paperTradeExecutionCount:
      typeof user.paperTradeExecutionCount === 'number' &&
      Number.isFinite(user.paperTradeExecutionCount)
        ? user.paperTradeExecutionCount
        : null,
    activityTrackingStartedAt:
      typeof user.activityTrackingStartedAt === 'number' &&
      Number.isFinite(user.activityTrackingStartedAt)
        ? user.activityTrackingStartedAt
        : null,
  };
}

export function findCanonicalUserById(
  store: DurableStore,
  userId: string,
  now = Date.now()
): DurableUserAccount | null {
  const cleanId = userId.trim();
  if (!cleanId) return null;
  const canonicals = resolveCanonicalUserAccounts(store, now);
  return canonicals.find((u) => u.uid === cleanId) ?? null;
}
