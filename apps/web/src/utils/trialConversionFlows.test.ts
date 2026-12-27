import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BlogProductCta } from '../components/blog/BlogProductCta';
import { CancelSubscriptionModalBody } from '../components/CancelSubscriptionModal';
import {
  HEADER_TRIAL_DISMISS_TTL_MS,
  isHeaderTrialDismissedValue,
} from '../components/navigation/headerTrialDismiss';
import { TrialCancelBeginnerOffer } from '../components/subscription/TrialCancelBeginnerOffer';
import { TrialExpiredModalView } from '../components/TrialExpiredModal';
import { Dialog } from '../components/ui/dialog';
import { canTriggerWelcomeTrial } from '../components/welcomeOfferStorage';
import { TradingContext } from '../context/TradingContext';
import { PricingCard } from '../features/pricing/components/PricingCard';
import { PLAN_CARDS } from '../features/pricing/pricingConfig';
import { LockedAnalysisPreview } from '../features/screener/components/LockedAnalysisPreview.jsx';
import { LockedScreenerPreview } from '../features/screener/components/LockedScreenerPreview.jsx';
import { StudyHubPage } from '../features/study/pages/StudyHubPage';
import { OrderPriceInputs } from '../features/virtual-trading/components/OrderPriceInputs';
import { ReportsSegmentUpgradeCard } from '../features/virtual-trading/components/ReportsSegmentUpgradeCard';
import type { TradingContextType } from '../features/virtual-trading/types/tradingContext';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';
import { getPlanPriceView } from './pricing';

test('canTriggerWelcomeTrial gates delayed ₹9 offer to eligible unseen free users', () => {
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_free_1',
      subscriptionTier: 'free',
      alreadySeen: false,
    }),
    true
  );

  // Logged-out visitor
  assert.equal(
    canTriggerWelcomeTrial({
      uid: null,
      subscriptionTier: 'free',
      alreadySeen: false,
    }),
    false
  );

  // Already seen welcome offer
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_free_1',
      subscriptionTier: 'free',
      alreadySeen: true,
    }),
    false
  );

  // Paid or prior trial users
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_paid_1',
      subscriptionTier: 'beginner',
      alreadySeen: false,
    }),
    false
  );
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_used_1',
      subscriptionTier: 'free',
      trialUsedAt: 1700000000000,
      alreadySeen: false,
    }),
    false
  );

  // Blocked while another checkout/auth/reset flow is active
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_free_1',
      subscriptionTier: 'free',
      isRazorpayOpen: true,
      alreadySeen: false,
    }),
    false
  );
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_free_1',
      subscriptionTier: 'free',
      hasPendingCheckoutIntent: true,
      alreadySeen: false,
    }),
    false
  );
  assert.equal(
    canTriggerWelcomeTrial({
      uid: 'u_free_1',
      subscriptionTier: 'free',
      trialPortfolioResetPending: true,
      alreadySeen: false,
    }),
    false
  );
});

