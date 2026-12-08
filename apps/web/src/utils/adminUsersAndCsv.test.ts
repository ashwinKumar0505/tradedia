import assert from 'node:assert/strict';
import test from 'node:test';
import { buildUsersCsvExport, sanitizeCsvCell } from '../server/admin/adminCsvExport';
import { getAdminUserDetail } from '../server/admin/adminUserDetailService';
import {
  filterAndSortCanonicalUsers,
  parseAdminUsersQuery,
  queryAdminUsersPage,
} from '../server/admin/adminUsersService';
import { resolveCanonicalUserAccounts } from '../server/admin/canonicalUsers';
import { resolveOrCreateCanonicalUser } from '../server/auth/authService';
import { DurableStore } from '../server/storage/durableStore';

const NOW = Date.UTC(2026, 11, 8, 6, 30, 0); // 2026-12-08 12:00 IST
const DAY_MS = 24 * 60 * 60 * 1000;

function seedTestStore(): DurableStore {
  const store = new DurableStore({ inMemoryOnly: true });

  const u1 = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_free', email: 'alice@example.com', name: 'Alice Free', authProvider: 'email' },
    store,
    NOW - 40 * DAY_MS
  );
  delete u1.lastActiveAt; // Simulate legacy record without activity tracking
  delete u1.activityTrackingStartedAt;

  // Duplicate historical account for alice@example.com — must NOT be double counted
  store.getState().users['u_free_legacy_dup'] = {
    ...u1,
    uid: 'u_free_legacy_dup',
    name: 'Alice Duplicate',
    createdAt: NOW - 50 * DAY_MS,
  };

  const u2 = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_beg_cancelled', email: 'bob@example.com', name: 'Bob Beginner', authProvider: 'google' },
    store,
    NOW - 5 * DAY_MS
  );
  u2.subscriptionTier = 'beginner';
  u2.subscriptionBillingCycle = 'monthly';
  u2.subscriptionStatus = 'cancelled';
  u2.subscriptionExpiresAt = NOW + 10 * DAY_MS; // Cancelled, but STILL active paid access!
  u2.lastActiveAt = NOW - 1 * DAY_MS;

  const u3 = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_adv_expired', email: 'carol@example.com', name: 'Carol Expired', authProvider: 'google' },
    store,
    NOW - 20 * DAY_MS
  );
  u3.subscriptionTier = 'advanced';
  u3.subscriptionBillingCycle = 'yearly';
  u3.subscriptionStatus = 'active';
  u3.subscriptionExpiresAt = NOW - 1000; // Expired 1 second ago -> effective Free + status expired
  u3.lastActiveAt = NOW - 10 * DAY_MS;

  const u4 = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_adv_active', email: 'dave@example.com', name: '=CMD|calc', authProvider: 'email' },
    store,
    NOW - 1000
  );
  u4.subscriptionTier = 'advanced';
  u4.subscriptionBillingCycle = 'yearly';
  u4.subscriptionStatus = 'active';
  u4.subscriptionExpiresAt = NOW + 200 * DAY_MS;
  u4.subscriptionAutoPay = true;
  u4.lastActiveAt = NOW;
  u4.firstPaperTradeAt = NOW - 500;
  u4.lastPaperTradeAt = NOW - 500;
  u4.paperTradeExecutionCount = 3;

  store.getState().billingHistory[u4.uid] = [
    {
      id: 'bill_1',
      userId: u4.uid,
      paymentId: 'pay_secret_123',
      orderId: 'order_secret_123',
      subscriptionId: 'sub_secret_123',
      planName: 'Tradedia Advanced Yearly',
      tier: 'advanced',
      billingCycle: 'yearly',
      amountINR: 1999,
      currency: 'INR',
      status: 'captured',
      createdAt: NOW - 2000,
      receiptUrl: null,
      description: 'Annual plan',
    },
  ];

  return store;
}

