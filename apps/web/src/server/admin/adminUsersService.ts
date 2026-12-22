import type { SubscriptionTier } from '../../lib/subscription';
import type { DurableStore } from '../storage/durableStore';
import type {
  AdminDateRange,
  AdminSortDir,
  AdminTradingFilter,
  AdminTrialFilter,
  AdminUserSortBy,
  AdminUsersListResponse,
  CanonicalUserSummary,
  SubscriptionStatusValue,
} from './adminTypes';
import { resolveCanonicalUserAccounts, toCanonicalUserSummary } from './canonicalUsers';
import { getIstRangeStartMs } from './istDateUtils';

export interface AdminUsersQueryParams {
  q: string;
  packageFilter: 'all' | SubscriptionTier;
  statusFilter: 'all' | SubscriptionStatusValue;
  trialFilter: AdminTrialFilter;
  registeredRange: AdminDateRange;
  activeRange: AdminDateRange;
  tradingFilter: AdminTradingFilter;
  sortBy: AdminUserSortBy;
  sortDir: AdminSortDir;
  page: number;
  pageSize: 25 | 50;
}

const VALID_PACKAGES = new Set(['all', 'free', 'beginner', 'advanced']);
const VALID_STATUSES = new Set(['all', 'active', 'trialing', 'expired', 'cancelled', 'past_due', 'halted']);
const VALID_TRIAL_FILTERS = new Set(['all', 'active_trial', 'any_trial', 'converted', 'expired_trial']);
const VALID_DATE_RANGES = new Set(['all', 'today', '7d', '30d']);
const VALID_TRADING_FILTERS = new Set(['all', 'with_first_trade', 'traded_7d', 'traded_30d']);
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

function readStr(val: unknown): string {
  return typeof val === 'string' ? val.replace(CONTROL_CHARS_RE, '').trim() : '';
}

export function parseAdminUsersQuery(raw: Record<string, unknown>): AdminUsersQueryParams {
  const q = readStr(raw.q).slice(0, 100);
  const pkgRaw = readStr(raw.package).toLowerCase();
  const statusRaw = readStr(raw.status).toLowerCase();
  const trialRaw = readStr(raw.trialFilter).toLowerCase();
  const regRaw = readStr(raw.registeredRange).toLowerCase();
  const actRaw = readStr(raw.activeRange).toLowerCase();
  const tradeRaw = readStr(raw.tradingFilter).toLowerCase();
  const sortByRaw = readStr(raw.sortBy);
  const sortDirRaw = readStr(raw.sortDir).toLowerCase();
  const pageNum = Math.floor(Number(raw.page || 1));
  const sizeNum = Math.floor(Number(raw.pageSize || 25));

  return {
    q,
    packageFilter: (VALID_PACKAGES.has(pkgRaw) ? pkgRaw : 'all') as AdminUsersQueryParams['packageFilter'],
    statusFilter: (VALID_STATUSES.has(statusRaw) ? statusRaw : 'all') as AdminUsersQueryParams['statusFilter'],
    trialFilter: (VALID_TRIAL_FILTERS.has(trialRaw) ? trialRaw : 'all') as AdminTrialFilter,
    registeredRange: (VALID_DATE_RANGES.has(regRaw) ? regRaw : 'all') as AdminDateRange,
    activeRange: (VALID_DATE_RANGES.has(actRaw) ? actRaw : 'all') as AdminDateRange,
    tradingFilter: (VALID_TRADING_FILTERS.has(tradeRaw) ? tradeRaw : 'all') as AdminTradingFilter,
    sortBy: sortByRaw === 'lastActiveAt' ? 'lastActiveAt' : 'createdAt',
    sortDir: sortDirRaw === 'asc' ? 'asc' : 'desc',
    page: Number.isFinite(pageNum) && pageNum >= 1 ? Math.min(pageNum, 10_000) : 1,
    pageSize: sizeNum === 50 ? 50 : 25,
  };
}