test('TrialCancelBeginnerOffer and CancelSubscriptionModal show Beginner save option for active trials only', () => {
  const offerHtml = renderToStaticMarkup(
    React.createElement(TrialCancelBeginnerOffer, {
      disabled: false,
      isSwitching: false,
      onSwitchToBeginner: () => {},
    })
  );
  assert.ok(offerHtml.includes('Switch to Beginner (₹249/mo)'));
  assert.ok(offerHtml.includes('₹350/mo'));
  assert.ok(offerHtml.includes('Cancel Trial &amp; Switch to Beginner (₹249/mo)'));
  assert.ok(offerHtml.includes('zero double billing'));

  const trialCancelHtml = renderToStaticMarkup(
    React.createElement(
      Dialog,
      { open: true },
      React.createElement(CancelSubscriptionModalBody, {
        planName: 'Advanced Package',
        cycleLabel: '7-Day Trial',
        lastDateLabel: '2 Jan 2027',
        isTrial: true,
        isCheckingDate: false,
        isCancelling: false,
        isSwitchingToBeginner: false,
        errorMsg: null,
        onClose: () => {},
        onConfirm: () => {},
        onSwitchToBeginner: () => {},
      })
    )
  );
  assert.ok(trialCancelHtml.includes('Cancel 7-Day Trial?'));
  assert.ok(trialCancelHtml.includes('Cancel Trial &amp; Switch to Beginner (₹249/mo)'));

  const paidCancelHtml = renderToStaticMarkup(
    React.createElement(
      Dialog,
      { open: true },
      React.createElement(CancelSubscriptionModalBody, {
        planName: 'Advanced Package',
        cycleLabel: 'Monthly',
        lastDateLabel: '20 Jan 2027',
        isTrial: false,
        isCheckingDate: false,
        isCancelling: false,
        isSwitchingToBeginner: false,
        errorMsg: null,
        onClose: () => {},
        onConfirm: () => {},
        onSwitchToBeginner: () => {},
      })
    )
  );
  assert.ok(paidCancelHtml.includes('Cancel Subscription?'));
  assert.ok(!paidCancelHtml.includes('Cancel Trial &amp; Switch to Beginner'));
});

test('TrialExpiredModalView offers Switch to Beginner (₹249/mo) on expired Advanced trial', () => {
  const trialExpiredHtml = renderToStaticMarkup(
    React.createElement(
      Dialog,
      { open: true },
      React.createElement(TrialExpiredModalView, {
        isTrialExpiry: true,
        renewTier: 'advanced',
        totalPortfolioValue: 5125000,
        balance: 3000000,
        netPnl: 125000,
        openAssetsCount: 3,
        freeTargetCash: 100000,
        isResetting: false,
        onSelectPrimary: () => {},
        onSelectBeginner: () => {},
        onResetToFree: () => {},
      })
    )
  );
  assert.ok(trialExpiredHtml.includes('7-Day Advanced Trial Ended'));
  assert.ok(trialExpiredHtml.includes('Subscribe to Advanced (₹599/mo)'));
  assert.ok(trialExpiredHtml.includes('Switch to Beginner (₹249/mo) — Save ₹350/mo'));
  assert.ok(trialExpiredHtml.includes('Continue on Free Starter'));

  // When already renewing Beginner, do not show a duplicate Switch to Beginner button
  const beginnerExpiredHtml = renderToStaticMarkup(
    React.createElement(
      Dialog,
      { open: true },
      React.createElement(TrialExpiredModalView, {
        isTrialExpiry: false,
        renewTier: 'beginner',
        totalPortfolioValue: 950000,
        balance: 950000,
        netPnl: -50000,
        openAssetsCount: 0,
        freeTargetCash: 100000,
        isResetting: false,
        onSelectPrimary: () => {},
        onSelectBeginner: () => {},
        onResetToFree: () => {},
      })
    )
  );
  assert.ok(beginnerExpiredHtml.includes('Renew Beginner (₹249/mo)'));
  assert.ok(!beginnerExpiredHtml.includes('Switch to Beginner'));
});

test('Header trial dismiss uses 48-hour expiry instead of permanent suppression', () => {
  const now = 1_700_000_000_000;
  assert.equal(isHeaderTrialDismissedValue(null, now), false);
  assert.equal(isHeaderTrialDismissedValue('1', now), false);
  assert.equal(isHeaderTrialDismissedValue(String(now + HEADER_TRIAL_DISMISS_TTL_MS), now), true);
  assert.equal(isHeaderTrialDismissedValue(String(now - 1000), now), false);
});

