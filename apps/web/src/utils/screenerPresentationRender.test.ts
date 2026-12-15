import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import MarketStatusBadge from '../features/screener/components/MarketStatusBadge.jsx';
import RecommendationTable from '../features/screener/components/RecommendationTable.jsx';
import Sidebar from '../features/screener/components/Sidebar.jsx';
import { AnalysisOverview } from '../features/screener/components/AnalysisOverview.jsx';
import { AnalysisReasons } from '../features/screener/components/AnalysisReasons.jsx';
import { AnalysisTradePlan } from '../features/screener/components/AnalysisTradePlan.jsx';
import { AnalysisViewControls } from '../features/screener/components/AnalysisViewControls.jsx';
import { IntradayResultsSection } from '../features/screener/components/IntradayResultsSection.jsx';
import { SwingResultsSection } from '../features/screener/components/SwingResultsSection.jsx';
import { DrawerTradePlan } from '../features/screener/components/DrawerTradePlan.jsx';
import { DrawerWhySection } from '../features/screener/components/DrawerWhySection.jsx';
import PriceChart from '../features/screener/components/PriceChart.jsx';
import { Hint } from '../features/screener/components/ui.jsx';
import { SWING_EOD_TOOLTIP } from '../features/screener/utils/signalPresentation.ts';
import { LandingScreener } from '../components/landing/LandingScreener.tsx';
import { __setSebiRegisteredModeForTests, isSebiRegisteredMode } from '../lib/sebiCompliance.ts';
import { SUBSCRIPTION_PLANS } from '../lib/subscription.ts';

const MarketStatusBadgeCmp = MarketStatusBadge as unknown as React.ComponentType<Record<string, unknown>>;
const RecommendationTableCmp = RecommendationTable as unknown as React.ComponentType<Record<string, unknown>>;
const SidebarCmp = Sidebar as unknown as React.ComponentType<Record<string, unknown>>;
const AnalysisOverviewCmp = AnalysisOverview as unknown as React.ComponentType<Record<string, unknown>>;
const AnalysisReasonsCmp = AnalysisReasons as unknown as React.ComponentType<Record<string, unknown>>;
const AnalysisTradePlanCmp = AnalysisTradePlan as unknown as React.ComponentType<Record<string, unknown>>;
const AnalysisViewControlsCmp = AnalysisViewControls as unknown as React.ComponentType<Record<string, unknown>>;
const IntradayResultsSectionCmp = IntradayResultsSection as unknown as React.ComponentType<Record<string, unknown>>;
const SwingResultsSectionCmp = SwingResultsSection as unknown as React.ComponentType<Record<string, unknown>>;
const DrawerTradePlanCmp = DrawerTradePlan as unknown as React.ComponentType<Record<string, unknown>>;
const DrawerWhySectionCmp = DrawerWhySection as unknown as React.ComponentType<Record<string, unknown>>;
const PriceChartCmp = PriceChart as unknown as React.ComponentType<Record<string, unknown>>;
const HintCmp = Hint as unknown as React.ComponentType<Record<string, unknown>>;

const LEGACY_SWING_SIGNAL = {
  symbol: 'TCS',
  name: 'Tata Consultancy Services',
  sector: 'IT Services',
  current_price: 1571.7,
  confidence_score: 86,
  signal_type: 'CONFIRMED_SIGNAL',
  suggested_buy_price: 1571.7,
  suggested_buy_date: '2026-11-20',
  buy_date_is_confirmed: true,
  target_sell_price: 1680,
  expected_gain_pct: 6.9,
  estimated_sell_date: '2026-11-28',
  stop_loss: 1525,
  stop_loss_risk_pct: 3.0,
  primary_strategy: '20-Day Resistance Breakout',
  risk_reward_ratio: 2.3,
};

test('Swing RecommendationTable renders legacy payload cleanly without live fields and clarifies close date', () => {
  const html = renderToStaticMarkup(
    React.createElement(RecommendationTableCmp, {
      signals: [LEGACY_SWING_SIGNAL],
      mode: 'swing',
      onSelectSignal: () => {},
    })
  );

  assert.match(html, /₹1,571\.70/);
  assert.doesNotMatch(html, /20 Nov close|From 20 Nov|EOD close ref|Last closing price/);
  assert.doesNotMatch(html, /Now ₹/);
  assert.doesNotMatch(html, /In entry zone|Extended|Below stop/);
});

