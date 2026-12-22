import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMPARISON_CATEGORIES } from '../features/pricing/pricingComparisonConfig';
import { PLAN_CARDS } from '../features/pricing/pricingConfig';
import { canUseOneClickPaperTrade, SUBSCRIPTION_PLANS } from '../lib/subscription';
import {
  formatINR,
  formatLakh,
  getMaxQuarterlySavingsPercent,
  getMaxYearlySavingsPercent,
  getPlanCtaState,
  getPlanPriceView,
  getUpgradeAmountQuote,
} from './pricing';

test('monthly prices come straight from plan configuration', () => {
  assert.equal(getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'monthly').charged, 249);
  assert.equal(getPlanPriceView(SUBSCRIPTION_PLANS.advanced, 'monthly').charged, 599);
  assert.equal(getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'monthly').periodLabel, '/ month');
});

test('quarterly view shows quarterly charge, monthly equivalent and genuine savings', () => {
  const beginner = getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'quarterly');
  assert.equal(beginner.charged, 649);
  assert.equal(beginner.periodLabel, '/ quarter');
  assert.equal(beginner.monthlyEquivalent, 216);
  assert.equal(beginner.cycleSavings, 249 * 3 - 649); // ₹98
  assert.equal(beginner.cycleSavingsPercent, 13);

  const advanced = getPlanPriceView(SUBSCRIPTION_PLANS.advanced, 'quarterly');
  assert.equal(advanced.charged, 1499);
  assert.equal(advanced.periodLabel, '/ quarter');
  assert.equal(advanced.monthlyEquivalent, 500);
  assert.equal(advanced.cycleSavings, 599 * 3 - 1499); // ₹298
  assert.equal(advanced.cycleSavingsPercent, 16);
  assert.equal(getMaxQuarterlySavingsPercent(Object.values(SUBSCRIPTION_PLANS)), 16);
});

test('yearly view shows annual charge, monthly equivalent and genuine savings', () => {
  const beginner = getPlanPriceView(SUBSCRIPTION_PLANS.beginner, 'yearly');
  assert.equal(beginner.charged, 1999);
  assert.equal(beginner.periodLabel, '/ year');
  assert.equal(beginner.monthlyEquivalent, 167);
  assert.equal(beginner.yearlySavings, 249 * 12 - 1999); // ₹989
  assert.equal(beginner.yearlySavingsPercent, 33);

  const advanced = getPlanPriceView(SUBSCRIPTION_PLANS.advanced, 'yearly');
  assert.equal(advanced.charged, 4499);
  assert.equal(advanced.monthlyEquivalent, 375);
  assert.equal(advanced.yearlySavings, 599 * 12 - 4499); // ₹2,689
  assert.equal(advanced.yearlySavingsPercent, 37);
});

test('free plan has no savings and is free forever', () => {
  const free = getPlanPriceView(SUBSCRIPTION_PLANS.free, 'yearly');
  assert.equal(free.charged, 0);
  assert.equal(free.periodLabel, 'forever');
  assert.equal(free.yearlySavingsPercent, 0);
  assert.equal(getMaxYearlySavingsPercent(Object.values(SUBSCRIPTION_PLANS)), 37);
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
  const freeToBeginner = getUpgradeAmountQuote({
    targetTier: 'beginner',
    billingCycle: 'monthly',
    currentTier: 'free',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(freeToBeginner.payableINR, 249);
  assert.equal(freeToBeginner.creditAppliedINR, 0);
  assert.equal(freeToBeginner.isDifferentialUpgrade, false);

  // Beginner -> Advanced monthly pays ₹599 - ₹249 = ₹350
  const begToAdvMonthly = getUpgradeAmountQuote({
    targetTier: 'advanced',
    billingCycle: 'monthly',
    currentTier: 'beginner',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(begToAdvMonthly.fullPriceINR, 599);
  assert.equal(begToAdvMonthly.creditAppliedINR, 249);
  assert.equal(begToAdvMonthly.payableINR, 350);
  assert.equal(begToAdvMonthly.isDifferentialUpgrade, true);

  // Beginner -> Advanced quarterly pays ₹1,499 - ₹649 = ₹850
  const begToAdvQuarterly = getUpgradeAmountQuote({
    targetTier: 'advanced',
    billingCycle: 'quarterly',
    currentTier: 'beginner',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(begToAdvQuarterly.fullPriceINR, 1499);
  assert.equal(begToAdvQuarterly.creditAppliedINR, 649);
  assert.equal(begToAdvQuarterly.payableINR, 850);
  assert.equal(begToAdvQuarterly.isDifferentialUpgrade, true);

  // Beginner -> Advanced yearly pays ₹4,499 - ₹1,999 = ₹2,500
  const begToAdvYearly = getUpgradeAmountQuote({
    targetTier: 'advanced',
    billingCycle: 'yearly',
    currentTier: 'beginner',
    plans: SUBSCRIPTION_PLANS,
  });
  assert.equal(begToAdvYearly.fullPriceINR, 4499);
  assert.equal(begToAdvYearly.creditAppliedINR, 1999);
  assert.equal(begToAdvYearly.payableINR, 2500);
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
