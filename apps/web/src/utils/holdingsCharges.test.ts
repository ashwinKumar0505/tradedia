import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChargesBreakdownRows, StockChargeAccordionItem } from '../features/virtual-trading/components/HoldingsChargesBreakdownList';
import { HoldingsTable } from '../features/virtual-trading/components/HoldingsTable';
import type { Holding, Order, Stock } from '../types/market';
import { holdingChargeKey, summarizeHoldingsCharges, summarizePositionsCharges } from './holdingsCharges';
import { applyFill, type EngineState } from './orderEngine';
import { summarizePortfolio } from './portfolio';

const near = (actual: number, expected: number, tol = 0.011) =>
  assert.ok(Math.abs(actual - expected) < tol, `${actual} != ${expected}`);

const stockQuote = (symbol: string, price: number, exchange: 'NSE' | 'BSE' = 'NSE'): Stock =>
  ({ symbol, name: `${symbol} Ltd.`, exchange, price } as Stock);

test('reconciles RELIANCE + HDFCBANK delivery buy charges and net returns to the exact paisa', () => {
  let state: EngineState = { balance: 5_000_000, holdings: [], positions: [] };
  const orders: Order[] = [];

  const rel = applyFill(state, {
    symbol: 'RELIANCE', stockName: 'Reliance Industries Ltd.', action: 'BUY', product: 'DELIVERY',
    orderType: 'MARKET', exchange: 'NSE', quantity: 100, fillPrice: 1280.7, timestamp: 1_000, executedAt: 1_000,
  });
  assert.equal(rel.ok, true);
  state = rel.state;
  orders.unshift(rel.order);

  const hdfc = applyFill(state, {
    symbol: 'HDFCBANK', stockName: 'HDFC Bank Ltd.', action: 'BUY', product: 'DELIVERY',
    orderType: 'MARKET', exchange: 'NSE', quantity: 100, fillPrice: 864.65, timestamp: 2_000, executedAt: 2_000,
  });
  assert.equal(hdfc.ok, true);
  state = hdfc.state;
  orders.unshift(hdfc.order);

  const stocks = [stockQuote('RELIANCE', 1282.3), stockQuote('HDFCBANK', 868.45)];
  const tab = summarizeHoldingsCharges(state.holdings, orders, stocks);
  const portfolio = summarizePortfolio(state.balance, state.holdings, state.positions, orders, stocks);

  const relDetail = tab.byKey[holdingChargeKey('RELIANCE', 'NSE')];
  const hdfcDetail = tab.byKey[holdingChargeKey('HDFCBANK', 'NSE')];

  near(relDetail.entryCharges, 175.54);
  near(relDetail.entryBreakdown.stt, 128);
  near(relDetail.entryBreakdown.brokerage, 20);
  near(relDetail.entryBreakdown.stampDuty, 19);
  near(relDetail.grossReturn!, 160);
  near(relDetail.netReturnAfterCharges!, -15.54);
  assert.equal(relDetail.isEstimatedEntry, false);

  near(hdfcDetail.entryCharges, 125.94);
  near(hdfcDetail.entryBreakdown.stt, 86);
  near(hdfcDetail.grossReturn!, 380);
  near(hdfcDetail.netReturnAfterCharges!, 254.06);

  near(tab.grossReturns!, 540);
  near(tab.entryCharges, 301.48);
  near(tab.netReturnsAfterCharges!, 238.52);
  near(tab.netReturnsAfterCharges!, portfolio.netPnl);
  assert.ok((tab.exitBreakdown?.dp ?? 0) > 47);
});

test('partial sells scale open entry charges proportionally and full close resets prior cycle', () => {
  let state: EngineState = { balance: 1_000_000, holdings: [], positions: [] };
  const orders: Order[] = [];
  const run = (action: 'BUY' | 'SELL', quantity: number, fillPrice: number, ts: number) => {
    const res = applyFill(state, {
      symbol: 'TCS', stockName: 'TCS Ltd.', action, product: 'DELIVERY',
      orderType: 'MARKET', exchange: 'NSE', quantity, fillPrice, timestamp: ts, executedAt: ts,
    });
    assert.equal(res.ok, true);
    state = res.state;
    orders.unshift(res.order);
    return res.order;
  };

  const firstBuy = run('BUY', 100, 1000, 1_000);
  run('SELL', 50, 1050, 2_000);
  const afterPartial = summarizeHoldingsCharges(state.holdings, orders, [stockQuote('TCS', 1050)]);
  near(afterPartial.entryCharges, (firstBuy.charges ?? 0) / 2);

  run('SELL', 50, 1050, 3_000);
  const secondBuy = run('BUY', 10, 1100, 4_000);
  const afterRebuy = summarizeHoldingsCharges(state.holdings, orders, [stockQuote('TCS', 1120)]);
  near(afterRebuy.entryCharges, secondBuy.charges ?? 0);
  assert.equal(afterRebuy.items[0].orderCount, 1);
  assert.equal(afterRebuy.items[0].isEstimatedEntry, false);
});

