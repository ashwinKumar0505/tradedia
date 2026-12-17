import { Search, X } from 'lucide-react';
import React from 'react';
import { formatINR } from '../../../utils/orderEngine';
import type { ClosedTradeRecord } from '../utils/performanceAnalytics';
import { formatProductBadge } from '../utils/performanceMetrics';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';
import { PastTradesMobileList } from './PastTradesMobileList';

export type OutcomeFilter = 'ALL' | 'WIN' | 'LOSS';

interface PastTradesHistoryProps {
  trades: ClosedTradeRecord[];
  search: string;
  onSearchChange: (value: string) => void;
  outcomeFilter: OutcomeFilter;
  onOutcomeFilterChange: (value: OutcomeFilter) => void;
  selectedDateKey: string | null;
  onClearDateFilter: () => void;
  onSelectStock: (symbol: string) => void;
}

export const PastTradesHistory: React.FC<PastTradesHistoryProps> = ({
  trades,
  search,
  onSearchChange,
  outcomeFilter,
  onOutcomeFilterChange,
  selectedDateKey,
  onClearDateFilter,
  onSelectStock,
}) => {
  return (
    <section className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] shadow-xs overflow-hidden">
      {/* Header & Filters */}
      <div className="p-5 sm:p-6 border-b border-gray-100 dark:border-[#242834] flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white">
              Past Closed Trades ({trades.length})
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Every exited delivery holding and squared-off intraday trade with entry, exit, charges, and net P&amp;L
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-[#20242F] text-xs text-gray-500">
              <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <input
                type="text"
                aria-label="Filter past trades by stock"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search symbol…"
                className="w-32 sm:w-40 bg-transparent text-gray-900 dark:text-white outline-none placeholder:text-gray-400"
              />
            </label>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-gray-100 dark:bg-[#20242F] text-xs font-bold">
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: 'WIN', label: 'Profit' },
                  { id: 'LOSS', label: 'Loss' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onOutcomeFilterChange(opt.id)}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    outcomeFilter === opt.id
                      ? 'bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white shadow-xs'
                      : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {selectedDateKey && (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 text-xs font-bold text-[#008F75] dark:text-[#00D09C]">
              <span>Filtered to day: {selectedDateKey}</span>
              <button
                type="button"
                onClick={onClearDateFilter}
                aria-label="Clear selected day filter"
                className="hover:opacity-75 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          </div>
        )}
      </div>

      {trades.length === 0 ? (
        <div className="p-10 text-center text-sm text-gray-500 dark:text-gray-400">
          No closed trades match your active filters.
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-[#282C37] text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider bg-gray-50/50 dark:bg-[#16181F]">
                  <th className="py-3 px-4">Closed On (IST)</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Segment &amp; Side</th>
                  <th className="py-3 px-4 text-right">Qty</th>
                  <th className="py-3 px-4 text-right">Avg Entry</th>
                  <th className="py-3 px-4 text-right">Exit Price</th>
                  <th className="py-3 px-4 text-right">Gross P&amp;L</th>
                  <th className="py-3 px-4 text-right">Charges</th>
                  <th className="py-3 px-4 text-right">Net P&amp;L</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#242834]">
                {trades.map((trade) => (
                  <tr
                    key={trade.id}
                    className="hover:bg-gray-50/70 dark:hover:bg-[#20242F] transition-colors"
                  >
                    <td className="py-3.5 px-4 font-mono text-xs">
                      <div className="font-semibold text-gray-900 dark:text-white">{trade.dateLabel}</div>
                      <div className="text-[11px] text-gray-400">{trade.timeLabel}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => onSelectStock(trade.symbol)}
                        className="text-left group cursor-pointer"
                      >
                        <div className="font-extrabold text-sm text-gray-900 dark:text-white group-hover:text-[#00B386] dark:group-hover:text-[#00D09C] transition-colors flex items-center gap-1.5">
                          <span>{trade.symbol}</span>
                          <span className="text-[10px] px-1 rounded bg-gray-100 dark:bg-[#282D3B] text-gray-400 font-semibold">
                            {trade.exchange}
                          </span>
                        </div>
                        <div className="text-xs text-gray-400 truncate max-w-[160px]">{trade.stockName}</div>
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                            trade.side === 'LONG'
                              ? 'bg-emerald-100 text-[#008F75] dark:bg-emerald-950 dark:text-[#00D09C]'
                              : 'bg-rose-100 text-[#EB5B5B] dark:bg-rose-950'
                          }`}
                        >
                          {trade.side}
                        </span>
                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                          {formatProductBadge(trade.product)}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-gray-900 dark:text-white">
                      {trade.quantity}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-gray-700 dark:text-gray-300">
                      {formatINR(trade.entryPrice)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-gray-700 dark:text-gray-300">
                      {formatINR(trade.exitPrice)}
                    </td>
                    <td className={`py-3.5 px-4 text-right font-mono tabular-nums font-semibold ${pnlTone(trade.grossPnl)}`}>
                      {signedINR(trade.grossPnl)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-gray-500 dark:text-gray-400">
                      {formatINR(trade.charges)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                      <div className={`font-extrabold ${pnlTone(trade.netPnl)}`}>
                        {signedINR(trade.netPnl)}
                      </div>
                      <div className={`text-[11px] font-semibold ${pnlTone(trade.returnPct)}`}>
                        {trade.returnPct >= 0 ? '+' : ''}
                        {trade.returnPct.toFixed(2)}%
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PastTradesMobileList trades={trades} onSelectStock={onSelectStock} />
        </>
      )}
    </section>
  );
};
