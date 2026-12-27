import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DailyPnlChart } from '../features/virtual-trading/components/DailyPnlChart';
import { DesktopOrderTable } from '../features/virtual-trading/components/DesktopOrderTable';
import { MobileOrderList } from '../features/virtual-trading/components/MobileOrderList';
import { OrderBookFilters } from '../features/virtual-trading/components/OrderBookFilters';
import { PastTradesHistory } from '../features/virtual-trading/components/PastTradesHistory';
import { PastTradesPagination } from '../features/virtual-trading/components/PastTradesPagination';
import { PerformanceBreakdownCards } from '../features/virtual-trading/components/PerformanceBreakdownCards';
import { PerformanceKpiCards } from '../features/virtual-trading/components/PerformanceKpiCards';
import { TradingNavTabs } from '../features/virtual-trading/components/TradingNavTabs';
import { filterAndSortOrders } from '../features/virtual-trading/utils/orderHistory';
import {
  buildDailyPnlSeries,
  extractClosedTrades,
  filterOrdersByScope,
} from '../features/virtual-trading/utils/performanceAnalytics';
import {
  buildPageNumberList,
  filterAndSortClosedTrades,
  paginateItems,
} from '../features/virtual-trading/utils/performanceFilters';
import {
  buildClosedTradesCsv,
  computePerformanceMetrics,
} from '../features/virtual-trading/utils/performanceMetrics';
import type { Order } from '../types/market';

const DAY1_TS = Date.parse('2026-12-10T10:15:00+05:30');
const DAY2_TS = Date.parse('2026-12-12T14:30:00+05:30');
const DAY3_TS = Date.parse('2026-12-15T11:45:00+05:30');

const SAMPLE_ORDERS: Order[] = [
  // Opening leg for Day 1 RELIANCE intraday long
  {
    id: 'ord-open-1',
    symbol: 'RELIANCE',
    stockName: 'Reliance Industries Ltd',
    action: 'BUY',
    product: 'INTRADAY',
    orderType: 'MARKET',
    exchange: 'NSE',
    quantity: 10,
    price: 2900,
    executionPrice: 2900,
    status: 'EXECUTED',
    timestamp: DAY1_TS - 60_000,
    executedAt: DAY1_TS - 60_000,
    totalAmount: 29000,
    marginUsed: 5800,
    charges: 15,
  },
  // Day 1: Profitable intraday long close
  {
    id: 'ord-close-1',
    symbol: 'RELIANCE',
    stockName: 'Reliance Industries Ltd',
    action: 'SELL',
    product: 'INTRADAY',
    orderType: 'MARKET',
    exchange: 'NSE',
    quantity: 10,
    price: 2960,
    executionPrice: 2960,
    status: 'EXECUTED',
    timestamp: DAY1_TS,
    executedAt: DAY1_TS,
    totalAmount: 29600,
    marginUsed: 0,
    charges: 25,
    grossRealizedPnl: 600,
    realizedPnl: 575,
    note: 'Squared off 10 qty',
  },
  // Opening leg for Day 2 TCS delivery long
  {
    id: 'ord-open-2',
    symbol: 'TCS',
    stockName: 'Tata Consultancy Services',
    action: 'BUY',
    product: 'DELIVERY',
    orderType: 'MARKET',
    exchange: 'NSE',
    quantity: 5,
    price: 3950,
    executionPrice: 3950,
    status: 'EXECUTED',
    timestamp: DAY2_TS - 120_000,
    executedAt: DAY2_TS - 120_000,
    totalAmount: 19750,
    marginUsed: 19750,
    charges: 40,
  },
  // Day 2: Losing delivery sell
  {
    id: 'ord-close-2',
    symbol: 'TCS',
    stockName: 'Tata Consultancy Services',
    action: 'SELL',
    product: 'DELIVERY',
    orderType: 'LIMIT',
    exchange: 'NSE',
    quantity: 5,
    price: 3900,
    executionPrice: 3900,
    status: 'EXECUTED',
    timestamp: DAY2_TS,
    executedAt: DAY2_TS,
    totalAmount: 19500,
    marginUsed: 0,
    charges: 30,
    grossRealizedPnl: -250,
    realizedPnl: -280,
  },
  // Opening leg for Day 3 SBIN intraday short
  {
    id: 'ord-open-3',
    symbol: 'SBIN',
    stockName: 'State Bank of India',
    action: 'SELL',
    product: 'INTRADAY',
    orderType: 'MARKET',
    exchange: 'NSE',
    quantity: 20,
    price: 820,
    executionPrice: 820,
    status: 'EXECUTED',
    timestamp: DAY3_TS - 90_000,
    executedAt: DAY3_TS - 90_000,
    totalAmount: 16400,
    marginUsed: 3280,
    charges: 10,
  },
  // Day 3: Profitable intraday short close (BUY to cover)
  {
    id: 'ord-close-3',
    symbol: 'SBIN',
    stockName: 'State Bank of India',
    action: 'BUY',
    product: 'INTRADAY',
    orderType: 'MARKET',
    exchange: 'NSE',
    quantity: 20,
    price: 800,
    executionPrice: 800,
    status: 'EXECUTED',
    timestamp: DAY3_TS,
    executedAt: DAY3_TS,
    totalAmount: 16000,
    marginUsed: 0,
    charges: 20,
    grossRealizedPnl: 400,
    realizedPnl: 380,
    note: 'Squared off 20 qty',
  },
  // Pending order (ignored)
  {
    id: 'ord-pending',
    symbol: 'INFY',
    stockName: 'Infosys Ltd',
    action: 'BUY',
    product: 'DELIVERY',
    orderType: 'LIMIT',
    exchange: 'NSE',
    quantity: 5,
    price: 1500,
    status: 'PENDING',
    timestamp: DAY3_TS,
    totalAmount: 7500,
    marginUsed: 7500,
    charges: 10,
  },
];

