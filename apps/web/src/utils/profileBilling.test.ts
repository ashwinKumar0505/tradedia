import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CheckoutOrderSummary } from '../components/checkout/CheckoutOrderSummary';
import { ProfileSubscriptionCard } from '../components/profile/ProfileSubscriptionCard';
import { ProfileWalletCard } from '../components/profile/ProfileWalletCard';
import { INITIAL_STOCKS } from '../data/mockStocks';
import { SUBSCRIPTION_PLANS, normalizeUsageQuota } from '../lib/subscription';
import type { Holding, IntradayPosition, Stock, UserProfile } from '../types/market';
import {
  computeProfileWalletMetrics,
  getSubscriptionStatusDisplay,
  mergeBillingHistoryRecords,
} from './profileBilling';

const mockStock = (symbol: string, price: number): Stock => ({
  ...INITIAL_STOCKS[0],
  symbol,
  name: symbol,
  exchange: 'NSE',
  price,
  previousClose: price,
});

test('getSubscriptionStatusDisplay reports Cancellation Scheduled and active-until date', () => {
  const expiresAt = Date.UTC(2026, 11, 17, 12, 0, 0);
  const res = getSubscriptionStatusDisplay({
    tier: 'beginner',
    status: 'cancelled',
    billingCycle: 'monthly',
    expiresAt,
  });

  assert.equal(res.badgeLabel, 'Cancellation Scheduled');
  assert.equal(res.tone, 'amber');
  assert.match(res.summaryText, /^Your plan remains active until /);
  assert.match(res.summaryText, /Dec 2026/);
});

test('computeProfileWalletMetrics accurately computes portfolio, cash, invested value, and daily usage', () => {
  const holdings: Holding[] = [
    {
      symbol: 'TCS',
      stockName: 'TCS',
      exchange: 'NSE',
      quantity: 10,
      averagePrice: 3000,
      totalInvested: 30000,
    },
  ];
  const intradayPositions: IntradayPosition[] = [
    {
      id: 'POS-1',
      symbol: 'INFY',
      stockName: 'Infosys',
      exchange: 'NSE',
      action: 'BUY',
      quantity: 10,
      entryPrice: 1500,
      marginBlocked: 3000,
      leverage: 5,
      timestamp: Date.now(),
    },
  ];
  const stocks = [mockStock('TCS', 3200), mockStock('INFY', 1550)];
  const quota = { ...normalizeUsageQuota(null), analysisSearchesCount: 3 };

  const metrics = computeProfileWalletMetrics({
    balance: 90000,
    holdings,
    intradayPositions,
    orders: [],
    stocks,
    planConfig: SUBSCRIPTION_PLANS.beginner,
    usageQuota: quota,
  });

  // TCS current value = 32,000; INFY margin (3,000) + unrealized P&L (500) = 3,500 -> invested = 35,500
  assert.equal(metrics.availableCash, 90000);
  assert.equal(metrics.investedMarketValue, 35500);
  assert.equal(metrics.totalPortfolioValue, 125500);
  assert.equal(metrics.dailyUsed, 3);
  assert.equal(metrics.dailyLimit, 15);
  assert.equal(metrics.analysisUsagePercent, 20);
  assert.equal(metrics.isUnlimitedAnalyses, false);
});

test('mergeBillingHistoryRecords filters out topup_1l and attaches Razorpay receipt URLs', () => {
  const merged = mergeBillingHistoryRecords({
    firestoreDocs: [
      {
        subscriptionId: 'sub_123',
        tier: 'beginner',
        planName: 'Beginner Package',
        billingCycle: 'monthly',
        status: 'active',
        amountPaidINR: 299,
        razorpayPaymentId: 'pay_abc',
        activatedAt: 1000,
      },
      {
        subscriptionId: 'topup_999',
        tier: 'topup_1l',
        planName: 'Topup',
        amountPaidINR: 50,
        razorpayPaymentId: 'pay_topup',
        activatedAt: 2000,
      },
    ],
    razorpayItems: [
      {
        id: 'inv_1',
        paymentId: 'pay_abc',
        subscriptionId: 'sub_123',
        amountINR: 299,
        currency: 'INR',
        status: 'paid',
        createdAt: 1000,
        receiptUrl: 'https://rzp.io/i/test123',
        description: null,
      },
    ],
  });

  assert.equal(merged.length, 1);
  assert.equal(merged[0].transactionId, 'pay_abc');
  assert.equal(merged[0].receiptUrl, 'https://rzp.io/i/test123');
  assert.equal(merged[0].amountINR, 299);
});

