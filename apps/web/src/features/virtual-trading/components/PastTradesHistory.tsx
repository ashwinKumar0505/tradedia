import React from 'react';
import { formatINR } from '../../../utils/orderEngine';
import type { ClosedTradeRecord } from '../utils/performanceAnalytics';
import type {
  OutcomeFilter,
  PageSizeOption,
  PaginationResult,
  TradeSideFilter,
  TradeSortBy,
} from '../utils/performanceFilters';
import { formatProductBadge } from '../utils/performanceMetrics';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';
import { PastTradesFilters } from './PastTradesFilters';
import { PastTradesMobileList } from './PastTradesMobileList';
import { PastTradesPagination } from './PastTradesPagination';

export type { OutcomeFilter };

interface PastTradesHistoryProps {
  pagination: PaginationResult<ClosedTradeRecord>;
  pageSize: PageSizeOption;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: PageSizeOption) => void;
  search: string;
  onSearchChange: (value: string) => void;
  outcomeFilter: OutcomeFilter;
  onOutcomeFilterChange: (value: OutcomeFilter) => void;
  sideFilter: TradeSideFilter;
  onSideFilterChange: (value: TradeSideFilter) => void;
  sortBy: TradeSortBy;
  onSortByChange: (value: TradeSortBy) => void;
  fromDate: string;
  toDate: string;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  selectedDateKey: string | null;
  onClearDateFilter: () => void;
  onResetTableFilters: () => void;
  onSelectStock: (symbol: string) => void;
}

export const PastTradesHistory: React.FC<PastTradesHistoryProps> = ({
  pagination,
  pageSize,
  onPageChange,
  onPageSizeChange,
  search,
  onSearchChange,
  outcomeFilter,
  onOutcomeFilterChange,
  sideFilter,
  onSideFilterChange,
  sortBy,
  onSortByChange,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  selectedDateKey,
  onClearDateFilter,
  onResetTableFilters,
  onSelectStock,
}) => {
  const { pageItems, safePage, totalPages, startIndex, endIndex, totalItems } = pagination;

  return (
    <section className="rounded-2xl border border-gray-200 dark:border-[#282C37] bg-white dark:bg-[#1A1D24] shadow-xs overflow-hidden">
      <PastTradesFilters
        totalFilteredCount={totalItems}
        search={search}
        onSearchChange={onSearchChange}
        outcomeFilter={outcomeFilter}
        onOutcomeFilterChange={onOutcomeFilterChange}
        sideFilter={sideFilter}
        onSideFilterChange={onSideFilterChange}
        sortBy={sortBy}
        onSortByChange={onSortByChange}
        fromDate={fromDate}
        toDate={toDate}
        onFromDateChange={onFromDateChange}
        onToDateChange={onToDateChange}
        selectedDateKey={selectedDateKey}
        onClearDateFilter={onClearDateFilter}
        onResetTableFilters={onResetTableFilters}
      />

      {pageItems.length === 0 ? (
        <div className="p-10 text-center text-sm text-gray-500 dark:text-gray-400">
          No closed trades match your active filters.
        </div>
      ) : (
        <>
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
                {pageItems.map((trade) => (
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
                    <td
                      className="py-3.5 px-4 text-right font-mono tabular-nums text-xs text-gray-500 dark:text-gray-400"
                      title={`Entry leg: ${formatINR(trade.entryCharges)} · Exit leg: ${formatINR(trade.exitCharges)}`}
                    >
                      <div className="font-semibold text-gray-700 dark:text-gray-300">
                        {formatINR(trade.charges)}
                      </div>
                      <div className="text-[10px] text-gray-400">
                        In ₹{trade.entryCharges.toFixed(0)} · Out ₹{trade.exitCharges.toFixed(0)}
                      </div>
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

          <PastTradesMobileList trades={pageItems} onSelectStock={onSelectStock} />

          <PastTradesPagination
            currentPage={safePage}
            totalPages={totalPages}
            pageSize={pageSize}
            startIndex={startIndex}
            endIndex={endIndex}
            totalItems={totalItems}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        </>
      )}
    </section>
  );
};
