import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import { buildUsersCsvExport } from '../server/admin/adminCsvExport';
import { buildAdminDashboardMetrics } from '../server/admin/adminDashboardService';
import { getAdminUserDetail } from '../server/admin/adminUserDetailService';
import {
  filterAndSortCanonicalUsers,
  parseAdminUsersQuery,
  queryAdminUsersPage,
} from '../server/admin/adminUsersService';
import { resolveOrCreateCanonicalUser } from '../server/auth/authService';
import {
  resolveAuthoritativeUserTier,
  validateTradingOrderEntitlement,
} from '../server/entitlements/entitlementService';
import {
  cancelUserSubscription,
  computeAuthoritativePrice,
  isUserEligibleForTrial,
  processRazorpayWebhook,
  reconcileAllExpiredSubscriptions,
  reconcileTrialExpiryIfNeeded,
  resolveTrialConfig,
  verifyAndActivatePayment,
} from '../server/payments/razorpayService';
import { DurableStore } from '../server/storage/durableStore';
import {
  getOrCreateTradingLedger,
  resolveTrialExpiryToFreePortfolio,
  submitAuthoritativeOrder,
} from '../server/trading/tradingLedger';
import { makeSampleStock } from './adminTestHelpers';
import { getSubscriptionStatusDisplay } from './profileBilling';

const DAY_MS = 24 * 60 * 60 * 1000;
const TEST_ENV = {
  NODE_ENV: 'development',
  RAZORPAY_KEY_ID: 'rzp_test_ValidTestKey123',
  RAZORPAY_KEY_SECRET: 'test_razorpay_secret_key_for_unit_tests',
  RAZORPAY_WEBHOOK_SECRET: 'test_razorpay_webhook_secret_unit_tests',
};

function signSubPayment(paymentId: string, subId: string, secret = TEST_ENV.RAZORPAY_KEY_SECRET): string {
  return crypto.createHmac('sha256', secret).update(`${paymentId}|${subId}`).digest('hex');
}

function signWebhook(rawBody: Buffer, secret = TEST_ENV.RAZORPAY_WEBHOOK_SECRET): string {
  return crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
}

