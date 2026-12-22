import type { DurableStore } from '../storage/durableStore';
import type { AdminDashboardRange, AdminDashboardResponse } from './adminTypes';
import { resolveCanonicalUserAccounts, toCanonicalUserSummary } from './canonicalUsers';
import { buildIstDateKeySeries, getIstDateKey, getIstRangeStartMs } from './istDateUtils';

export function parseAdminDashboardRange(raw: unknown): AdminDashboardRange {
  const val = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (val === 'today' || val === '7d' || val === '30d') return val;
  return '30d';
}

/**
 * Single consolidated O(N) pass over canonical DurableStore accounts.
 * Never scans trading ledgers, billing histories, or Firebase Auth APIs.
 */
export function buildAdminDashboardMetrics(
  store: DurableStore,
  range: AdminDashboardRange = '30d',
  now = Date.now()
): AdminDashboardResponse {
  const canonicals = resolveCanonicalUserAccounts(store, now);

  const todayStartMs = getIstRangeStartMs('today', now) as number;
  const last7dStartMs = getIstRangeStartMs('7d', now) as number;
  const last30dStartMs = getIstRangeStartMs('30d', now) as number;

  const trendDays = range === '30d' ? 30 : 7;
  const dateSeries = buildIstDateKeySeries(trendDays, now);
  const dailyCounts = new Map<string, number>();
  for (const key of dateSeries) dailyCounts.set(key, 0);

  let totalUsers = 0;
  let newToday = 0;
  let newLast7d = 0;
  let newLast30d = 0;
  let activeToday = 0;
  let activeLast7d = 0;
  let activeLast30d = 0;
  let trackedActiveUsersCount = 0;

  let freeUsers = 0;
  let beginnerUsers = 0;
  let advancedUsers = 0;
  let paidAdvancedUsers = 0;
  let trialUsers = 0;
  let activeTrialUsers = 0;
  let trialConvertedUsers = 0;
  let trialExpiredUsers = 0;
  let totalTrialStarts = 0;
  let expiredSubscriptions = 0;
  let cancelledWithActiveAccess = 0;

  let usersWithFirstPaperTrade = 0;
  let tradedLast7d = 0;
  let tradedLast30d = 0;
  let activationCohortSize = 0;
  let activationCohortActivated = 0;

  for (const account of canonicals) {
    const user = toCanonicalUserSummary(account, now);
    totalUsers += 1;

    if (user.createdAt >= todayStartMs) newToday += 1;
    if (user.createdAt >= last7dStartMs) newLast7d += 1;
    if (user.createdAt >= last30dStartMs) newLast30d += 1;

    if (user.createdAt > 0) {
      const regKey = getIstDateKey(user.createdAt);
      const existingCount = dailyCounts.get(regKey);
      if (existingCount !== undefined) {
        dailyCounts.set(regKey, existingCount + 1);
      }
    }

    if (user.lastActiveAt !== null) {
      trackedActiveUsersCount += 1;
      if (user.lastActiveAt >= todayStartMs) activeToday += 1;
      if (user.lastActiveAt >= last7dStartMs) activeLast7d += 1;
      if (user.lastActiveAt >= last30dStartMs) activeLast30d += 1;
    }

    if (user.effectivePackage === 'advanced') {
      advancedUsers += 1;
      if (user.isOnTrial) trialUsers += 1;
      else paidAdvancedUsers += 1;
    } else if (user.effectivePackage === 'beginner') {
      beginnerUsers += 1;
    } else {
      freeUsers += 1;
    }

    if (user.trialStatus !== 'none') {
      totalTrialStarts += 1;
      if (user.trialStatus === 'active_trial') activeTrialUsers += 1;
      else if (user.trialStatus === 'trial_converted') trialConvertedUsers += 1;
      else if (user.trialStatus === 'trial_expired') trialExpiredUsers += 1;
    }

    if (user.subscriptionStatus === 'expired') expiredSubscriptions += 1;
    if (user.subscriptionStatus === 'cancelled' && user.effectivePackage !== 'free') {
      cancelledWithActiveAccess += 1;
    }

    if (user.firstPaperTradeAt !== null) {
      usersWithFirstPaperTrade += 1;
    }
    if (user.lastPaperTradeAt !== null) {
      if (user.lastPaperTradeAt >= last7dStartMs) tradedLast7d += 1;
      if (user.lastPaperTradeAt >= last30dStartMs) tradedLast30d += 1;
    }

    // Reliable activation cohort: accounts whose tracking started at registration
    if (
      user.activityTrackingStartedAt !== null &&
      user.createdAt > 0 &&
      user.activityTrackingStartedAt <= user.createdAt + 60_000
    ) {
      activationCohortSize += 1;
      if (user.firstPaperTradeAt !== null) {
        activationCohortActivated += 1;
      }
    }
  }

  const activationRatePct =
    activationCohortSize > 0
      ? Math.round((activationCohortActivated / activationCohortSize) * 1000) / 10
      : null;

  const activityTrackingNote =
    trackedActiveUsersCount < totalUsers
      ? `Recent active counts reflect accounts with recorded daily activity (${trackedActiveUsersCount} of ${totalUsers} accounts). Historical daily active trends for arbitrary past dates are not inferred.`
      : 'Recent active counts use at-most-once-per-IST-day workspace activity timestamps. Historical daily active trends for arbitrary past dates are not inferred.';

  const trackingCoverageNote =
    activationCohortSize > 0
      ? `Activation rate is computed strictly on the ${activationCohortSize} user(s) registered with full paper-trade execution tracking coverage.`
      : 'Activation rate requires users registered after paper-trade execution tracking began; legacy accounts are not backfilled.';

  return {
    success: true,
    range,
    timezone: 'Asia/Kolkata',
    userGrowth: {
      totalUsers,
      newToday,
      newLast7d,
      newLast30d,
      activeToday,
      activeLast7d,
      activeLast30d,
      trackedActiveUsersCount,
      dailyRegistrations: dateSeries.map((dateKey) => ({
        dateKey,
        count: dailyCounts.get(dateKey) ?? 0,
      })),
      activityTrackingNote,
    },
    subscriptions: {
      freeUsers,
      beginnerUsers,
      advancedUsers,
      paidAdvancedUsers,
      trialUsers,
      activeTrialUsers,
      trialConvertedUsers,
      trialExpiredUsers,
      totalTrialStarts,
      activePaidAccessUsers: beginnerUsers + advancedUsers,
      expiredSubscriptions,
      cancelledWithActiveAccess,
    },
    paperTrading: {
      usersWithFirstPaperTrade,
      tradedLast7d,
      tradedLast30d,
      activationRatePct,
      activationCohortSize,
      activationCohortActivated,
      trackingCoverageNote,
    },
    generatedAt: now,
  };
}
