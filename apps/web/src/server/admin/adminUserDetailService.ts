import { normalizeEmailAddress } from '../auth/authService';
import type { DurableStore } from '../storage/durableStore';
import type {
  AdminUserDetailResponse,
  FirebaseAccountLookupFn,
  FirebaseAuthAccountRecord,
} from './adminTypes';
import { findCanonicalUserById, toCanonicalUserSummary } from './canonicalUsers';
import { lookupFirebaseAuthAccount } from './firebaseIdentityClient';

const MAX_STORED_LEDGER_EXECUTIONS = 500;
const USER_ID_RE = /^[A-Za-z0-9._:@-]{2,128}$/;

export function isValidAdminUserIdParam(raw: string): boolean {
  return USER_ID_RE.test(raw) && !raw.includes('..');
}

async function resolveSingleUserFirebaseIdentity(
  uid: string,
  email: string,
  customLookup?: FirebaseAccountLookupFn
): Promise<{
  status: 'matched' | 'not_found' | 'unavailable';
  emailVerified: boolean | null;
  lastSignInAt: number | null;
}> {
  const parseRecord = (record: FirebaseAuthAccountRecord | null) => {
    if (!record) return null;
    const recordEmail = normalizeEmailAddress(record.email);
    if (record.localId !== uid && recordEmail !== email) return null;
    const rawLogin = Number(record.lastLoginAt || 0);
    return {
      status: 'matched' as const,
      emailVerified: typeof record.emailVerified === 'boolean' ? record.emailVerified : null,
      lastSignInAt: Number.isFinite(rawLogin) && rawLogin > 0 ? rawLogin : null,
    };
  };

  if (customLookup) {
    try {
      const byUid = parseRecord(await customLookup({ uid }));
      if (byUid) return byUid;
      const byEmail = parseRecord(await customLookup({ email }));
      return byEmail ?? { status: 'not_found', emailVerified: null, lastSignInAt: null };
    } catch {
      return { status: 'unavailable', emailVerified: null, lastSignInAt: null };
    }
  }

  const byUidRes = await lookupFirebaseAuthAccount({ uid }, { useCache: false });
  if (byUidRes.status === 'unconfigured' || byUidRes.status === 'error') {
    return { status: 'unavailable', emailVerified: null, lastSignInAt: null };
  }
  const matchedUid = parseRecord(byUidRes.record);
  if (matchedUid) return matchedUid;

  const byEmailRes = await lookupFirebaseAuthAccount({ email }, { useCache: false });
  if (byEmailRes.status === 'unconfigured' || byEmailRes.status === 'error') {
    return { status: 'unavailable', emailVerified: null, lastSignInAt: null };
  }
  return parseRecord(byEmailRes.record) ?? { status: 'not_found', emailVerified: null, lastSignInAt: null };
}

export async function getAdminUserDetail(params: {
  userId: string;
  store: DurableStore;
  accountLookup?: FirebaseAccountLookupFn;
  now?: number;
}): Promise<AdminUserDetailResponse | null> {
  const now = params.now ?? Date.now();
  const user = findCanonicalUserById(params.store, params.userId, now);
  if (!user) return null;

  const summary = toCanonicalUserSummary(user, now);
  const state = params.store.getState();
  const rawBilling = state.billingHistory[user.uid] || [];
  const ledger = state.tradingLedgers[user.uid];

  const fbInfo = await resolveSingleUserFirebaseIdentity(
    summary.uid,
    summary.email,
    params.accountLookup
  );

  // Derive recorded execution facts only for this single user's ledger
  const executions = ledger?.executions || [];
  let ledgerEarliest: number | null = null;
  let ledgerLatest: number | null = null;
  for (const ex of executions) {
    if (typeof ex.timestamp === 'number' && Number.isFinite(ex.timestamp) && ex.timestamp > 0) {
      if (ledgerEarliest === null || ex.timestamp < ledgerEarliest) ledgerEarliest = ex.timestamp;
      if (ledgerLatest === null || ex.timestamp > ledgerLatest) ledgerLatest = ex.timestamp;
    }
  }

  const firstPaperTradeAt =
    summary.firstPaperTradeAt !== null && ledgerEarliest !== null
      ? Math.min(summary.firstPaperTradeAt, ledgerEarliest)
      : summary.firstPaperTradeAt ?? ledgerEarliest;
  const lastPaperTradeAt =
    summary.lastPaperTradeAt !== null && ledgerLatest !== null
      ? Math.max(summary.lastPaperTradeAt, ledgerLatest)
      : summary.lastPaperTradeAt ?? ledgerLatest;

  const historyPossiblyTruncated = executions.length >= MAX_STORED_LEDGER_EXECUTIONS;
  const recordedExecutionCount = ledger ? executions.length : null;
  const cumulativeExecutionCount = summary.paperTradeExecutionCount;

  const trackingNote = historyPossiblyTruncated
    ? 'Ledger execution history retains up to the latest 500 executions per account; cumulative count tracks committed executions since tracking began.'
    : cumulativeExecutionCount !== null
      ? 'Cumulative count tracks committed paper trade executions (immediate fills, queued fills, and auto square-offs) since tracking started.'
      : 'Execution counter starts recording automatically on the next committed paper trade execution.';

  return {
    success: true,
    account: {
      uid: summary.uid,
      name: summary.name,
      email: summary.email,
      createdAt: summary.createdAt,
      lastActiveAt: summary.lastActiveAt,
      authProvider: summary.authProvider,
      emailVerified: fbInfo.emailVerified,
      firebaseLastSignInAt: fbInfo.lastSignInAt,
      firebaseMatchStatus: fbInfo.status,
    },
    subscription: {
      effectivePackage: summary.effectivePackage,
      rawPackage: summary.rawPackage,
      subscriptionStatus: summary.subscriptionStatus,
      billingCycle: summary.subscriptionBillingCycle,
      expiresAt: summary.subscriptionExpiresAt,
      autoRenew: summary.subscriptionAutoPay,
      isOnTrial: summary.isOnTrial,
      trialStatus: summary.trialStatus,
      trialStartedAt: summary.trialStartedAt,
      trialEndsAt: summary.trialEndsAt,
      trialConvertedAt: summary.trialConvertedAt,
      trialUpfrontAmountINR: summary.trialUpfrontAmountINR,
      trialPortfolioResetPending: summary.trialPortfolioResetPending,
      billingHistory: rawBilling.map((item) => ({
        id: item.id,
        planName: item.planName,
        tier: item.tier,
        billingCycle: item.billingCycle,
        amountINR: item.amountINR,
        currency: item.currency || 'INR',
        status: item.status,
        createdAt: item.createdAt,
      })),
      sourceOfTruthNote:
        'Recorded application billing summary only. Keep Razorpay Dashboard as the authoritative source of truth for full financial reconciliation, renewals, and refunds.',
    },
    paperTrading: {
      firstPaperTradeAt,
      lastPaperTradeAt,
      recordedExecutionCount,
      cumulativeExecutionCount,
      trackingStartedAt: summary.activityTrackingStartedAt,
      historyPossiblyTruncated,
      trackingNote,
    },
    generatedAt: now,
  };
}