test('falls back to estimated entry charges for legacy holdings without order history and handles missing quotes', () => {
  const holdings: Holding[] = [
    { symbol: 'INFY', stockName: 'Infosys Ltd.', quantity: 50, averagePrice: 1500, totalInvested: 75000, exchange: 'NSE' },
  ];
  const summary = summarizeHoldingsCharges(holdings, [], []);
  assert.equal(summary.items[0].isEstimatedEntry, true);
  assert.ok(summary.entryCharges > 90);
  assert.equal(summary.grossReturns, null);
  assert.equal(summary.netReturnsAfterCharges, null);
  assert.equal(summary.estimatedExitCharges, null);
});

test('tracks intraday open entry charges across partial close and reversal', () => {
  let state: EngineState = { balance: 1_000_000, holdings: [], positions: [] };
  const orders: Order[] = [];
  const run = (action: 'BUY' | 'SELL', quantity: number, fillPrice: number, ts: number) => {
    const res = applyFill(state, {
      symbol: 'SBIN', stockName: 'SBI', action, product: 'INTRADAY',
      orderType: 'MARKET', exchange: 'NSE', quantity, fillPrice, timestamp: ts, executedAt: ts,
    });
    assert.equal(res.ok, true);
    state = res.state;
    orders.unshift(res.order);
    return res.order;
  };

  run('BUY', 100, 800, 1_000);
  const rev = run('SELL', 150, 810, 2_000); // closes 100 long, opens 50 short
  const posSummary = summarizePositionsCharges(state.positions, orders, [stockQuote('SBIN', 805)]);
  assert.equal(posSummary.items.length, 1);
  near(posSummary.entryCharges, (rev.charges ?? 0) * (50 / 150));
  near(posSummary.grossReturns!, 250);
  near(posSummary.netReturnsAfterCharges!, 250 - posSummary.entryCharges);
});

test('keeps HoldingsTable free of Charges column while rendering statutory breakdown accordion markup', () => {
  const holdings: Holding[] = [
    { symbol: 'RELIANCE', stockName: 'Reliance Industries Ltd.', quantity: 100, averagePrice: 1280.7, totalInvested: 128070, exchange: 'NSE' },
  ];
  const stocks = [stockQuote('RELIANCE', 1282.3)];
  const tab = summarizeHoldingsCharges(holdings, [], stocks);
  const key = holdingChargeKey('RELIANCE', 'NSE');

  const tableHtml = renderToStaticMarkup(
    React.createElement(HoldingsTable, {
      rows: [{ key, symbol: 'RELIANCE', name: 'Reliance Industries Ltd.', exchange: 'NSE', quantity: 100, average: 1280.7, cost: 128070, side: 'BUY' }],
      isDelivery: true,
      findStock: () => stocks[0],
      selectStockBySymbol: () => {},
      openOrderModal: () => {},
    })
  );
  assert.doesNotMatch(tableHtml, />Charges</);
  assert.doesNotMatch(tableHtml, /Net −₹15\.54/);
  assert.match(tableHtml, /\+₹160\.00/);

  const accordionHtml = renderToStaticMarkup(
    React.createElement(StockChargeAccordionItem, {
      item: tab.items[0],
      isDelivery: true,
      isExpanded: true,
      onToggle: () => {},
    })
  );
  assert.match(accordionHtml, /STT \(Securities Transaction Tax\)/);
  assert.match(accordionHtml, /Stamp duty/);
  assert.match(accordionHtml, /Est\. exit charges at LTP/);

  const rowsHtml = renderToStaticMarkup(
    React.createElement(ChargesBreakdownRows, { breakdown: tab.exitBreakdown!, isDelivery: true, isExit: true })
  );
  assert.match(rowsHtml, /DP charges \(incl\. GST\)/);
});
