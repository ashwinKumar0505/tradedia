import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMPARISON_CATEGORIES } from '../features/pricing/pricingComparisonConfig';
import { PLAN_CARDS } from '../features/pricing/pricingConfig';
import { canUseOneClickPaperTrade, SUBSCRIPTION_PLANS } from '../lib/subscription';
import {
  formatINR,
  formatLakh,
  getMaxYearlySavingsPercent,
  getPlanCtaState,
  getPlanPriceView,
  getUpgradeAmountQuote,
} from './pricing';

test('monthly prices come straight from plan configuration', () => {
  assert.equal(getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'monthly').charged, 299);
  assert.equal(getPlanPriceView(SUBSCRIPTION_PLANS.advanced, 'monthly').charged, 699);
  assert.equal(getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'monthly').periodLabel, '/ month');
});

test('yearly view shows annual charge, monthly equivalent and genuine savings', () => {
  const beginner = getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'yearly');
  assert.equal(beginner.charged, 2899);
  assert.equal(beginner.periodLabel, '/ year');
  assert.equal(beginner.monthlyEquivalent, 242);
  assert.equal(beginner.yearlySavings, 299 * 12 - 2899); // ₹689
  assert.equal(beginner.yearlySavingsPercent, 19); // 19.2% floored, never overstated

  const advanced = getPlanPriceView(SUBSCRIPTION_PLANS.advanced, 'yearly');
  assert.equal(advanced.charged, 6699);
  assert.equal(advanced.monthlyEquivalent, 558);
  assert.equal(advanced.yearlySavings, 699 * 12 - 6699); // ₹1,689
  assert.equal(advanced.yearlySavingsPercent, 20);
});

test('free plan has no savings and is free forever', () => {
  const free = getPlanPriceView(SUBSCRIPTION_PLANS.free, 'yearly');
  assert.equal(free.charged, 0);
  assert.equal(free.periodLabel, 'forever');
  assert.equal(free.yearlySavingsPercent, 0);
  assert.equal(getMaxYearlySavingsPercent(Object.values(SUBSCRIPTION_PLANS)), 20);
});

test('rupee formatting uses Indian grouping', () => {
  assert.equal(formatINR(1000000), '₹10,00,000');
  assert.equal(formatLakh(5000000), '₹50L');
  assert.equal(formatLakh(100000), '₹1L');
});

test('CTA state prevents duplicate purchases and allows renewals only after expiry', () => {
  const now = 1_800_000_000_000;
  assert.equal(getPlanCtaState({ cardTier: 'beginner', isLoggedIn: false, userTier: 'free' }), 'signup');
  assert.equal(getPlanCtaState({ cardTier: 'beginner', isLoggedIn: true, userTier: 'free' }), 'upgrade');
  assert.equal(getPlanCtaState({ cardTier: 'beginner', isLoggedIn: true, userTier: 'beginner', expiresAt: now + 1, now }), 'active');
  assert.equal(getPlanCtaState({ cardTier: 'beginner', isLoggedIn: true, userTier: 'beginner', expiresAt: now - 1, now }), 'renew');
  assert.equal(getPlanCtaState({ cardTier: 'beginner', isLoggedIn: true, userTier: 'advanced' }), 'included');
  assert.equal(getPlanCtaState({ cardTier: 'advanced', isLoggedIn: true, userTier: 'beginner' }), 'upgrade');
  assert.equal(getPlanCtaState({ cardTier: 'free', isLoggedIn: true, userTier: 'free' }), 'active');
  assert.equal(getPlanCtaState({ cardTier: 'free', isLoggedIn: true, userTier: 'advanced' }), 'open-desk');
});

