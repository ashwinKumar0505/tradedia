import type { SubscriptionTier } from '../../lib/subscription';
import type { ContactQueryStatus } from '../../server/storage/durableTypes';
import type {
  AdminContactQueriesListResponse,
  AdminContactQueryItem,
  AdminContactQueryStatusFilter,
  AdminDashboardRange,
  AdminDashboardResponse,
  AdminDateRange,
  AdminOperationsResponse,
  AdminScannerHealth,
  AdminSortDir,
  AdminTradingFilter,
  AdminTrialFilter,
  AdminTrialStatus,
  AdminUserDetailResponse,
  AdminUserSortBy,
  AdminUsersListItem,
  AdminUsersListResponse,
  SubscriptionStatusValue,
} from '../../server/admin/adminTypes';

export type {
  AdminContactQueriesListResponse,
  AdminContactQueryItem,
  AdminContactQueryStatusFilter,
  AdminDashboardRange,
  AdminDashboardResponse,
  AdminDateRange,
  AdminOperationsResponse,
  AdminScannerHealth,
  AdminSortDir,
  AdminTradingFilter,
  AdminTrialFilter,
  AdminTrialStatus,
  AdminUserDetailResponse,
  AdminUserSortBy,
  AdminUsersListItem,
  AdminUsersListResponse,
  ContactQueryStatus,
  SubscriptionStatusValue,
};

export interface AdminSessionUser {
  uid: string;
  email: string;
  name: string;
}

export interface AdminUsersFiltersState {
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

export interface AdminCsvExportFeedback {
  filename: string;
  totalMatching: number;
  exportedCount: number;
  truncated: boolean;
  limit: number;
}

export interface AdminContactQueriesFiltersState {
  q: string;
  statusFilter: AdminContactQueryStatusFilter;
  page: number;
  pageSize: 25 | 50;
}
