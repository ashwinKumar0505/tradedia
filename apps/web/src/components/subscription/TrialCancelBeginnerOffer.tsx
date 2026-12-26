import React from 'react';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';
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
      className="rounded-xl border border-[#00D09C]/30 bg-[#00D09C]/8 p-3.5 space-y-2.5"
    >
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00D09C]">
          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {`Prefer a lower plan? Switch to Beginner (${formatINR(beginnerPrice)}/mo)`}
          </span>
        </div>
        <p className="text-[11px] text-[#C8D8D0] leading-relaxed">
          Keep 5x Intraday (MIS), Limit/SL orders, ₹10L capital &amp; 15 daily analyses and save{' '}
          <strong className="text-white">{`${formatINR(savings)}/mo`}</strong> vs Advanced. We&apos;ll
          cancel your {`${formatINR(advancedPrice)}/mo`} trial renewal first — zero double billing.
        </p>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={onSwitchToBeginner}
        className="w-full h-9 rounded-lg border border-[#00D09C]/45 bg-[#00D09C]/16 hover:bg-[#00D09C]/26 text-[#A7F3D0] font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
      >
        {isSwitching ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />
            <span>Cancelling trial renewal…</span>
          </>
        ) : (
          <>
            <span>{`Cancel Trial & Switch to Beginner (${formatINR(beginnerPrice)}/mo)`}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  );
};
