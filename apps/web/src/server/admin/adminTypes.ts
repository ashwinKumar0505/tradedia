import type { BillingCycle, SubscriptionTier } from '../../lib/subscription';
import type { ContactQueryStatus, DurableUserAccount } from '../storage/durableTypes';

export type {
  AdminOperationsResponse,
  AdminScannerHealth,
  FirebaseAccountLookupFn,
  FirebaseAuthAccountRecord,
  VerifiedAdminIdentity,
} from './adminOpsTypes';

export type AdminDateRange = 'all' | 'today' | '7d' | '30d';
export type AdminDashboardRange = 'today' | '7d' | '30d';
export type AdminTradingFilter = 'all' | 'with_first_trade' | 'traded_7d' | 'traded_30d';
export type AdminTrialFilter = 'all' | 'active_trial' | 'any_trial' | 'converted' | 'expired_trial';
export type AdminTrialStatus = 'none' | 'active_trial' | 'trial_cancelled' | 'trial_converted' | 'trial_expired';
export type AdminUserSortBy = 'createdAt' | 'lastActiveAt';
export type AdminSortDir = 'asc' | 'desc';

export type SubscriptionStatusValue = DurableUserAccount['subscriptionStatus'];

export interface CanonicalUserSummary {
  uid: string;
  name: string;
  email: string;
  effectivePackage: SubscriptionTier;
  rawPackage: SubscriptionTier;
  subscriptionStatus: SubscriptionStatusValue;
  subscriptionBillingCycle: BillingCycle;
  subscriptionExpiresAt: number | null;
  subscriptionAutoPay: boolean;
  isOnTrial: boolean;
  trialStatus: AdminTrialStatus;
  trialStartedAt: number | null;
  trialEndsAt: number | null;
  trialConvertedAt: number | null;
  trialUpfrontAmountINR: number | null;
  trialPortfolioResetPending: boolean;
  authProvider: 'google' | 'email';
  createdAt: number;
  lastActiveAt: number | null;
  firstPaperTradeAt: number | null;
  lastPaperTradeAt: number | null;
  paperTradeExecutionCount: number | null;
  activityTrackingStartedAt: number | null;
}

export interface AdminUsersListItem {
  uid: string;
  name: string;
  email: string;
  effectivePackage: SubscriptionTier;
  subscriptionStatus: SubscriptionStatusValue;
  subscriptionExpiresAt: number | null;
  isOnTrial: boolean;
  trialStatus: AdminTrialStatus;
  trialEndsAt: number | null;
  createdAt: number;
  lastActiveAt: number | null;
}

export interface AdminUsersListResponse {
  success: true;
  summary: {
    all: number;
    free: number;
    beginner: number;
    advanced: number;
    trialing: number;
  };
  totalMatching: number;
  page: number;
  pageSize: number;
  totalPages: number;
  items: AdminUsersListItem[];
  generatedAt: number;
}

export interface AdminUserDetailResponse {
  success: true;
  account: {
    uid: string;
    name: string;
    email: string;
    createdAt: number;
    lastActiveAt: number | null;
    authProvider: 'google' | 'email';
    emailVerified: boolean | null;
    firebaseLastSignInAt: number | null;
    firebaseMatchStatus: 'matched' | 'not_found' | 'unavailable';
  };
  subscription: {
    effectivePackage: SubscriptionTier;
    rawPackage: SubscriptionTier;
    subscriptionStatus: SubscriptionStatusValue;
    billingCycle: BillingCycle;
    expiresAt: number | null;
    autoRenew: boolean;
    isOnTrial: boolean;
    trialStatus: AdminTrialStatus;
    trialStartedAt: number | null;
    trialEndsAt: number | null;
    trialConvertedAt: number | null;
    trialUpfrontAmountINR: number | null;
    trialPortfolioResetPending: boolean;
    billingHistory: Array<{
      id: string;
      planName: string;
      tier: string;
      billingCycle: string;
      amountINR: number;
      currency: string;
      status: string;
      createdAt: number;
    }>;
    sourceOfTruthNote: string;
  };
  paperTrading: {
    firstPaperTradeAt: number | null;
    lastPaperTradeAt: number | null;
    recordedExecutionCount: number | null;
    cumulativeExecutionCount: number | null;
    trackingStartedAt: number | null;
    historyPossiblyTruncated: boolean;
    trackingNote: string;
  };
  generatedAt: number;
}

export interface AdminDashboardResponse {
  success: true;
  range: AdminDashboardRange;
  timezone: 'Asia/Kolkata';
  userGrowth: {
    totalUsers: number;
    newToday: number;
    newLast7d: number;
    newLast30d: number;
    activeToday: number;
    activeLast7d: number;
    activeLast30d: number;
    trackedActiveUsersCount: number;
    dailyRegistrations: Array<{ dateKey: string; count: number }>;
    activityTrackingNote: string;
  };
  subscriptions: {
    freeUsers: number;
    beginnerUsers: number;
    advancedUsers: number;
    paidAdvancedUsers: number;
    trialUsers: number;
    activeTrialUsers: number;
    trialConvertedUsers: number;
    trialExpiredUsers: number;
    totalTrialStarts: number;
    activePaidAccessUsers: number;
    expiredSubscriptions: number;
    cancelledWithActiveAccess: number;
  };
  paperTrading: {
    usersWithFirstPaperTrade: number;
    tradedLast7d: number;
    tradedLast30d: number;
    activationRatePct: number | null;
    activationCohortSize: number;
    activationCohortActivated: number;
    trackingCoverageNote: string;
  };
  generatedAt: number;
}

export type AdminContactQueryStatusFilter = 'all' | ContactQueryStatus;

export interface AdminContactQueryItem {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status: ContactQueryStatus;
  userId: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface AdminContactQueriesListResponse {
  success: true;
  summary: {
    all: number;
    newCount: number;
    replied: number;
    resolved: number;
  };
  totalMatching: number;
  page: number;
  pageSize: number;
  totalPages: number;
  items: AdminContactQueryItem[];
  generatedAt: number;
}