test('Swing RecommendationTable and DrawerTradePlan render live price and status pills when SEBI registered mode is enabled', () => {
  __setSebiRegisteredModeForTests(true);
  try {
    const enhancedSignals = [
      {
        ...LEGACY_SWING_SIGNAL,
        symbol: 'INFY',
        live_price: 1598.4,
        live_price_change_from_signal_pct: 1.7,
        live_entry_status: 'IN_ENTRY_ZONE',
      },
      {
        ...LEGACY_SWING_SIGNAL,
        symbol: 'RELIANCE',
        live_price: 1675.0,
        live_price_change_from_signal_pct: 6.6,
        live_entry_status: 'EXTENDED',
      },
      {
        ...LEGACY_SWING_SIGNAL,
        symbol: 'SBIN',
        live_price: 1705.0,
        live_price_change_from_signal_pct: 8.5,
        live_entry_status: 'TARGET_HIT',
      },
      {
        ...LEGACY_SWING_SIGNAL,
        symbol: 'ITC',
        live_price: 1510.0,
        live_price_change_from_signal_pct: -3.9,
        live_entry_status: 'STOP_BREACHED',
      },
    ];

    const html = renderToStaticMarkup(
      React.createElement(RecommendationTableCmp, {
        signals: enhancedSignals,
        mode: 'swing',
        onSelectSignal: () => {},
      })
    );

    assert.match(html, /₹1,571\.70/);
    assert.match(html, /Now <strong>₹1,598\.40<\/strong>/);
    assert.match(html, /\(\+1\.7%\)/);
    assert.match(html, /In entry zone/);
    assert.match(html, /Extended/);
    assert.match(html, /Moved significantly above signal close; avoid chasing/);
    assert.match(html, /Target reached/);
    assert.match(html, /Below stop/);

    const drawerHtml = renderToStaticMarkup(
      React.createElement(DrawerTradePlanCmp, {
        isSwing: true,
        signal: enhancedSignals[0],
        entryPrice: enhancedSignals[0].suggested_buy_price,
        targetPrice: enhancedSignals[0].target_sell_price,
        stopLoss: enhancedSignals[0].stop_loss,
        targetPct: enhancedSignals[0].expected_gain_pct,
        slPct: -enhancedSignals[0].stop_loss_risk_pct,
        rr: enhancedSignals[0].risk_reward_ratio,
      })
    );
    assert.match(drawerHtml, /₹1,571\.70/);
    assert.doesNotMatch(drawerHtml, /20 Nov close|EOD close ref|Last closing price/);
    assert.match(drawerHtml, /In entry zone/);
  } finally {
    __setSebiRegisteredModeForTests(null);
  }
});

test('MarketStatusBadge displays EOD session context note and swing EOD tooltip', () => {
  const html = renderToStaticMarkup(
    React.createElement(MarketStatusBadgeCmp, {
      marketStatus: { is_market_open: true, session_phase: 'LIVE_TRADING' },
      lastUpdatedIso: '2026-11-23T08:00:00Z',
      contextNote: React.createElement(
        React.Fragment,
        null,
        'EOD signals from ',
        React.createElement('strong', null, '20 Nov'),
        ' · Valid for ',
        React.createElement('strong', null, '23 Nov'),
        ' session'
      ),
      extra: React.createElement(
        'span',
        { className: 'sc-freshness-tag sc-freshness-with-hint' },
        React.createElement('span', null, 'Prices as of ', React.createElement('strong', null, '20 Nov')),
        React.createElement(HintCmp, { text: SWING_EOD_TOOLTIP, align: 'right' })
      ),
    })
  );

  assert.match(html, /EOD signals from <strong>20 Nov<\/strong> · Valid for <strong>23 Nov<\/strong> session/);
  assert.match(html, /Prices as of <strong>20 Nov<\/strong>/);
  assert.match(html, /completed NSE daily candles \(3:30 PM close\) to avoid mid-day repainting/);
});

