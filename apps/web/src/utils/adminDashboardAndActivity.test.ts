import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  recordUserActivityIfNeeded,
  resetUserActivityTrackerForTests,
} from '../server/activity/userActivityTracker';
import { buildAdminDashboardMetrics } from '../server/admin/adminDashboardService';
import { resolveOrCreateCanonicalUser } from '../server/auth/authService';
import { DurableStore } from '../server/storage/durableStore';
import {
  processAccountBackgroundQueue,
  submitAuthoritativeOrder,
} from '../server/trading/tradingLedger';
import { makeSampleStock } from './adminTestHelpers';

const DAY_MS = 24 * 60 * 60 * 1000;
const IST_MARKET_OPEN = Date.UTC(2026, 11, 8, 5, 0, 0); // Tue 2026-12-08 10:30 IST
const IST_SQUARE_OFF = Date.UTC(2026, 11, 8, 9, 55, 0); // Tue 2026-12-08 15:25 IST

test('Activity tracking persists at most once per IST day and guards concurrent bursts', () => {
  resetUserActivityTrackerForTests();
  const store = new DurableStore({ inMemoryOnly: true });
  let persistCalls = 0;
  const origPersist = store.persist.bind(store);
  store.persist = () => {
    persistCalls += 1;
    origPersist();
  };

  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_act_1', email: 'act@example.com', name: 'Active User', authProvider: 'email' },
    store,
    IST_MARKET_OPEN - 2 * DAY_MS
  );
  persistCalls = 0;

  const first = recordUserActivityIfNeeded(user.uid, store, IST_MARKET_OPEN);
  assert.equal(first, true);
  assert.equal(persistCalls, 1);

  const concurrentResults = Array.from({ length: 10 }, (_, idx) =>
    recordUserActivityIfNeeded(user.uid, store, IST_MARKET_OPEN + (idx + 1) * 60_000)
  );
  assert.equal(concurrentResults.every((r) => r === false), true);
  assert.equal(persistCalls, 1);

  const nextDay = recordUserActivityIfNeeded(user.uid, store, IST_MARKET_OPEN + DAY_MS);
  assert.equal(nextDay, true);
  assert.equal(persistCalls, 2);
});

test('Paper trade execution tracking covers immediate fills, queued fills, RMS square-offs, and idempotent retries', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_trader', email: 'trader@example.com', name: 'Paper Trader', authProvider: 'google' },
    store,
    IST_MARKET_OPEN - 10_000
  );
  user.subscriptionTier = 'beginner';
  user.subscriptionExpiresAt = IST_MARKET_OPEN + 30 * DAY_MS;

  const stock = makeSampleStock('TCS', 3500, IST_MARKET_OPEN);
  const resolver = async () => stock;

  // 1. Immediate market fill + idempotent duplicate retry
  const buy1 = await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'TCS', stockName: 'TCS', action: 'BUY', product: 'INTRADAY', orderType: 'MARKET', exchange: 'NSE', quantity: 2 },
    idempotencyKey: 'idem_buy_1',
    quoteResolver: resolver,
    store,
    now: IST_MARKET_OPEN,
  });
  assert.equal(buy1.success, true);
  assert.equal(user.paperTradeExecutionCount, 1);
  assert.equal(user.firstPaperTradeAt, IST_MARKET_OPEN);
  assert.equal(user.lastPaperTradeAt, IST_MARKET_OPEN);

  const dupRetry = await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'TCS', stockName: 'TCS', action: 'BUY', product: 'INTRADAY', orderType: 'MARKET', exchange: 'NSE', quantity: 2 },
    idempotencyKey: 'idem_buy_1',
    quoteResolver: resolver,
    store,
    now: IST_MARKET_OPEN + 1000,
  });
  assert.equal(dupRetry.success, true);
  assert.equal(user.paperTradeExecutionCount, 1);

  // 2. Queued LIMIT order fills via background queue processor
  const limitOrder = await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'TCS', stockName: 'TCS', action: 'BUY', product: 'DELIVERY', orderType: 'LIMIT', exchange: 'NSE', quantity: 1, limitPrice: 3450 },
    quoteResolver: resolver,
    store,
    now: IST_MARKET_OPEN + 5_000,
  });
  assert.equal(limitOrder.success, true);
  assert.equal(user.paperTradeExecutionCount, 1);

  const lowerQuote = makeSampleStock('TCS', 3440, IST_MARKET_OPEN + 60_000);
  await processAccountBackgroundQueue({
    userId: user.uid,
    quotes: { TCS: lowerQuote },
    store,
    now: IST_MARKET_OPEN + 60_000,
  });
  assert.equal(user.paperTradeExecutionCount, 2);

  // 3. Automatic 3:20 PM IST RMS square-off of intraday position
  const sqQuote = makeSampleStock('TCS', 3510, IST_SQUARE_OFF);
  await processAccountBackgroundQueue({
    userId: user.uid,
    quotes: { TCS: sqQuote },
    store,
    now: IST_SQUARE_OFF,
  });
  assert.equal(user.paperTradeExecutionCount, 3);
  assert.equal(user.lastPaperTradeAt, IST_SQUARE_OFF);
});

