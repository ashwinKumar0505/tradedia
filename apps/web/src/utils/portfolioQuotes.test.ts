import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  portfolioQuoteSymbols,
  mergePortfolioQuote,
  mergeLiveStocksBatch,
  selectBestStockQuote,
  upsertStockQuote,
} from './portfolioQuotes';
import { summarizePortfolio } from './portfolio';
import { UpstoxMarketDataProvider } from '../server/providers/upstoxProvider';
import type { Holding, Stock, IntradayPosition, Order } from '../types/market';

const position = { symbol: 'MANAPPURAM', exchange: 'NSE' } as IntradayPosition;
const quote = { symbol: 'MANAPPURAM', exchange: 'NSE', price: 318.25 } as Stock;

function makeLiveStock(symbol: string, price: number, overrides: Partial<Stock> = {}): Stock {
  return {
    symbol,
    name: `${symbol} Ltd.`,
    sector: 'Equities',
    exchange: 'NSE',
    price,
    previousClose: price,
    change: 0,
    changePercent: 0,
    open: price,
    high: price,
    low: price,
    close: price,
    volume: 1000,
    week52High: price * 1.1,
    week52Low: price * 0.9,
    fundamentals: {
      available: false, source: 'unavailable', marketCap: null, peRatio: null, pbRatio: null,
      industryPe: null, debtToEquity: null, roe: null, divYield: null, eps: null, bookValue: null,
    },
    about: `${symbol} test`,
    sparkline: [price, price],
    quoteTimestamp: 1_700_000_000_000,
    fetchedAt: 1_700_000_000_000,
    freshness: 'LIVE',
    isStale: false,
    providerAvailable: true,
    isTradableQuote: true,
    ...overrides,
  };
}

test('restores search-only symbols from persisted positions, pending orders, and scheduled AMO orders', () => {
  assert.deepEqual(portfolioQuoteSymbols([], [position, position], [
    { symbol: 'HDFCLIFE', exchange: 'NSE', status: 'PENDING' } as Order,
    { symbol: 'RELIANCE', exchange: 'NSE', status: 'SCHEDULED' } as Order,
    { symbol: 'OLD', exchange: 'NSE', status: 'EXECUTED' } as Order,
  ]), ['HDFCLIFE', 'MANAPPURAM', 'RELIANCE']);
  assert.deepEqual(mergePortfolioQuote([], 'MANAPPURAM', quote), [quote]);
});

test('refreshes an existing quote without duplicating the stock', () => {
  const updated = mergePortfolioQuote([quote], 'MANAPPURAM', { ...quote, price: 320 });
  assert.equal(updated.length, 1);
  assert.equal(updated[0].price, 320);
});

test('invalid or mismatched quotes never overwrite a valid quote', () => {
  const stocks = [quote];
  for (const bad of [NaN, Infinity, 0, -1]) assert.equal(mergePortfolioQuote(stocks, 'MANAPPURAM', { ...quote, price: bad }), stocks);
  assert.equal(mergePortfolioQuote(stocks, 'MANAPPURAM', { ...quote, exchange: 'BSE' }), stocks);
  assert.equal(mergePortfolioQuote(stocks, 'MANAPPURAM', { ...quote, symbol: 'OTHER' }), stocks);
});

