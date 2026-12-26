import React from 'react';
import { ArrowRight, Crown, Lock, Sparkles } from 'lucide-react';
import { DEFAULT_TRIAL_DURATION_DAYS, DEFAULT_TRIAL_UPFRONT_INR, SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';
import type { PerformanceProductFilter } from '../utils/performanceAnalytics';

interface ReportsSegmentUpgradeCardProps {
  productFilter: PerformanceProductFilter;
  trialEligible: boolean;
  onStartTrial: () => void;
  onUpgrade: () => void;
  onShowAllSegments: () => void;
}

export const ReportsSegmentUpgradeCard: React.FC<ReportsSegmentUpgradeCardProps> = ({
  productFilter,
  trialEligible,
  onStartTrial,
  onUpgrade,
  onShowAllSegments,
}) => {
  const segmentLabel = productFilter === 'MTF' ? 'MTF 5.00x' : 'Intraday (MIS) 5x';

  return (
    <section
      aria-label={`${segmentLabel} upgrade prompt`}
      className="rounded-2xl border border-amber-500/35 dark:border-amber-400/30 bg-gradient-to-br from-amber-50/80 via-white to-[#F4FAF7] dark:from-[#181A11] dark:via-[#111C17] dark:to-[#0E1813] p-6 sm:p-8 text-center space-y-4"
    >
      <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-400/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
        <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{`${segmentLabel} Locked on Free Starter`}</span>
      </div>
      <div className="max-w-xl mx-auto space-y-1.5">
        <h2 className="text-lg sm:text-xl font-extrabold text-[#15241D] dark:text-white tracking-tight">
          {`Unlock ${segmentLabel} Trading & Performance Tracking`}
        </h2>
        <p className="text-xs sm:text-sm text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
          {`Free Starter tracks Delivery (CNC) trades. Unlock 5x Intraday (MIS), MTF 5.00x, Limit/SL orders & higher virtual capital on Beginner (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo) or try full Advanced for ${DEFAULT_TRIAL_DURATION_DAYS} days at ${formatINR(DEFAULT_TRIAL_UPFRONT_INR)}.`}
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        {trialEligible ? (
          <button
            type="button"
            onClick={onStartTrial}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#1F1502] px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer shadow-xs"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{`Start ${DEFAULT_TRIAL_DURATION_DAYS}-Day Trial · ${formatINR(DEFAULT_TRIAL_UPFRONT_INR)}`}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onUpgrade}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00B386] hover:bg-[#009A73] dark:bg-[#00D09C] text-white dark:text-[#042218] px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
          >
            <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{`Upgrade to Beginner (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo)`}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={onShowAllSegments}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CFDCD5] dark:border-[#243B31] bg-white dark:bg-[#14231C] px-4 py-2.5 text-xs font-bold text-[#3A5247] dark:text-[#C5D6CE] hover:border-[#00B386] transition-colors cursor-pointer"
        >
          View Delivery Trades
        </button>
      </div>
    </section>
  );
};
