import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyOptimisticExitAllPositions,
  buildExitAllToast,
} from '../features/virtual-trading/utils/exitAllPositions';
import { createExpressApp } from '../server/app';
import { issueSessionToken, resolveOrCreateCanonicalUser } from '../server/auth/authService';
import { DurableStore } from '../server/storage/durableStore';
import {
  exitAllAuthoritativePositions,
  getOrCreateTradingLedger,
  submitAuthoritativeOrder,
} from '../server/trading/tradingLedger';
import { getIndianMarketStatus } from '../utils/marketHours';
import { invokeExpressApp, makeSampleStock } from './adminTestHelpers';

// Tuesday, 15 Dec 2026 11:00 AM IST -> NSE regular session OPEN
const MARKET_OPEN_TS = Date.UTC(2026, 11, 15, 5, 30, 0);
// Tuesday, 15 Dec 2026 07:00 PM IST -> NSE POST_CLOSE
const MARKET_CLOSED_TS = Date.UTC(2026, 11, 15, 13, 30, 0);

function createBeginnerUser(store: DurableStore, email: string) {
  const user = resolveOrCreateCanonicalUser(
    { email, name: 'Intraday Trader', authProvider: 'email' },
    store,
    MARKET_OPEN_TS - 86_400_000
  );
  user.subscriptionTier = 'beginner';
  user.subscriptionStatus = 'active';
  user.subscriptionExpiresAt = MARKET_OPEN_TS + 30 * 86_400_000;
  return user;
}

test('exitAllAuthoritativePositions squares off both Long and Short intraday positions atomically and is idempotent', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const user = createBeginnerUser(store, 'exitall.live@example.com');

  const quotesOpen: Record<string, ReturnType<typeof makeSampleStock>> = {
    RELIANCE: makeSampleStock('RELIANCE', 2500, MARKET_OPEN_TS),
    TCS: makeSampleStock('TCS', 4000, MARKET_OPEN_TS),
  };

  // Open 1 LONG (RELIANCE BUY 10) and 1 SHORT (TCS SELL 5)
  const openLong = await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'RELIANCE', stockName: 'Reliance', action: 'BUY', product: 'INTRADAY', orderType: 'MARKET', exchange: 'NSE', quantity: 10 },
    quoteResolver: async (sym) => quotesOpen[sym] ?? null,
    store,
    now: MARKET_OPEN_TS,
  });
  assert.equal(openLong.success, true);

  const openShort = await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'TCS', stockName: 'TCS', action: 'SELL', product: 'INTRADAY', orderType: 'MARKET', exchange: 'NSE', quantity: 5 },
    quoteResolver: async (sym) => quotesOpen[sym] ?? null,
    store,
    now: MARKET_OPEN_TS + 1000,
  });
  assert.equal(openShort.success, true);
  assert.equal(getOrCreateTradingLedger(user.uid, store, MARKET_OPEN_TS).positions.length, 2);

  // Prices move in our favor: RELIANCE 2500 -> 2550 (+500), TCS 4000 -> 3950 (+250)
  const exitTs = MARKET_OPEN_TS + 60_000;
  const quotesExit: Record<string, ReturnType<typeof makeSampleStock>> = {
    RELIANCE: makeSampleStock('RELIANCE', 2550, exitTs),
    TCS: makeSampleStock('TCS', 3950, exitTs),
  };

  const exitRes = await exitAllAuthoritativePositions({
    userId: user.uid,
    idempotencyKey: 'exitall_test_1',
    quoteResolver: async () => quotesExit,
    store,
    now: exitTs,
  });

  assert.equal(exitRes.status, 200);
  assert.equal(exitRes.success, true);
  assert.equal(exitRes.totalCount, 2);
  assert.equal(exitRes.exitedCount, 2);
  assert.equal(exitRes.scheduledCount, 0);
  assert.equal(exitRes.failedCount, 0);
  assert.equal(exitRes.ledger?.positions.length, 0);
  assert.equal(exitRes.ledger?.executions.length, 4); // 2 entries + 2 exits

  const balanceAfterExit = exitRes.ledger!.balance;
  // Started at 100,000 + ~750 gross profit - small statutory charges -> strictly > 100,600
  assert.ok(balanceAfterExit > 100_600, `Expected net profitable balance > 100600, got ${balanceAfterExit}`);

  // Retrying exit-all with same key is a safe no-op
  const retryRes = await exitAllAuthoritativePositions({
    userId: user.uid,
    idempotencyKey: 'exitall_test_1',
    quoteResolver: async () => quotesExit,
    store,
    now: exitTs + 2000,
  });
  assert.equal(retryRes.status, 200);
  assert.equal(retryRes.totalCount, 0);
  assert.equal(retryRes.ledger?.positions.length, 0);
  assert.equal(retryRes.ledger?.balance, balanceAfterExit);
});

