import React from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../lib/subscription';
import { formatINR } from '../../utils/pricing';

interface TrialCancelBeginnerOfferProps {
  disabled: boolean;
  isSwitching: boolean;
  onSwitchToBeginner: () => void;
}

export const TrialCancelBeginnerOffer: React.FC<TrialCancelBeginnerOfferProps> = ({
  disabled,
  isSwitching,
  onSwitchToBeginner,
}) => {
  const beginnerPrice = SUBSCRIPTION_PLANS.beginner.monthlyPrice;
  const advancedPrice = SUBSCRIPTION_PLANS.advanced.monthlyPrice;
  const savings = Math.max(0, advancedPrice - beginnerPrice);

  return (
    <div
      role="region"
      aria-label="Switch to Beginner plan option"
      className="rounded-xl border border-emerald-700/20 dark:border-[#223E33] bg-emerald-50/70 dark:bg-[#0F1E18] p-4 sm:p-5 space-y-3.5"
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[#15241D] dark:text-white">
            {`Switch to Beginner (${formatINR(beginnerPrice)}/mo)`}
          </p>
          <span className="rounded-full bg-[#00D09C]/15 px-2.5 py-0.5 text-xs font-semibold text-[#008F6B] dark:text-[#00D09C]">
            {`Save ${formatINR(savings)}/mo`}
          </span>
        </div>
        <p className="text-[13px] text-[#4E655A] dark:text-[#9AB0A5] leading-relaxed">
          Keep 5x Intraday (MIS), Limit/SL orders, ₹10L capital &amp; 15 daily analyses. We&apos;ll
          cancel your {`${formatINR(advancedPrice)}/mo`} trial renewal first — zero double billing.
        </p>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={onSwitchToBeginner}
        className="w-full h-10 rounded-xl border border-emerald-700/25 dark:border-[#00D09C]/35 bg-white dark:bg-[#142820] hover:bg-emerald-50 dark:hover:bg-[#193329] text-[#007A5B] dark:text-[#86EFAC] font-semibold text-xs sm:text-[13px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
      >
        {isSwitching ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
            <span>Cancelling trial renewal…</span>
          </>
        ) : (
          <>
            <span>{`Cancel Trial & Switch to Beginner (${formatINR(beginnerPrice)}/mo)`}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  );
};