test('mergeLiveStocksBatch preserves non-catalog holdings as live/tradable and appends extra bulk symbols', () => {
  const now = 1_700_000_010_000;
  const reliance = makeLiveStock('RELIANCE', 1280.8);
  const gail = makeLiveStock('GAIL', 200.0);

  // Catalog batch only includes RELIANCE; GAIL is outside expectedSymbols so it must NOT be marked stale
  const afterCatalogPoll = mergeLiveStocksBatch({
    prevStocks: [reliance, gail],
    incomingStocks: [makeLiveStock('RELIANCE', 1285.5, { quoteTimestamp: now, fetchedAt: now })],
    expectedSymbols: new Set(['RELIANCE']),
    currentStatus: { isOpen: true },
    serverFreshness: 'LIVE',
    now,
  });

  const updatedRel = afterCatalogPoll.find((s) => s.symbol === 'RELIANCE')!;
  const preservedGail = afterCatalogPoll.find((s) => s.symbol === 'GAIL')!;
  assert.equal(updatedRel.price, 1285.5);
  assert.equal(updatedRel.tickDirection, 'up');
  assert.equal(preservedGail.price, 200.0);
  assert.equal(preservedGail.isStale, false);
  assert.equal(preservedGail.providerAvailable, true);
  assert.equal(preservedGail.isTradableQuote, true);

  // Bulk batch including newly bought non-catalog stock appends and updates Account value immediately
  const afterBulkPoll = mergeLiveStocksBatch({
    prevStocks: [reliance],
    incomingStocks: [
      makeLiveStock('RELIANCE', 1290.0, { quoteTimestamp: now, fetchedAt: now }),
      makeLiveStock('GAIL', 204.5, { quoteTimestamp: now, fetchedAt: now }),
    ],
    expectedSymbols: new Set(['RELIANCE', 'GAIL']),
    currentStatus: { isOpen: true },
    serverFreshness: 'LIVE',
    now,
  });
  const holdings: Holding[] = [
    { symbol: 'RELIANCE', stockName: 'Reliance', quantity: 50, averagePrice: 1280.8, totalInvested: 64040, exchange: 'NSE' },
    { symbol: 'GAIL', stockName: 'GAIL', quantity: 100, averagePrice: 200.0, totalInvested: 20000, exchange: 'NSE' },
  ];
  const summary = summarizePortfolio(4915812.56, holdings, [], [], afterBulkPoll);
  // RELIANCE +9.20 * 50 = +460, GAIL +4.50 * 100 = +450 -> total unrealized = +910
  assert.equal(Math.round(summary.unrealized * 100) / 100, 910);
  assert.equal(Math.round(summary.equity * 100) / 100, 5000762.56);
});

test('selectBestStockQuote prefers fresher tradable quote and upsertStockQuote inserts bought stock immediately', () => {
  const staleGail = makeLiveStock('GAIL', 200, { isStale: true, providerAvailable: false, freshness: 'STALE', fetchedAt: 100 });
  const freshGail = makeLiveStock('GAIL', 201.5, { isStale: false, providerAvailable: true, freshness: 'LIVE', fetchedAt: 200 });

  const best = selectBestStockQuote([staleGail], freshGail, 'GAIL', 'NSE');
  assert.equal(best?.price, 201.5);
  assert.equal(best?.isStale, false);

  const inserted = upsertStockQuote([makeLiveStock('RELIANCE', 1280.8)], freshGail);
  assert.equal(inserted.length, 2);
  assert.equal(inserted[1].symbol, 'GAIL');
  assert.equal(inserted[1].price, 201.5);
});

test('Upstox provider honors forceRefresh after cooldown floor so live Account value updates promptly', async () => {
  let price = 1280.8;
  let fetchCount = 0;
  const baseTs = Date.parse('2026-03-04T05:30:00.000Z');
  const fakeFetch: typeof fetch = async () => {
    fetchCount += 1;
    const p = price;
    return new Response(
      JSON.stringify({
        status: 'success',
        data: {
          'NSE_EQ:RELIANCE': {
            instrument_token: 'NSE_EQ|INE002A01018',
            symbol: 'RELIANCE',
            last_price: p,
            net_change: 0,
            volume: 1000,
            last_trade_time: String(baseTs + fetchCount * 2000),
            ohlc: { open: 1280, high: 1295, low: 1275, close: 1280 },
          },
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  };
  const provider = new UpstoxMarketDataProvider({
    env: { UPSTOX_ANALYTICS_TOKEN: 'test-token' },
    fetchFn: fakeFetch,
  });

  const first = await provider.getStockQuotes(['RELIANCE'], baseTs);
  assert.equal(first.data?.[0].price, 1280.8);
  assert.equal(fetchCount, 1);

  price = 1286.4;
  // Within 4s default TTL without forceRefresh -> cached
  const cached = await provider.getStockQuotes(['RELIANCE'], baseTs + 2000);
  assert.equal(cached.data?.[0].price, 1280.8);
  assert.equal(fetchCount, 1);

  // With forceRefresh after 1.5s cooldown -> fetches fresh price
  const forced = await provider.getStockQuotes(['RELIANCE'], baseTs + 2000, { forceRefresh: true });
  assert.equal(forced.data?.[0].price, 1286.4);
  assert.equal(fetchCount, 2);

  // After 4s default TTL -> normal poll fetches fresh price
  price = 1291.2;
  const expired = await provider.getStockQuotes(['RELIANCE'], baseTs + 6500);
  assert.equal(expired.data?.[0].price, 1291.2);
  assert.equal(fetchCount, 3);
});