test('performanceAnalytics extracts closed trades with round-trip entry+exit charges, reconciles Gross - Charges = Net, and computes KPIs', () => {
  const nowMs = Date.parse('2026-12-16T12:00:00+05:30');
  const scoped = filterOrdersByScope(SAMPLE_ORDERS, 'ALL', 'ALL', nowMs);
  assert.equal(scoped.length, 6);

  const closed = extractClosedTrades(scoped, SAMPLE_ORDERS);
  assert.equal(closed.length, 3);
  // Sorted newest first: SBIN (entry 10 + exit 20 = 30 -> net 370)
  assert.equal(closed[0].symbol, 'SBIN');
  assert.equal(closed[0].side, 'SHORT');
  assert.equal(closed[0].entryPrice, 820);
  assert.equal(closed[0].exitPrice, 800);
  assert.equal(closed[0].entryCharges, 10);
  assert.equal(closed[0].exitCharges, 20);
  assert.equal(closed[0].charges, 30);
  assert.equal(closed[0].netPnl, 370);

  // TCS (entry 40 + exit 30 = 70 -> net -320)
  assert.equal(closed[1].symbol, 'TCS');
  assert.equal(closed[1].side, 'LONG');
  assert.equal(closed[1].entryPrice, 3950);
  assert.equal(closed[1].charges, 70);
  assert.equal(closed[1].netPnl, -320);
  assert.equal(closed[1].outcome, 'LOSS');

  // RELIANCE (entry 15 + exit 25 = 40 -> net 560)
  assert.equal(closed[2].symbol, 'RELIANCE');
  assert.equal(closed[2].entryPrice, 2900);
  assert.equal(closed[2].charges, 40);
  assert.equal(closed[2].netPnl, 560);
  assert.equal(closed[2].outcome, 'WIN');

  const daily = buildDailyPnlSeries(closed);
  assert.equal(daily.length, 3);
  assert.equal(daily[0].dateKey, '2026-12-10');
  assert.equal(daily[0].netPnl, 560);
  assert.equal(daily[0].cumulativePnl, 560);
  assert.equal(daily[1].dateKey, '2026-12-12');
  assert.equal(daily[1].netPnl, -320);
  assert.equal(daily[1].cumulativePnl, 240);
  assert.equal(daily[2].dateKey, '2026-12-15');
  assert.equal(daily[2].netPnl, 370);
  assert.equal(daily[2].cumulativePnl, 610);

  const metrics = computePerformanceMetrics(closed, daily, scoped);
  // Exact reconciliation: Gross (750) - Total Charges (140) = Net Realized P&L (610)
  assert.equal(metrics.grossRealizedPnl, 750);
  assert.equal(metrics.closedTradeCharges, 140); // 40 + 70 + 30
  assert.equal(metrics.totalCharges, 140);
  assert.equal(metrics.openPositionCharges, 0);
  assert.equal(metrics.netRealizedPnl, 610);
  assert.equal(metrics.grossRealizedPnl - metrics.closedTradeCharges, metrics.netRealizedPnl);
  assert.equal(metrics.winningTrades, 2);
  assert.equal(metrics.losingTrades, 1);
  assert.equal(metrics.winRatePct, 66.67);
  assert.equal(metrics.profitableDays, 2);
  assert.equal(metrics.lossDays, 1);
  assert.equal(metrics.bestTrade?.symbol, 'RELIANCE');
  assert.equal(metrics.worstTrade?.symbol, 'TCS');
  assert.equal(metrics.byProduct.length, 2);
  assert.equal(metrics.bySymbol[0].symbol, 'RELIANCE');

  // Product filter narrows scope properly
  const intradayOnly = filterOrdersByScope(SAMPLE_ORDERS, '7D', 'INTRADAY', nowMs);
  const intradayClosed = extractClosedTrades(intradayOnly, SAMPLE_ORDERS);
  assert.equal(intradayClosed.length, 2);
  assert.ok(intradayClosed.every((t) => t.product === 'INTRADAY'));
});

