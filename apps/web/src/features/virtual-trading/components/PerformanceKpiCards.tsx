import { Award, ReceiptText, Scale, TrendingUp } from 'lucide-react';
import React from 'react';
import { formatINR } from '../../../utils/orderEngine';
import type { PerformanceMetrics } from '../utils/performanceAnalytics';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';

interface PerformanceKpiCardsProps {
  metrics: PerformanceMetrics;
  unrealizedPnl: number | null;
}

export const PerformanceKpiCards: React.FC<PerformanceKpiCardsProps> = ({
  metrics,
  unrealizedPnl,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* 1. Net Realized P&L */}
      <div className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
          <span>Net Realized P&amp;L</span>
          <TrendingUp className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
        </div>
        <div className={`mt-2.5 text-2xl font-extrabold font-mono tabular-nums ${pnlTone(metrics.netRealizedPnl)}`}>
          {signedINR(metrics.netRealizedPnl)}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400">
          <span>Gross: <strong className="font-mono text-gray-700 dark:text-gray-200">{signedINR(metrics.grossRealizedPnl)}</strong></span>
          {unrealizedPnl !== null && (
            <span>Open: <strong className={`font-mono ${pnlTone(unrealizedPnl)}`}>{signedINR(unrealizedPnl)}</strong></span>
          )}
        </div>
      </div>

      {/* 2. Win Rate */}
      <div className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
          <span>Win Rate</span>
          <Award className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
        </div>
        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold font-mono tabular-nums text-gray-900 dark:text-white">
            {metrics.winRatePct.toFixed(1)}%
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ({metrics.totalTrades} {metrics.totalTrades === 1 ? 'trade' : 'trades'})
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full rounded-full bg-rose-500/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-[#00B386]"
            style={{ width: `${Math.min(100, Math.max(0, metrics.winRatePct))}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
          <span className="text-[#008F75] dark:text-[#00D09C] font-semibold">
            {metrics.winningTrades} Profit
          </span>
          <span className="text-[#EB5B5B] font-semibold">
            {metrics.losingTrades} Loss
          </span>
        </div>
      </div>

      {/* 3. Profit Factor & Avg Trade */}
      <div className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
          <span>Profit Factor</span>
          <Scale className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
        </div>
        <div className="mt-2.5 text-2xl font-extrabold font-mono tabular-nums text-gray-900 dark:text-white">
          {metrics.profitFactor !== null
            ? `${metrics.profitFactor.toFixed(2)}x`
            : metrics.winningTrades > 0
              ? '∞'
              : '—'}
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
          <span>
            Avg Win:{' '}
            <strong className="font-mono text-[#008F75] dark:text-[#00D09C]">
              {metrics.winningTrades > 0 ? signedINR(metrics.avgWin) : '—'}
            </strong>
          </span>
          <span>
            Avg Loss:{' '}
            <strong className="font-mono text-[#EB5B5B]">
              {metrics.losingTrades > 0 ? signedINR(metrics.avgLoss) : '—'}
            </strong>
          </span>
        </div>
      </div>

      {/* 4. Charges & Active Days */}
      <div className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-500 dark:text-gray-400">
          <span>Total Charges &amp; Taxes</span>
          <ReceiptText className="w-4 h-4 text-amber-500" aria-hidden="true" />
        </div>
        <div className="mt-2.5 text-2xl font-extrabold font-mono tabular-nums text-gray-900 dark:text-white">
          {formatINR(metrics.closedTradeCharges)}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400">
          {metrics.openPositionCharges > 0.01 ? (
            <span>
              +{formatINR(metrics.openPositionCharges)} on open legs
            </span>
          ) : (
            <span>
              Green days: <strong className="text-[#008F75] dark:text-[#00D09C]">{metrics.profitableDays}</strong>
            </span>
          )}
          <span>
            Red days: <strong className="text-[#EB5B5B]">{metrics.lossDays}</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
