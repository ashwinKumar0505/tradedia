import { ArrowUpDown, Calendar, Search } from 'lucide-react';
import React from 'react';
import type {
  OrderActionFilter,
  OrderProductFilter,
  OrderSortBy,
} from '../utils/orderHistory';

interface OrderBookFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  actionFilter: OrderActionFilter;
  onActionFilterChange: (value: OrderActionFilter) => void;
  productFilter: OrderProductFilter;
  onProductFilterChange: (value: OrderProductFilter) => void;
  sortBy: OrderSortBy;
  onSortByChange: (value: OrderSortBy) => void;
  fromDate: string;
  toDate: string;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export const OrderBookFilters: React.FC<OrderBookFiltersProps> = ({
  search,
  onSearchChange,
  actionFilter,
  onActionFilterChange,
  productFilter,
  onProductFilterChange,
  sortBy,
  onSortByChange,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  hasActiveFilters,
  onResetFilters,
}) => (
  <div className="flex flex-wrap items-center gap-2 text-xs">
    <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-[#20242F] text-gray-500">
      <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <input
        type="text"
        aria-label="Search orders by symbol, stock, or order ID"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search symbol or ID…"
        className="w-36 sm:w-44 bg-transparent text-gray-900 dark:text-white outline-none placeholder:text-gray-400"
      />
    </label>

    <select
      aria-label="Filter by order action"
      value={actionFilter}
      onChange={(e) => onActionFilterChange(e.target.value as OrderActionFilter)}
      className="rounded-xl bg-gray-100 dark:bg-[#20242F] border border-transparent focus:border-[#00B386] px-3 py-1.5 font-bold text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
    >
      <option value="ALL">All Actions</option>
      <option value="BUY">Buy Only</option>
      <option value="SELL">Sell Only</option>
    </select>

    <select
      aria-label="Filter by product segment"
      value={productFilter}
      onChange={(e) => onProductFilterChange(e.target.value as OrderProductFilter)}
      className="rounded-xl bg-gray-100 dark:bg-[#20242F] border border-transparent focus:border-[#00B386] px-3 py-1.5 font-bold text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
    >
      <option value="ALL">All Products</option>
      <option value="INTRADAY">Intraday (MIS 5x)</option>
      <option value="DELIVERY">Delivery (CNC)</option>
      <option value="MTF">MTF 5x</option>
    </select>

    <label className="inline-flex items-center gap-1.5 rounded-xl bg-gray-100 dark:bg-[#20242F] px-3 py-1.5 text-gray-500 dark:text-gray-400">
      <ArrowUpDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <select
        aria-label="Sort orders"
        value={sortBy}
        onChange={(e) => onSortByChange(e.target.value as OrderSortBy)}
        className="bg-transparent font-bold text-gray-700 dark:text-gray-200 outline-none cursor-pointer"
      >
        <option value="NEWEST">Newest First</option>
        <option value="OLDEST">Oldest First</option>
        <option value="HIGHEST_VALUE">Highest Value</option>
      </select>
    </label>

    <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-gray-100 dark:bg-[#20242F] px-2.5 py-1 text-gray-500 dark:text-gray-400">
      <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <input
        type="date"
        aria-label="Orders from date"
        value={fromDate}
        onChange={(e) => onFromDateChange(e.target.value)}
        className="bg-transparent text-xs font-mono font-semibold text-gray-800 dark:text-gray-200 outline-none"
      />
      <span className="text-gray-400">to</span>
      <input
        type="date"
        aria-label="Orders to date"
        value={toDate}
        onChange={(e) => onToDateChange(e.target.value)}
        className="bg-transparent text-xs font-mono font-semibold text-gray-800 dark:text-gray-200 outline-none"
      />
    </div>

    {hasActiveFilters && (
      <button
        type="button"
        onClick={onResetFilters}
        className="ml-auto text-xs font-bold text-[#008F75] dark:text-[#00D09C] hover:underline cursor-pointer"
      >
        Reset filters
      </button>
    )}
  </div>
);
