import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PaperDemoPriceChart } from '../features/feature-landing/components/PaperDemoPriceChart';
import { PaperDemoSuccessBanner } from '../features/feature-landing/components/PaperDemoSuccessBanner';
import { PaperDemoTradeSummary } from '../features/feature-landing/components/PaperDemoTradeSummary';
import { PaperTradingFirstTradeDemo } from '../features/feature-landing/components/PaperTradingFirstTradeDemo';
import {
  DEMO_STARTING_CASH,
  SYNTHETIC_DEMO_STOCKS,
  buildSimulatedPricePath,
  computeDemoPositionMetrics,
  estimateDemoOrderCharges,
  validateDemoQuantity,
  type DemoPosition,
} from '../features/feature-landing/utils/paperDemoSimulation';
import { __resetConsentStateForTests, setAnalyticsConsent } from '../lib/analytics/consent';
import {
  trackPaperDemoOrderPlaced,
  trackPaperDemoPriceAdjusted,
  trackPaperDemoReset,
  trackPaperDemoSignupClicked,
  trackPaperDemoStarted,
  trackPaperDemoStockSelected,
} from '../lib/analytics/events';
import {
  __resetAnalyticsRuntimeForTests,
  __setAnalyticsConfigForTests,
  applyAnalyticsConsent,
} from '../lib/analytics/ga4';

test('demo quantity validation accepts whole numbers 1–500 and rejects fractional, zero, or oversized input', () => {
  assert.deepEqual(validateDemoQuantity('10'), { valid: true, value: 10 });
  assert.deepEqual(validateDemoQuantity('500'), { valid: true, value: 500 });
  assert.equal(validateDemoQuantity('').valid, false);
  assert.equal(validateDemoQuantity('0').valid, false);
  assert.equal(validateDemoQuantity('-5').valid, false);
  assert.equal(validateDemoQuantity('1.9').valid, false);
  assert.equal(validateDemoQuantity('501').valid, false);
});

test('demo position metrics compute delivery buy and intraday short sell P&L, margin, balance, and round-trip charges accurately', () => {
  const apex = SYNTHETIC_DEMO_STOCKS[0];
  const entryBuy = estimateDemoOrderCharges({
    price: apex.basePrice,
    quantity: 10,
    mode: 'delivery',
    side: 'buy',
  });
  const deliveryPos: DemoPosition = {
    symbol: apex.symbol,
    sector: apex.sector,
    mode: 'delivery',
    side: 'buy',
    quantity: 10,
    entryPrice: apex.basePrice,
    entryCharges: entryBuy,
    marginBlocked: entryBuy.marginRequired,
  };

  // Zero price movement -> gross P&L 0, net P&L negative by round-trip charges
  const flat = computeDemoPositionMetrics(deliveryPos, 0);
  assert.equal(flat.simulatedLtp, 442);
  assert.equal(flat.grossPnl, 0);
  assert.equal(flat.netPnl, -flat.totalRoundTripCharges);
  assert.equal(
    flat.availableCash,
    Math.round((DEMO_STARTING_CASH - entryBuy.marginRequired - entryBuy.totalCharges) * 100) / 100
  );

  // Positive +5% move on Buy
  const up = computeDemoPositionMetrics(deliveryPos, 5);
  assert.equal(up.simulatedLtp, 464.1);
  assert.equal(up.grossPnl, 221);
  assert.ok(up.netPnl > 0 && up.netPnl < up.grossPnl);
  assert.equal(up.isFavourable, true);

  // Negative -5% move on Intraday Short Sell is profitable (favourable)
  const entryShort = estimateDemoOrderCharges({
    price: 1000,
    quantity: 20,
    mode: 'intraday',
    side: 'sell',
  });
  assert.equal(entryShort.marginRequired, 4000); // 5x leverage = 20% of ₹20,000
  const shortPos: DemoPosition = {
    symbol: 'NOVATECH',
    sector: 'IT Services',
    mode: 'intraday',
    side: 'sell',
    quantity: 20,
    entryPrice: 1000,
    entryCharges: entryShort,
    marginBlocked: entryShort.marginRequired,
  };
  const shortProfit = computeDemoPositionMetrics(shortPos, -5);
  assert.equal(shortProfit.simulatedLtp, 950);
  assert.equal(shortProfit.grossPnl, 1000);
  assert.equal(shortProfit.isFavourable, true);
  assert.ok(shortProfit.netPnl > 900);

  const shortLoss = computeDemoPositionMetrics(shortPos, 5);
  assert.equal(shortLoss.grossPnl, -1000);
  assert.equal(shortLoss.isFavourable, false);

  const path = buildSimulatedPricePath(442, 5);
  assert.equal(path[0], 442);
  assert.equal(path[path.length - 1], 464.1);
});

