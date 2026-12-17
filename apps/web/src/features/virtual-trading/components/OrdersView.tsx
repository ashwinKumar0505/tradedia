import { BarChart3, CalendarClock, Clock } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useTrading } from '../../../context/TradingContext';
import { SCHEDULED_ORDER_DISCLAIMER } from '../../../utils/orderEngine';
import {
  FILTER_TABS,
  filterAndSortOrders,
  type OrderActionFilter,
  type OrderFilter,
  type OrderProductFilter,
  type OrderSortBy,
} from '../utils/orderHistory';
import { paginateItems, type PageSizeOption } from '../utils/performanceFilters';
import { DesktopOrderTable } from './DesktopOrderTable';
import { MobileOrderList } from './MobileOrderList';
import { OrderBookFilters } from './OrderBookFilters';
import { PastTradesPagination } from './PastTradesPagination';

export const OrdersView: React.FC = () => {
  const { orders, cancelLimitOrder, selectStockBySymbol, setCurrentTab } = useTrading();
  const [filter, setFilter] = useState<OrderFilter>('ALL');
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState<OrderActionFilter>('ALL');
  const [productFilter, setProductFilter] = useState<OrderProductFilter>('ALL');
  const [sortBy, setSortBy] = useState<OrderSortBy>('NEWEST');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSizeOption>(10);

  const countByStatus = (status: OrderFilter) => {
    if (status === 'ALL') return orders.length;
    return orders.filter((o) => o.status === status).length;
  };

  const filteredOrders = useMemo(
    () =>
      filterAndSortOrders(orders, {
        status: filter,
        search,
        action: actionFilter,
        product: productFilter,
        fromDate,
        toDate,
        sortBy,
      }),
    [orders, filter, search, actionFilter, productFilter, fromDate, toDate, sortBy]
  );

  const pagination = useMemo(
    () => paginateItems(filteredOrders, page, pageSize),
    [filteredOrders, page, pageSize]
  );

  const hasSecondaryFilters =
    Boolean(search.trim()) ||
    actionFilter !== 'ALL' ||
    productFilter !== 'ALL' ||
    Boolean(fromDate) ||
    Boolean(toDate) ||
    sortBy !== 'NEWEST';

  const resetAllFilters = () => {
    setFilter('ALL');
    setSearch('');
    setActionFilter('ALL');
    setProductFilter('ALL');
    setSortBy('NEWEST');
    setFromDate('');
    setToDate('');
    setPage(1);
  };

  const hasScheduledOrders = orders.some((o) => o.status === 'SCHEDULED');

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Top Header */}
      <div className="bg-white dark:bg-[#1A1D24] rounded-2xl border border-gray-200 dark:border-[#282C37] p-5 sm:p-6 shadow-xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Order Book &amp; Trade History
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Track scheduled after-market orders (AMO), open limit triggers, executed fills, and order history
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCurrentTab('reports')}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl border border-gray-200 dark:border-[#2C3340] bg-gray-50 dark:bg-[#14171E] hover:border-[#00B386] text-xs font-bold text-gray-800 dark:text-gray-200 transition-colors cursor-pointer"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            <span>Reports &amp; Performance</span>
          </button>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-gray-100 dark:bg-[#20242F] rounded-xl overflow-x-auto no-scrollbar text-xs font-bold">
          {FILTER_TABS.map((tab) => {
            const count = countByStatus(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Search, Action, Product, Sort & Date Filters */}
        <OrderBookFilters
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          actionFilter={actionFilter}
          onActionFilterChange={(val) => {
            setActionFilter(val);
            setPage(1);
          }}
          productFilter={productFilter}
          onProductFilterChange={(val) => {
            setProductFilter(val);
            setPage(1);
          }}
          sortBy={sortBy}
          onSortByChange={(val) => {
            setSortBy(val);
            setPage(1);
          }}
          fromDate={fromDate}
          toDate={toDate}
          onFromDateChange={(val) => {
            setFromDate(val);
            setPage(1);
          }}
          onToDateChange={(val) => {
            setToDate(val);
            setPage(1);
          }}
          hasActiveFilters={filter !== 'ALL' || hasSecondaryFilters}
          onResetFilters={resetAllFilters}
        />

        {hasScheduledOrders && (
          <div className="rounded-xl bg-indigo-50/80 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/40 px-4 py-2.5 text-xs text-indigo-800 dark:text-indigo-200 flex items-center gap-2">
            <CalendarClock className="w-4 h-4 shrink-0 text-indigo-500" />
            <span>{SCHEDULED_ORDER_DISCLAIMER}</span>
          </div>
        )}
      </div>

      {/* Orders List / Table */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white dark:bg-[#1A1D24] rounded-2xl border border-gray-200 dark:border-[#282C37] p-12 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-gray-100 dark:bg-[#282D3B] flex items-center justify-center text-gray-400">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-gray-900 dark:text-white">
              No orders found
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
              {hasSecondaryFilters
                ? 'No orders match your active search or filter criteria.'
                : filter === 'SCHEDULED'
                  ? 'You have no scheduled orders queued for the next market session.'
                  : filter === 'PENDING'
                    ? 'You have no open/pending orders waiting for market trigger.'
                    : 'No matching virtual orders in this category yet.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {(filter !== 'ALL' || hasSecondaryFilters) && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-[#2C3340] text-xs font-bold text-gray-700 dark:text-gray-200 hover:border-[#00B386] cursor-pointer"
              >
                Reset filters
              </button>
            )}
            <button
              type="button"
              onClick={() => setCurrentTab('explore')}
              className="px-5 py-2.5 bg-[#00D09C] hover:bg-[#00c090] text-[#04261C] text-xs font-extrabold rounded-xl transition-colors shadow-xs cursor-pointer"
            >
              Explore Market &amp; Trade
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <MobileOrderList
            filteredOrders={pagination.pageItems}
            cancelLimitOrder={cancelLimitOrder}
            selectStockBySymbol={selectStockBySymbol}
          />
          <DesktopOrderTable
            filteredOrders={pagination.pageItems}
            cancelLimitOrder={cancelLimitOrder}
            selectStockBySymbol={selectStockBySymbol}
          />
          <div className="bg-white dark:bg-[#1A1D24] rounded-2xl border border-gray-200 dark:border-[#282C37] shadow-xs overflow-hidden">
            <PastTradesPagination
              currentPage={pagination.safePage}
              totalPages={pagination.totalPages}
              pageSize={pageSize}
              startIndex={pagination.startIndex}
              endIndex={pagination.endIndex}
              totalItems={pagination.totalItems}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
              itemSingular="order"
              itemPlural="orders"
              navAriaLabel="Order history pagination"
            />
          </div>
        </div>
      )}
    </div>
  );
};
