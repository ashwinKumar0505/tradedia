import React from 'react';
import { Card } from '../../../components/ui/card';
import type { AdminScannerHealth } from '../types';
import { formatStatusLabel } from '../utils/adminFormatters';

function getScannerBadgeClass(status: string): string {
  switch (status.toUpperCase()) {
    case 'HEALTHY':
    case 'OK':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    case 'MARKET_CLOSED':
    case 'PAUSED_CLOSED':
      return 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300/60 dark:border-slate-700';
    case 'STALE':
    case 'DEGRADED':
    case 'NO_DATA':
      return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
    default:
      return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30';
  }
}

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex items-start justify-between gap-3 py-2 border-b border-emerald-900/10 last:border-b-0 dark:border-[#1E352B] text-xs">
    <dt className="text-[#5B7066] dark:text-[#9AB0A5]">{label}</dt>
    <dd className="font-semibold text-[#15241D] dark:text-white text-right">{value}</dd>
  </div>
);

interface ScannerHealthCardProps {
  title: string;
  subtitle: string;
  scanner: AdminScannerHealth;
}

export const ScannerHealthCard: React.FC<ScannerHealthCardProps> = ({
  title,
  subtitle,
  scanner,
}) => {
  const coverageText =
    scanner.stocksAnalyzed !== null && scanner.stocksAttempted !== null
      ? `${scanner.stocksAnalyzed} / ${scanner.stocksAttempted}${scanner.coveragePct !== null ? ` (${scanner.coveragePct}%)` : ''}`
      : 'Unavailable';

  return (
    <Card className="p-5 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-[#15241D] dark:text-white">{title}</h2>
          <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5]">{subtitle}</p>
        </div>
        <span
          className={`shrink-0 inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getScannerBadgeClass(scanner.status)}`}
        >
          {formatStatusLabel(scanner.status)}
        </span>
      </div>

      <dl>
        <Row label="Data Freshness" value={formatStatusLabel(scanner.freshness)} />
        <Row
          label="Last Successful Usable Scan"
          value={scanner.lastSuccessfulScanAtIst || 'None recorded'}
        />
        <Row
          label="Data Session Date"
          value={scanner.lastSuccessfulSessionDate || 'Unavailable'}
        />
        <Row
          label="Latest Attempted Scan"
          value={
            scanner.latestAttemptedScanAtIst
              ? `${scanner.latestAttemptedScanAtIst}${scanner.latestAttemptStatus ? ` (${formatStatusLabel(scanner.latestAttemptStatus)})` : ''}`
              : 'None recorded'
          }
        />
        <Row label="Stock Coverage" value={coverageText} />
        <Row
          label="Matching Signals"
          value={
            scanner.signalsCount !== null
              ? `${scanner.signalsCount}${scanner.signalsCount === 0 && (scanner.stocksAnalyzed ?? 0) > 0 ? ' (valid empty result)' : ''}`
              : 'Unavailable'
          }
        />
      </dl>

      {scanner.latestError && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-50/70 p-3 text-xs text-rose-800 dark:bg-rose-950/30 dark:text-rose-200">
          <span className="font-bold">Latest Failure Reason: </span>
          <span>{scanner.latestError}</span>
        </div>
      )}
    </Card>
  );
};
