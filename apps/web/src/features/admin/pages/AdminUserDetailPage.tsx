import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Card } from '../../../components/ui/card';
import { AppLink } from '../../../lib/navigation';
import {
  AdminErrorCard,
  AdminPageHeader,
  AdminSkeletonGrid,
} from '../components/AdminStatusStates';
import { UserBillingHistoryCard } from '../components/UserBillingHistoryCard';
import { UserPaperTradingCard } from '../components/UserPaperTradingCard';
import { fetchAdminUserDetail } from '../services/adminApi';
import type { AdminUserDetailResponse } from '../types';
import {
  formatIstDateTime,
  formatPackageLabel,
  formatStatusLabel,
  formatTrialStatusLabel,
  getPackageBadgeClass,
  getSubscriptionStatusBadgeClass,
  getTrialStatusBadgeClass,
} from '../utils/adminFormatters';

const DetailRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-2 border-b border-emerald-900/10 last:border-b-0 dark:border-[#1E352B]">
    <dt className="text-xs font-medium text-[#5B7066] dark:text-[#9AB0A5]">{label}</dt>
    <dd className="text-xs font-semibold text-[#15241D] dark:text-white sm:text-right">{value}</dd>
  </div>
);

interface AdminUserDetailPageProps {
  userId: string;
}

export const AdminUserDetailPage: React.FC<AdminUserDetailPageProps> = ({ userId }) => {
  const [data, setData] = useState<AdminUserDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchAdminUserDetail(userId, signal);
        if (!signal?.aborted) setData(res);
      } catch (err) {
        if (signal?.aborted) return;
        setError(err instanceof Error ? err.message : 'Unable to load user details.');
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [userId]
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadDetail(controller.signal);
    return () => controller.abort();
  }, [loadDetail]);

  return (
    <div className="space-y-5">
      <div>
        <AppLink
          href="/admin/users"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008F6B] hover:underline dark:text-[#00D09C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Users</span>
        </AppLink>
      </div>

      <AdminPageHeader
        title={data?.account.name || 'User Details'}
        description={data?.account.email || `Canonical account ${userId}`}
        lastRefreshedAt={data?.generatedAt ?? null}
        loading={loading}
        onRefresh={() => void loadDetail()}
      />

      {error && <AdminErrorCard message={error} onRetry={() => void loadDetail()} />}

      {loading && !data ? (
        <AdminSkeletonGrid count={3} />
      ) : data ? (
        <>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card className="p-5">
              <h2 className="text-sm font-bold text-[#15241D] dark:text-white mb-2">
                Account Information
              </h2>
              <dl>
                <DetailRow label="Name" value={data.account.name} />
                <DetailRow label="Email" value={data.account.email} />
                <DetailRow
                  label="Canonical Account ID"
                  value={<span className="font-mono text-[11px]">{data.account.uid}</span>}
                />
                <DetailRow label="Registration Date" value={formatIstDateTime(data.account.createdAt)} />
                <DetailRow
                  label="Last Active Date"
                  value={formatIstDateTime(data.account.lastActiveAt, 'Not tracked')}
                />
                <DetailRow
                  label="Authentication Provider"
                  value={data.account.authProvider === 'google' ? 'Google' : 'Email'}
                />
                <DetailRow
                  label="Email Verification"
                  value={
                    data.account.emailVerified === true
                      ? 'Verified'
                      : data.account.emailVerified === false
                        ? 'Unverified'
                        : 'Unknown'
                  }
                />
                <DetailRow
                  label="Firebase Last Sign-In"
                  value={
                    data.account.firebaseMatchStatus === 'matched'
                      ? formatIstDateTime(data.account.firebaseLastSignInAt, 'Unknown')
                      : 'Unknown'
                  }
                />
              </dl>
            </Card>

            <Card className="p-5">
              <h2 className="text-sm font-bold text-[#15241D] dark:text-white mb-2">
                Subscription Information
              </h2>
              <dl>
                <DetailRow
                  label="Effective Package"
                  value={
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-bold ${getPackageBadgeClass(data.subscription.effectivePackage)}`}
                    >
                      {formatPackageLabel(data.subscription.effectivePackage)}
                    </span>
                  }
                />
                <DetailRow
                  label="Subscription Status"
                  value={
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getSubscriptionStatusBadgeClass(data.subscription.subscriptionStatus)}`}
                    >
                      {formatStatusLabel(data.subscription.subscriptionStatus)}
                    </span>
                  }
                />
                <DetailRow
                  label="Billing Cycle"
                  value={<span className="capitalize">{data.subscription.billingCycle}</span>}
                />
                <DetailRow
                  label="Expiry Date"
                  value={
                    data.subscription.expiresAt
                      ? formatIstDateTime(data.subscription.expiresAt)
                      : 'Not applicable'
                  }
                />
                <DetailRow
                  label="Auto-Renewal"
                  value={data.subscription.autoRenew ? 'Enabled' : 'Disabled'}
                />
                <DetailRow
                  label="7-Day Trial Status"
                  value={
                    data.subscription.trialStatus !== 'none' ? (
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getTrialStatusBadgeClass(data.subscription.trialStatus)}`}
                      >
                        {formatTrialStatusLabel(data.subscription.trialStatus)}
                      </span>
                    ) : (
                      'Not used'
                    )
                  }
                />
                {data.subscription.trialStartedAt && (
                  <DetailRow
                    label="Trial Window"
                    value={`${formatIstDateTime(data.subscription.trialStartedAt)} → ${formatIstDateTime(data.subscription.trialEndsAt)}`}
                  />
                )}
                {data.subscription.trialConvertedAt && (
                  <DetailRow
                    label="Trial Converted At"
                    value={formatIstDateTime(data.subscription.trialConvertedAt)}
                  />
                )}
                {data.subscription.trialPortfolioResetPending && (
                  <DetailRow
                    label="Post-Trial Portfolio Reset"
                    value={<span className="text-amber-600 dark:text-amber-300">Pending user action (₹50L → ₹1L)</span>}
                  />
                )}
              </dl>
            </Card>
          </div>

          <UserPaperTradingCard paperTrading={data.paperTrading} />

          <UserBillingHistoryCard
            billingHistory={data.subscription.billingHistory}
            sourceOfTruthNote={data.subscription.sourceOfTruthNote}
          />
        </>
      ) : null}
    </div>
  );
};

export default AdminUserDetailPage;