test('ProfileWalletCard shows Reset Portfolio & Cash button only for Beginner and Advanced tiers', () => {
  const baseProps = {
    balance: 100000,
    holdings: [],
    intradayPositions: [],
    orders: [],
    stocks: INITIAL_STOCKS,
    usageQuota: normalizeUsageQuota(null),
    onOpenWallet: () => {},
    onAddVirtualCash: () => {},
    onRequestResetPortfolio: () => {},
  };

  const freeHtml = renderToStaticMarkup(
    React.createElement(ProfileWalletCard, {
      ...baseProps,
      subscriptionTier: 'free',
      planConfig: SUBSCRIPTION_PLANS.free,
    })
  );
  assert.equal(freeHtml.includes('Reset Portfolio'), false);

  const beginnerHtml = renderToStaticMarkup(
    React.createElement(ProfileWalletCard, {
      ...baseProps,
      balance: 1000000,
      subscriptionTier: 'beginner',
      planConfig: SUBSCRIPTION_PLANS.beginner,
    })
  );
  assert.equal(beginnerHtml.includes('Reset Portfolio &amp; Cash (₹10,00,000)'), true);

  const advancedHtml = renderToStaticMarkup(
    React.createElement(ProfileWalletCard, {
      ...baseProps,
      balance: 5000000,
      subscriptionTier: 'advanced',
      planConfig: SUBSCRIPTION_PLANS.advanced,
    })
  );
  assert.equal(advancedHtml.includes('Reset Portfolio &amp; Cash (₹50,00,000)'), true);
});

test('ProfileSubscriptionCard offers Switch to Beginner alongside Renew Subscription for cancelled Advanced plans', () => {
  const cancelledAdvancedUser: UserProfile = {
    uid: 'u_adv_cancelled',
    name: 'Trader',
    email: 'trader@example.com',
    authProvider: 'email',
    initialCash: 5000000,
    createdAt: Date.UTC(2026, 0, 1),
    subscriptionTier: 'advanced',
    subscriptionBillingCycle: 'monthly',
    subscriptionStatus: 'cancelled',
    subscriptionExpiresAt: Date.UTC(2027, 0, 15),
  };

  const cardHtml = renderToStaticMarkup(
    React.createElement(ProfileSubscriptionCard, {
      user: cancelledAdvancedUser,
      subscriptionTier: 'advanced',
      planConfig: SUBSCRIPTION_PLANS.advanced,
      onUpgradeOrRenew: () => {},
      onOpenCancelModal: () => {},
      onOpenBillingHistory: () => {},
    })
  );

  assert.equal(cardHtml.includes('Renew Subscription'), true);
  assert.equal(cardHtml.includes('Switch to Beginner (₹249/mo)'), true);
});

test('CheckoutOrderSummary shows Beginner and Advanced package options when plan switching is enabled', () => {
  const summaryHtml = renderToStaticMarkup(
    React.createElement(CheckoutOrderSummary, {
      plan: SUBSCRIPTION_PLANS.advanced,
      billingCycle: 'monthly',
      setBillingCycle: () => {},
      isTrialMode: false,
      setIsTrialMode: () => {},
      trialEligible: false,
      canSwitchPlan: true,
      onSelectTier: () => {},
      trialDays: 7,
      trialEndsAt: Date.UTC(2027, 0, 10),
      amountINR: 599,
      upgradeQuote: {
        payableINR: 599,
        fullPriceINR: 599,
        creditAppliedINR: 0,
        isDifferentialUpgrade: false,
      },
    })
  );

  assert.equal(summaryHtml.includes('Choose Package'), true);
  assert.equal(summaryHtml.includes('Beginner'), true);
  assert.equal(summaryHtml.includes('₹249'), true);
  assert.equal(summaryHtml.includes('Advanced'), true);
  assert.equal(summaryHtml.includes('₹599'), true);
});