test('LockedScreenerPreview renders blurred swing and intraday trial unlock previews', () => {
  const PreviewCmp = LockedScreenerPreview as unknown as React.ComponentType<Record<string, unknown>>;
  const swingHtml = renderToStaticMarkup(
    React.createElement(PreviewCmp, { mode: 'swing', lockedCount: 18 })
  );
  assert.ok(swingHtml.includes('Reveal 18 More Nifty 500 Swing Setups'));
  assert.ok(swingHtml.includes('Start 7-Day Trial · ₹9'));

  const intradayHtml = renderToStaticMarkup(
    React.createElement(PreviewCmp, { mode: 'intraday' })
  );
  assert.ok(intradayHtml.includes('15-Min Intraday Scanner'));
  assert.ok(!intradayHtml.includes('Illustrative preview'));
  assert.ok(intradayHtml.includes('Unlock Live 15-Minute Intraday Setups'));
  assert.ok(intradayHtml.includes('Start 7-Day Trial · ₹9'));
  assert.equal((intradayHtml.match(/class="sc-blur-row"/g) || []).length, 5);
  assert.equal((swingHtml.match(/class="sc-blur-row"/g) || []).length, 5);

  const AnalysisPreviewCmp = LockedAnalysisPreview as unknown as React.ComponentType<Record<string, unknown>>;
  const finPreviewHtml = renderToStaticMarkup(
    React.createElement(AnalysisPreviewCmp, { variant: 'financials', symbol: 'HDFCBANK' })
  );
  assert.ok(finPreviewHtml.includes('Unlock HDFCBANK Financials &amp; Key Levels'));
  assert.ok(finPreviewHtml.includes('Start 7-Day Trial · ₹9'));
  assert.equal((finPreviewHtml.match(/class="sc-blur-bar-group"/g) || []).length, 5);

  const advPreviewHtml = renderToStaticMarkup(
    React.createElement(AnalysisPreviewCmp, { variant: 'advanced', symbol: 'HDFCBANK' })
  );
  assert.ok(advPreviewHtml.includes('Unlock HDFCBANK Technicals &amp; 2-Year Backtest'));
  assert.ok(advPreviewHtml.includes('Start 7-Day Trial · ₹9'));
  assert.equal((advPreviewHtml.match(/class="sc-blur-ind-row"/g) || []).length, 5);
});

test('PricingCard highlights ₹9 for 7 days hero price when trial-eligible and regular price otherwise', () => {
  const price = getPlanPriceView(SUBSCRIPTION_PLANS.advanced, 'monthly');
  const trialCardHtml = renderToStaticMarkup(
    React.createElement(PricingCard, {
      plan: SUBSCRIPTION_PLANS.advanced,
      content: PLAN_CARDS.advanced,
      price,
      billingCycle: 'monthly',
      ctaState: 'upgrade',
      showTrialCta: true,
      isLoading: false,
      onSelect: () => {},
    })
  );
  assert.ok(trialCardHtml.includes('₹9'));
  assert.ok(trialCardHtml.includes('/ 7 days'));
  assert.ok(trialCardHtml.includes('Then ₹599/mo'));

  const regularCardHtml = renderToStaticMarkup(
    React.createElement(PricingCard, {
      plan: SUBSCRIPTION_PLANS.advanced,
      content: PLAN_CARDS.advanced,
      price,
      billingCycle: 'monthly',
      ctaState: 'upgrade',
      showTrialCta: false,
      isLoading: false,
      onSelect: () => {},
    })
  );
  assert.ok(regularCardHtml.includes('₹599'));
  assert.ok(!regularCardHtml.includes('/ 7 days'));
});