test('7-day ₹9 Advanced trial config, eligibility, verification, ₹50L capital boost, and Day-7 auto-conversion', async () => {
  const cfgDefault = resolveTrialConfig({});
  assert.equal(cfgDefault.upfrontINR, 9);
  assert.equal(cfgDefault.upfrontPaise, 900);
  assert.equal(cfgDefault.durationDays, 7);
  assert.equal(cfgDefault.targetTier, 'advanced');
  assert.equal(cfgDefault.renewalCycle, 'monthly');
  assert.equal(cfgDefault.renewalAmountINR, 599);

  const cfgCustom = resolveTrialConfig({ TRIAL_UPFRONT_INR: '19', TRIAL_DURATION_DAYS: '14' });
  assert.equal(cfgCustom.upfrontINR, 19);
  assert.equal(cfgCustom.durationDays, 14);

  const store = new DurableStore({ inMemoryOnly: true });
  const t0 = Date.UTC(2026, 11, 1, 5, 0, 0);
  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_trial_1', email: 'trial.trader@example.com', name: 'Trial Trader', authProvider: 'google' },
    store,
    t0
  );

  assert.equal(isUserEligibleForTrial(user, store, t0).eligible, true);

  const quote = computeAuthoritativePrice({
    targetTier: 'advanced',
    billingCycle: 'monthly',
    userAccount: user,
    isTrial: true,
    store,
    now: t0,
  });
  assert.equal(quote.isTrial, true);
  assert.equal(quote.payableINR, 9);
  assert.equal(quote.amountInPaise, 900);
  assert.equal(quote.fullPriceINR, 599);
  assert.equal(quote.trialEndsAt, t0 + 7 * DAY_MS);

  const subId = 'sub_trial_adv_001';
  store.getState().paymentIntents[subId] = {
    intentId: subId, userId: user.uid, userEmail: user.email,
    tier: 'advanced', billingCycle: 'monthly', paymentType: 'subscription',
    expectedAmountPaise: 900, fullPriceINR: 599, creditAppliedINR: 0,
    currency: 'INR', status: 'created', isTrial: true, trialDays: 7, trialEndsAt: quote.trialEndsAt,
    createdAt: t0,
  };

  const verifyRes = await verifyAndActivatePayment({
    authenticatedUserId: user.uid,
    razorpaySubscriptionId: subId,
    razorpayPaymentId: 'pay_trial_001',
    razorpaySignature: signSubPayment('pay_trial_001', subId),
    reportedAmountPaise: 900,
    reportedCurrency: 'INR',
    store,
    env: TEST_ENV,
    now: t0,
  });
  assert.equal(verifyRes.status, 200);
  assert.equal(verifyRes.verified, true);
  assert.equal(user.subscriptionTier, 'advanced');
  assert.equal(user.subscriptionStatus, 'trialing');
  assert.equal(user.subscriptionExpiresAt, t0 + 7 * DAY_MS);
  assert.equal(user.trialUpfrontAmountINR, 9);
  assert.equal(user.trialPortfolioResetPending, false);
  assert.equal(getOrCreateTradingLedger(user.uid, store, t0).balance, 5_000_000);
  assert.equal(store.getState().billingHistory[user.uid]?.[0]?.amountINR, 9);

  // One-time trial enforcement across same account/email
  assert.equal(isUserEligibleForTrial(user, store, t0 + DAY_MS).eligible, false);
  assert.equal(resolveAuthoritativeUserTier(user, t0 + 3 * DAY_MS).tier, 'advanced');

  // Profile status display shows 7-Day Trial
  const profileDisplay = getSubscriptionStatusDisplay({
    tier: 'advanced',
    status: 'trialing',
    billingCycle: 'monthly',
    expiresAt: user.subscriptionExpiresAt,
  });
  assert.equal(profileDisplay.badgeLabel, '7-Day Trial');
  assert.equal(profileDisplay.tone, 'violet');

  // Day 7: Razorpay subscription.charged converts trial -> active Advanced Monthly (₹599)
  const day7 = t0 + 7 * DAY_MS;
  const nextMonthEndSec = Math.floor((day7 + 30 * DAY_MS) / 1000);
  const chargedPayload = {
    event: 'subscription.charged',
    created_at: Math.floor(day7 / 1000),
    payload: {
      subscription: { entity: { id: subId, current_end: nextMonthEndSec, notes: { userId: user.uid, tier: 'advanced' } } },
      payment: { entity: { id: 'pay_renewal_day7', subscription_id: subId, amount: 59900 } },
    },
  };
  const rawCharged = Buffer.from(JSON.stringify(chargedPayload), 'utf8');
  const whRes = await processRazorpayWebhook({
    rawBody: rawCharged,
    signature: signWebhook(rawCharged),
    eventIdHeader: 'evt_trial_charged_day7',
    payload: chargedPayload,
    store,
    env: TEST_ENV,
    now: day7,
  });
  assert.equal(whRes.status, 200);
  assert.equal(user.subscriptionStatus, 'active');
  assert.equal(user.subscriptionTier, 'advanced');
  assert.equal(user.trialConvertedAt, day7);
  assert.equal(user.trialPortfolioResetPending, false);
  assert.equal(store.getState().billingHistory[user.uid]?.[0]?.amountINR, 599);
});

