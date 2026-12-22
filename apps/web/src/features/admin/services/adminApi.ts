import { auth } from '../../../lib/firebase';
import type {
  AdminContactQueriesFiltersState,
  AdminContactQueriesListResponse,
  AdminContactQueryItem,
  AdminCsvExportFeedback,
  AdminDashboardRange,
  AdminDashboardResponse,
  AdminOperationsResponse,
  AdminSessionUser,
  AdminUserDetailResponse,
  AdminUsersFiltersState,
  AdminUsersListResponse,
  ContactQueryStatus,
} from '../types';
import { triggerCsvDownload } from '../utils/adminFormatters';

export class AdminApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code = 'ADMIN_API_ERROR') {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
    this.code = code;
  }
}

async function waitForFirebaseReady(timeoutMs = 3000): Promise<void> {
  if (typeof window === 'undefined' || !auth || auth.currentUser || typeof auth.authStateReady !== 'function') {
    return;
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      auth.authStateReady(),
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, timeoutMs);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

async function getAdminFirebaseIdToken(forceRefresh = false): Promise<string | null> {
  await waitForFirebaseReady();
  const fbUser = auth?.currentUser;
  if (!fbUser) return null;
  try {
    return await fbUser.getIdToken(forceRefresh);
  } catch {
    return null;
  }
}

async function adminFetch(
  url: string,
  signal?: AbortSignal,
  options?: { method?: 'GET' | 'PUT'; body?: string }
): Promise<Response> {
  const token = await getAdminFirebaseIdToken(false);
  if (!token) {
    throw new AdminApiError('Please sign in with an authorized administrator account.', 401, 'ADMIN_AUTH_REQUIRED');
  }

  const method = options?.method ?? 'GET';
  const buildHeaders = (bearer: string): Record<string, string> => ({
    Accept: 'application/json',
    Authorization: `Bearer ${bearer}`,
    ...(options?.body ? { 'Content-Type': 'application/json' } : {}),
  });

  let res = await fetch(url, {
    method,
    headers: buildHeaders(token),
    body: options?.body,
    cache: 'no-store',
    signal,
  });

  if (res.status === 401) {
    const refreshed = await getAdminFirebaseIdToken(true);
    if (refreshed && refreshed !== token) {
      res = await fetch(url, {
        method,
        headers: buildHeaders(refreshed),
        body: options?.body,
        cache: 'no-store',
        signal,
      });
    }
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { code?: string; message?: string };
    throw new AdminApiError(
      body.message || `Admin request failed (HTTP ${res.status}).`,
      res.status,
      body.code || 'ADMIN_API_ERROR'
    );
  }
  return res;
}

export async function fetchAdminSession(signal?: AbortSignal): Promise<AdminSessionUser> {
  const res = await adminFetch('/api/admin/session', signal);
  const data = (await res.json()) as { admin: AdminSessionUser };
  return data.admin;
}

export async function fetchAdminDashboard(
  range: AdminDashboardRange,
  signal?: AbortSignal
): Promise<AdminDashboardResponse> {
  const qs = new URLSearchParams({ range });
  const res = await adminFetch(`/api/admin/dashboard?${qs.toString()}`, signal);
  return (await res.json()) as AdminDashboardResponse;
}

export function buildUsersQueryString(filters: AdminUsersFiltersState, includePagination = true): string {
  const qs = new URLSearchParams();
  if (filters.q.trim()) qs.set('q', filters.q.trim());
  if (filters.packageFilter !== 'all') qs.set('package', filters.packageFilter);
  if (filters.statusFilter !== 'all') qs.set('status', filters.statusFilter);
  if (filters.trialFilter !== 'all') qs.set('trialFilter', filters.trialFilter);
  if (filters.registeredRange !== 'all') qs.set('registeredRange', filters.registeredRange);
  if (filters.activeRange !== 'all') qs.set('activeRange', filters.activeRange);
  if (filters.tradingFilter !== 'all') qs.set('tradingFilter', filters.tradingFilter);
  qs.set('sortBy', filters.sortBy);
  qs.set('sortDir', filters.sortDir);
  if (includePagination) {
    qs.set('page', String(filters.page));
    qs.set('pageSize', String(filters.pageSize));
  }
  return qs.toString();
}

export async function fetchAdminUsers(
  filters: AdminUsersFiltersState,
  signal?: AbortSignal
): Promise<AdminUsersListResponse> {
  const qs = buildUsersQueryString(filters, true);
  const res = await adminFetch(`/api/admin/users?${qs}`, signal);
  return (await res.json()) as AdminUsersListResponse;
}

export async function fetchAdminUserDetail(
  userId: string,
  signal?: AbortSignal
): Promise<AdminUserDetailResponse> {
  const res = await adminFetch(`/api/admin/users/${encodeURIComponent(userId)}`, signal);
  return (await res.json()) as AdminUserDetailResponse;
}

export async function exportAdminUsersCsv(
  filters: AdminUsersFiltersState
): Promise<AdminCsvExportFeedback> {
  const qs = buildUsersQueryString(filters, false);
  const res = await adminFetch(`/api/admin/users/export?${qs}`);
  const blob = await res.blob();
  const disp = res.headers.get('content-disposition') || '';
  const match = disp.match(/filename="([^"]+)"/i);
  const filename = match?.[1] || 'tradedia-users.csv';
  const totalMatching = Number(res.headers.get('x-export-total-matching') || 0);
  const exportedCount = Number(res.headers.get('x-export-row-count') || 0);
  const truncated = res.headers.get('x-export-truncated') === 'true';
  const limit = Number(res.headers.get('x-export-limit') || 2000);

  triggerCsvDownload(blob, filename);
  return { filename, totalMatching, exportedCount, truncated, limit };
}

export async function fetchAdminOperations(signal?: AbortSignal): Promise<AdminOperationsResponse> {
  const res = await adminFetch('/api/admin/operations', signal);
  return (await res.json()) as AdminOperationsResponse;
}

export async function fetchAdminContactQueries(
  filters: AdminContactQueriesFiltersState,
  signal?: AbortSignal
): Promise<AdminContactQueriesListResponse> {
  const qs = new URLSearchParams();
  if (filters.q.trim()) qs.set('q', filters.q.trim());
  if (filters.statusFilter !== 'all') qs.set('status', filters.statusFilter);
  qs.set('page', String(filters.page));
  qs.set('pageSize', String(filters.pageSize));
  const res = await adminFetch(`/api/admin/contact-queries?${qs.toString()}`, signal);
  return (await res.json()) as AdminContactQueriesListResponse;
}

export async function updateAdminContactQueryStatus(
  queryId: string,
  status: ContactQueryStatus
): Promise<AdminContactQueryItem> {
  const res = await adminFetch(
    `/api/admin/contact-queries/${encodeURIComponent(queryId)}/status`,
    undefined,
    {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }
  );
  const data = (await res.json()) as { item: AdminContactQueryItem };
  return data.item;
}