test('IntradayResultsSection renders empty-open CTA, recency pills, live R:R, muted completed rows, and status_badge_text fallback when SEBI registered mode is enabled', () => {
  __setSebiRegisteredModeForTests(true);
  try {
    const emptyOpenHtml = renderToStaticMarkup(
      React.createElement(IntradayResultsSectionCmp, {
        isMarketOpen: true,
        data: { session_date: '2026-11-23', signals: [{ id: 'c1' }, { id: 'c2' }, { id: 'c3' }] },
        rows: [],
        visibleRows: [],
        loading: false,
        minConfidence: 50,
        setMinConfidence: () => {},
        statusFilter: 'OPEN',
        setStatusFilter: () => {},
        counts: { ALL: 3, OPEN: 0, CLOSED: 3, TARGET: 2 },
        sectors: [],
        sectorFilter: 'ALL',
        setSectorFilter: () => {},
        fetchSignals: () => {},
        resetFilters: () => {},
        selectedSignal: null,
        setSelectedSignal: () => {},
      })
    );
    assert.match(emptyOpenHtml, /No active setups right now — View 3 earlier session outcomes/);

    const mixedSignals = [
      {
        id: 'open-fresh',
        symbol: 'SBIN',
        name: 'State Bank of India',
        confidence_score: 88,
        current_price: 832,
        vwap: 829,
        entry_price: 830,
        entry_time_ist: '2026-11-23 13:15 IST',
        target_exit_price: 845,
        estimated_exit_time_ist: '15:00 IST',
        stop_loss: 822,
        strategy_name: 'VWAP Breakout',
        risk_reward_ratio: 1.7,
        live_risk_reward_ratio: 1.4,
        signal_status: 'LIVE_ACTIVE_ENTRY',
        is_projected_exit: true,
        entry_freshness: 'FRESH',
        minutes_since_entry: 10,
      },
      {
        id: 'open-running',
        symbol: 'BEL',
        name: 'Bharat Electronics',
        confidence_score: 81,
        current_price: 312,
        vwap: 309,
        entry_price: 310,
        entry_time_ist: '2026-11-23 12:45 IST',
        target_exit_price: 318,
        estimated_exit_time_ist: '15:00 IST',
        stop_loss: 306,
        strategy_name: 'Volume Surge',
        risk_reward_ratio: 2.0,
        signal_status: 'FUTURE_OPEN_STATUS',
        status_badge_text: 'Trailing Active',
        is_projected_exit: true,
        entry_freshness: 'IN_PROGRESS',
        minutes_since_entry: 45,
      },
      {
        id: 'closed-morning',
        symbol: 'ITC',
        name: 'ITC Ltd',
        confidence_score: 76,
        current_price: 496,
        vwap: 490,
        entry_price: 488,
        entry_time_ist: '2026-11-23 09:45 IST',
        target_exit_price: 496,
        estimated_exit_time_ist: '14:45 IST',
        actual_exit_price: 496,
        actual_exit_time_ist: '10:30 IST',
        stop_loss: 484,
        strategy_name: 'EMA Pullback',
        risk_reward_ratio: 2.0,
        signal_status: 'COMPLETED_TARGET_HIT',
        is_projected_exit: false,
        pnl_pct: 1.64,
      },
    ];

    const allTabHtml = renderToStaticMarkup(
      React.createElement(IntradayResultsSectionCmp, {
        isMarketOpen: true,
        data: { session_date: '2026-11-23', signals: mixedSignals },
        rows: mixedSignals,
        visibleRows: mixedSignals,
        loading: false,
        minConfidence: 50,
        setMinConfidence: () => {},
        statusFilter: 'ALL',
        setStatusFilter: () => {},
        counts: { ALL: 3, OPEN: 2, CLOSED: 1, TARGET: 1 },
        sectors: [],
        sectorFilter: 'ALL',
        setSectorFilter: () => {},
        fetchSignals: () => {},
        resetFilters: () => {},
        selectedSignal: null,
        setSelectedSignal: () => {},
      })
    );

    assert.match(allTabHtml, /Tracks all 15-min setups triggered since 9:15 AM today/);
    assert.match(allTabHtml, /at 1:15 PM/);
    assert.match(allTabHtml, /sc-recency-pill is-fresh[^>]*>Fresh</);
    assert.match(allTabHtml, /at 12:45 PM/);
    assert.match(allTabHtml, /sc-recency-pill is-running[^>]*>Running · 45m ago</);
    assert.match(allTabHtml, /Now 1\.4x/);
    assert.match(allTabHtml, /Trailing Active/);
    assert.match(allTabHtml, /is-completed-row/);
    assert.equal((allTabHtml.match(/is-completed-row/g) || []).length, 1);
  } finally {
    __setSebiRegisteredModeForTests(null);
  }
});