test('Cancelled trial stops Day-7 debit with cancel_at_cycle_end=0, gates trading after Day 7, and resets portfolio to ₹1L when choosing Free', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const t0 = Date.UTC(2026, 11, 8, 5, 0, 0); // Tue 10:30 IST (market open)
  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_trial_cancel', email: 'cancel.trial@example.com', name: 'Cancel Trial', authProvider: 'email' },
    store,
    t0
  );

  // Activate via subscription.authenticated webhook
  const subId = 'sub_trial_cancel_001';
  const trialEndsAt = t0 + 7 * DAY_MS;
  store.getState().paymentIntents[subId] = {
    intentId: subId, userId: user.uid, userEmail: user.email,
    tier: 'advanced', billingCycle: 'monthly', paymentType: 'subscription',
    expectedAmountPaise: 900, fullPriceINR: 599, creditAppliedINR: 0,
    currency: 'INR', status: 'created', isTrial: true, trialDays: 7, trialEndsAt,
    createdAt: t0,
  };
  const authPayload = {
    event: 'subscription.authenticated',
    created_at: Math.floor(t0 / 1000),
    payload: {
      subscription: {
        entity: { id: subId, start_at: Math.floor(trialEndsAt / 1000), notes: { userId: user.uid, tier: 'advanced', isTrial: 'true' } },
      },
    },
  };
  const rawAuth = Buffer.from(JSON.stringify(authPayload), 'utf8');
  await processRazorpayWebhook({
    rawBody: rawAuth, signature: signWebhook(rawAuth), eventIdHeader: 'evt_trial_auth_1',
    payload: authPayload, store, env: TEST_ENV, now: t0,
  });
  assert.equal(user.subscriptionStatus, 'trialing');
  assert.equal(getOrCreateTradingLedger(user.uid, store, t0).balance, 5_000_000);

  // Place a ₹50L-sized delivery trade during trial
  const stock = makeSampleStock('RELIANCE', 1500, t0 + 1000);
  const tradeDuringTrial = await submitAuthoritativeOrder({
    userId: user.uid,
    orderInput: { symbol: 'RELIANCE', stockName: 'Reliance', action: 'BUY', product: 'DELIVERY', orderType: 'MARKET', exchange: 'NSE', quantity: 500 },
    quoteResolver: async () => stock,
    store,
    now: t0 + 1000,
  });
  assert.equal(tradeDuringTrial.success, true);
  assert.equal(getOrCreateTradingLedger(user.uid, store, t0 + 1000).holdings.length, 1);

  // Cancel on Day 3: must send cancel_at_cycle_end: 0 to Razorpay while preserving access through Day 7
  let sentCancelBody: Record<string, unknown> | null = null;
  const cancelRes = await cancelUserSubscription({
    userId: user.uid,
    store,
    env: TEST_ENV,
    now: t0 + 3 * DAY_MS,
    fetchFn: async (_url, init) => {
      sentCancelBody = JSON.parse(String(init?.body || '{}')) as Record<string, unknown>;
      return new Response(JSON.stringify({ id: subId, status: 'cancelled' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    },
  });
  assert.equal(cancelRes.success, true);
  assert.equal((sentCancelBody as Record<string, unknown> | null)?.cancel_at_cycle_end, 0);
  assert.equal(user.subscriptionStatus, 'cancelled');
  assert.equal(user.subscriptionExpiresAt, trialEndsAt);
  assert.equal(resolveAuthoritativeUserTier(user, t0 + 5 * DAY_MS).tier, 'advanced');

  // After Day 7 ends: reconcile flags trialPortfolioResetPending and blocks new orders until user subscribes or resets to ₹1L
  const afterTrial = trialEndsAt + 60_000;
  const reconciled = reconcileTrialExpiryIfNeeded(user, store, afterTrial);
  assert.equal(reconciled, true);
  assert.equal(user.subscriptionTier, 'free');
  assert.equal(user.trialPortfolioResetPending, true);

  const blockedOrder = validateTradingOrderEntitlement({
    user, product: 'DELIVERY', orderType: 'MARKET', isMarketOpen: true, now: afterTrial,
  });
  assert.equal(blockedOrder.allowed, false);
  if (!blockedOrder.allowed) assert.equal(blockedOrder.code, 'TRIAL_PORTFOLIO_RESET_REQUIRED');

  // Choosing Free resets portfolio & holdings cleanly to ₹1,00,000 and clears the gate
  const resetRes = await resolveTrialExpiryToFreePortfolio({ userId: user.uid, store, now: afterTrial + 1000 });
  assert.equal(resetRes.success, true);
  assert.equal(user.trialPortfolioResetPending, false);
  const resetLedger = getOrCreateTradingLedger(user.uid, store, afterTrial + 1000);
  assert.equal(resetLedger.balance, 100_000);
  assert.equal(resetLedger.initialBalance, 100_000);
  assert.equal(resetLedger.holdings.length, 0);
  assert.equal(resetLedger.positions.length, 0);
  assert.equal(
    validateTradingOrderEntitlement({ user, product: 'DELIVERY', orderType: 'MARKET', isMarketOpen: true, now: afterTrial + 2000 }).allowed,
    true
  );
});

test('Subscribing to paid Advanced after trial expiry clears reset flag and preserves ₹50L holdings & profits', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const t0 = Date.UTC(2026, 11, 8, 5, 0, 0);
  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_trial_keep', email: 'keep.profits@example.com', name: 'Keep Profits', authProvider: 'google' },
    store,
    t0
  );
  user.subscriptionTier = 'advanced';
  user.subscriptionStatus = 'trialing';
  user.trialStartedAt = t0;
  user.trialUsedAt = t0;
  user.trialEndsAt = t0 + 7 * DAY_MS;
  user.subscriptionExpiresAt = t0 + 7 * DAY_MS;

  const ledger = getOrCreateTradingLedger(user.uid, store, t0);
  ledger.balance = 4_250_000;
  ledger.holdings = [{ symbol: 'TCS', stockName: 'TCS', exchange: 'NSE', quantity: 200, averagePrice: 3750, totalInvested: 750_000 }];

  const afterTrial = t0 + 8 * DAY_MS;
  reconcileTrialExpiryIfNeeded(user, store, afterTrial);
  assert.equal(user.trialPortfolioResetPending, true);

  const paidSubId = 'sub_paid_keep_001';
  store.getState().paymentIntents[paidSubId] = {
    intentId: paidSubId, userId: user.uid, userEmail: user.email,
    tier: 'advanced', billingCycle: 'monthly', paymentType: 'subscription',
    expectedAmountPaise: 59900, fullPriceINR: 599, creditAppliedINR: 0,
    currency: 'INR', status: 'created', isTrial: false, createdAt: afterTrial,
  };
  const paidRes = await verifyAndActivatePayment({
    authenticatedUserId: user.uid,
    razorpaySubscriptionId: paidSubId,
    razorpayPaymentId: 'pay_keep_001',
    razorpaySignature: signSubPayment('pay_keep_001', paidSubId),
    store, env: TEST_ENV, now: afterTrial + 500,
  });
  assert.equal(paidRes.verified, true);
  assert.equal(user.subscriptionTier, 'advanced');
  assert.equal(user.subscriptionStatus, 'active');
  assert.equal(user.trialPortfolioResetPending, false);
  assert.equal(user.trialConvertedAt, afterTrial + 500);
  // Holdings & cash balance preserved untouched
  assert.equal(ledger.holdings.length, 1);
  assert.equal(ledger.holdings[0].symbol, 'TCS');
  assert.equal(ledger.balance, 4_250_000);
});

