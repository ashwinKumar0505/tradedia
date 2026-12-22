import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';
import { PLAN_CARDS } from '../features/pricing/pricingConfig';
import {
  formatINR,
  getMaxQuarterlySavingsPercent,
  getMaxYearlySavingsPercent,
  getPlanPriceView,
  getUpgradeAmountQuote,
  isClientTrialEligible,
  type PaidBillingCycle,
} from '../utils/pricing';
import { navigate } from '../lib/navigation';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { UpgradePlanCard } from './upgrade/UpgradePlanCard';

const ALL_PLANS = Object.values(SUBSCRIPTION_PLANS);
const MAX_YEARLY_SAVINGS = getMaxYearlySavingsPercent(ALL_PLANS);
const MAX_QUARTERLY_SAVINGS = getMaxQuarterlySavingsPercent(ALL_PLANS);

export const UpgradeModal: React.FC = () => {
  const {
    user,
    subscriptionTier,
    upgradeModalState,
    closeUpgradeModal,
    openRazorpayCheckout,
    queuePostAuthCheckout,
  } = useTrading();

  const [billingCycle, setBillingCycle] = useState<PaidBillingCycle>('monthly');

  if (!upgradeModalState.isOpen) return null;

  const { requiredTier, featureName, featureDescription } = upgradeModalState;
  const currentPlan = SUBSCRIPTION_PLANS[subscriptionTier];
  const beginnerPlan = SUBSCRIPTION_PLANS.beginner;
  const advancedPlan = SUBSCRIPTION_PLANS.advanced;

  const beginnerPrice = getPlanPriceView(beginnerPlan, billingCycle);
  const advancedPrice = getPlanPriceView(advancedPlan, billingCycle);
  const advancedQuote = getUpgradeAmountQuote({
    targetTier: 'advanced',
    billingCycle,
    currentTier: subscriptionTier,
    plans: SUBSCRIPTION_PLANS,
  });
  const trialEligible = isClientTrialEligible({
    isLoggedIn: Boolean(user),
    subscriptionTier,
    trialUsedAt: user?.trialUsedAt,
    trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt,
    razorpaySubscriptionId: user?.razorpaySubscriptionId,
  });

  const startCheckout = (tier: 'beginner' | 'advanced', startTrial = false) => {
    closeUpgradeModal();
    if (!user) {
      queuePostAuthCheckout(tier, startTrial ? 'monthly' : billingCycle, { startTrial });
      return;
    }
    openRazorpayCheckout(tier, startTrial ? 'monthly' : billingCycle, { startTrial });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Upgrade Subscription"
    >
      <div className="fixed inset-0" onClick={closeUpgradeModal} />

      <div className="relative w-full max-w-3xl rounded-2xl bg-[#0B1310] border border-[#1E2F28] shadow-2xl overflow-hidden z-10 text-left max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 sm:px-7 border-b border-[#1E2F28] flex items-start justify-between gap-4 bg-[#111C17]/70">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00D09C]/10 border border-[#00D09C]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#00D09C]">
              <Lock className="w-3 dot-3" />
              <span>
                {requiredTier === 'advanced'
                  ? 'Available on Advanced Package'
                  : 'Available on Beginner & Advanced'}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {featureName || 'Choose Your Plan'}
            </h3>

            <p className="text-xs sm:text-sm text-[#9AB0A5] max-w-xl leading-relaxed">
              {featureDescription ||
                'Unlock higher virtual capital, 5x Intraday & MTF 5.00x leverage, backtested strategy screeners, and interactive chart patterns.'}
            </p>
          </div>

          <button
            type="button"
            onClick={closeUpgradeModal}
            className="p-1.5 rounded-lg text-[#9AB0A5] hover:text-white hover:bg-white/5 transition-colors cursor-pointer shrink-0"
            aria-label="Close upgrade modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
          {/* Current Plan & Billing Toggle Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#9AB0A5] flex items-center gap-2">
              <span>Current plan:</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#111C17] border border-[#1E2F28] text-white font-semibold">
                {currentPlan.name} ({formatINR(currentPlan.maxWalletLimit)} cap)
              </span>
            </div>

            <div className="inline-flex items-center rounded-full bg-[#111C17] p-1 border border-[#1E2F28] gap-0.5">
              {([
                { id: 'monthly', label: 'Monthly', badge: null },
                { id: 'quarterly', label: 'Quarterly', badge: MAX_QUARTERLY_SAVINGS > 0 ? `-${MAX_QUARTERLY_SAVINGS}%` : null },
                { id: 'yearly', label: 'Yearly', badge: MAX_YEARLY_SAVINGS > 0 ? `Save ${MAX_YEARLY_SAVINGS}%` : null },
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBillingCycle(opt.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                    billingCycle === opt.id
                      ? 'bg-[#00D09C] text-[#06241B]'
                      : 'text-[#9AB0A5] hover:text-white'
                  }`}
                >
                  <span>{opt.label}</span>
                  {opt.badge && (
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                        billingCycle === opt.id
                          ? 'bg-[#06241B]/20 text-[#06241B]'
                          : 'bg-[#00D09C]/15 text-[#00D09C]'
                      }`}
                    >
                      {opt.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 2 Plan Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UpgradePlanCard
              tierKey="beginner"
              plan={beginnerPlan}
              planCardData={PLAN_CARDS.beginner}
              priceView={beginnerPrice}
              billingCycle={billingCycle}
              subscriptionTier={subscriptionTier}
              onSelect={() => startCheckout('beginner', false)}
            />

            <UpgradePlanCard
              tierKey="advanced"
              plan={advancedPlan}
              planCardData={PLAN_CARDS.advanced}
              priceView={advancedPrice}
              quote={advancedQuote}
              billingCycle={billingCycle}
              subscriptionTier={subscriptionTier}
              showTrialCta={trialEligible}
              onStartTrial={() => startCheckout('advanced', true)}
              onSelect={() => startCheckout('advanced', false)}
            />
          </div>

          {/* Footer Bar */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs text-[#9AB0A5]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00D09C]" />
              <span>₹9 7-day Advanced trial · UPI AutoPay · Cancel anytime from Profile</span>
            </span>

            <button
              type="button"
              onClick={() => {
                closeUpgradeModal();
                navigate('/pricing');
              }}
              className="font-semibold text-[#00D09C] hover:underline cursor-pointer"
            >
              Compare all features →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
