import type { SubscriptionTier } from '../../lib/subscription';
import type {
  AdminDashboardRange,
  AdminDashboardResponse,
  AdminDateRange,
  AdminOperationsResponse,
  AdminScannerHealth,
  AdminSortDir,
  AdminTradingFilter,
  AdminUserDetailResponse,
  AdminUserSortBy,
  AdminUsersListItem,
  AdminUsersListResponse,
  SubscriptionStatusValue,
} from '../../server/admin/adminTypes';

export type {
  AdminDashboardRange,
  AdminDashboardResponse,
  AdminDateRange,
  AdminOperationsResponse,
  AdminScannerHealth,
  AdminSortDir,
  AdminTradingFilter,
  AdminUserDetailResponse,
  AdminUserSortBy,
  AdminUsersListItem,
  AdminUsersListResponse,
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