test('Admin dashboard, users filters, user detail, and CSV export accurately reflect 7-day trial subscribers', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const now = Date.UTC(2026, 11, 15, 6, 30, 0);

  // 1. Active 7-day trial user
  const uTrial = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_adm_trial', email: 'active.trial@example.com', name: 'Active Trial', authProvider: 'google' },
    store, now - 2 * DAY_MS
  );
  uTrial.subscriptionTier = 'advanced';
  uTrial.subscriptionBillingCycle = 'monthly';
  uTrial.subscriptionStatus = 'trialing';
  uTrial.subscriptionAutoPay = true;
  uTrial.trialStartedAt = now - 2 * DAY_MS;
  uTrial.trialUsedAt = now - 2 * DAY_MS;
  uTrial.trialEndsAt = now + 5 * DAY_MS;
  uTrial.subscriptionExpiresAt = now + 5 * DAY_MS;
  uTrial.trialUpfrontAmountINR = 9;

  // 2. Trial converted to paid Advanced
  const uConv = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_adm_conv', email: 'converted.trial@example.com', name: 'Converted Trial', authProvider: 'email' },
    store, now - 10 * DAY_MS
  );
  uConv.subscriptionTier = 'advanced';
  uConv.subscriptionBillingCycle = 'monthly';
  uConv.subscriptionStatus = 'active';
  uConv.subscriptionAutoPay = true;
  uConv.trialStartedAt = now - 10 * DAY_MS;
  uConv.trialUsedAt = now - 10 * DAY_MS;
  uConv.trialEndsAt = now - 3 * DAY_MS;
  uConv.trialConvertedAt = now - 3 * DAY_MS;
  uConv.subscriptionExpiresAt = now + 27 * DAY_MS;

  // 3. Expired unpaid trial (reset pending)
  const uExp = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_adm_exp', email: 'expired.trial@example.com', name: 'Expired Trial', authProvider: 'email' },
    store, now - 9 * DAY_MS
  );
  uExp.subscriptionTier = 'free';
  uExp.subscriptionBillingCycle = 'free';
  uExp.subscriptionStatus = 'expired';
  uExp.trialStartedAt = now - 9 * DAY_MS;
  uExp.trialUsedAt = now - 9 * DAY_MS;
  uExp.trialEndsAt = now - 2 * DAY_MS;
  uExp.trialPortfolioResetPending = true;

  const dash = buildAdminDashboardMetrics(store, '30d', now);
  assert.equal(dash.subscriptions.trialUsers, 1);
  assert.equal(dash.subscriptions.activeTrialUsers, 1);
  assert.equal(dash.subscriptions.paidAdvancedUsers, 1);
  assert.equal(dash.subscriptions.advancedUsers, 2);
  assert.equal(dash.subscriptions.trialConvertedUsers, 1);
  assert.equal(dash.subscriptions.trialExpiredUsers, 1);
  assert.equal(dash.subscriptions.totalTrialStarts, 3);

  const activeTrialPage = queryAdminUsersPage(store, parseAdminUsersQuery({ trialFilter: 'active_trial' }), now);
  assert.equal(activeTrialPage.summary.trialing, 1);
  assert.equal(activeTrialPage.totalMatching, 1);
  assert.equal(activeTrialPage.items[0].uid, 'u_adm_trial');
  assert.equal(activeTrialPage.items[0].isOnTrial, true);
  assert.equal(activeTrialPage.items[0].trialStatus, 'active_trial');

  const statusTrialPage = queryAdminUsersPage(store, parseAdminUsersQuery({ status: 'trialing' }), now);
  assert.equal(statusTrialPage.totalMatching, 1);
  assert.equal(statusTrialPage.items[0].uid, 'u_adm_trial');

  const convertedPage = queryAdminUsersPage(store, parseAdminUsersQuery({ trialFilter: 'converted' }), now);
  assert.equal(convertedPage.totalMatching, 1);
  assert.equal(convertedPage.items[0].uid, 'u_adm_conv');

  const detail = await getAdminUserDetail({
    userId: 'u_adm_trial', store, now, accountLookup: async () => null,
  });
  assert.ok(detail);
  assert.equal(detail.subscription.isOnTrial, true);
  assert.equal(detail.subscription.trialStatus, 'active_trial');
  assert.equal(detail.subscription.trialUpfrontAmountINR, 9);

  const { matched } = filterAndSortCanonicalUsers(store, parseAdminUsersQuery({}), now);
  const csvRes = buildUsersCsvExport(matched, now, 100);
  assert.ok(csvRes.csv.includes('Trial Status'));
  assert.ok(csvRes.csv.includes('active_trial'));
  assert.ok(csvRes.csv.includes('trial_converted'));
  assert.ok(csvRes.csv.includes('trial_expired'));
});