test('upgraded interactive demo renders modern empty state, active summary chart, and auth-aware conversion banner', () => {
  const initialHtml = renderToStaticMarkup(React.createElement(PaperTradingFirstTradeDemo));
  assert.ok(initialHtml.includes('INTERACTIVE DEMO · NO SIGNUP REQUIRED'));
  assert.ok(initialHtml.includes('Try Paper Trading in India — For Free'));
  assert.ok(initialHtml.includes('Place a Demo Trade'));
  assert.ok(initialHtml.includes('Sample Stocks'));
  assert.ok(initialHtml.includes('Virtual Balance'));
  assert.ok(initialHtml.includes('Delivery (CNC)'));
  assert.ok(initialHtml.includes('Intraday (5x MIS)'));
  assert.ok(initialHtml.includes('Required Margin'));
  assert.ok(initialHtml.includes('Estimated Entry Charges'));
  assert.ok(initialHtml.includes('Place Demo Buy Order'));
  assert.ok(initialHtml.includes('Your Trade Summary'));
  assert.ok(initialHtml.includes('Ready to place your first trade?'));
  assert.ok(initialHtml.includes('Available Virtual Balance'));
  assert.ok(initialHtml.includes('Start Paper Trading for Free'));
  assert.ok(initialHtml.includes('First-Trade Guide'));
  assert.ok(initialHtml.includes('Delivery vs Intraday'));
  assert.ok(initialHtml.includes('Trading Charges Explained'));

  const entryCharges = estimateDemoOrderCharges({
    price: 442,
    quantity: 10,
    mode: 'delivery',
    side: 'buy',
  });
  const activePos: DemoPosition = {
    symbol: 'APEXIND',
    sector: 'Capital Goods',
    mode: 'delivery',
    side: 'buy',
    quantity: 10,
    entryPrice: 442,
    entryCharges,
    marginBlocked: entryCharges.marginRequired,
  };
  const metrics = computeDemoPositionMetrics(activePos, 2);
  const activeSummaryHtml = renderToStaticMarkup(
    React.createElement(PaperDemoTradeSummary, {
      position: activePos,
      metrics,
      priceShiftPct: 2,
      isAuthenticated: false,
      onSliderInput: () => {},
      onSliderCommit: () => {},
      onQuickMove: () => {},
      onReset: () => {},
      onEmptyCtaClick: () => {},
    })
  );
  assert.ok(activeSummaryHtml.includes('Demo Order Executed'));
  assert.ok(activeSummaryHtml.includes('Illustrative · Not Live NSE Data'));
  assert.ok(activeSummaryHtml.includes('Gross P&amp;L'));
  assert.ok(activeSummaryHtml.includes('Net P&amp;L After Charges'));
  assert.ok(activeSummaryHtml.includes('Estimated Round-Trip Trading Charges'));
  assert.ok(activeSummaryHtml.includes('Reset Simulation'));
  assert.ok(activeSummaryHtml.includes('>0%</button>'));

  // Price movement chart reflects stock price direction (emerald on +3% even for an Intraday Sell,
  // rose on -3%, neutral slate on 0%) while P&L cards independently reflect buy/sell profit/loss.
  const upSellChart = renderToStaticMarkup(
    React.createElement(PaperDemoPriceChart, {
      symbol: 'NOVATECH',
      entryPrice: 1218.5,
      simulatedLtp: 1255.06,
      priceShiftPct: 3,
      side: 'sell',
    })
  );
  assert.ok(upSellChart.includes('#00D09C'));
  assert.ok(upSellChart.includes('+3.0%'));
  assert.ok(upSellChart.includes('1,255.06'));
  assert.ok(upSellChart.includes('Entry ₹1218.50'));

  const downChart = renderToStaticMarkup(
    React.createElement(PaperDemoPriceChart, {
      symbol: 'APEXIND',
      entryPrice: 442,
      simulatedLtp: 419.9,
      priceShiftPct: -5,
      side: 'buy',
    })
  );
  assert.ok(downChart.includes('#F43F5E'));
  assert.ok(downChart.includes('−5.0%'));

  const flatChart = renderToStaticMarkup(
    React.createElement(PaperDemoPriceChart, {
      symbol: 'SOLAREX',
      entryPrice: 685,
      simulatedLtp: 685,
      priceShiftPct: 0,
      side: 'buy',
    })
  );
  assert.ok(flatChart.includes('#94A3B8'));
  assert.ok(flatChart.includes('0.0%'));

  const guestBanner = renderToStaticMarkup(
    React.createElement(PaperDemoSuccessBanner, {
      isAuthenticated: false,
      onCtaClick: () => {},
    })
  );
  assert.ok(guestBanner.includes('You&#x27;ve placed your first demo trade!'));
  assert.ok(guestBanner.includes('Create Your Free Account'));

  const authBanner = renderToStaticMarkup(
    React.createElement(PaperDemoSuccessBanner, {
      isAuthenticated: true,
      onCtaClick: () => {},
    })
  );
  assert.ok(authBanner.includes('Go to Paper Trading Dashboard'));
});