function matchesFilters(
  user: CanonicalUserSummary,
  query: AdminUsersQueryParams,
  bounds: {
    regStartMs: number | null;
    actStartMs: number | null;
    trade7dStartMs: number;
    trade30dStartMs: number;
  },
  needleLower: string
): boolean {
  if (query.packageFilter !== 'all' && user.effectivePackage !== query.packageFilter) {
    return false;
  }
  if (query.statusFilter !== 'all' && user.subscriptionStatus !== query.statusFilter) {
    return false;
  }
  if (query.trialFilter === 'active_trial' && !user.isOnTrial) {
    return false;
  }
  if (query.trialFilter === 'any_trial' && user.trialStatus === 'none') {
    return false;
  }
  if (query.trialFilter === 'converted' && user.trialStatus !== 'trial_converted') {
    return false;
  }
  if (query.trialFilter === 'expired_trial' && user.trialStatus !== 'trial_expired') {
    return false;
  }
  if (bounds.regStartMs !== null && user.createdAt < bounds.regStartMs) {
    return false;
  }
  if (bounds.actStartMs !== null) {
    if (user.lastActiveAt === null || user.lastActiveAt < bounds.actStartMs) return false;
  }
  if (query.tradingFilter === 'with_first_trade' && user.firstPaperTradeAt === null) {
    return false;
  }
  if (
    query.tradingFilter === 'traded_7d' &&
    (user.lastPaperTradeAt === null || user.lastPaperTradeAt < bounds.trade7dStartMs)
  ) {
    return false;
  }
  if (
    query.tradingFilter === 'traded_30d' &&
    (user.lastPaperTradeAt === null || user.lastPaperTradeAt < bounds.trade30dStartMs)
  ) {
    return false;
  }
  if (needleLower) {
    const nameMatch = user.name.toLowerCase().includes(needleLower);
    const emailMatch = user.email.toLowerCase().includes(needleLower);
    if (!nameMatch && !emailMatch) return false;
  }
  return true;
}

function compareUsers(
  a: CanonicalUserSummary,
  b: CanonicalUserSummary,
  sortBy: AdminUserSortBy,
  sortDir: AdminSortDir
): number {
  const dir = sortDir === 'asc' ? 1 : -1;
  if (sortBy === 'lastActiveAt') {
    const aHas = a.lastActiveAt !== null;
    const bHas = b.lastActiveAt !== null;
    if (aHas !== bHas) return aHas ? -1 : 1; // Always keep untracked/null lastActiveAt at bottom
    if (aHas && bHas && a.lastActiveAt !== b.lastActiveAt) {
      return ((a.lastActiveAt as number) - (b.lastActiveAt as number)) * dir;
    }
    return a.uid.localeCompare(b.uid);
  }
  if (a.createdAt !== b.createdAt) {
    return (a.createdAt - b.createdAt) * dir;
  }
  return a.uid.localeCompare(b.uid);
}

export function filterAndSortCanonicalUsers(
  store: DurableStore,
  query: AdminUsersQueryParams,
  now = Date.now()
): {
  summary: { all: number; free: number; beginner: number; advanced: number; trialing: number };
  matched: CanonicalUserSummary[];
} {
  const canonicalAccounts = resolveCanonicalUserAccounts(store, now);
  const summary = { all: 0, free: 0, beginner: 0, advanced: 0, trialing: 0 };
  const matched: CanonicalUserSummary[] = [];
  const needleLower = query.q.toLowerCase();
  const bounds = {
    regStartMs: getIstRangeStartMs(query.registeredRange, now),
    actStartMs: getIstRangeStartMs(query.activeRange, now),
    trade7dStartMs: getIstRangeStartMs('7d', now) as number,
    trade30dStartMs: getIstRangeStartMs('30d', now) as number,
  };

  for (const rawAccount of canonicalAccounts) {
    const item = toCanonicalUserSummary(rawAccount, now);
    summary.all += 1;
    if (item.isOnTrial) summary.trialing += 1;
    if (item.effectivePackage === 'advanced') summary.advanced += 1;
    else if (item.effectivePackage === 'beginner') summary.beginner += 1;
    else summary.free += 1;

    if (matchesFilters(item, query, bounds, needleLower)) {
      matched.push(item);
    }
  }

  matched.sort((a, b) => compareUsers(a, b, query.sortBy, query.sortDir));
  return { summary, matched };
}

export function queryAdminUsersPage(
  store: DurableStore,
  query: AdminUsersQueryParams,
  now = Date.now()
): AdminUsersListResponse {
  const { summary, matched } = filterAndSortCanonicalUsers(store, query, now);
  const totalMatching = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalMatching / query.pageSize));
  const safePage = Math.min(query.page, totalPages);
  const start = (safePage - 1) * query.pageSize;
  const slice = matched.slice(start, start + query.pageSize);

  return {
    success: true,
    summary,
    totalMatching,
    page: safePage,
    pageSize: query.pageSize,
    totalPages,
    items: slice.map((u) => ({
      uid: u.uid,
      name: u.name,
      email: u.email,
      effectivePackage: u.effectivePackage,
      subscriptionStatus: u.subscriptionStatus,
      subscriptionExpiresAt: u.subscriptionExpiresAt,
      isOnTrial: u.isOnTrial,
      trialStatus: u.trialStatus,
      trialEndsAt: u.trialEndsAt,
      createdAt: u.createdAt,
      lastActiveAt: u.lastActiveAt,
    })),
    generatedAt: now,
  };
}