test('AnalysisViewControls renders Trade in Paper Desk unlocked for Free Starter users and locked only when explicitly disabled', () => {
  const freeHtml = renderToStaticMarkup(
    React.createElement(AnalysisViewControlsCmp, {
      selectStockBySymbol: () => {},
      planConfig: SUBSCRIPTION_PLANS.free,
      openUpgradeModal: () => {},
      mode: 'simple',
      setMode: () => {},
      load: () => {},
      a: { symbol: 'HDFCBANK' },
      isAdvanced: false,
    })
  );

  const freeTradeButton = freeHtml.match(/<button[^>]*title="Open this stock in Paper Trading Desk"[^>]*>[\s\S]*?<\/button>/)?.[0] || '';
  assert.match(freeTradeButton, /Trade HDFCBANK in Paper Desk/);
  assert.doesNotMatch(freeTradeButton, /lucide-lock/);
  assert.match(freeHtml, /Advanced 🔒/);

  const lockedHtml = renderToStaticMarkup(
    React.createElement(AnalysisViewControlsCmp, {
      selectStockBySymbol: () => {},
      planConfig: { ...SUBSCRIPTION_PLANS.free, allowOneClickTradeFromScreener: 'none' },
      openUpgradeModal: () => {},
      mode: 'simple',
      setMode: () => {},
      load: () => {},
      a: { symbol: 'HDFCBANK' },
      isAdvanced: false,
    })
  );

  const lockedTradeButton = lockedHtml.match(/<button[^>]*title="Open this stock in Paper Trading Desk"[^>]*>[\s\S]*?<\/button>/)?.[0] || '';
  assert.match(lockedTradeButton, /Trade HDFCBANK in Paper Desk/);
  assert.match(lockedTradeButton, /lucide-lock/);
});

test('Screener Sidebar renders AI Stock Screener branding, Tradedia · NIFTY 500 subtitle, and unchanged nav items', () => {
  const html = renderToStaticMarkup(
    React.createElement(SidebarCmp, {
      marketStatus: { is_market_open: false, session_phase: 'POST_CLOSE' },
      open: false,
      onClose: () => {},
    })
  );

  assert.match(html, /class="sb-title">AI Stock Screener<\/div>/);
  assert.match(html, /class="sb-tag">Tradedia · NIFTY 500<\/div>/);
  assert.doesNotMatch(html, /Tradedia · NSE 500/);
  assert.match(html, /<span>Swing screener<\/span>/);
  assert.match(html, /<span>Intraday scanner<\/span>/);
  assert.match(html, /<span>Stock analysis<\/span>/);
  assert.match(html, /<span>Paper trading<\/span>/);
  assert.match(html, /<span>Learn chart patterns<\/span>/);
});

test('SwingResultsSection displays Top X of Y setups pill when server-side tier cap locks additional Nifty 500 setups', () => {
  const lockedHtml = renderToStaticMarkup(
    React.createElement(SwingResultsSectionCmp, {
      data: { total_scanned: 500, bullish_signals_found: 36, signals: [LEGACY_SWING_SIGNAL] },
      loading: false,
      loadingMode: 'scan',
      rows: [LEGACY_SWING_SIGNAL],
      visibleRows: [LEGACY_SWING_SIGNAL],
      lockedCount: 35,
      minConfidence: 60,
      setMinConfidence: () => {},
      statusFilter: 'ALL',
      setStatusFilter: () => {},
      counts: { ALL: 1, CONFIRMED_SIGNAL: 1, PROJECTED_SETUP: 0 },
      sectors: ['IT Services'],
      sectorFilter: 'ALL',
      setSectorFilter: () => {},
      sortBy: 'confidence_score',
      sortDir: 'desc',
      onSort: () => {},
      runScan: () => {},
      resetFilters: () => {},
      selectedSignal: null,
      setSelectedSignal: () => {},
    })
  );
  assert.match(lockedHtml, /Top 1 of 36 setups/);

  const unlockedHtml = renderToStaticMarkup(
    React.createElement(SwingResultsSectionCmp, {
      data: { total_scanned: 500, bullish_signals_found: 1, signals: [LEGACY_SWING_SIGNAL] },
      loading: false,
      loadingMode: 'scan',
      rows: [LEGACY_SWING_SIGNAL],
      visibleRows: [LEGACY_SWING_SIGNAL],
      lockedCount: 0,
      minConfidence: 60,
      setMinConfidence: () => {},
      statusFilter: 'ALL',
      setStatusFilter: () => {},
      counts: { ALL: 1, CONFIRMED_SIGNAL: 1, PROJECTED_SETUP: 0 },
      sectors: ['IT Services'],
      sectorFilter: 'ALL',
      setSectorFilter: () => {},
      sortBy: 'confidence_score',
      sortDir: 'desc',
      onSort: () => {},
      runScan: () => {},
      resetFilters: () => {},
      selectedSignal: null,
      setSelectedSignal: () => {},
    })
  );
  assert.match(unlockedHtml, /1 setups/);
});

