import { BarChart3 } from 'lucide-react';
import React from 'react';
import type { PerformanceProductFilter, PerformanceTimeframe } from '../utils/performanceAnalytics';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';

interface ReportsEmptyStateProps {
  timeframe: PerformanceTimeframe;
  productFilter: PerformanceProductFilter;
  openPositionsCount: number;
  unrealizedPnl: number;
  onResetFilters: () => void;
  onPrimaryAction: () => void;
}

export const ReportsEmptyState: React.FC<ReportsEmptyStateProps> = ({
  timeframe,
  productFilter,
  openPositionsCount,
  unrealizedPnl,
  onResetFilters,
  onPrimaryAction,
}) => {
  const isFiltered = timeframe !== 'ALL' || productFilter !== 'ALL';
  return (
    <section className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-10 sm:p-14 text-center space-y-4">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-[#00B386] dark:text-[#00D09C]">
        <BarChart3 className="w-7 h-7" aria-hidden="true" />
      </div>
      <div className="space-y-1.5 max-w-md mx-auto">
        <h2 className="text-lg font-extrabold text-gray-900 dark:text-white">
          No realized P&amp;L in this period yet
        </h2>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          {!isFiltered
            ? 'Once you sell a delivery holding or square off an intraday position, your realized profits & losses, green/red performance chart, and trade log will appear here.'
            : 'No closed paper trades match the selected timeframe and segment. Try switching to All Time or All Segments.'}
        </p>
        {openPositionsCount > 0 && (
          <p className="text-xs pt-2 text-gray-600 dark:text-gray-300">
            You currently have <strong>{openPositionsCount}</strong> open{' '}
            {openPositionsCount === 1 ? 'position' : 'positions'} with unrealized P&amp;L{' '}
            <strong className={`font-mono ${pnlTone(unrealizedPnl)}`}>
              {signedINR(unrealizedPnl)}
            </strong>
            .
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        {isFiltered && (
          <button
            type="button"
            onClick={onResetFilters}
            className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-[#2C3340] text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-[#00B386] cursor-pointer"
          >
            Show All Time
          </button>
        )}
        <button
          type="button"
          onClick={onPrimaryAction}
          className="px-5 py-2.5 bg-[#00B386] hover:bg-[#009A73] dark:bg-[#00D09C] dark:text-[#04261C] text-white text-xs font-extrabold rounded-xl transition-colors shadow-xs cursor-pointer"
        >
          {openPositionsCount > 0 ? 'View Open Holdings & Positions' : 'Explore Market & Trade'}
        </button>
      </div>
    </section>
  );
};
