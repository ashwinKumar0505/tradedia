import React, { useCallback, useEffect, useState } from 'react';
import { Card } from '../../../components/ui/card';
import { useLocationSearch } from '../../../lib/navigation';
import {
  AdminEmptyState,
  AdminErrorCard,
  AdminPageHeader,
  AdminSkeletonGrid,
} from '../components/AdminStatusStates';
import { UsersFiltersBar } from '../components/UsersFiltersBar';
import { UsersSummaryCards } from '../components/UsersSummaryCards';
import { UsersTable } from '../components/UsersTable';
import { exportAdminUsersCsv, fetchAdminUsers } from '../services/adminApi';
import type {
  AdminCsvExportFeedback,
  AdminUsersFiltersState,
  AdminUsersListResponse,
} from '../types';
import {
  DEFAULT_ADMIN_USERS_FILTERS,
  readUsersFiltersFromSearch,
} from '../utils/adminUsersFilters';

export const AdminUsersPage: React.FC = () => {
  const search = useLocationSearch();
  const [filters, setFilters] = useState<AdminUsersFiltersState>(() => readUsersFiltersFromSearch(search));
  const [searchInput, setSearchInput] = useState<string>(() => readUsersFiltersFromSearch(search).q);
  const [data, setData] = useState<AdminUsersListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState<AdminCsvExportFeedback | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    const parsed = readUsersFiltersFromSearch(search);
    setFilters(parsed);
    setSearchInput(parsed.q);
  }, [search]);

  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === filters.q) return;
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, q: trimmed, page: 1 }));
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput, filters.q]);

  const loadUsers = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchAdminUsers(filters, signal);
        if (!signal?.aborted) setData(res);
      } catch (err) {
        if (signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) return;
        setError(err instanceof Error ? err.message : 'Unable to load users.');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadUsers(controller.signal);
    return () => controller.abort();
  }, [loadUsers]);

  const updateFilters = useCallback((patch: Partial<AdminUsersFiltersState>) => {
    setExportNotice(null);
    setExportError(null);
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setSearchInput('');
    setExportNotice(null);
    setExportError(null);
    setFilters(DEFAULT_ADMIN_USERS_FILTERS);
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  const hasActiveFilters = Boolean(
    searchInput.trim() ||
      filters.packageFilter !== 'all' ||
      filters.statusFilter !== 'all' ||
      filters.trialFilter !== 'all' ||
      filters.registeredRange !== 'all' ||
      filters.activeRange !== 'all' ||
      filters.tradingFilter !== 'all'
  );

  const handleExportCsv = async () => {
    setExporting(true);
    setExportError(null);
    setExportNotice(null);
    try {
      const feedback = await exportAdminUsersCsv(filters);
      setExportNotice(feedback);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'CSV export failed.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Users Management"
        description="Search, filter, and inspect canonical Tradedia user accounts and subscription status."
        lastRefreshedAt={data?.generatedAt ?? null}
        loading={loading}
        onRefresh={() => void loadUsers()}
      />

      {data && (
        <UsersSummaryCards
          summary={data.summary}
          activePackage={filters.packageFilter}
          activeTrialFilter={filters.trialFilter}
          onSelectPackage={(pkg) => updateFilters({ packageFilter: pkg, trialFilter: 'all', page: 1 })}
          onSelectTrialing={() => updateFilters({ packageFilter: 'all', trialFilter: 'active_trial', page: 1 })}
        />
      )}

      <UsersFiltersBar
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        filters={filters}
        onUpdateFilters={updateFilters}
        onClearAll={clearAllFilters}
        hasActiveFilters={hasActiveFilters}
        exporting={exporting}
        onExportCsv={() => void handleExportCsv()}
        totalMatching={data?.totalMatching ?? 0}
      />

      {exportNotice && (
        <Card className="p-3.5 text-xs border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/20 text-[#15241D] dark:text-emerald-200">
          Exported <strong>{exportNotice.exportedCount.toLocaleString('en-IN')}</strong> of{' '}
          <strong>{exportNotice.totalMatching.toLocaleString('en-IN')}</strong> matching users to{' '}
          <span className="font-mono">{exportNotice.filename}</span>.
          {exportNotice.truncated && (
            <span className="ml-1 font-semibold text-amber-700 dark:text-amber-300">
              Export limit reached ({exportNotice.limit.toLocaleString('en-IN')} rows max); narrow
              your filters to export remaining records.
            </span>
          )}
        </Card>
      )}
      {exportError && <AdminErrorCard message={exportError} />}
      {error && <AdminErrorCard message={error} onRetry={() => void loadUsers()} />}

      {loading && !data ? (
        <AdminSkeletonGrid count={4} />
      ) : data && data.items.length === 0 ? (
        <AdminEmptyState
          title="No matching users found"
          description="Try broadening your search query or clearing one of the active filters."
        />
      ) : data ? (
        <UsersTable
          items={data.items}
          page={data.page}
          pageSize={data.pageSize}
          totalPages={data.totalPages}
          totalMatching={data.totalMatching}
          loading={loading}
          onPageChange={(nextPage) => updateFilters({ page: nextPage })}
        />
      ) : null}
    </div>
  );
};

export default AdminUsersPage;