test('Canonical deduplication, effective package vs billing status, search, filters, sorting, and pagination', () => {
  const store = seedTestStore();

  // 5 raw entries in state.users, but only 4 canonical accounts
  assert.equal(Object.keys(store.getState().users).length, 5);
  assert.equal(resolveCanonicalUserAccounts(store, NOW).length, 4);

  const allPage = queryAdminUsersPage(store, parseAdminUsersQuery({}), NOW);
  assert.equal(allPage.summary.all, 4);
  assert.equal(allPage.summary.free, 2); // Alice + Carol (expired Advanced -> Free)
  assert.equal(allPage.summary.beginner, 1); // Bob (cancelled but unexpired -> Beginner)
  assert.equal(allPage.summary.advanced, 1); // Dave
  assert.equal(allPage.totalMatching, 4);

  // Case-insensitive search by email/name
  const searchRes = queryAdminUsersPage(store, parseAdminUsersQuery({ q: 'BOB' }), NOW);
  assert.equal(searchRes.totalMatching, 1);
  assert.equal(searchRes.items[0].uid, 'u_beg_cancelled');
  assert.equal(searchRes.items[0].effectivePackage, 'beginner');
  assert.equal(searchRes.items[0].subscriptionStatus, 'cancelled');

  // Filter by expired status catches Carol whose expiry boundary passed
  const expRes = queryAdminUsersPage(store, parseAdminUsersQuery({ status: 'expired' }), NOW);
  assert.equal(expRes.totalMatching, 1);
  assert.equal(expRes.items[0].uid, 'u_adv_expired');
  assert.equal(expRes.items[0].effectivePackage, 'free');

  // Sorting by lastActiveAt puts null (legacy Alice) last
  const sortedActive = queryAdminUsersPage(
    store,
    parseAdminUsersQuery({ sortBy: 'lastActiveAt', sortDir: 'asc' }),
    NOW
  );
  assert.equal(sortedActive.items[sortedActive.items.length - 1].uid, 'u_free');
  assert.equal(sortedActive.items[sortedActive.items.length - 1].lastActiveAt, null);

  // PageSize strictly capped to 25 or 50
  assert.equal(parseAdminUsersQuery({ pageSize: '500' }).pageSize, 25);
  assert.equal(parseAdminUsersQuery({ pageSize: '50' }).pageSize, 50);
});

test('CSV export neutralizes formula injection, enforces row cap, and strips sensitive fields', () => {
  assert.equal(sanitizeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.equal(sanitizeCsvCell('  +cmd'), "'  +cmd");
  assert.equal(sanitizeCsvCell('-1+1'), "'-1+1");
  assert.equal(sanitizeCsvCell('@HYPERLINK'), "'@HYPERLINK");

  const store = seedTestStore();
  const { matched } = filterAndSortCanonicalUsers(store, parseAdminUsersQuery({}), NOW);
  const fullCsv = buildUsersCsvExport(matched, NOW, 100);
  assert.equal(fullCsv.truncated, false);
  assert.equal(fullCsv.exportedCount, 4);
  assert.ok(fullCsv.csv.includes("'=CMD|calc"));
  assert.ok(!fullCsv.csv.includes('pay_secret_123'));

  const capped = buildUsersCsvExport(matched, NOW, 2);
  assert.equal(capped.truncated, true);
  assert.equal(capped.totalMatching, 4);
  assert.equal(capped.exportedCount, 2);
  assert.equal(capped.limit, 2);
});

test('Individual user detail returns Firebase match, allowlisted billing history, and honest legacy nulls', async () => {
  const store = seedTestStore();

  const detail = await getAdminUserDetail({
    userId: 'u_adv_active',
    store,
    now: NOW,
    accountLookup: async ({ uid }) =>
      uid === 'u_adv_active'
        ? { localId: 'u_adv_active', email: 'dave@example.com', emailVerified: true, lastLoginAt: String(NOW - 5000) }
        : null,
  });

  assert.ok(detail);
  assert.equal(detail.account.emailVerified, true);
  assert.equal(detail.account.firebaseMatchStatus, 'matched');
  assert.equal(detail.subscription.billingHistory.length, 1);
  assert.equal('paymentId' in detail.subscription.billingHistory[0], false);
  assert.equal(detail.paperTrading.cumulativeExecutionCount, 3);

  // Legacy user with no tracking returns null (not misleading 0)
  const legacyDetail = await getAdminUserDetail({
    userId: 'u_free',
    store,
    now: NOW,
    accountLookup: async () => null,
  });
  assert.ok(legacyDetail);
  assert.equal(legacyDetail.account.lastActiveAt, null);
  assert.equal(legacyDetail.paperTrading.firstPaperTradeAt, null);
  assert.equal(legacyDetail.paperTrading.cumulativeExecutionCount, null);
  assert.equal(legacyDetail.account.firebaseMatchStatus, 'not_found');
});
