import React, { useCallback, useEffect, useState } from 'react';
import { Card } from '../../../components/ui/card';
import {
  AdminErrorCard,
  AdminPageHeader,
  AdminSkeletonGrid,
} from '../components/AdminStatusStates';
import { ScannerHealthCard } from '../components/ScannerHealthCard';
import { fetchAdminOperations } from '../services/adminApi';
import type { AdminOperationsResponse } from '../types';
import { formatStatusLabel, formatUptime } from '../utils/adminFormatters';

function getPillClass(ok: boolean | null): string {
  if (ok === true) return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
  if (ok === false) return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
  return 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300/60 dark:border-slate-700';
}

const ServiceCard: React.FC<{
  title: string;
  badgeText: string;
  badgeOk: boolean | null;
  details: string[];
}> = ({ title, badgeText, badgeOk, details }) => (
  <Card className="p-4 space-y-2">
    <div className="flex items-start justify-between gap-2">
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
        {title}
      </h3>
      <span
        className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${getPillClass(badgeOk)}`}
      >
        {badgeText}
      </span>
    </div>
    <div className="space-y-1 text-xs text-[#15241D] dark:text-slate-200">
      {details.map((line, i) => (
        <p key={i} className={i === 0 ? 'font-semibold' : 'text-[11px] text-[#5B7066] dark:text-[#9AB0A5]'}>
          {line}
        </p>
      ))}
    </div>
  </Card>
);

export const AdminOperationsPage: React.FC = () => {
  const [data, setData] = useState<AdminOperationsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOperations = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminOperations(signal);
      if (!signal?.aborted) setData(res);
    } catch (err) {
      if (signal?.aborted) return;
      setError(err instanceof Error ? err.message : 'Unable to load operational health.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadOperations(controller.signal);
    return () => controller.abort();
  }, [loadOperations]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="System Operations"
        description="On-demand read-only health for web, analytics, storage, scheduler, and NSE scanners."
        lastRefreshedAt={data?.generatedAt ?? null}
        loading={loading}
        onRefresh={() => void loadOperations()}
      />

      {error && <AdminErrorCard message={error} onRetry={() => void loadOperations()} />}

      {loading && !data ? (
        <AdminSkeletonGrid count={6} />
      ) : data ? (
        <>
          <section aria-labelledby="ops-services" className="space-y-3">
            <h2
              id="ops-services"
              className="text-sm font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]"
            >
              Service Status
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <ServiceCard
                title="Express Web Service"
                badgeText="Healthy"
                badgeOk={true}
                details={[
                  `${data.webService.environment} · Storage: ${data.webService.storageMode}`,
                  `Uptime: ${formatUptime(data.webService.uptimeSeconds)} · RSS: ${data.webService.memory.rssMb} MB`,
                ]}
              />
              <ServiceCard
                title="FastAPI Analytics"
                badgeText={formatStatusLabel(data.analyticsService.status)}
                badgeOk={data.analyticsService.status === 'ok'}
                details={[
                  data.analyticsService.status === 'ok'
                    ? `v${data.analyticsService.version || '—'} · Provider: ${data.analyticsService.provider || '—'}`
                    : data.analyticsService.error || 'Analytics backend unreachable',
                  data.analyticsService.memoryRssMb !== null
                    ? `Process RSS: ${data.analyticsService.memoryRssMb} MB`
                    : 'No live telemetry available',
                ]}
              />
              <ServiceCard
                title="Firestore Storage"
                badgeText={formatStatusLabel(data.firestore.status)}
                badgeOk={data.firestore.status === 'connected' ? true : data.firestore.status === 'error' ? false : null}
                details={[
                  data.firestore.latencyMs !== null
                    ? `Verified (${data.firestore.latencyMs} ms)`
                    : formatStatusLabel(data.firestore.status),
                  data.firestore.note,
                ]}
              />
              <ServiceCard
                title="Scanner Scheduler"
                badgeText={
                  data.scheduler.enabled === null
                    ? 'Unknown'
                    : data.scheduler.running
                      ? 'Active'
                      : data.scheduler.enabled
                        ? 'Enabled'
                        : 'Disabled'
                }
                badgeOk={data.scheduler.lastError ? false : data.scheduler.running}
                details={[
                  data.scheduler.lastAction
                    ? `Last action: ${formatStatusLabel(data.scheduler.lastAction)}`
                    : 'No tick recorded since boot',
                  data.scheduler.lastTickAtIst
                    ? `Last tick: ${data.scheduler.lastTickAtIst}`
                    : data.scheduler.lastError || 'Runs during market hours & EOD pre-warm only',
                ]}
              />
              <ServiceCard
                title="Market Data Provider"
                badgeText={data.marketDataProvider.stockAnalytics.providerId.toUpperCase()}
                badgeOk={data.marketDataProvider.stockAnalytics.authorized && data.marketDataProvider.paperTrading.authorized}
                details={[
                  `Analytics: ${data.marketDataProvider.stockAnalytics.providerId} (${data.marketDataProvider.stockAnalytics.authorized ? 'authorized' : 'blocked'})`,
                  `Paper Trading: ${data.marketDataProvider.paperTrading.providerId} (${data.marketDataProvider.paperTrading.authorized ? 'authorized' : 'blocked'})`,
                ]}
              />
              <ServiceCard
                title="NSE Market Session"
                badgeText={data.marketSession.isOpen ? 'Market Open' : 'Market Closed'}
                badgeOk={data.marketSession.isOpen ? true : null}
                details={[
                  `${formatStatusLabel(data.marketSession.sessionPhase)} · ${data.marketSession.dateKey}`,
                  data.marketSession.message,
                ]}
              />
            </div>
          </section>

          <section aria-labelledby="ops-scanners" className="space-y-3">
            <h2
              id="ops-scanners"
              className="text-sm font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]"
            >
              Scanners Health
            </h2>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <ScannerHealthCard
                title="Swing Trading Scanner"
                subtitle="Evaluated against last completed NSE daily trading session"
                scanner={data.swingScanner}
              />
              <ScannerHealthCard
                title="Intraday Trading Scanner"
                subtitle="Evaluated against live NSE market hours and 15-minute refresh cadence"
                scanner={data.intradayScanner}
              />
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
};

export default AdminOperationsPage;
