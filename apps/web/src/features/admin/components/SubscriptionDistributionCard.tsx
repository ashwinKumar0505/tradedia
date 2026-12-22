import React from 'react';
import { Card } from '../../../components/ui/card';
import { navigate } from '../../../lib/navigation';
import type { AdminDashboardResponse } from '../types';

interface SubscriptionDistributionCardProps {
  subscriptions: AdminDashboardResponse['subscriptions'];
}

export const SubscriptionDistributionCard: React.FC<SubscriptionDistributionCardProps> = ({
  subscriptions,
}) => {
  const paidAdvanced = subscriptions.paidAdvancedUsers ?? Math.max(0, subscriptions.advancedUsers - (subscriptions.trialUsers ?? 0));
  const trialUsers = subscriptions.trialUsers ?? 0;
  const total = Math.max(
    0,
    subscriptions.freeUsers + subscriptions.beginnerUsers + paidAdvanced + trialUsers
  );
  const pct = (n: number) => (total > 0 ? Math.round((n / total) * 1000) / 10 : 0);

  const rows = [
    {
      label: 'Free',
      count: subscriptions.freeUsers,
      percent: pct(subscriptions.freeUsers),
      barClass: 'bg-slate-400 dark:bg-slate-500',
      dotClass: 'bg-slate-400 dark:bg-slate-500',
      href: '/admin/users?package=free',
    },
    {
      label: 'Beginner',
      count: subscriptions.beginnerUsers,
      percent: pct(subscriptions.beginnerUsers),
      barClass: 'bg-[#00B386] dark:bg-[#00D09C]',
      dotClass: 'bg-[#00B386] dark:bg-[#00D09C]',
      href: '/admin/users?package=beginner',
    },
    {
      label: 'Advanced (7-Day Trial)',
      count: trialUsers,
      percent: pct(trialUsers),
      barClass: 'bg-violet-500 dark:bg-violet-400',
      dotClass: 'bg-violet-500 dark:bg-violet-400',
      href: '/admin/users?trialFilter=active_trial',
    },
    {
      label: 'Advanced (Paid)',
      count: paidAdvanced,
      percent: pct(paidAdvanced),
      barClass: 'bg-amber-500 dark:bg-amber-400',
      dotClass: 'bg-amber-500 dark:bg-amber-400',
      href: '/admin/users?package=advanced',
    },
  ];

  return (
    <Card className="p-5 flex flex-col justify-between">
      <div>
        <h2 className="text-sm font-bold text-[#15241D] dark:text-white">
          Effective Package Distribution
        </h2>
        <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5]">
          Resolved via authoritative entitlement rules (separate from billing status)
        </p>

        {/* Stacked distribution bar */}
        <div
          className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#1E2E26]"
          role="img"
          aria-label={`Free ${pct(subscriptions.freeUsers)}%, Beginner ${pct(subscriptions.beginnerUsers)}%, Advanced ${pct(subscriptions.advancedUsers)}%`}
        >
          {rows.map(
            (row) =>
              row.count > 0 && (
                <div
                  key={row.label}
                  className={row.barClass}
                  style={{ width: `${Math.max(2, row.percent)}%` }}
                  title={`${row.label}: ${row.count} (${row.percent}%)`}
                />
              )
          )}
        </div>

        <div className="mt-4 space-y-2">
          {rows.map((row) => (
            <button
              key={row.label}
              type="button"
              onClick={() => navigate(row.href)}
              className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2 font-semibold text-[#15241D] dark:text-white">
                <span className={`h-2.5 w-2.5 rounded-full ${row.dotClass}`} aria-hidden="true" />
                <span>{row.label}</span>
              </span>
              <span className="font-mono text-[#5B7066] dark:text-[#9AB0A5]">
                <strong className="text-[#15241D] dark:text-white">
                  {row.count.toLocaleString('en-IN')}
                </strong>{' '}
                ({row.percent}%)
              </span>
            </button>
          ))}
        </div>
      </div>

      {subscriptions.cancelledWithActiveAccess > 0 && (
        <p className="mt-3 rounded-lg bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-300">
          Includes {subscriptions.cancelledWithActiveAccess} cancelled subscription
          {subscriptions.cancelledWithActiveAccess === 1 ? '' : 's'} with active paid access until
          period end.
        </p>
      )}
    </Card>
  );
};
