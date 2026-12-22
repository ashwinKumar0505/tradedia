import React from 'react';
import { ChevronLeft, ChevronRight, Clock, Mail, User } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { AppLink } from '../../../lib/navigation';
import type { AdminContactQueryItem, ContactQueryStatus } from '../types';
import { formatIstDateTime } from '../utils/adminFormatters';

interface ContactQueriesListProps {
  items: AdminContactQueryItem[];
  page: number;
  pageSize: number;
  totalPages: number;
  totalMatching: number;
  loading: boolean;
  updatingId: string | null;
  onStatusChange: (queryId: string, status: ContactQueryStatus) => void;
  onPageChange: (nextPage: number) => void;
}

function getQueryStatusBadgeClass(status: ContactQueryStatus): string {
  switch (status) {
    case 'new':
      return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35';
    case 'replied':
      return 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/35';
    case 'resolved':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35';
  }
}

function formatQueryStatusLabel(status: ContactQueryStatus): string {
  if (status === 'replied') return 'Replied';
  if (status === 'resolved') return 'Resolved';
  return 'New';
}

export const ContactQueriesList: React.FC<ContactQueriesListProps> = ({
  items,
  page,
  pageSize,
  totalPages,
  totalMatching,
  loading,
  updatingId,
  onStatusChange,
  onPageChange,
}) => {
  const startRow = totalMatching === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRow = Math.min(totalMatching, page * pageSize);

  return (
    <Card className="overflow-hidden">
      <div className="divide-y divide-emerald-900/10 dark:divide-[#1E352B]">
        {items.map((item) => {
          const isUpdating = updatingId === item.id;
          const replyHref = `mailto:${encodeURIComponent(item.email)}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`;

          return (
            <article key={item.id} className="p-4 sm:p-5 space-y-3 hover:bg-[#FAFDFB] dark:hover:bg-[#13201A]/70 transition-colors">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-[#15241D] dark:text-white break-words">
                      {item.subject}
                    </h3>
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold ${getQueryStatusBadgeClass(item.status)}`}
                    >
                      {formatQueryStatusLabel(item.status)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5B7066] dark:text-[#9AB0A5]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#15241D] dark:text-[#E2E8F0]">
                      <User className="h-3.5 w-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
                      <span>{item.fullName}</span>
                    </span>
                    <a
                      href={replyHref}
                      className="inline-flex items-center gap-1.5 hover:text-[#00B386] dark:hover:text-[#00D09C] break-all"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.email}</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{formatIstDateTime(item.createdAt)}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={replyHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-900/15 px-2.5 py-1.5 text-xs font-semibold text-[#15241D] hover:border-[#00B386] hover:text-[#008F6B] dark:border-[#1E352B] dark:text-slate-200 dark:hover:border-[#00D09C] dark:hover:text-[#00D09C] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reply</span>
                  </a>

                  <label className="sr-only" htmlFor={`status-${item.id}`}>
                    Status for {item.subject}
                  </label>
                  <select
                    id={`status-${item.id}`}
                    value={item.status}
                    disabled={isUpdating}
                    onChange={(e) => onStatusChange(item.id, e.target.value as ContactQueryStatus)}
                    className="h-8 rounded-lg border border-emerald-900/15 bg-white px-2.5 text-xs font-semibold text-[#15241D] dark:border-[#1E352B] dark:bg-[#111C17] dark:text-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-500 disabled:opacity-50 cursor-pointer"
                  >
                    <option value="new">New</option>
                    <option value="replied">Replied</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>

              <p className="rounded-xl border border-emerald-900/8 dark:border-[#1E352B] bg-[#F7FAF8] dark:bg-[#0D1713] px-3.5 py-3 text-sm leading-relaxed text-[#2C4036] dark:text-[#D1DFD8] whitespace-pre-wrap break-words">
                {item.message}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B8076] dark:text-[#7E968A]">
                <span className="font-mono">Ref: {item.id}</span>
                {item.userId && (
                  <AppLink
                    href={`/admin/users/${encodeURIComponent(item.userId)}`}
                    className="font-semibold text-[#008F6B] dark:text-[#00D09C] hover:underline"
                  >
                    View linked account ({item.userId})
                  </AppLink>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-emerald-900/10 px-4 py-3 text-xs text-[#5B7066] dark:border-[#1E352B] dark:text-[#9AB0A5]">
        <span>
          Showing <strong>{startRow}</strong>–<strong>{endRow}</strong> of{' '}
          <strong>{totalMatching.toLocaleString('en-IN')}</strong> matching quer
          {totalMatching === 1 ? 'y' : 'ies'}
        </span>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={loading || page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="cursor-pointer gap-1"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev</span>
          </Button>
          <span className="font-mono text-xs">
            Page {page} / {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={loading || page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="cursor-pointer gap-1"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Card>
  );
};