test('buildClosedTradesCsv neutralizes formula strings while preserving plain negative numbers', () => {
  const closed = extractClosedTrades(SAMPLE_ORDERS, SAMPLE_ORDERS);
  closed[0].stockName = '=CMD("calc")';
  const csv = buildClosedTradesCsv(closed);
  assert.match(csv, /^Date \(IST\),Time \(IST\),Symbol,Company/);
  assert.ok(csv.includes('Entry Charges (INR),Exit Charges (INR),Total Charges (INR)'));
  assert.ok(csv.includes("'=CMD"));
  assert.ok(csv.includes(',-320.00,'), 'Negative numbers should export as plain numbers without leading apostrophe');
  assert.ok(!csv.includes("'-320.00"));
});

test('Reports & Performance UI components render green/red daily bars, KPIs, breakdown, trade history, and nav tab', () => {
  const scoped = filterOrdersByScope(SAMPLE_ORDERS, 'ALL', 'ALL');
  const closed = extractClosedTrades(scoped);
  const daily = buildDailyPnlSeries(closed);
  const metrics = computePerformanceMetrics(closed, daily, scoped);

  const chartHtml = renderToStaticMarkup(
    React.createElement(DailyPnlChart, {
      dailySeries: daily,
      closedTrades: closed,
      selectedDateKey: null,
      onSelectDateKey: () => {},
    })
  );
  assert.match(chartHtml, /Daily Realized P&amp;L/);
  assert.match(chartHtml, /fill="#00B386"/); // Positive green return bar
  assert.match(chartHtml, /fill="#EB5B5B"/); // Negative red return bar
  assert.match(chartHtml, /Positive Return/);
  assert.match(chartHtml, /Negative Return/);

  const kpiHtml = renderToStaticMarkup(
    React.createElement(PerformanceKpiCards, { metrics, unrealizedPnl: 120 })
  );
  assert.match(kpiHtml, /Net Realized P&amp;L/);
  assert.match(kpiHtml, /66\.7%/);
  assert.match(kpiHtml, /Total Charges &amp; Taxes/);

  const breakdownHtml = renderToStaticMarkup(
    React.createElement(PerformanceBreakdownCards, { metrics, onSelectStock: () => {} })
  );
  assert.match(breakdownHtml, /Segment Breakdown &amp; Highlights/);
  assert.match(breakdownHtml, /Stock-Wise Realized P&amp;L \(3\)/);
  assert.match(breakdownHtml, /Gainers/);
  assert.match(breakdownHtml, /Losers/);
  assert.match(breakdownHtml, /Intraday \(MIS 5x\)/);
  assert.match(breakdownHtml, /Delivery \(CNC\)/);

  const pagination = paginateItems(closed, 1, 2);
  const tableHtml = renderToStaticMarkup(
    React.createElement(PastTradesHistory, {
      pagination,
      pageSize: 10,
      onPageChange: () => {},
      onPageSizeChange: () => {},
      search: '',
      onSearchChange: () => {},
      outcomeFilter: 'ALL',
      onOutcomeFilterChange: () => {},
      sideFilter: 'ALL',
      onSideFilterChange: () => {},
      sortBy: 'NEWEST',
      onSortByChange: () => {},
      fromDate: '',
      toDate: '',
      onFromDateChange: () => {},
      onToDateChange: () => {},
      selectedDateKey: null,
      onClearDateFilter: () => {},
      onResetTableFilters: () => {},
      onSelectStock: () => {},
    })
  );
  assert.match(tableHtml, /Past Closed Trades \(3\)/);
  assert.match(tableHtml, /Showing .*1–2.* of .*3.* trades/);
  assert.match(tableHtml, /All Sides/);
  assert.match(tableHtml, /Highest Profit/);
  assert.match(tableHtml, /Past trades pagination/);
  assert.match(tableHtml, /SBIN/);
  assert.match(tableHtml, /TCS/);

  const desktopNavHtml = renderToStaticMarkup(
    React.createElement(TradingNavTabs, {
      currentTab: 'reports',
      setCurrentTab: () => {},
      totalPositionsCount: 2,
    })
  );
  assert.match(desktopNavHtml, /Reports &amp; Performance/);
});