test('all six paper trading demo analytics events respect consent and never fire sign_up', () => {
  const emitted: Array<{ name: string; params: Record<string, unknown> }> = [];
  const prevWindow = globalThis.window;
  const fakeWindow = {
    gtag: (cmd: string, name: string, params: Record<string, unknown>) => {
      if (cmd === 'event') emitted.push({ name, params });
    },
    dataLayer: [],
    navigator: {},
  } as unknown as Window & typeof globalThis;

  try {
    globalThis.window = fakeWindow;
    __resetConsentStateForTests();
    __resetAnalyticsRuntimeForTests();
    __setAnalyticsConfigForTests({
      measurementId: 'G-TEST123456',
      isProduction: true,
      enabled: true,
    });

    // Denied by default: zero events emitted
    setAnalyticsConsent('denied');
    applyAnalyticsConsent('denied');
    assert.equal(trackPaperDemoStarted({ sourcePage: '/paper-trading-india' }), false);
    assert.equal(emitted.length, 0);

    // Granted: all 6 demo events emit cleanly with sanitized params
    setAnalyticsConsent('granted');
    applyAnalyticsConsent('granted');
    assert.equal(trackPaperDemoStarted({ sourcePage: '/paper-trading-india' }), true);
    assert.equal(
      trackPaperDemoStockSelected({ sector: 'Capital Goods', sourcePage: '/paper-trading-india' }),
      true
    );
    assert.equal(
      trackPaperDemoOrderPlaced({
        tradingType: 'delivery',
        orderSide: 'buy',
        sourcePage: '/paper-trading-india',
      }),
      true
    );
    assert.equal(
      trackPaperDemoPriceAdjusted({
        tradingType: 'delivery',
        orderSide: 'buy',
        moveDirection: 'positive',
        sourcePage: '/paper-trading-india',
      }),
      true
    );
    assert.equal(
      trackPaperDemoReset({ tradingType: 'delivery', sourcePage: '/paper-trading-india' }),
      true
    );
    assert.equal(
      trackPaperDemoSignupClicked({
        ctaPlacement: 'success_banner',
        authenticated: false,
        sourcePage: '/paper-trading-india',
      }),
      true
    );

    assert.deepEqual(
      emitted.map((e) => e.name),
      [
        'paper_trading_demo_started',
        'paper_trading_demo_stock_selected',
        'paper_trading_demo_order_placed',
        'paper_trading_demo_price_adjusted',
        'paper_trading_demo_reset',
        'paper_trading_demo_signup_clicked',
      ]
    );
    assert.ok(!emitted.some((e) => e.name === 'sign_up'));
  } finally {
    __resetConsentStateForTests();
    __resetAnalyticsRuntimeForTests();
    __setAnalyticsConfigForTests(null);
    globalThis.window = prevWindow;
  }
});