test('differential upgrade pricing charges Beginner users only (Advanced - Beginner)', () => {
  // Free -> Beginner or Advanced pays full price
  const freeToBeginner = getUpgradeAmountQuote({
    targetTier: 'beginner',
    billingCycle: 'monthly',
    currentTier: 'free',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(freeToBeginner.payableINR, 299);
  assert.equal(freeToBeginner.creditAppliedINR, 0);
  assert.equal(freeToBeginner.isDifferentialUpgrade, false);

  // Beginner -> Advanced monthly pays ₹699 - ₹299 = ₹400
  const begToAdvMonthly = getUpgradeAmountQuote({
    targetTier: 'advanced',
    billingCycle: 'monthly',
    currentTier: 'beginner',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(begToAdvMonthly.fullPriceINR, 699);
  assert.equal(begToAdvMonthly.creditAppliedINR, 299);
  assert.equal(begToAdvMonthly.payableINR, 400);
  assert.equal(begToAdvMonthly.isDifferentialUpgrade, true);

  // Beginner -> Advanced yearly pays ₹6,699 - ₹2,899 = ₹3,800
  const begToAdvYearly = getUpgradeAmountQuote({
    targetTier: 'advanced',
    billingCycle: 'yearly',
    currentTier: 'beginner',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(begToAdvYearly.fullPriceINR, 6699);
  assert.equal(begToAdvYearly.creditAppliedINR, 2899);
  assert.equal(begToAdvYearly.payableINR, 3800);
  assert.equal(begToAdvYearly.isDifferentialUpgrade, true);
});

test('comparison table orders Paper Trading first, Stock Screener AI Powered second, and enables AMO for all tiers', () => {
  assert.equal(COMPARISON_CATEGORIES[0].id, 'paper-trading');
  assert.equal(COMPARISON_CATEGORIES[1].id, 'screener');
  assert.equal(COMPARISON_CATEGORIES[1].title, 'Stock Screener AI Powered');
  assert.equal(SUBSCRIPTION_PLANS.free.allowAmoOrders, true);
  assert.equal(SUBSCRIPTION_PLANS.beginner.allowAmoOrders, true);
  assert.equal(SUBSCRIPTION_PLANS.advanced.allowAmoOrders, true);
});

test('one-click Paper Trading handoff from Swing Screener and Stock Analysis is enabled for Free users while keeping Intraday Advanced-only', () => {
  assert.equal(SUBSCRIPTION_PLANS.free.allowOneClickTradeFromScreener, 'swing');
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.free, 'swing'), true);
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.free, 'analysis'), true);
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.free, 'intraday'), false);

  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.beginner, 'swing'), true);
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.beginner, 'analysis'), true);
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.beginner, 'intraday'), false);

  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.advanced, 'swing'), true);
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.advanced, 'analysis'), true);
  assert.equal(canUseOneClickPaperTrade(SUBSCRIPTION_PLANS.advanced, 'intraday'), true);

  assert.equal(canUseOneClickPaperTrade({ allowOneClickTradeFromScreener: 'none' }, 'swing'), false);
  assert.equal(canUseOneClickPaperTrade({ allowOneClickTradeFromScreener: 'none' }, 'analysis'), false);

  const screenerCategory = COMPARISON_CATEGORIES.find((category) => category.id === 'screener');
  const oneClickRow = screenerCategory?.rows.find((row) => row.feature === 'One-click trade from screener');
  assert.deepEqual(oneClickRow?.values, {
    free: 'Swing & analysis',
    beginner: 'Swing & analysis',
    advanced: 'Swing, analysis & intraday',
  });
});

test('pricing cards and comparison table advertise manual portfolio & cash reset for Beginner and Advanced only', () => {
  assert.equal(PLAN_CARDS.free.features.some((f) => /reset/i.test(f.text)), false);
  assert.equal(PLAN_CARDS.beginner.features.some((f) => /portfolio & cash resets.*₹10 Lakhs.*My Profile/i.test(f.text)), true);
  assert.equal(PLAN_CARDS.advanced.features.some((f) => /portfolio & cash resets.*₹50 Lakhs.*My Profile/i.test(f.text)), true);

  const paperCategory = COMPARISON_CATEGORIES.find((c) => c.id === 'paper-trading');
  const resetRow = paperCategory?.rows.find((r) => r.feature === 'Manual portfolio & cash reset');
  assert.deepEqual(resetRow?.values, {
    free: false,
    beginner: 'Unlimited (up to ₹10 Lakhs)',
    advanced: 'Unlimited (up to ₹50 Lakhs)',
  });
});