test('filterAndSortClosedTrades, paginateItems, and buildPageNumberList handle side, date range, sorting, and pagination accurately', () => {
  const closed = extractClosedTrades(filterOrdersByScope(SAMPLE_ORDERS, 'ALL', 'ALL'));

  const shorts = filterAndSortClosedTrades(closed, {
    search: '',
    outcome: 'ALL',
    side: 'SHORT',
    selectedDateKey: null,
    fromDate: '',
    toDate: '',
    sortBy: 'NEWEST',
  });
  assert.deepEqual(
    shorts.map((t) => t.symbol),
    ['SBIN']
  );

  const rangeFiltered = filterAndSortClosedTrades(closed, {
    search: '',
    outcome: 'ALL',
    side: 'ALL',
    selectedDateKey: null,
    fromDate: '2026-12-11',
    toDate: '2026-12-14',
    sortBy: 'NEWEST',
  });
  assert.deepEqual(
    rangeFiltered.map((t) => t.symbol),
    ['TCS']
  );

  const byHighestProfit = filterAndSortClosedTrades(closed, {
    search: '',
    outcome: 'ALL',
    side: 'ALL',
    selectedDateKey: null,
    fromDate: '',
    toDate: '',
    sortBy: 'HIGHEST_PROFIT',
  });
  assert.deepEqual(
    byHighestProfit.map((t) => t.symbol),
    ['RELIANCE', 'SBIN', 'TCS']
  );

  const byBiggestLoss = filterAndSortClosedTrades(closed, {
    search: '',
    outcome: 'ALL',
    side: 'ALL',
    selectedDateKey: null,
    fromDate: '',
    toDate: '',
    sortBy: 'BIGGEST_LOSS',
  });
  assert.equal(byBiggestLoss[0].symbol, 'TCS');

  const page2 = paginateItems(closed, 2, 2);
  assert.equal(page2.safePage, 2);
  assert.equal(page2.totalPages, 2);
  assert.equal(page2.startIndex, 3);
  assert.equal(page2.endIndex, 3);
  assert.equal(page2.pageItems.length, 1);

  // Clamps out-of-range page safely
  const clamped = paginateItems(closed, 99, 2);
  assert.equal(clamped.safePage, 2);

  assert.deepEqual(buildPageNumberList(5, 10), [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
  assert.deepEqual(buildPageNumberList(2, 5), [1, 2, 3, 4, 5]);
});

test('filterAndSortOrders and OrderBookFilters support status, action, product, search, date range, sorting, and order pagination', () => {
  const buyIntraday = filterAndSortOrders(SAMPLE_ORDERS, {
    status: 'EXECUTED',
    search: '',
    action: 'BUY',
    product: 'INTRADAY',
    fromDate: '',
    toDate: '',
    sortBy: 'NEWEST',
  });
  assert.deepEqual(
    buyIntraday.map((o) => o.id),
    ['ord-close-3', 'ord-open-1']
  );

  const byHighestValue = filterAndSortOrders(SAMPLE_ORDERS, {
    status: 'ALL',
    search: '',
    action: 'ALL',
    product: 'ALL',
    fromDate: '',
    toDate: '',
    sortBy: 'HIGHEST_VALUE',
  });
  assert.equal(byHighestValue[0].id, 'ord-close-1');

  const searchById = filterAndSortOrders(SAMPLE_ORDERS, {
    status: 'ALL',
    search: 'ord-pending',
    action: 'ALL',
    product: 'ALL',
    fromDate: '',
    toDate: '',
    sortBy: 'NEWEST',
  });
  assert.deepEqual(
    searchById.map((o) => o.symbol),
    ['INFY']
  );

  const dateFiltered = filterAndSortOrders(SAMPLE_ORDERS, {
    status: 'ALL',
    search: '',
    action: 'ALL',
    product: 'ALL',
    fromDate: '2026-12-12',
    toDate: '2026-12-12',
    sortBy: 'OLDEST',
  });
  assert.deepEqual(
    dateFiltered.map((o) => o.id),
    ['ord-open-2', 'ord-close-2']
  );

  const filterBarHtml = renderToStaticMarkup(
    React.createElement(OrderBookFilters, {
      search: '',
      onSearchChange: () => {},
      actionFilter: 'ALL',
      onActionFilterChange: () => {},
      productFilter: 'ALL',
      onProductFilterChange: () => {},
      sortBy: 'NEWEST',
      onSortByChange: () => {},
      fromDate: '',
      toDate: '',
      onFromDateChange: () => {},
      onToDateChange: () => {},
      hasActiveFilters: true,
      onResetFilters: () => {},
    })
  );
  assert.match(filterBarHtml, /Search symbol or stock/);
  assert.match(filterBarHtml, /All Actions/);
  assert.match(filterBarHtml, /All Products/);
  assert.match(filterBarHtml, /Highest Value/);
  assert.match(filterBarHtml, /Reset filters/);

  const desktopOrderTableHtml = renderToStaticMarkup(
    React.createElement(DesktopOrderTable, {
      filteredOrders: SAMPLE_ORDERS,
      cancelLimitOrder: () => {},
      selectStockBySymbol: () => {},
    })
  );
  assert.doesNotMatch(desktopOrderTableHtml, /ID:/);
  assert.doesNotMatch(desktopOrderTableHtml, /Ref ₹/);
  assert.match(desktopOrderTableHtml, /Market ₹/);
  assert.match(desktopOrderTableHtml, /Limit ₹/);

  const mobileOrderListHtml = renderToStaticMarkup(
    React.createElement(MobileOrderList, {
      filteredOrders: SAMPLE_ORDERS,
      cancelLimitOrder: () => {},
      selectStockBySymbol: () => {},
    })
  );
  assert.doesNotMatch(mobileOrderListHtml, /Ref Price/);
  assert.match(mobileOrderListHtml, /Order Price/);

  const orderPageHtml = renderToStaticMarkup(
    React.createElement(PastTradesPagination, {
      currentPage: 1,
      totalPages: 3,
      pageSize: 10,
      startIndex: 1,
      endIndex: 10,
      totalItems: 25,
      onPageChange: () => {},
      onPageSizeChange: () => {},
      itemSingular: 'order',
      itemPlural: 'orders',
      navAriaLabel: 'Order history pagination',
    })
  );
  assert.match(orderPageHtml, /Showing .*1–10.* of .*25.* orders/);
  assert.match(orderPageHtml, /Order history pagination/);
});