test('exitAllAuthoritativePositions handles partial missing quotes, AMO scheduling when closed, and Free-tier entitlement', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const user = createBeginnerUser(store, 'exitall.partial@example.com');
  const quotesOpen = {
    INFY: makeSampleStock('INFY', 1500, MARKET_OPEN_TS),
    HDFCBANK: makeSampleStock('HDFCBANK', 1700, MARKET_OPEN_TS),
  };

  await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'INFY', stockName: 'Infosys', action: 'BUY', product: 'INTRADAY', orderType: 'MARKET', exchange: 'NSE', quantity: 10 },
    quoteResolver: async (sym) => quotesOpen[sym as keyof typeof quotesOpen] ?? null,
    store,
    now: MARKET_OPEN_TS,
  });
  await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'HDFCBANK', stockName: 'HDFC Bank', action: 'BUY', product: 'INTRADAY', orderType: 'MARKET', exchange: 'NSE', quantity: 10 },
    quoteResolver: async (sym) => quotesOpen[sym as keyof typeof quotesOpen] ?? null,
    store,
    now: MARKET_OPEN_TS + 1000,
  });

  // Only INFY quote is available -> INFY exits, HDFCBANK stays open and is reported in failedCount
  const partialRes = await exitAllAuthoritativePositions({
    userId: user.uid,
    quoteResolver: async () => ({ INFY: makeSampleStock('INFY', 1520, MARKET_OPEN_TS + 5000) }),
    store,
    now: MARKET_OPEN_TS + 5000,
  });
  assert.equal(partialRes.status, 200);
  assert.equal(partialRes.success, true);
  assert.equal(partialRes.exitedCount, 1);
  assert.equal(partialRes.failedCount, 1);
  assert.equal(partialRes.ledger?.positions.length, 1);
  assert.equal(partialRes.ledger?.positions[0].symbol, 'HDFCBANK');

  // After market close -> remaining HDFCBANK exit is scheduled as AMO
  const amoRes = await exitAllAuthoritativePositions({
    userId: user.uid,
    quoteResolver: async () => ({ HDFCBANK: makeSampleStock('HDFCBANK', 1710, MARKET_CLOSED_TS) }),
    store,
    now: MARKET_CLOSED_TS,
  });
  assert.equal(amoRes.status, 200);
  assert.equal(amoRes.scheduledCount, 1);
  assert.equal(amoRes.exitedCount, 0);

  // Free user cannot invoke intraday exit-all -> 403
  const freeUser = resolveOrCreateCanonicalUser(
    { email: 'free.exitall@example.com', name: 'Free User', authProvider: 'email' },
    store,
    MARKET_OPEN_TS
  );
  const freeRes = await exitAllAuthoritativePositions({
    userId: freeUser.uid,
    quoteResolver: async () => ({}),
    store,
    now: MARKET_OPEN_TS,
  });
  assert.equal(freeRes.status, 403);
  assert.equal(freeRes.code, 'PRODUCT_ENTITLEMENT_REQUIRED');
});

test('POST /api/paper-trading/positions/exit-all enforces auth and optimistic client helper mirrors exit-all behavior', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const app = createExpressApp(store);

  const unauth = await invokeExpressApp(app, 'POST', '/api/paper-trading/positions/exit-all', {}, {});
  assert.equal(unauth.status, 401);

  const user = createBeginnerUser(store, 'route.exitall@example.com');
  const session = issueSessionToken({
    uid: user.uid,
    email: user.email,
    name: user.name,
    authProvider: 'email',
  });
  const emptyRes = await invokeExpressApp(
    app,
    'POST',
    '/api/paper-trading/positions/exit-all',
    { Authorization: `Bearer ${session.token}` },
    { idempotencyKey: 'exitall_route_1' }
  );
  assert.equal(emptyRes.status, 200);
  const emptyBody = JSON.parse(emptyRes.body) as { success: boolean; totalCount: number };
  assert.equal(emptyBody.success, true);
  assert.equal(emptyBody.totalCount, 0);

  // Client optimistic batch exit
  const relStock = makeSampleStock('RELIANCE', 2540, MARKET_OPEN_TS);
  const tcsStock = makeSampleStock('TCS', 3960, MARKET_OPEN_TS);
  const optimistic = applyOptimisticExitAllPositions({
    engineState: {
      balance: 90_000,
      holdings: [],
      positions: [
        { id: 'pos_1', symbol: 'RELIANCE', stockName: 'Reliance', action: 'BUY', quantity: 10, entryPrice: 2500, exchange: 'NSE', marginBlocked: 5000, leverage: 5, timestamp: MARKET_OPEN_TS - 60_000 },
        { id: 'pos_2', symbol: 'TCS', stockName: 'TCS', action: 'SELL', quantity: 5, entryPrice: 4000, exchange: 'NSE', marginBlocked: 4000, leverage: 5, timestamp: MARKET_OPEN_TS - 30_000 },
      ],
      orders: [],
      executedOrderKeys: [],
    },
    stocks: [relStock, tcsStock],
    selectedStock: relStock,
    marketStatus: getIndianMarketStatus(MARKET_OPEN_TS),
    now: MARKET_OPEN_TS,
    batchIdempotencyKey: 'opt_batch_1',
  });

  assert.equal(optimistic.totalCount, 2);
  assert.deepEqual(optimistic.exitedSymbols, ['RELIANCE', 'TCS']);
  assert.equal(optimistic.failedSymbols.length, 0);
  assert.equal(optimistic.state.positions.length, 0);

  const toast = buildExitAllToast({
    totalCount: 2,
    exitedCount: 2,
    scheduledCount: 0,
    failedCount: 0,
    symbols: optimistic.exitedSymbols,
  });
  assert.equal(toast.type, 'success');
  assert.match(toast.title, /Exited 2 intraday positions/i);
});
