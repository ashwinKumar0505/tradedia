import { CalendarDays, Layers, Trophy } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { formatINR } from '../../../utils/orderEngine';
import type { PerformanceMetrics } from '../utils/performanceAnalytics';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';

type StockBreakdownFilter = 'ALL' | 'GAINERS' | 'LOSERS';

interface PerformanceBreakdownCardsProps {
  metrics: PerformanceMetrics;
  onSelectStock: (symbol: string) => void;
}

export const PerformanceBreakdownCards: React.FC<PerformanceBreakdownCardsProps> = ({
  metrics,
  onSelectStock,
}) => {
  const [stockFilter, setStockFilter] = useState<StockBreakdownFilter>('ALL');

  const visibleSymbols = useMemo(() => {
    if (stockFilter === 'GAINERS') {
      return metrics.bySymbol.filter((s) => s.netPnl > 0);
    }
    if (stockFilter === 'LOSERS') {
      return [...metrics.bySymbol].filter((s) => s.netPnl < 0).sort((a, b) => a.netPnl - b.netPnl);
    }
    return metrics.bySymbol;
  }, [metrics.bySymbol, stockFilter]);

  const maxSymbolAbs = Math.max(1, ...visibleSymbols.map((s) => Math.abs(s.netPnl)));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Left: Segment Breakdown & Key Highlights */}
      <section className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            <span>Segment Breakdown &amp; Highlights</span>
          </h3>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-gray-50 dark:bg-[#14171E] border border-gray-100 dark:border-[#242834] p-3">
            <div className="text-gray-500 dark:text-gray-400">Best Trade</div>
            {metrics.bestTrade ? (
              <>
                <div className={`mt-1 font-mono font-extrabold text-sm ${pnlTone(metrics.bestTrade.netPnl)}`}>
                  {signedINR(metrics.bestTrade.netPnl)}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5 truncate">
                  {metrics.bestTrade.symbol} · {metrics.bestTrade.dateLabel}
                </div>
              </>
            ) : (
              <div className="mt-1 font-mono text-gray-400">—</div>
            )}
          </div>

          <div className="rounded-xl bg-gray-50 dark:bg-[#14171E] border border-gray-100 dark:border-[#242834] p-3">
            <div className="text-gray-500 dark:text-gray-400">Worst Trade</div>
            {metrics.worstTrade ? (
              <>
                <div className={`mt-1 font-mono font-extrabold text-sm ${pnlTone(metrics.worstTrade.netPnl)}`}>
                  {signedINR(metrics.worstTrade.netPnl)}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5 truncate">
                  {metrics.worstTrade.symbol} · {metrics.worstTrade.dateLabel}
                </div>
              </>
            ) : (
              <div className="mt-1 font-mono text-gray-400">—</div>
            )}
          </div>

          <div className="rounded-xl bg-gray-50 dark:bg-[#14171E] border border-gray-100 dark:border-[#242834] p-3">
            <div className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <CalendarDays className="w-3.5 h-3.5 text-[#00B386]" aria-hidden="true" />
              Best Day
            </div>
            {metrics.bestDay ? (
              <>
                <div className={`mt-1 font-mono font-extrabold text-sm ${pnlTone(metrics.bestDay.netPnl)}`}>
                  {signedINR(metrics.bestDay.netPnl)}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  {metrics.bestDay.dateLabel} ({metrics.bestDay.tradesCount} trades)
                </div>
              </>
            ) : (
              <div className="mt-1 font-mono text-gray-400">—</div>
            )}
          </div>

          <div className="rounded-xl bg-gray-50 dark:bg-[#14171E] border border-gray-100 dark:border-[#242834] p-3">
            <div className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
              <CalendarDays className="w-3.5 h-3.5 text-[#EB5B5B]" aria-hidden="true" />
              Worst Day
            </div>
            {metrics.worstDay ? (
              <>
                <div className={`mt-1 font-mono font-extrabold text-sm ${pnlTone(metrics.worstDay.netPnl)}`}>
                  {signedINR(metrics.worstDay.netPnl)}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  {metrics.worstDay.dateLabel} ({metrics.worstDay.tradesCount} trades)
                </div>
              </>
            ) : (
              <div className="mt-1 font-mono text-gray-400">—</div>
            )}
          </div>
        </div>

        {/* Product Breakdown */}
        {metrics.byProduct.length > 0 && (
          <div className="space-y-2.5 pt-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              By Product Segment
            </div>
            <div className="divide-y divide-gray-100 dark:divide-[#242834]">
              {metrics.byProduct.map((row) => (
                <div key={row.product} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white">{row.label}</div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400">
                      {row.trades} {row.trades === 1 ? 'trade' : 'trades'} · Win rate {row.winRatePct.toFixed(0)}% · Charges {formatINR(row.charges)}
                    </div>
                  </div>
                  <div className={`font-mono font-extrabold text-sm tabular-nums ${pnlTone(row.netPnl)}`}>
                    {signedINR(row.netPnl)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Right: Stock-wise P&L Breakdown */}
      <section className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            <span>Stock-Wise Realized P&amp;L ({visibleSymbols.length})</span>
          </h3>
          <div
            className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-gray-100 dark:bg-[#20242F] text-[11px] font-bold"
            role="group"
            aria-label="Filter stock breakdown"
          >
            {(
              [
                { id: 'ALL', label: 'All' },
                { id: 'GAINERS', label: 'Gainers' },
                { id: 'LOSERS', label: 'Losers' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStockFilter(opt.id)}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  stockFilter === opt.id
                    ? 'bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {visibleSymbols.length === 0 ? (
          <div className="py-10 text-center text-xs text-gray-500 dark:text-gray-400">
            No stocks in this category for the selected period.
          </div>
        ) : (
          <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
            {visibleSymbols.map((row) => {
              const pctWidth = Math.max(6, Math.round((Math.abs(row.netPnl) / maxSymbolAbs) * 100));
              const isPos = row.netPnl >= 0;
              return (
                <button
                  key={row.symbol}
                  type="button"
                  onClick={() => onSelectStock(row.symbol)}
                  className="w-full text-left group rounded-xl p-2.5 hover:bg-gray-50 dark:hover:bg-[#20242F] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <span className="font-extrabold text-gray-900 dark:text-white group-hover:text-[#00B386] dark:group-hover:text-[#00D09C] transition-colors">
                        {row.symbol}
                      </span>
                      <span className="ml-2 text-[11px] text-gray-500 dark:text-gray-400">
                        {row.trades} {row.trades === 1 ? 'trade' : 'trades'} · {row.winRatePct.toFixed(0)}% win
                      </span>
                    </div>
                    <span className={`font-mono font-extrabold tabular-nums shrink-0 ${pnlTone(row.netPnl)}`}>
                      {signedINR(row.netPnl)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-gray-100 dark:bg-[#242834] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${isPos ? 'bg-[#00B386]' : 'bg-[#EB5B5B]'}`}
                      style={{ width: `${pctWidth}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