test('OrderPriceInputs, ReportsSegmentUpgradeCard, and BlogProductCta surface clear conversion paths', () => {
  const orderHtml = renderToStaticMarkup(
    React.createElement(OrderPriceInputs, {
      planConfig: SUBSCRIPTION_PLANS.free,
      orderType: 'MARKET',
      ltp: 1400,
      priceText: '1400.00',
      setPriceText: () => {},
      triggerText: '1390.00',
      setTriggerText: () => {},
      setError: () => {},
      showTypes: false,
      setShowTypes: () => {},
      accent: '#00B386',
      needsPrice: false,
      needsTrigger: false,
      switchType: () => {},
    })
  );
  assert.ok(orderHtml.includes('aria-label="Order type"'));
  assert.ok(orderHtml.includes('Limit &amp; SL on Beginner / Trial'));
  assert.ok(orderHtml.includes('SL-M'));

  const reportsHtml = renderToStaticMarkup(
    React.createElement(ReportsSegmentUpgradeCard, {
      productFilter: 'INTRADAY',
      trialEligible: true,
      onStartTrial: () => {},
      onUpgrade: () => {},
      onShowAllSegments: () => {},
    })
  );
  assert.ok(reportsHtml.includes('Intraday (MIS) 5x Locked on Free Starter'));
  assert.ok(reportsHtml.includes('Start 7-Day Trial · ₹9'));

  const blogCtaHtml = renderToStaticMarkup(
    React.createElement(BlogProductCta, {
      heading: 'Continue Learning',
      description: 'Practice safely.',
      primaryCta: { label: 'Start Paper Trading', href: '/trade', ctaType: 'paper_trading' },
      sourcePage: '/blog/test',
    })
  );
  assert.ok(blogCtaHtml.includes('Try 7 days for ₹9'));
  assert.ok(blogCtaHtml.includes('href="/pricing"'));

  const loggedInContext = {
    user: {
      uid: 'u_adv_1',
      name: 'Advanced User',
      email: 'adv@example.com',
      subscriptionTier: 'advanced',
    },
    subscriptionTier: 'advanced',
  } as unknown as TradingContextType;

  const loggedInBlogCtaHtml = renderToStaticMarkup(
    React.createElement(
      TradingContext.Provider,
      { value: loggedInContext },
      React.createElement(BlogProductCta, {
        heading: 'Continue Learning',
        description: 'Practice safely.',
        primaryCta: { label: 'Start Paper Trading', href: '/trade', ctaType: 'paper_trading' },
        sourcePage: '/blog/test',
      })
    )
  );
  assert.ok(!loggedInBlogCtaHtml.includes('Try 7 days for ₹9'));
  assert.ok(!loggedInBlogCtaHtml.includes('href="/pricing"'));

  const loggedOutStudyHtml = renderToStaticMarkup(React.createElement(StudyHubPage));
  assert.ok(loggedOutStudyHtml.includes('Try 7-Day Pro Trial · ₹9'));

  const loggedInStudyHtml = renderToStaticMarkup(
    React.createElement(
      TradingContext.Provider,
      { value: loggedInContext },
      React.createElement(StudyHubPage)
    )
  );
  assert.ok(!loggedInStudyHtml.includes('Try 7-Day Pro Trial · ₹9'));
});

test('useRazorpayCheckout always syncs upgraded subscription state even when verify returns idempotentReplay', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const checkoutSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/checkout/useRazorpayCheckout.ts'),
    'utf8'
  );
  const apiSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/features/virtual-trading/services/paperTradingApi.ts'),
    'utf8'
  );

  // upgradeSubscription must never be skipped behind `if (!isReplay)` when a webhook already activated the trial
  const finalizeIdx = checkoutSrc.indexOf('const finalizeSuccessfulPayment');
  const handleStartIdx = checkoutSrc.indexOf('const handleStartPayment');
  assert.ok(finalizeIdx > 0 && handleStartIdx > finalizeIdx);
  const finalizeBlock = checkoutSrc.slice(finalizeIdx, handleStartIdx);
  const upgradeIdx = finalizeBlock.indexOf('await upgradeSubscription(');
  const replayGuardIdx = finalizeBlock.indexOf('if (!isReplay');
  assert.ok(upgradeIdx > 0, 'Expected finalizeSuccessfulPayment to call upgradeSubscription');
  assert.ok(
    replayGuardIdx === -1 || upgradeIdx < replayGuardIdx,
    'upgradeSubscription must run unconditionally before any replay analytics guard'
  );
  assert.ok(checkoutSrc.includes('paymentCompletedRef.current = true'));
  assert.ok(apiSrc.includes("cache: 'no-store'"));
});
