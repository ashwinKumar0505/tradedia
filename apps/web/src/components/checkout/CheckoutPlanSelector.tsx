import React from 'react';
import { Check } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../lib/subscription';
import {
  formatBillingPeriodShort,
  formatINR,
  formatLakh,
  getPlanPriceView,
  type PaidBillingCycle,
} from '../../utils/pricing';

interface CheckoutPlanSelectorProps {
  selectedTier: 'beginner' | 'advanced';
  billingCycle: PaidBillingCycle;
  disabled?: boolean;
  onSelectTier: (tier: 'beginner' | 'advanced') => void;
}

const SELECTABLE_TIERS: Array<'beginner' | 'advanced'> = ['beginner', 'advanced'];

export const CheckoutPlanSelector: React.FC<CheckoutPlanSelectorProps> = ({
  selectedTier,
  billingCycle,
  disabled = false,
  onSelectTier,
}) => {
  const periodShort = formatBillingPeriodShort(billingCycle);

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-[#88A295]">Choose Package</p>
      <div
        role="radiogroup"
        aria-label="Subscription package"
        className="grid grid-cols-2 gap-2.5"
      >
        {SELECTABLE_TIERS.map((tier) => {
          const planConfig = SUBSCRIPTION_PLANS[tier];
          const priceView = getPlanPriceView(planConfig, billingCycle);
          const isSelected = selectedTier === tier;

          return (
            <button
              key={tier}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onSelectTier(tier)}
              className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                isSelected
                  ? 'border-[#00D09C] bg-[#00D09C]/10 shadow-[0_0_0_1px_rgba(0,208,156,0.25)]'
                  : 'border-[#1E3228] bg-[#0F1B16] hover:border-[#2C473B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-[#C8DAD0]'}`}>
                  {tier === 'beginner' ? 'Beginner' : 'Advanced'}
                </span>
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#00D09C] text-[#042218]'
                      : 'border border-[#314D40] bg-transparent'
                  }`}
                >
                  {isSelected && <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />}
                </span>
              </div>

              <div className="mt-2 flex items-baseline gap-0.5 tabular-nums">
                <span className={`text-base font-extrabold ${isSelected ? 'text-white' : 'text-[#D6E4DD]'}`}>
                  {formatINR(priceView.charged)}
                </span>
                <span className="text-[11px] font-medium text-[#7D988B]">/{periodShort}</span>
              </div>

              <p className="mt-0.5 text-[11px] text-[#7D988B]">
                {formatLakh(planConfig.defaultStartingCash)} virtual capital
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
