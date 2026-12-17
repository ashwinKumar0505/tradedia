import { ArrowUpDown, Calendar, Search, X } from 'lucide-react';
import React from 'react';
import type {
  OutcomeFilter,
  TradeSideFilter,
  TradeSortBy,
} from '../utils/performanceFilters';

interface PastTradesFiltersProps {
  totalFilteredCount: number;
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
}

export const PastTradesFilters: React.FC<PastTradesFiltersProps> = ({
  totalFilteredCount,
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
}) => {
  const hasActiveFilters =
    Boolean(search.trim()) ||
    outcomeFilter !== 'ALL' ||
    sideFilter !== 'ALL' ||
    Boolean(fromDate) ||
    Boolean(toDate) ||
    Boolean(selectedDateKey);

  return (
    <div className="p-5 sm:p-6 border-b border-gray-100 dark:border-[#242834] flex flex-col gap-3.5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white">
            Past Closed Trades ({totalFilteredCount})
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
              className="w-28 sm:w-36 bg-transparent text-gray-900 dark:text-white outline-none placeholder:text-gray-400"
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

      {/* Secondary Filter Row: Side, Sort, Custom Date Range */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <select
          aria-label="Filter by position side"
          value={sideFilter}
          onChange={(e) => onSideFilterChange(e.target.value as TradeSideFilter)}
          className="rounded-xl bg-gray-100 dark:bg-[#20242F] border border-transparent focus:border-[#00B386] px-3 py-1.5 font-bold text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
        >
          <option value="ALL">All Sides</option>
          <option value="LONG">Long Only</option>
          <option value="SHORT">Short Only</option>
        </select>

        <label className="inline-flex items-center gap-1.5 rounded-xl bg-gray-100 dark:bg-[#20242F] px-3 py-1.5 text-gray-500 dark:text-gray-400">
          <ArrowUpDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <select
            aria-label="Sort past trades"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as TradeSortBy)}
            className="bg-transparent font-bold text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
          >
            <option value="NEWEST">Newest First</option>
            <option value="HIGHEST_PROFIT">Highest Profit</option>
            <option value="BIGGEST_LOSS">Biggest Loss</option>
            <option value="BEST_RETURN">Best Return %</option>
          </select>
        </label>

        {!selectedDateKey && (
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-gray-100 dark:bg-[#20242F] px-2.5 py-1 text-gray-500 dark:text-gray-400">
            <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <input
              type="date"
              aria-label="From date"
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
              className="bg-transparent text-xs font-mono font-semibold text-gray-800 dark:text-gray-200 outline-none"
            />
            <span className="text-gray-400">to</span>
            <input
              type="date"
              aria-label="To date"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
              className="bg-transparent text-xs font-mono font-semibold text-gray-800 dark:text-gray-200 outline-none"
            />
          </div>
        )}

        {selectedDateKey && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1 text-xs font-bold text-[#008F75] dark:text-[#00D09C]">
            <span>Day: {selectedDateKey}</span>
            <button
              type="button"
              onClick={onClearDateFilter}
              aria-label="Clear selected day filter"
              className="hover:opacity-75 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        )}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetTableFilters}
            className="ml-auto text-xs font-bold text-[#008F75] dark:text-[#00D09C] hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
};
