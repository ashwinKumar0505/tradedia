import type { DurableStore } from '../storage/durableStore';
import type { ContactQueryStatus, DurableContactQuery } from '../storage/durableTypes';
import type {
  AdminContactQueriesListResponse,
  AdminContactQueryItem,
  AdminContactQueryStatusFilter,
} from './adminTypes';

export interface ParsedAdminContactQueriesQuery {
  q: string;
  statusFilter: AdminContactQueryStatusFilter;
  page: number;
  pageSize: 25 | 50;
}

const VALID_STATUSES = new Set<ContactQueryStatus>(['new', 'replied', 'resolved']);
const VALID_QUERY_ID = /^[A-Za-z0-9_-]{4,80}$/;

export function isValidContactQueryStatus(value: unknown): value is ContactQueryStatus {
  return typeof value === 'string' && VALID_STATUSES.has(value as ContactQueryStatus);
}

export function isValidContactQueryId(value: string): boolean {
  return VALID_QUERY_ID.test(value);
}

export function parseAdminContactQueriesQuery(
  raw: Record<string, unknown>
): ParsedAdminContactQueriesQuery {
  const q = typeof raw.q === 'string' ? raw.q.trim().slice(0, 120) : '';
  const statusRaw = typeof raw.status === 'string' ? raw.status.trim().toLowerCase() : 'all';
  const statusFilter: AdminContactQueryStatusFilter = isValidContactQueryStatus(statusRaw)
    ? statusRaw
    : 'all';
  const parsedPage = Number.parseInt(String(raw.page ?? '1'), 10);
  const page = Number.isFinite(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
  const parsedSize = Number.parseInt(String(raw.pageSize ?? '25'), 10);
  const pageSize: 25 | 50 = parsedSize === 50 ? 50 : 25;

  return { q, statusFilter, page, pageSize };
}

function toListItem(q: DurableContactQuery): AdminContactQueryItem {
  return {
    id: q.id,
    fullName: q.fullName,
    email: q.email,
    subject: q.subject,
    message: q.message,
    status: q.status,
    userId: q.userId ?? null,
    createdAt: q.createdAt,
    updatedAt: q.updatedAt,
  };
}

export function queryAdminContactQueriesPage(
  store: DurableStore,
  query: ParsedAdminContactQueriesQuery,
  now = Date.now()
): AdminContactQueriesListResponse {
  const allQueries = Object.values(store.getState().contactQueries || {});
  const summary = {
    all: allQueries.length,
    newCount: 0,
    replied: 0,
    resolved: 0,
  };

  for (const item of allQueries) {
    if (item.status === 'replied') summary.replied += 1;
    else if (item.status === 'resolved') summary.resolved += 1;
    else summary.newCount += 1;
  }

  const needle = query.q.toLowerCase();
  const matched = allQueries
    .filter((item) => {
      if (query.statusFilter !== 'all' && item.status !== query.statusFilter) {
        return false;
      }
      if (!needle) return true;
      return (
        item.fullName.toLowerCase().includes(needle) ||
        item.email.toLowerCase().includes(needle) ||
        item.subject.toLowerCase().includes(needle) ||
        item.message.toLowerCase().includes(needle) ||
        item.id.toLowerCase().includes(needle)
      );
    })
    .sort((a, b) => b.createdAt - a.createdAt || b.id.localeCompare(a.id));

  const totalMatching = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalMatching / query.pageSize));
  const safePage = Math.min(query.page, totalPages);
  const start = (safePage - 1) * query.pageSize;
  const items = matched.slice(start, start + query.pageSize).map(toListItem);

  return {
    success: true,
    summary,
    totalMatching,
    page: safePage,
    pageSize: query.pageSize,
    totalPages,
    items,
    generatedAt: now,
  };
}

export async function updateAdminContactQueryStatus(params: {
  store: DurableStore;
  queryId: string;
  status: ContactQueryStatus;
  now?: number;
}): Promise<AdminContactQueryItem | null> {
  const now = params.now ?? Date.now();
  let updated: DurableContactQuery | null = null;

  await params.store.withLock(
    'contact_queries',
    () => {
      const existing = params.store.getState().contactQueries?.[params.queryId];
      if (!existing) return;
      existing.status = params.status;
      existing.updatedAt = now;
      updated = existing;
    },
    { persist: () => updated !== null }
  );

  return updated ? toListItem(updated) : null;
}