test('Expired paid Beginner/Advanced plans and already-expired Free accounts with >₹1L capital trigger Renew-or-Reset gate without harming pure Free profits', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const t0 = Date.UTC(2026, 11, 1, 5, 0, 0);

  // 1. Paid Advanced user whose subscription expires -> gated until Renew or Reset to ₹1L
  const paidAdv = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_paid_adv_exp', email: 'paid.adv.exp@example.com', name: 'Paid Adv', authProvider: 'google' },
    store,
    t0
  );
  paidAdv.subscriptionTier = 'advanced';
  paidAdv.subscriptionBillingCycle = 'monthly';
  paidAdv.subscriptionStatus = 'active';
  paidAdv.subscriptionExpiresAt = t0 + 30 * DAY_MS;
  const advLedger = getOrCreateTradingLedger(paidAdv.uid, store, t0);
  assert.equal(advLedger.balance, 5_000_000);

  const afterAdvExpiry = t0 + 31 * DAY_MS;
  const advReconciled = reconcileTrialExpiryIfNeeded(paidAdv, store, afterAdvExpiry);
  assert.equal(advReconciled, true);
  assert.equal(paidAdv.subscriptionTier, 'free');
  assert.equal(paidAdv.subscriptionStatus, 'expired');
  assert.equal(paidAdv.trialPortfolioResetPending, true);

  const advBlocked = validateTradingOrderEntitlement({
    user: paidAdv, product: 'DELIVERY', orderType: 'MARKET', isMarketOpen: true, now: afterAdvExpiry,
  });
  assert.equal(advBlocked.allowed, false);
  if (!advBlocked.allowed) assert.equal(advBlocked.code, 'TRIAL_PORTFOLIO_RESET_REQUIRED');

  // 2. Paid Beginner user (₹10L) expires -> gated, and renewing Beginner clears gate & keeps ₹10L
  const paidBeg = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_paid_beg_exp', email: 'paid.beg.exp@example.com', name: 'Paid Beg', authProvider: 'email' },
    store,
    t0
  );
  paidBeg.subscriptionTier = 'beginner';
  paidBeg.subscriptionBillingCycle = 'monthly';
  paidBeg.subscriptionStatus = 'active';
  paidBeg.subscriptionExpiresAt = t0 + 30 * DAY_MS;
  const begLedger = getOrCreateTradingLedger(paidBeg.uid, store, t0);
  assert.equal(begLedger.balance, 1_000_000);

  assert.equal(reconcileTrialExpiryIfNeeded(paidBeg, store, afterAdvExpiry), true);
  assert.equal(paidBeg.subscriptionTier, 'free');
  assert.equal(paidBeg.trialPortfolioResetPending, true);

  const renewSubId = 'sub_beg_renew_001';
  store.getState().paymentIntents[renewSubId] = {
    intentId: renewSubId, userId: paidBeg.uid, userEmail: paidBeg.email,
    tier: 'beginner', billingCycle: 'monthly', paymentType: 'subscription',
    expectedAmountPaise: 24900, fullPriceINR: 249, creditAppliedINR: 0,
    currency: 'INR', status: 'created', isTrial: false, createdAt: afterAdvExpiry,
  };
  const renewRes = await verifyAndActivatePayment({
    authenticatedUserId: paidBeg.uid,
    razorpaySubscriptionId: renewSubId,
    razorpayPaymentId: 'pay_beg_renew_001',
    razorpaySignature: signSubPayment('pay_beg_renew_001', renewSubId),
    store, env: TEST_ENV, now: afterAdvExpiry + 1000,
  });
  assert.equal(renewRes.verified, true);
  assert.equal(paidBeg.subscriptionTier, 'beginner');
  assert.equal(paidBeg.trialPortfolioResetPending, false);
  assert.equal(begLedger.balance, 1_000_000);

  // 3. Already-expired Free account with leftover ₹50L capital (legacy drifted account) -> caught immediately
  const drifted = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_drifted_free', email: 'drifted.free@example.com', name: 'Drifted Free', authProvider: 'google' },
    store,
    t0
  );
  drifted.subscriptionTier = 'free';
  drifted.subscriptionStatus = 'expired';
  drifted.subscriptionExpiresAt = t0 + 10 * DAY_MS;
  const driftedLedger = getOrCreateTradingLedger(drifted.uid, store, t0);
  driftedLedger.balance = 4_994_201.87;
  driftedLedger.initialBalance = 5_000_000;

  assert.equal(reconcileTrialExpiryIfNeeded(drifted, store, afterAdvExpiry), true);
  assert.equal(drifted.trialPortfolioResetPending, true);

  // Choosing Free resets portfolio to ₹1,00,000 cleanly
  const resetDrifted = await resolveTrialExpiryToFreePortfolio({
    userId: drifted.uid, store, now: afterAdvExpiry + 500,
  });
  assert.equal(resetDrifted.success, true);
  assert.equal(drifted.trialPortfolioResetPending, false);
  assert.equal(driftedLedger.balance, 100_000);
  assert.equal(driftedLedger.initialBalance, 100_000);

  // Making profits on Free after reset (balance 135,000, initialBalance 100,000) must NOT re-trigger the gate
  driftedLedger.balance = 135_000;
  assert.equal(reconcileTrialExpiryIfNeeded(drifted, store, afterAdvExpiry + 10_000), false);
  assert.equal(drifted.trialPortfolioResetPending, false);

  // 4. Pure Free Starter user who grew ₹1L -> ₹1.8L through profits is never gated
  const pureFree = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_pure_free', email: 'pure.free@example.com', name: 'Pure Free', authProvider: 'email' },
    store,
    t0
  );
  const pureFreeLedger = getOrCreateTradingLedger(pureFree.uid, store, t0);
  pureFreeLedger.balance = 180_000;
  assert.equal(reconcileTrialExpiryIfNeeded(pureFree, store, afterAdvExpiry), false);
  assert.equal(Boolean(pureFree.trialPortfolioResetPending), false);
});

