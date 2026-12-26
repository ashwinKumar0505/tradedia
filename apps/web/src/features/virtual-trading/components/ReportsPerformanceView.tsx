import { Download } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useTrading } from '../../../context/TradingContext';
import { summarizePortfolio } from '../../../utils/portfolio';
import { isClientTrialEligible } from '../../../utils/pricing';
import {
  buildDailyPnlSeries,
  extractClosedTrades,
  filterOrdersByScope,
  type PerformanceProductFilter,
  type PerformanceTimeframe,
} from '../utils/performanceAnalytics';
import {
  filterAndSortClosedTrades,
  paginateItems,
  type OutcomeFilter,
  type PageSizeOption,
  type TradeSideFilter,
  type TradeSortBy,
} from '../utils/performanceFilters';
import { buildClosedTradesCsv, computePerformanceMetrics } from '../utils/performanceMetrics';
import { DailyPnlChart } from './DailyPnlChart';
import { PastTradesHistory } from './PastTradesHistory';
import { PerformanceBreakdownCards } from './PerformanceBreakdownCards';
import { PerformanceKpiCards } from './PerformanceKpiCards';
import { ReportsEmptyState } from './ReportsEmptyState';
import { ReportsSegmentUpgradeCard } from './ReportsSegmentUpgradeCard';

const TIMEFRAMES: Array<{ id: PerformanceTimeframe; label: string }> = [
  { id: '7D', label: '7D' },
  { id: '30D', label: '30D' },
  { id: '90D', label: '90D' },
  { id: 'FY', label: 'This FY' },
  { id: 'ALL', label: 'All Time' },
];

const PRODUCTS: Array<{ id: PerformanceProductFilter; label: string }> = [
  { id: 'ALL', label: 'All Segments' },
  { id: 'INTRADAY', label: 'Intraday (MIS)' },
  { id: 'DELIVERY', label: 'Delivery (CNC)' },
  { id: 'MTF', label: 'MTF 5x' },
];

