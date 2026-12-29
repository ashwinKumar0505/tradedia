import React from 'react';
import type { SubscriptionPlanConfig } from '../../lib/subscription';
import {
  formatBillingCycleLabel,
  formatBillingPeriodShort,
  formatINR,
  formatLakhsWords,
  getPlanPriceView,
  type PaidBillingCycle,
} from '../../utils/pricing';
import { CheckoutPlanSelector } from './CheckoutPlanSelector';
import { CheckoutTrialDetails } from './CheckoutTrialDetails';

interface CheckoutOrderSummaryProps {
  plan: SubscriptionPlanConfig;
  billingCycle: PaidBillingCycle;
  setBillingCycle: (cycle: PaidBillingCycle) => void;
  isTrialMode: boolean;
  setIsTrialMode: (val: boolean) => void;
  trialEligible: boolean;
  canSwitchPlan?: boolean;
  isSwitchingDisabled?: boolean;
  onSelectTier?: (tier: 'beginner' | 'advanced') => void;
  trialDays: number;
  trialEndsAt: number;
  amountINR: number;
  upgradeQuote: {
    payableINR: number;
    fullPriceINR: number;
    creditAppliedINR: number;
    isDifferentialUpgrade: boolean;
  };
}

const dateFmt = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export const CheckoutOrderSummary: React.FC<CheckoutOrderSummaryProps> = ({
  plan,
  billingCycle,
  setBillingCycle,
  isTrialMode,
  setIsTrialMode,
  trialEligible,
  canSwitchPlan = false,
  isSwitchingDisabled = false,
  onSelectTier,
  trialDays,
  trialEndsAt,
  amountINR,
  upgradeQuote,
}) => {
  const priceView = getPlanPriceView(plan, billingCycle);
  const renewalDateText = dateFmt.format(trialEndsAt);
  const showPlanSelector =
    canSwitchPlan &&
    !isTrialMode &&
    Boolean(onSelectTier) &&
    (plan.id === 'beginner' || plan.id === 'advanced');

  return (
    <div className="space-y-4">
      {(!showPlanSelector || trialEligible) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-white tracking-tight">{plan.name}</h3>
            <p className="text-xs text-[#88A295] mt-0.5">
              {isTrialMode
                ? `${trialDays}-day trial · Full Pro access`
                : `${formatLakhsWords(plan.defaultStartingCash)} virtual capital · ${formatBillingCycleLabel(billingCycle)}`}
            </p>
          </div>

          {trialEligible && (
            <div className="inline-flex rounded-xl bg-[#0F1B16] p-1 border border-[#1E3228] shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsTrialMode(true);
                  setBillingCycle('monthly');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isTrialMode
                    ? 'bg-[#00D09C] text-[#042218] shadow-xs'
                    : 'text-[#88A295] hover:text-white'
                }`}
              >
                7-Day Trial · ₹9
              </button>
              <button
                type="button"
                onClick={() => setIsTrialMode(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  !isTrialMode
                    ? 'bg-[#00D09C] text-[#042218] shadow-xs'
                    : 'text-[#88A295] hover:text-white'
                }`}
              >
                Direct Plan
              </button>
            </div>
          )}
        </div>
      )}

      {showPlanSelector && onSelectTier && (plan.id === 'beginner' || plan.id === 'advanced') && (
        <CheckoutPlanSelector
          selectedTier={plan.id}
          billingCycle={billingCycle}
          disabled={isSwitchingDisabled}
          onSelectTier={onSelectTier}
        />
      )}

      {!isTrialMode && (
        <div className="grid grid-cols-3 rounded-xl bg-[#0F1B16] p-1 border border-[#1E3228] gap-1">
          {(['monthly', 'quarterly', 'yearly'] as PaidBillingCycle[]).map((cycle) => {
            const view = getPlanPriceView(plan, cycle);
            const active = billingCycle === cycle;
            return (
              <button
                key={cycle}
                type="button"
                onClick={() => setBillingCycle(cycle)}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#00D09C] text-[#042218] shadow-xs'
                    : 'text-[#88A295] hover:text-white'
                }`}
              >
                <span>{formatBillingCycleLabel(cycle)}</span>
                {view.cycleSavingsPercent > 0 && (
                  <span
                    className={`block text-[10px] font-bold ${
                      active ? 'text-[#042218]/80' : 'text-[#00D09C]'
                    }`}
                  >
                    Save {view.cycleSavingsPercent}%
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <div className="rounded-2xl bg-[#0F1A15] border border-[#1C2F26] p-4 sm:p-5 space-y-4">
        {isTrialMode ? (
          <CheckoutTrialDetails
            trialDays={trialDays}
            amountINR={amountINR}
            renewalDateText={renewalDateText}
            monthlyPriceINR={plan.monthlyPrice}
          />
        ) : (
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-[#9AB0A5]">
              <span>{`${plan.name} (${formatBillingCycleLabel(billingCycle)})`}</span>
              <span className="tabular-nums font-semibold text-white">
                {formatINR(upgradeQuote.fullPriceINR)}
              </span>
            </div>

            {upgradeQuote.isDifferentialUpgrade && upgradeQuote.creditAppliedINR > 0 && (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[#00D09C]">
                  <span>Beginner Plan Credit Applied</span>
                  <span className="tabular-nums font-semibold">
                    −{formatINR(upgradeQuote.creditAppliedINR)}
                  </span>
                </div>
                <p className="text-[11px] text-[#7D988B]">
                  Pay only the flat difference; replaces your Beginner plan upon verification.
                </p>
              </div>
            )}

            {priceView.cycleSavingsPercent > 0 && (
              <div className="flex items-center justify-between text-[#00D09C] text-xs">
                <span>{formatBillingCycleLabel(billingCycle)} discount</span>
                <span className="font-semibold tabular-nums">
                  Save {formatINR(priceView.cycleSavings)} ({priceView.cycleSavingsPercent}% off)
                </span>
              </div>
            )}
          </div>
        )}

        <div className="pt-3.5 border-t border-[#1C2F26] flex items-center justify-between gap-4">
          <div>
            <span className="text-sm font-semibold text-white">Due Today</span>
            <p className="text-[11px] text-[#7D988B]">
              {isTrialMode
                ? `Then ${formatINR(plan.monthlyPrice)}/mo from ${renewalDateText}`
                : `Billed ${billingCycle} via Razorpay`}
            </p>
          </div>
          <div className="text-right tabular-nums">
            <span className="text-3xl font-extrabold tracking-tight text-white">
              {formatINR(amountINR)}
            </span>
            {!isTrialMode && (
              <span className="text-xs font-medium text-[#88A295] ml-1">
                /{formatBillingPeriodShort(billingCycle)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
