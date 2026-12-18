import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StockChargeAccordionItem } from '../features/virtual-trading/components/HoldingsChargesBreakdownList';
import { HoldingsTable, type HoldingsTableRow } from '../features/virtual-trading/components/HoldingsTable';
import { OrderPriceInputs } from '../features/virtual-trading/components/OrderPriceInputs';
import { StockPositionBanner } from '../features/virtual-trading/components/StockPositionBanner';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';
import type { IntradayPosition, Stock } from '../types/market';
import { summarizePositionsCharges } from './holdingsCharges';

const makeStock = (symbol: string, price: number): Stock =>
  ({ symbol, name: `${symbol} Ltd.`, exchange: 'NSE', price } as Stock);

function findElement(
  node: React.ReactNode,
  predicate: (el: React.ReactElement<Record<string, unknown>>) => boolean
): React.ReactElement<Record<string, unknown>> | undefined {
  if (!node || typeof node !== 'object') return undefined;
  if (Array.isArray(node)) {
    for (const child of node) {
      const hit = findElement(child, predicate);
      if (hit) return hit;
    }
    return undefined;
  }
  if (!React.isValidElement(node)) return undefined;
  const el = node as React.ReactElement<Record<string, unknown>>;
  if (predicate(el)) return el;
  return findElement(el.props.children as React.ReactNode, predicate);
}

test('HoldingsTable displays Action column and BUY/SELL badges for intraday positions on desktop and mobile', () => {
  const rows: HoldingsTableRow[] = [
    { key: 'p1', symbol: 'PRISMOYO', name: 'ORAVEL STAYS LIMITED', exchange: 'NSE', quantity: 40000, average: 15.29, cost: 122320, side: 'BUY' },
    { key: 'p2', symbol: 'SBIN', name: 'State Bank of India', exchange: 'NSE', quantity: 50, average: 800, cost: 8000, side: 'SELL' },
  ];
  const stocks = [makeStock('PRISMOYO', 15.29), makeStock('SBIN', 795)];

  const intradayHtml = renderToStaticMarkup(
    React.createElement(HoldingsTable, {
      rows,
      isDelivery: false,
      findStock: (sym) => stocks.find((s) => s.symbol === sym),
      selectStockBySymbol: () => {},
      openOrderModal: () => {},
    })
  );
  assert.match(intradayHtml, />Action<\/th>/);
  assert.equal((intradayHtml.match(/>BUY<\/span>/g) ?? []).length, 2, 'BUY badge appears in desktop row and mobile card');
  assert.equal((intradayHtml.match(/>SELL<\/span>/g) ?? []).length, 2, 'SELL badge appears in desktop row and mobile card');
  assert.match(intradayHtml, /aria-label="Add SELL order for SBIN"/);
  assert.match(intradayHtml, /aria-label="Exit SBIN with BUY order"/);

  const deliveryHtml = renderToStaticMarkup(
    React.createElement(HoldingsTable, {
      rows: [rows[0]],
      isDelivery: true,
      findStock: () => stocks[0],
      selectStockBySymbol: () => {},
      openOrderModal: () => {},
    })
  );
  assert.doesNotMatch(deliveryHtml, />Action<\/th>/);
  assert.doesNotMatch(deliveryHtml, />BUY<\/span>/);
});

test('StockPositionBanner and intraday StockChargeAccordionItem show BUY/SELL action badges', () => {
  const positions: IntradayPosition[] = [
    { id: 'pos-1', symbol: 'PRISMOYO', stockName: 'ORAVEL STAYS LIMITED', action: 'SELL', quantity: 100, entryPrice: 15.29, marginBlocked: 305.8, leverage: 5, timestamp: 1000, exchange: 'NSE' },
  ];
  const stock = makeStock('PRISMOYO', 15.2);

  const bannerHtml = renderToStaticMarkup(
    React.createElement(StockPositionBanner, {
      setCurrentTab: () => {},
      holdings: [],
      exitPosition: () => {},
      stock,
      currentHolding: undefined,
      currentPositions: positions,
    })
  );
  assert.match(bannerHtml, />SELL<\/span>/);
  assert.match(bannerHtml, /Intraday \(5x MIS\)/);

  const charges = summarizePositionsCharges(positions, [], [stock]);
  const accordionHtml = renderToStaticMarkup(
    React.createElement(StockChargeAccordionItem, {
      item: charges.items[0],
      isDelivery: false,
      isExpanded: false,
      onToggle: () => {},
    })
  );
  assert.match(accordionHtml, />SELL<\/span>/);
});

test('OrderPriceInputs uses ₹0.01 step/min for limit and trigger inputs and offers one-click market price fill', () => {
  let priceText = '15.00';
  let showTypes = true;
  let error = 'stale';
  const baseProps = {
    planConfig: SUBSCRIPTION_PLANS.advanced,
    orderType: 'LIMIT' as const,
    ltp: 15.29,
    priceText,
    setPriceText: (v: React.SetStateAction<string>) => { priceText = typeof v === 'function' ? v(priceText) : v; },
    triggerText: '15.44',
    setTriggerText: () => {},
    setError: (v: React.SetStateAction<string>) => { error = typeof v === 'function' ? v(error) : v; },
    showTypes,
    setShowTypes: (v: React.SetStateAction<boolean>) => { showTypes = typeof v === 'function' ? v(showTypes) : v; },
    accent: '#00B386',
    needsPrice: true,
    needsTrigger: false,
    switchType: () => {},
  };

  const limitHtml = renderToStaticMarkup(React.createElement(OrderPriceInputs, baseProps));
  assert.match(limitHtml, /aria-label="Limit price"[^>]*step="0\.01"/);
  assert.match(limitHtml, /aria-label="Limit price"[^>]*min="0\.01"/);
  assert.doesNotMatch(limitHtml, /step="0\.05"/);
  assert.match(limitHtml, /Use market \(₹15\.29\)/);

  const tree = OrderPriceInputs(baseProps);
  const useMarketBtn = findElement(tree, (el) => el.type === 'button' && el.props.title === 'Use current market price (LTP)');
  assert.ok(useMarketBtn, 'Expected Use market button to be rendered');
  (useMarketBtn.props.onClick as () => void)();
  assert.equal(priceText, '15.29');
  assert.equal(showTypes, false);
  assert.equal(error, '');

  const slHtml = renderToStaticMarkup(
    React.createElement(OrderPriceInputs, { ...baseProps, orderType: 'SL', needsTrigger: true })
  );
  assert.match(slHtml, /aria-label="Trigger price"[^>]*step="0\.01"/);
  assert.match(slHtml, /aria-label="Trigger price"[^>]*min="0\.01"/);

  const marketHtml = renderToStaticMarkup(
    React.createElement(OrderPriceInputs, { ...baseProps, orderType: 'MARKET', needsPrice: false })
  );
  assert.doesNotMatch(marketHtml, /Use market \(/);
});
