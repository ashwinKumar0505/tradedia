import React, { useCallback, useEffect, useState } from 'react';
import { Card } from '../../../components/ui/card';
import { AdminMetricCard } from '../components/AdminMetricCard';
import {
  AdminErrorCard,
  AdminPageHeader,
  AdminSkeletonGrid,
} from '../components/AdminStatusStates';
import { RegistrationTrendChart } from '../components/RegistrationTrendChart';
import { SubscriptionDistributionCard } from '../components/SubscriptionDistributionCard';
import { fetchAdminDashboard } from '../services/adminApi';
import type { AdminDashboardRange, AdminDashboardResponse } from '../types';

const RANGE_OPTIONS: Array<{ value: AdminDashboardRange; label: string }> = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
];

export const AdminDashboardPage: React.FC = () => {
  const [range, setRange] = useState<AdminDashboardRange>('30d');
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchAdminDashboard(range, signal);
        if (!signal?.aborted) setData(res);
      } catch (err) {
        if (signal?.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load dashboard metrics.');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [range]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadDashboard(controller.signal);
    return () => controller.abort();
  }, [loadDashboard]);

  const rangeControls = (
    <div
      role="group"
      aria-label="Reporting window"
      className="inline-flex rounded-xl border border-emerald-900/15 bg-white p-0.5 dark:border-[#1E352B] dark:bg-[#111C17]"
    >
      {RANGE_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => setRange(opt.value)}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            range === opt.value
              ? 'bg-[#00B386] text-white dark:bg-[#00D09C] dark:text-[#04261C]'
              : 'text-[#5B7066] hover:text-[#15241D] dark:text-[#9AB0A5] dark:hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Business Overview"
        description="Canonical user growth, effective subscriptions, and paper trading engagement (IST)."
        lastRefreshedAt={data?.generatedAt ?? null}
        loading={loading}
        onRefresh={() => void loadDashboard()}
        actions={rangeControls}
      />

      {error && <AdminErrorCard message={error} onRetry={() => void loadDashboard()} />}

      {loading && !data ? (
        <AdminSkeletonGrid count={8} />
      ) : data ? (
        <>
          {/* User Growth */}
          <section aria-labelledby="section-growth" className="space-y-3">
            <h2 id="section-growth" className="text-sm font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
              User Growth
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <AdminMetricCard label="Total Registered Users" value={data.userGrowth.totalUsers} sublabel="Canonical Tradedia accounts" href="/admin/users" />
              <AdminMetricCard label="New Registrations (Today)" value={data.userGrowth.newToday} sublabel="IST calendar day" href="/admin/users?registeredRange=today" accent="emerald" />
              <AdminMetricCard label="New Registrations (7d)" value={data.userGrowth.newLast7d} sublabel="Last 7 IST days" href="/admin/users?registeredRange=7d" />
              <AdminMetricCard label="New Registrations (30d)" value={data.userGrowth.newLast30d} sublabel="Last 30 IST days" href="/admin/users?registeredRange=30d" />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <AdminMetricCard label="Active Today" value={data.userGrowth.activeToday} sublabel="Recorded IST daily activity" href="/admin/users?activeRange=today" accent="emerald" />
              <AdminMetricCard label="Active Last 7 Days" value={data.userGrowth.activeLast7d} sublabel="Recorded activity within 7d" href="/admin/users?activeRange=7d" />
              <AdminMetricCard label="Active Last 30 Days" value={data.userGrowth.activeLast30d} sublabel="Recorded activity within 30d" href="/admin/users?activeRange=30d" />
            </div>
            <p className="text-xs text-[#6B8076] dark:text-[#869E92]">{data.userGrowth.activityTrackingNote}</p>
          </section>

          {/* Charts Row */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <RegistrationTrendChart
              data={data.userGrowth.dailyRegistrations}
              rangeLabel={range === '30d' ? 'Last 30 IST days' : 'Last 7 IST days'}
            />
            <SubscriptionDistributionCard subscriptions={data.subscriptions} />
          </section>

          {/* Subscription Overview */}
          <section aria-labelledby="section-subs" className="space-y-3">
            <h2 id="section-subs" className="text-sm font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
              Subscription &amp; 7-Day Trial Overview
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              <AdminMetricCard label="Free Users" value={data.subscriptions.freeUsers} href="/admin/users?package=free" />
              <AdminMetricCard label="Beginner Users" value={data.subscriptions.beginnerUsers} href="/admin/users?package=beginner" accent="emerald" />
              <AdminMetricCard
                label="Active 7-Day Trials"
                value={data.subscriptions.trialUsers}
                sublabel={`${data.subscriptions.totalTrialStarts} total trial starts`}
                href="/admin/users?trialFilter=active_trial"
                accent="violet"
              />
              <AdminMetricCard
                label="Advanced (Paid)"
                value={data.subscriptions.paidAdvancedUsers}
                sublabel={`${data.subscriptions.advancedUsers} incl. active trials`}
                href="/admin/users?package=advanced"
                accent="amber"
              />
              <AdminMetricCard
                label="Trial Conversions"
                value={data.subscriptions.trialConvertedUsers}
                sublabel={
                  data.subscriptions.totalTrialStarts > 0
                    ? `${Math.round((data.subscriptions.trialConvertedUsers / data.subscriptions.totalTrialStarts) * 100)}% of ${data.subscriptions.totalTrialStarts} trials`
                    : 'No trials yet'
                }
                href="/admin/users?trialFilter=converted"
                accent="emerald"
              />
              <AdminMetricCard label="Expired Subscriptions" value={data.subscriptions.expiredSubscriptions} href="/admin/users?status=expired" />
            </div>
          </section>

          {/* Paper Trading Engagement */}
          <section aria-labelledby="section-trading" className="space-y-3">
            <h2 id="section-trading" className="text-sm font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
              Paper Trading Engagement
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <AdminMetricCard label="Users With First Paper Trade" value={data.paperTrading.usersWithFirstPaperTrade} sublabel="Recorded committed executions" href="/admin/users?tradingFilter=with_first_trade" accent="emerald" />
              <AdminMetricCard label="Traded in Last 7 Days" value={data.paperTrading.tradedLast7d} sublabel="Distinct accounts" href="/admin/users?tradingFilter=traded_7d" />
              <AdminMetricCard label="Traded in Last 30 Days" value={data.paperTrading.tradedLast30d} sublabel="Distinct accounts" href="/admin/users?tradingFilter=traded_30d" />
              <AdminMetricCard
                label="Paper Trading Activation Rate"
                value={data.paperTrading.activationRatePct !== null ? `${data.paperTrading.activationRatePct}%` : 'Not tracked yet'}
                sublabel={
                  data.paperTrading.activationCohortSize > 0
                    ? `${data.paperTrading.activationCohortActivated} of ${data.paperTrading.activationCohortSize} tracked-cohort users`
                    : 'Awaiting tracked-cohort signups'
                }
              />
            </div>
            <Card className="p-3.5 text-xs text-[#5B7066] dark:text-[#9AB0A5] space-y-1">
              <p>{data.paperTrading.trackingCoverageNote}</p>
              <p>
                Virtual paper wallet balances and simulated profits are excluded from financial reporting.
                Revenue and MRR remain deferred until full Razorpay reconciliation.
              </p>
            </Card>
          </section>
        </>
      ) : null}
    </div>
  );
};

export default AdminDashboardPage;