test('Unpaid Razorpay subscription.activated -> pending -> cancelled (paid_count=0) never converts trial or grants free month', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const t0 = Date.UTC(2026, 11, 25, 16, 0, 0);
  const trialEndsAt = t0 + 7 * DAY_MS;
  const unpaidNextMonthEnd = t0 + 37 * DAY_MS;
  const subId = 'sub_unpaid_trial_001';

  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_unpaid_trial', email: 'unpaid.trial@example.com', name: 'Unpaid Trial', authProvider: 'google' },
    store,
    t0
  );
  store.getState().paymentIntents[subId] = {
    intentId: subId, userId: user.uid, userEmail: user.email,
    tier: 'advanced', billingCycle: 'monthly', paymentType: 'subscription',
    expectedAmountPaise: 900, fullPriceINR: 599, creditAppliedINR: 0,
    currency: 'INR', status: 'created', isTrial: true, trialDays: 7, trialEndsAt, createdAt: t0,
  };

  // Day 0: Trial starts with ₹50L capital
  const authPayload = {
    event: 'subscription.authenticated',
    created_at: Math.floor(t0 / 1000),
    payload: {
      subscription: {
        entity: { id: subId, paid_count: 0, start_at: Math.floor(trialEndsAt / 1000), notes: { userId: user.uid, tier: 'advanced', isTrial: 'true' } },
      },
    },
  };
  const rawAuth = Buffer.from(JSON.stringify(authPayload), 'utf8');
  await processRazorpayWebhook({
    rawBody: rawAuth, signature: signWebhook(rawAuth), eventIdHeader: 'evt_unpaid_auth',
    payload: authPayload, store, env: TEST_ENV, now: t0,
  });
  assert.equal(user.subscriptionStatus, 'trialing');
  assert.equal(getOrCreateTradingLedger(user.uid, store, t0).balance, 5_000_000);

  // Day 6 (24h pre-debit): Razorpay fires subscription.activated with paid_count=0 and future current_end
  const day6 = t0 + 6 * DAY_MS;
  const activatedPayload = {
    event: 'subscription.activated',
    created_at: Math.floor(day6 / 1000),
    payload: {
      subscription: {
        entity: {
          id: subId,
          paid_count: 0,
          current_end: Math.floor(unpaidNextMonthEnd / 1000),
          notes: { userId: user.uid, tier: 'advanced', isTrial: 'true' },
        },
      },
    },
  };
  const rawAct = Buffer.from(JSON.stringify(activatedPayload), 'utf8');
  await processRazorpayWebhook({
    rawBody: rawAct, signature: signWebhook(rawAct), eventIdHeader: 'evt_unpaid_act',
    payload: activatedPayload, store, env: TEST_ENV, now: day6,
  });
  assert.equal(user.trialConvertedAt, undefined);
  assert.equal(user.subscriptionStatus, 'trialing');
  assert.equal(user.subscriptionExpiresAt, trialEndsAt);

  // Day 7 + 3h: Renewal payment fails -> subscription.pending with paid_count=0 -> immediately downgrades & gates ₹50L
  const afterTrial = trialEndsAt + 3 * 3600_000;
  const pendingPayload = {
    event: 'subscription.pending',
    created_at: Math.floor(afterTrial / 1000),
    payload: {
      subscription: {
        entity: {
          id: subId,
          paid_count: 0,
          current_end: Math.floor(unpaidNextMonthEnd / 1000),
          notes: { userId: user.uid, tier: 'advanced', isTrial: 'true' },
        },
      },
      payment: { entity: { id: 'pay_failed_599', subscription_id: subId, amount: 59900 } },
    },
  };
  const rawPend = Buffer.from(JSON.stringify(pendingPayload), 'utf8');
  await processRazorpayWebhook({
    rawBody: rawPend, signature: signWebhook(rawPend), eventIdHeader: 'evt_unpaid_pend',
    payload: pendingPayload, store, env: TEST_ENV, now: afterTrial,
  });
  assert.equal(user.subscriptionTier, 'free');
  assert.equal(user.subscriptionStatus, 'expired');
  assert.equal(user.trialConvertedAt, undefined);
  assert.equal(user.trialPortfolioResetPending, true);
  assert.equal(resolveAuthoritativeUserTier(user, afterTrial).tier, 'free');

  // Day 7 + 9h: Razorpay sends subscription.cancelled with paid_count=0 and unpaid current_end -> must STAY free/expired
  const cancelTs = afterTrial + 6 * 3600_000;
  const cancelPayload = {
    event: 'subscription.cancelled',
    created_at: Math.floor(cancelTs / 1000),
    payload: {
      subscription: {
        entity: {
          id: subId,
          paid_count: 0,
          current_end: Math.floor(unpaidNextMonthEnd / 1000),
          ended_at: Math.floor(cancelTs / 1000),
          notes: { userId: user.uid, tier: 'advanced', isTrial: 'true' },
        },
      },
    },
  };
  const rawCancel = Buffer.from(JSON.stringify(cancelPayload), 'utf8');
  await processRazorpayWebhook({
    rawBody: rawCancel, signature: signWebhook(rawCancel), eventIdHeader: 'evt_unpaid_cancel',
    payload: cancelPayload, store, env: TEST_ENV, now: cancelTs,
  });
  assert.equal(user.subscriptionTier, 'free');
  assert.equal(user.subscriptionStatus, 'expired');
  assert.equal(user.subscriptionExpiresAt, trialEndsAt);
  assert.equal(user.trialConvertedAt, undefined);
  assert.equal(user.trialPortfolioResetPending, true);

  // Batch proactive reconciliation downgrades other expired trials automatically
  const expiredSilent = resolveOrCreateCanonicalUser(
    { preferredUid: 'u_silent_exp', email: 'silent.exp@example.com', name: 'Silent Exp', authProvider: 'email' },
    store,
    t0
  );
  expiredSilent.subscriptionTier = 'advanced';
  expiredSilent.subscriptionStatus = 'cancelled';
  expiredSilent.trialStartedAt = t0;
  expiredSilent.trialUsedAt = t0;
  expiredSilent.trialEndsAt = trialEndsAt;
  expiredSilent.subscriptionExpiresAt = trialEndsAt;
  getOrCreateTradingLedger(expiredSilent.uid, store, t0);

  const reconciledCount = reconcileAllExpiredSubscriptions(store, cancelTs);
  assert.equal(reconciledCount, 1);
  assert.equal(expiredSilent.subscriptionTier, 'free');
  assert.equal(expiredSilent.subscriptionStatus, 'expired');
  assert.equal(expiredSilent.trialPortfolioResetPending, true);
});
