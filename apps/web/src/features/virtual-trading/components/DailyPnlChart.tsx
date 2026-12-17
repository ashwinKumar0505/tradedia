import { BarChart3, TrendingUp } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { formatINR } from '../../../utils/orderEngine';
import type { ClosedTradeRecord, DailyPnlPoint } from '../utils/performanceAnalytics';
import { DailyPnlSvg, type ChartBarDatum } from './DailyPnlSvg';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';

export type PnlChartMode = 'daily' | 'trades' | 'cumulative';

interface DailyPnlChartProps {
  dailySeries: DailyPnlPoint[];
  closedTrades: ClosedTradeRecord[];
  selectedDateKey: string | null;
  onSelectDateKey: (dateKey: string | null) => void;
}

export const DailyPnlChart: React.FC<DailyPnlChartProps> = ({
  dailySeries,
  closedTrades,
  selectedDateKey,
  onSelectDateKey,
}) => {
  const defaultMode: PnlChartMode = dailySeries.length >= 2 ? 'daily' : 'trades';
  const [userMode, setUserMode] = useState<PnlChartMode | null>(null);
  const [showAllTradeBars, setShowAllTradeBars] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const mode = userMode ?? defaultMode;
  const TRADE_BAR_WINDOW = 30;
  const hasTradeWindowOverflow = mode === 'trades' && closedTrades.length > TRADE_BAR_WINDOW;

  const bars = useMemo<ChartBarDatum[]>(() => {
    if (mode === 'trades') {
      const sliced = showAllTradeBars ? closedTrades : closedTrades.slice(0, TRADE_BAR_WINDOW);
      return [...sliced]
        .reverse()
        .map((t, idx) => ({
          key: `${t.id}-${idx}`,
          label: t.symbol.slice(0, 8),
          title: `${t.symbol} · ${t.side === 'LONG' ? 'Long' : 'Short'} (${t.quantity} qty)`,
          subtitle: `${t.dateLabel} · ${t.timeLabel}`,
          netPnl: t.netPnl,
          grossPnl: t.grossPnl,
          charges: t.charges,
          dateKey: t.dateKey,
        }));
    }
    return dailySeries.map((d) => ({
      key: d.dateKey,
      label: d.shortLabel,
      title: `${d.dateLabel} · ${d.tradesCount} ${d.tradesCount === 1 ? 'trade' : 'trades'}`,
      subtitle: `${d.wins} profit · ${d.losses} loss`,
      netPnl: mode === 'cumulative' ? d.cumulativePnl : d.netPnl,
      grossPnl: d.grossPnl,
      charges: d.charges,
      dateKey: d.dateKey,
    }));
  }, [mode, dailySeries, closedTrades, showAllTradeBars]);

  const activeItem =
    hoverIdx !== null && bars[hoverIdx] ? bars[hoverIdx] : bars[bars.length - 1] ?? null;

  return (
    <section className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            {mode === 'cumulative' ? (
              <TrendingUp className="w-4.5 h-4.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            ) : (
              <BarChart3 className="w-4.5 h-4.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            )}
            <span>
              {mode === 'daily'
                ? 'Daily Realized P&L'
                : mode === 'trades'
                  ? 'Trade-by-Trade Returns'
                  : 'Cumulative Realized P&L'}
            </span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Green bars show positive returns; red bars show negative returns.{' '}
            {mode === 'daily' ? 'Click any day bar to filter past trades below.' : ''}
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 bg-gray-100 dark:bg-[#20242F] rounded-xl text-xs font-bold self-start sm:self-auto"
          role="tablist"
          aria-label="Chart view mode"
        >
          {(
            [
              { id: 'daily', label: 'Daily Bars' },
              { id: 'trades', label: 'Per Trade' },
              { id: 'cumulative', label: 'Cumulative' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => {
                setUserMode(tab.id);
                setHoverIdx(null);
              }}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                mode === tab.id
                  ? 'bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white shadow-xs'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 dark:bg-[#14171E] border border-gray-100 dark:border-[#242834] px-4 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-gray-900 dark:text-white">{activeItem.title}</span>
            <span className="text-gray-400">·</span>
            <span className="text-gray-500 dark:text-gray-400">{activeItem.subtitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
            <span>
              <span className="text-gray-500 mr-1.5">
                {mode === 'cumulative' ? 'Cumulative' : 'Net P&L'}
              </span>
              <strong className={pnlTone(activeItem.netPnl)}>{signedINR(activeItem.netPnl)}</strong>
            </span>
            {mode !== 'cumulative' && (
              <>
                <span className="hidden sm:inline text-gray-500">
                  Gross <strong className="text-gray-800 dark:text-gray-200">{signedINR(activeItem.grossPnl)}</strong>
                </span>
                <span className="hidden sm:inline text-gray-500">
                  Charges <strong className="text-gray-800 dark:text-gray-200">{formatINR(activeItem.charges)}</strong>
                </span>
              </>
            )}
          </div>
        </div>
      )}

      <DailyPnlSvg
        bars={bars}
        mode={mode}
        hoverIdx={hoverIdx}
        selectedDateKey={selectedDateKey}
        onHoverChange={setHoverIdx}
        onSelectDateKey={onSelectDateKey}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400 pt-1">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#00B386]" />
            Positive Return
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#EB5B5B]" />
            Negative Return
          </span>
        </div>
        <div className="flex items-center gap-3">
          {hasTradeWindowOverflow && (
            <button
              type="button"
              onClick={() => {
                setShowAllTradeBars((prev) => !prev);
                setHoverIdx(null);
              }}
              className="text-[#008F75] dark:text-[#00D09C] font-bold hover:underline cursor-pointer"
            >
              {showAllTradeBars
                ? `Show Latest ${TRADE_BAR_WINDOW}`
                : `Showing Latest ${TRADE_BAR_WINDOW} · Show All (${closedTrades.length})`}
            </button>
          )}
          {selectedDateKey && mode === 'daily' && (
            <button
              type="button"
              onClick={() => onSelectDateKey(null)}
              className="text-[#008F75] dark:text-[#00D09C] font-bold hover:underline cursor-pointer"
            >
              Clear day filter ({selectedDateKey})
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
