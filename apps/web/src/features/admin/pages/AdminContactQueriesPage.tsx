import React, { useCallback, useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { Input } from '../../../components/ui/input';
import {
  AdminEmptyState,
  AdminErrorCard,
  AdminPageHeader,
  AdminSkeletonGrid,
} from '../components/AdminStatusStates';
import { ContactQueriesList } from '../components/ContactQueriesList';
import { ContactQueriesSummaryCards } from '../components/ContactQueriesSummaryCards';
import {
  fetchAdminContactQueries,
  updateAdminContactQueryStatus,
} from '../services/adminApi';
import type {
  AdminContactQueriesFiltersState,
  AdminContactQueriesListResponse,
  AdminContactQueryStatusFilter,
  ContactQueryStatus,
} from '../types';

const DEFAULT_FILTERS: AdminContactQueriesFiltersState = {
  q: '',
  statusFilter: 'all',
  page: 1,
  pageSize: 25,
};

export const AdminContactQueriesPage: React.FC = () => {
  const [filters, setFilters] = useState<AdminContactQueriesFiltersState>(DEFAULT_FILTERS);
  const [searchInput, setSearchInput] = useState('');
  const [data, setData] = useState<AdminContactQueriesListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = searchInput.trim();
    if (trimmed === filters.q) return;
    const timer = setTimeout(() => {
      setFilters((prev) => ({ ...prev, q: trimmed, page: 1 }));
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput, filters.q]);

  const loadQueries = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchAdminContactQueries(filters, signal);
        if (!signal?.aborted) setData(res);
      } catch (err) {
        if (signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) return;
        setError(err instanceof Error ? err.message : 'Unable to load contact queries.');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadQueries(controller.signal);
    return () => controller.abort();
  }, [loadQueries]);

  const handleStatusChange = async (queryId: string, nextStatus: ContactQueryStatus) => {
    setUpdatingId(queryId);
    setUpdateError(null);
    try {
      await updateAdminContactQueryStatus(queryId, nextStatus);
      await loadQueries();
    } catch (err) {
      setUpdateError(err instanceof Error ? err.message : 'Unable to update query status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSelectStatus = (statusFilter: AdminContactQueryStatusFilter) => {
    setFilters((prev) => ({ ...prev, statusFilter, page: 1 }));
  };

  const hasActiveFilters = Boolean(searchInput.trim() || filters.statusFilter !== 'all');

  const clearFilters = () => {
    setSearchInput('');
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Contact Queries"
        description="Support messages submitted through the Contact page and persisted in Firebase."
        lastRefreshedAt={data?.generatedAt ?? null}
        loading={loading}
        onRefresh={() => void loadQueries()}
      />

      {data && (
        <ContactQueriesSummaryCards
          summary={data.summary}
          activeStatus={filters.statusFilter}
          onSelectStatus={handleSelectStatus}
        />
      )}

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B8076]"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by name, email, subject, message, or reference ID..."
              aria-label="Search contact queries"
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by query status"
              value={filters.statusFilter}
              onChange={(e) => handleSelectStatus(e.target.value as AdminContactQueryStatusFilter)}
              className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-[#15241D] dark:border-[#20332a] dark:bg-[#111c17] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-500 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="replied">Replied</option>
              <option value="resolved">Resolved</option>
            </select>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="h-10 cursor-pointer gap-1"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </Button>
            )}
          </div>
        </div>
      </Card>

      {updateError && <AdminErrorCard message={updateError} />}
      {error && <AdminErrorCard message={error} onRetry={() => void loadQueries()} />}

      {loading && !data ? (
        <AdminSkeletonGrid count={4} />
      ) : data && data.items.length === 0 ? (
        <AdminEmptyState
          title={hasActiveFilters ? 'No matching queries found' : 'No contact queries yet'}
          description={
            hasActiveFilters
              ? 'Try clearing your search term or switching the status filter.'
              : 'Messages submitted from the Contact & Support page will appear here automatically.'
          }
          action={
            hasActiveFilters ? (
              <Button type="button" variant="outline" size="sm" onClick={clearFilters} className="cursor-pointer">
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : data ? (
        <ContactQueriesList
          items={data.items}
          page={data.page}
          pageSize={data.pageSize}
          totalPages={data.totalPages}
          totalMatching={data.totalMatching}
          loading={loading}
          updatingId={updatingId}
          onStatusChange={(id, status) => void handleStatusChange(id, status)}
          onPageChange={(nextPage) => setFilters((prev) => ({ ...prev, page: nextPage }))}
        />
      ) : null}
    </div>
  );
};

export default AdminContactQueriesPage;
