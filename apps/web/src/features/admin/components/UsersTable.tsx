import React from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { AppLink } from '../../../lib/navigation';
import type { AdminUsersListItem } from '../types';
import {
  formatIstDate,
  formatPackageLabel,
  formatStatusLabel,
  formatTrialStatusLabel,
  getPackageBadgeClass,
  getSubscriptionStatusBadgeClass,
  getTrialStatusBadgeClass,
} from '../utils/adminFormatters';

interface UsersTableProps {
  items: AdminUsersListItem[];
  page: number;
  pageSize: number;
  totalPages: number;
  totalMatching: number;
  loading: boolean;
  onPageChange: (nextPage: number) => void;
}

export const UsersTable: React.FC<UsersTableProps> = ({
  items,
  page,
  pageSize,
  totalPages,
  totalMatching,
  loading,
  onPageChange,
}) => {
  const startRow = totalMatching === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRow = Math.min(totalMatching, page * pageSize);

  return (
    <Card className="overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-emerald-900/10 bg-[#F7FAF8] text-[11px] font-bold uppercase tracking-wider text-[#5B7066] dark:border-[#1E352B] dark:bg-[#111D18] dark:text-[#9AB0A5]">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Current Package</th>
              <th className="px-4 py-3">Subscription Status</th>
              <th className="px-4 py-3">Registered (IST)</th>
              <th className="px-4 py-3">Last Active (IST)</th>
              <th className="px-4 py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-900/10 text-sm dark:divide-[#1E352B]">
            {items.map((u) => (
              <tr
                key={u.uid}
                className="hover:bg-[#F7FAF8] dark:hover:bg-[#13201A] transition-colors"
              >
                <td className="px-4 py-3 font-semibold text-[#15241D] dark:text-white max-w-[180px] truncate">
                  {u.name}
                </td>
                <td className="px-4 py-3 text-xs text-[#4C6358] dark:text-[#9AB0A5] max-w-[230px] truncate">
                  {u.email}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold ${getPackageBadgeClass(u.effectivePackage)}`}
                    >
                      {formatPackageLabel(u.effectivePackage)}
                    </span>
                    {u.trialStatus !== 'none' && (
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${getTrialStatusBadgeClass(u.trialStatus)}`}
                      >
                        {formatTrialStatusLabel(u.trialStatus)}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getSubscriptionStatusBadgeClass(u.subscriptionStatus)}`}
                  >
                    {formatStatusLabel(u.subscriptionStatus)}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-[#4C6358] dark:text-[#9AB0A5] whitespace-nowrap">
                  {formatIstDate(u.createdAt)}
                </td>
                <td className="px-4 py-3 text-xs text-[#4C6358] dark:text-[#9AB0A5] whitespace-nowrap">
                  {formatIstDate(u.lastActiveAt, 'Not tracked')}
                </td>
                <td className="px-4 py-3 text-right">
                  <AppLink
                    href={`/admin/users/${encodeURIComponent(u.uid)}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-900/15 px-2.5 py-1 text-xs font-semibold text-[#15241D] hover:border-[#00B386] hover:text-[#008F6B] dark:border-[#1E352B] dark:text-slate-200 dark:hover:border-[#00D09C] dark:hover:text-[#00D09C]"
                  >
                    <span>View</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </AppLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-emerald-900/10 dark:divide-[#1E352B]">
        {items.map((u) => (
          <div key={u.uid} className="p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-bold text-sm text-[#15241D] dark:text-white truncate">{u.name}</p>
                <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] truncate">{u.email}</p>
              </div>
              <AppLink
                href={`/admin/users/${encodeURIComponent(u.uid)}`}
                className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-emerald-900/15 px-2.5 py-1 text-xs font-semibold text-[#15241D] dark:border-[#1E352B] dark:text-slate-200"
              >
                <span>View</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </AppLink>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold ${getPackageBadgeClass(u.effectivePackage)}`}>
                {formatPackageLabel(u.effectivePackage)}
              </span>
              {u.trialStatus !== 'none' && (
                <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${getTrialStatusBadgeClass(u.trialStatus)}`}>
                  {formatTrialStatusLabel(u.trialStatus)}
                </span>
              )}
              <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getSubscriptionStatusBadgeClass(u.subscriptionStatus)}`}>
                {formatStatusLabel(u.subscriptionStatus)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#5B7066] dark:text-[#9AB0A5]">
              <span>Reg: {formatIstDate(u.createdAt)}</span>
              <span>Active: {formatIstDate(u.lastActiveAt, 'Not tracked')}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-emerald-900/10 px-4 py-3 text-xs text-[#5B7066] dark:border-[#1E352B] dark:text-[#9AB0A5]">
        <span>
          Showing <strong>{startRow}</strong>–<strong>{endRow}</strong> of{' '}
          <strong>{totalMatching.toLocaleString('en-IN')}</strong> matching user
          {totalMatching === 1 ? '' : 's'}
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
