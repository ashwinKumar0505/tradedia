import React from 'react';
import { Download, RotateCcw, Search } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import type { AdminUsersFiltersState } from '../types';

interface UsersFiltersBarProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  filters: AdminUsersFiltersState;
  onUpdateFilters: (patch: Partial<AdminUsersFiltersState>) => void;
  onClearAll: () => void;
  hasActiveFilters: boolean;
  exporting: boolean;
  onExportCsv: () => void;
  totalMatching: number;
}

const SELECT_CLASS =
  'h-9 rounded-lg border border-gray-200 bg-white px-2.5 text-xs font-medium text-[#15241D] dark:border-[#20332a] dark:bg-[#111c17] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-500';

export const UsersFiltersBar: React.FC<UsersFiltersBarProps> = ({
  searchInput,
  onSearchChange,
  filters,
  onUpdateFilters,
  onClearAll,
  hasActiveFilters,
  exporting,
  onExportCsv,
  totalMatching,
}) => (
  <Card className="p-4 space-y-3">
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="relative flex-1 max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B8076]"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name or email…"
          aria-label="Search users by name or email"
          className="pl-9 h-9 text-xs"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {hasActiveFilters && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClearAll}
            className="cursor-pointer gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear all filters</span>
          </Button>
        )}
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={exporting || totalMatching === 0}
          onClick={onExportCsv}
          className="cursor-pointer gap-1.5"
          title="Exports up to 2,000 matching users as CSV"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{exporting ? 'Exporting…' : 'Export CSV'}</span>
        </Button>
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor="admin-filter-package">Package</label>
      <select
        id="admin-filter-package"
        value={filters.packageFilter}
        onChange={(e) => onUpdateFilters({ packageFilter: e.target.value as AdminUsersFiltersState['packageFilter'], page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="all">Package: All</option>
        <option value="free">Package: Free</option>
        <option value="beginner">Package: Beginner</option>
        <option value="advanced">Package: Advanced</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-status">Subscription status</label>
      <select
        id="admin-filter-status"
        value={filters.statusFilter}
        onChange={(e) => onUpdateFilters({ statusFilter: e.target.value as AdminUsersFiltersState['statusFilter'], page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="all">Status: All</option>
        <option value="active">Status: Active</option>
        <option value="trialing">Status: Trialing</option>
        <option value="cancelled">Status: Cancelled</option>
        <option value="expired">Status: Expired</option>
        <option value="past_due">Status: Past Due</option>
        <option value="halted">Status: Halted</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-trial">Trial filter</label>
      <select
        id="admin-filter-trial"
        value={filters.trialFilter}
        onChange={(e) => onUpdateFilters({ trialFilter: e.target.value as AdminUsersFiltersState['trialFilter'], page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="all">Trial: All</option>
        <option value="active_trial">Active 7-Day Trial</option>
        <option value="any_trial">Ever Subscribed to Trial</option>
        <option value="converted">Converted From Trial</option>
        <option value="expired_trial">Expired Trial (Unpaid)</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-registered">Registered date</label>
      <select
        id="admin-filter-registered"
        value={filters.registeredRange}
        onChange={(e) => onUpdateFilters({ registeredRange: e.target.value as AdminUsersFiltersState['registeredRange'], page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="all">Registered: Any time</option>
        <option value="today">Registered: Today (IST)</option>
        <option value="7d">Registered: Last 7 days</option>
        <option value="30d">Registered: Last 30 days</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-active">Last active date</label>
      <select
        id="admin-filter-active"
        value={filters.activeRange}
        onChange={(e) => onUpdateFilters({ activeRange: e.target.value as AdminUsersFiltersState['activeRange'], page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="all">Last Active: Any time</option>
        <option value="today">Active: Today (IST)</option>
        <option value="7d">Active: Last 7 days</option>
        <option value="30d">Active: Last 30 days</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-trading">Paper trading</label>
      <select
        id="admin-filter-trading"
        value={filters.tradingFilter}
        onChange={(e) => onUpdateFilters({ tradingFilter: e.target.value as AdminUsersFiltersState['tradingFilter'], page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="all">Trading: All</option>
        <option value="with_first_trade">Has First Paper Trade</option>
        <option value="traded_7d">Traded Last 7 Days</option>
        <option value="traded_30d">Traded Last 30 Days</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-sort">Sort users</label>
      <select
        id="admin-filter-sort"
        value={`${filters.sortBy}:${filters.sortDir}`}
        onChange={(e) => {
          const [sortBy, sortDir] = e.target.value.split(':') as [
            AdminUsersFiltersState['sortBy'],
            AdminUsersFiltersState['sortDir'],
          ];
          onUpdateFilters({ sortBy, sortDir, page: 1 });
        }}
        className={SELECT_CLASS}
      >
        <option value="createdAt:desc">Sort: Newest Registered</option>
        <option value="createdAt:asc">Sort: Oldest Registered</option>
        <option value="lastActiveAt:desc">Sort: Most Recently Active</option>
        <option value="lastActiveAt:asc">Sort: Least Recently Active</option>
      </select>

      <label className="sr-only" htmlFor="admin-filter-pagesize">Rows per page</label>
      <select
        id="admin-filter-pagesize"
        value={String(filters.pageSize)}
        onChange={(e) => onUpdateFilters({ pageSize: e.target.value === '50' ? 50 : 25, page: 1 })}
        className={SELECT_CLASS}
      >
        <option value="25">25 / page</option>
        <option value="50">50 / page</option>
      </select>
    </div>
  </Card>
);