export const ReportsPerformanceView: React.FC = () => {
  const {
    user, subscriptionTier, orders, holdings, intradayPositions, stocks, balance,
    selectStockBySymbol, setCurrentTab, addToast, openRazorpayCheckout, openUpgradeModal,
  } = useTrading();

  const [timeframe, setTimeframe] = useState<PerformanceTimeframe>('ALL');
  const [productFilter, setProductFilter] = useState<PerformanceProductFilter>('ALL');
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>('ALL');
  const [sideFilter, setSideFilter] = useState<TradeSideFilter>('ALL');
  const [sortBy, setSortBy] = useState<TradeSortBy>('NEWEST');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<PageSizeOption>(10);

  const scopedOrders = useMemo(
    () => filterOrdersByScope(orders, timeframe, productFilter),
    [orders, timeframe, productFilter]
  );
  const closedTrades = useMemo(() => extractClosedTrades(scopedOrders, orders), [scopedOrders, orders]);
  const dailySeries = useMemo(() => buildDailyPnlSeries(closedTrades), [closedTrades]);
  const metrics = useMemo(
    () => computePerformanceMetrics(closedTrades, dailySeries, scopedOrders),
    [closedTrades, dailySeries, scopedOrders]
  );
  const portfolio = useMemo(
    () => summarizePortfolio(balance, holdings, intradayPositions, orders, stocks),
    [balance, holdings, intradayPositions, orders, stocks]
  );

  const filteredTrades = useMemo(
    () =>
      filterAndSortClosedTrades(closedTrades, {
        search,
        outcome: outcomeFilter,
        side: sideFilter,
        selectedDateKey,
        fromDate,
        toDate,
        sortBy,
      }),
    [closedTrades, search, outcomeFilter, sideFilter, selectedDateKey, fromDate, toDate, sortBy]
  );

  const pagination = useMemo(
    () => paginateItems(filteredTrades, page, pageSize),
    [filteredTrades, page, pageSize]
  );

  const handleExportCsv = () => {
    if (filteredTrades.length === 0) return;
    const csv = buildClosedTradesCsv(filteredTrades);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tradedia-performance-report-${timeframe.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('Report Exported', `Downloaded ${filteredTrades.length} closed trades as CSV.`, 'success');
  };

  const resetTableFilters = () => {
    setSearch('');
    setOutcomeFilter('ALL');
    setSideFilter('ALL');
    setSortBy('NEWEST');
    setFromDate('');
    setToDate('');
    setSelectedDateKey(null);
    setPage(1);
  };

  const openPositionsCount = holdings.length + intradayPositions.length;
  const isLockedFreeSegment =
    subscriptionTier === 'free' &&
    closedTrades.length === 0 &&
    (productFilter === 'INTRADAY' || productFilter === 'MTF');
  const trialEligible = isClientTrialEligible({
    isLoggedIn: Boolean(user),
    subscriptionTier,
    trialUsedAt: user?.trialUsedAt,
    trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt,
    razorpaySubscriptionId: user?.razorpaySubscriptionId,
  });

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <section className="bg-white dark:bg-[#1A1D24] rounded-2xl border border-gray-200 dark:border-[#282C37] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Reports &amp; Performance
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Track realized profits &amp; losses, green/red daily trading returns, win rate, and past closed paper trades
            </p>
          </div>
          {closedTrades.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl border border-gray-200 dark:border-[#2C3340] bg-gray-50 dark:bg-[#14171E] hover:border-[#00B386] text-xs font-bold text-gray-800 dark:text-gray-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
              <span>Export CSV ({filteredTrades.length})</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-gray-100 dark:bg-[#20242F] rounded-xl text-xs font-bold overflow-x-auto no-scrollbar" role="group" aria-label="Report timeframe">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf.id}
                type="button"
                onClick={() => {
                  setTimeframe(tf.id);
                  setSelectedDateKey(null);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
                  timeframe === tf.id
                    ? 'bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-gray-100 dark:bg-[#20242F] rounded-xl text-xs font-bold overflow-x-auto no-scrollbar" role="group" aria-label="Product segment">
            {PRODUCTS.map((seg) => (
              <button
                key={seg.id}
                type="button"
                onClick={() => {
                  setProductFilter(seg.id);
                  setSelectedDateKey(null);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
                  productFilter === seg.id
                    ? 'bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {seg.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {isLockedFreeSegment ? (
        <ReportsSegmentUpgradeCard
          productFilter={productFilter}
          trialEligible={trialEligible}
          onStartTrial={() => openRazorpayCheckout('advanced', 'monthly', { startTrial: true })}
          onUpgrade={() =>
            openUpgradeModal({
              requiredTier: 'beginner',
              featureName: productFilter === 'MTF' ? 'MTF 5.00x Delivery Leverage' : '5x Intraday (MIS) Leverage Trading',
            })
          }
          onShowAllSegments={() => {
            setProductFilter('ALL');
            setPage(1);
          }}
        />
      ) : closedTrades.length === 0 ? (
        <ReportsEmptyState
          timeframe={timeframe}
          productFilter={productFilter}
          openPositionsCount={openPositionsCount}
          unrealizedPnl={portfolio.unrealized}
          onResetFilters={() => {
            setTimeframe('ALL');
            setProductFilter('ALL');
            setPage(1);
          }}
          onPrimaryAction={() => setCurrentTab(openPositionsCount > 0 ? 'holdings' : 'explore')}
        />
      ) : (
        <>
          <PerformanceKpiCards
            metrics={metrics}
            unrealizedPnl={openPositionsCount > 0 ? portfolio.unrealized : null}
          />
          <DailyPnlChart
            dailySeries={dailySeries}
            closedTrades={closedTrades}
            selectedDateKey={selectedDateKey}
            onSelectDateKey={(dk) => {
              setSelectedDateKey(dk);
              setPage(1);
            }}
          />
          <PerformanceBreakdownCards metrics={metrics} onSelectStock={selectStockBySymbol} />
          <PastTradesHistory
            pagination={pagination}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
            search={search}
            onSearchChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            outcomeFilter={outcomeFilter}
            onOutcomeFilterChange={(val) => {
              setOutcomeFilter(val);
              setPage(1);
            }}
            sideFilter={sideFilter}
            onSideFilterChange={(val) => {
              setSideFilter(val);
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
            selectedDateKey={selectedDateKey}
            onClearDateFilter={() => {
              setSelectedDateKey(null);
              setPage(1);
            }}
            onResetTableFilters={resetTableFilters}
            onSelectStock={selectStockBySymbol}
          />
        </>
      )}
    </div>
  );
};