test('Dashboard computes IST growth, separate effective package/status, and reliable cohort activation rate', () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const uLegacy = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_leg', email: 'leg@example.com', name: 'Legacy', authProvider: 'email' },
    store,
    IST_MARKET_OPEN - 45 * DAY_MS
  );
  delete uLegacy.activityTrackingStartedAt;
  delete uLegacy.lastActiveAt;

  const uNew1 = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_new_1', email: 'new1@example.com', name: 'New 1', authProvider: 'google' },
    store,
    IST_MARKET_OPEN - 3_600_000
  );
  uNew1.firstPaperTradeAt = IST_MARKET_OPEN - 1_800_000;
  uNew1.lastPaperTradeAt = IST_MARKET_OPEN - 1_800_000;

  const uNew2 = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_new_2', email: 'new2@example.com', name: 'New 2', authProvider: 'email' },
    store,
    IST_MARKET_OPEN - 2 * DAY_MS
  );
  uNew2.subscriptionTier = 'advanced';
  uNew2.subscriptionStatus = 'cancelled';
  uNew2.subscriptionExpiresAt = IST_MARKET_OPEN + 5 * DAY_MS;

  const dash = buildAdminDashboardMetrics(store, '7d', IST_MARKET_OPEN);
  assert.equal(dash.userGrowth.totalUsers, 3);
  assert.equal(dash.userGrowth.newToday, 1);
  assert.equal(dash.userGrowth.newLast7d, 2);
  assert.equal(dash.userGrowth.dailyRegistrations.length, 7);
  assert.equal(dash.subscriptions.advancedUsers, 1);
  assert.equal(dash.subscriptions.cancelledWithActiveAccess, 1);
  assert.equal(dash.paperTrading.activationCohortSize, 2);
  assert.equal(dash.paperTrading.activationCohortActivated, 1);
  assert.equal(dash.paperTrading.activationRatePct, 50);
});

test('Firestore security rules protect all server-owned activity and paper-trade tracking fields', () => {
  const monorepoRules = path.resolve(process.cwd(), '../../firebase/firestore.rules');
  const rulesPath = fs.existsSync(monorepoRules) ? monorepoRules : path.resolve(process.cwd(), 'firestore.rules');
  const rules = fs.readFileSync(rulesPath, 'utf8');
  for (const field of [
    'lastActiveAt',
    'firstPaperTradeAt',
    'lastPaperTradeAt',
    'paperTradeExecutionCount',
    'activityTrackingStartedAt',
  ]) {
    assert.ok(rules.includes(`'${field}'`), `Expected ${field} in firestore.rules`);
  }
});