test('Non-SEBI default mode hides entry/target/stop-loss/R:R and intraday signal status across screeners, stock analysis, chart, drawer, and landing', () => {
  assert.equal(isSebiRegisteredMode(), false);

  // 1. Swing screener keeps Confirmed & Watchlist + AI Confidence Score + Current Price, hides Entry/Target/SL/R:R
  const swingHtml = renderToStaticMarkup(
    React.createElement(SwingResultsSectionCmp, {
      data: { total_scanned: 500, bullish_signals_found: 2, signals: [LEGACY_SWING_SIGNAL] },
      loading: false,
      loadingMode: 'scan',
      rows: [LEGACY_SWING_SIGNAL],
      visibleRows: [
        LEGACY_SWING_SIGNAL,
        {
          ...LEGACY_SWING_SIGNAL,
          symbol: 'INFY',
          signal_type: 'PROJECTED_SETUP',
          live_price: 1598.4,
          live_price_change_from_signal_pct: 1.7,
          live_entry_status: 'IN_ENTRY_ZONE',
        },
      ],
      lockedCount: 0,
      minConfidence: 60,
      setMinConfidence: () => {},
      statusFilter: 'ALL',
      setStatusFilter: () => {},
      counts: { ALL: 2, CONFIRMED_SIGNAL: 1, PROJECTED_SETUP: 1 },
      sectors: ['IT Services'],
      sectorFilter: 'ALL',
      setSectorFilter: () => {},
      sortBy: 'confidence_score',
      sortDir: 'desc',
      onSort: () => {},
      runScan: () => {},
      resetFilters: () => {},
      selectedSignal: null,
      setSelectedSignal: () => {},
    })
  );
  assert.match(swingHtml, /AI Confidence Score/);
  assert.match(swingHtml, /Confirmed \(1\)/);
  assert.match(swingHtml, /Watchlist \(1\)/);
  assert.match(swingHtml, /Confirmed setup/);
  assert.match(swingHtml, /Watchlist setup/);
  assert.match(swingHtml, /Current Price/);
  assert.doesNotMatch(swingHtml, /Recommended Entry|Stop-Loss|Reward : Risk|Target reached|In entry zone|Below stop/);
  assert.doesNotMatch(swingHtml, /₹1,680\.00|₹1,525\.00|2\.3x/);

  // 2. Intraday screener removes Signal Status filter & status/P&L column, shows AI Confidence Score & neutral LTP/VWAP
  const intradaySignals = [
    {
      id: 'i-1',
      symbol: 'SBIN',
      name: 'State Bank of India',
      confidence_score: 88,
      current_price: 834.5,
      vwap: 829.2,
      entry_price: 830,
      entry_time_ist: '2026-11-23 13:15 IST',
      target_exit_price: 845,
      estimated_exit_time_ist: '15:00 IST',
      stop_loss: 822,
      strategy_name: 'VWAP Breakout',
      reasoning: '15m close above Session VWAP on 2.1x volume.',
      risk_reward_ratio: 1.9,
      signal_status: 'COMPLETED_TARGET_HIT',
      is_projected_exit: false,
      pnl_pct: 1.81,
    },
  ];
  const intradayHtml = renderToStaticMarkup(
    React.createElement(IntradayResultsSectionCmp, {
      isMarketOpen: true,
      data: { session_date: '2026-11-23', signals: intradaySignals },
      rows: intradaySignals,
      visibleRows: intradaySignals,
      loading: false,
      minConfidence: 50,
      setMinConfidence: () => {},
      statusFilter: 'ALL',
      setStatusFilter: () => {},
      counts: { ALL: 1, OPEN: 0, CLOSED: 1, TARGET: 1 },
      sectors: [],
      sectorFilter: 'ALL',
      setSectorFilter: () => {},
      fetchSignals: () => {},
      resetFilters: () => {},
      selectedSignal: null,
      setSelectedSignal: () => {},
    })
  );
  assert.match(intradayHtml, /AI Confidence Score/);
  assert.match(intradayHtml, /Current Price/);
  assert.match(intradayHtml, /₹834\.50/);
  assert.match(intradayHtml, /VWAP ₹829\.20/);
  assert.doesNotMatch(
    intradayHtml,
    /Signal status|Setup Status|Target Hit|Target reached|Stop-Loss|Recommended Entry|Reward : Risk|Profit \+|is-completed-row|₹845\.00|₹822\.00/
  );

  // 3. Stock Analysis overview, support/resistance levels, reasons, drawer, and chart hide advisory prices
  const mockAnalysis = {
    symbol: 'RELIANCE',
    name: 'Reliance Industries Ltd',
    sector: 'Energy',
    index_tier: 'NIFTY 50',
    current_price: 2950,
    day_change_pct: 1.4,
    data_as_of_date: '2026-11-23',
    market_outlook: 'BULLISH',
    overall_confidence_score: 82,
    recommendation: 'BUY',
    recommendation_summary:
      'ALGORITHMIC OUTPUT: BUY (Technical Setup Score: 82/100). Reference zone ₹2930-₹2960, reference target ₹3120 (R:R 2.2:1), reference stop ₹2870.',
    entry_trigger_type: 'CONFIRMED_CURRENT_PRICE',
    entry_zone_low: 2930,
    entry_zone_high: 2960,
    projected_target_1: 3120,
    projected_target_2: 3250,
    estimated_target_date: 'Est. 2026-12-05',
    stop_loss: 2870,
    risk_reward_ratio: 2.2,
    resistance_levels: [3020, 3100],
    support_levels: [2880, 2820],
    bullish_reasons: ['Price above EMA 20 and EMA 50'],
    risk_factors: ['RSI approaching 70'],
    reasons_to_avoid: ['Technical invalidation if daily close drops below ₹2870.00.'],
  };

  const overviewHtml = renderToStaticMarkup(
    React.createElement(AnalysisOverviewCmp, {
      a: mockAnalysis,
      rec: { label: 'Bullish technical setup', tone: 'positive' },
    })
  );
  assert.match(overviewHtml, /AI Confidence Score/);
  assert.match(overviewHtml, /Technical Trend Outlook/);
  assert.doesNotMatch(
    overviewHtml,
    /Recommended entry zone|Target price|Stop loss|Reward : Risk|ALGORITHMIC OUTPUT|₹3,120|₹2,870|2\.2x/
  );

  const levelsHtml = renderToStaticMarkup(React.createElement(AnalysisTradePlanCmp, { a: mockAnalysis }));
  assert.match(levelsHtml, /Key Support &amp; Resistance Levels/);
  assert.match(levelsHtml, /₹3,020\.00/);
  assert.match(levelsHtml, /₹2,880\.00/);
  assert.doesNotMatch(levelsHtml, /Detailed Trade Plan|Target 1|Target 2|Expected by|₹3,120|₹3,250/);

  const reasonsHtml = renderToStaticMarkup(React.createElement(AnalysisReasonsCmp, { a: mockAnalysis }));
  assert.match(reasonsHtml, /Caution signals \(0\)/);
  assert.doesNotMatch(reasonsHtml, /2870|Reasons to avoid/);

  const drawerWhyHtml = renderToStaticMarkup(
    React.createElement(DrawerWhySectionCmp, {
      signal: {
        ...LEGACY_SWING_SIGNAL,
        estimated_holding_days: 7,
        reasoning: ['Price above 20 EMA', 'Stop-loss placed at ₹1525'],
        risk_notes: ['High ATR volatility'],
      },
      strat: { label: 'Broke above recent high', help: '20-day breakout' },
    })
  );
  assert.match(drawerWhyHtml, /Price above 20 EMA/);
  assert.doesNotMatch(drawerWhyHtml, /Expected hold|Stop-loss placed/);

  const chartBars = Array.from({ length: 12 }, (_, i) => ({
    date: `2026-11-${String(i + 1).padStart(2, '0')}`,
    open: 100 + i,
    high: 103 + i,
    low: 98 + i,
    close: 101 + i,
    ema_20: 100 + i * 0.8,
  }));
  const chartHtml = renderToStaticMarkup(
    React.createElement(PriceChartCmp, { bars: chartBars, stopLoss: undefined, target1: undefined, showMomentum: false })
  );
  assert.doesNotMatch(chartHtml, /Target|Stop loss/);

  // 4. Landing page screener cards avoid advertising entry/target/stop-loss/BUY-AVOID/outcome tracking
  const landingHtml = renderToStaticMarkup(
    React.createElement(LandingScreener, { stocks: [], handleLaunchTradeStock: () => {} })
  );
  assert.match(landingHtml, /AI Confidence Score \(0–100\)/);
  assert.doesNotMatch(landingHtml, /Entry zone, target price, stop-loss|Hit Target, or Stopped Out|BUY, WAIT, and AVOID/);
});
