import React from 'react';
import { ArrowRight, Crown, X } from 'lucide-react';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
} from '../../lib/subscription';
import { formatINR } from '../../utils/pricing';

interface BeginnerTrialNudgeProps {
  onSwitchToTrial: () => void;
  onDismiss: () => void;
}

export const BeginnerTrialNudge: React.FC<BeginnerTrialNudgeProps> = ({
  onSwitchToTrial,
  onDismiss,
}) => {
  const advMonthly = SUBSCRIPTION_PLANS.advanced.monthlyPrice;

  return (
    <div
      role="region"
      aria-label="Advanced trial option"
      className="relative rounded-xl border border-amber-400/35 bg-amber-400/10 p-3.5 space-y-2.5"
    >
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss trial suggestion"
        className="absolute right-2.5 top-2.5 p-1 rounded-md text-amber-200/70 hover:text-amber-100 hover:bg-amber-400/15 transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      <div className="pr-6 space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
          <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            Try full Advanced for {DEFAULT_TRIAL_DURATION_DAYS} days at{' '}
            {formatINR(DEFAULT_TRIAL_UPFRONT_INR)} instead?
          </span>
        </div>
        <p className="text-[11px] text-[#C8D8D0] leading-relaxed">
          Test ₹50L capital, all Nifty 500 swing setups &amp; 15-min auto-refresh before paying for
          Beginner. Auto-renews at {formatINR(advMonthly)}/mo after {DEFAULT_TRIAL_DURATION_DAYS}{' '}
          days — cancel anytime.
        </p>
      </div>

      <button
        type="button"
        onClick={onSwitchToTrial}
        className="w-full h-9 rounded-lg border border-amber-400/45 bg-amber-400/18 hover:bg-amber-400/28 text-amber-200 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <span>
          Switch to {DEFAULT_TRIAL_DURATION_DAYS}-Day Trial · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}
        </span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
};
