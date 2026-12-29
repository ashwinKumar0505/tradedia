import React from 'react';
import { ArrowRight } from 'lucide-react';
import { formatINR } from '../../../utils/pricing';
import type { TradingContextType } from '../types/tradingContext';

interface WalletLimitWarningProps {
  tierMaxLimit: number;
  tierLabel: string;
  balance: number;
  lockedMargin: number;
  subscriptionTier: string;
  setIsWalletModalOpen: (open: boolean) => void;
  openUpgradeModal: TradingContextType['openUpgradeModal'];
}

export const WalletLimitWarning: React.FC<WalletLimitWarningProps> = ({
  tierMaxLimit,
  tierLabel,
  balance,
  lockedMargin,
  subscriptionTier,
  setIsWalletModalOpen,
  openUpgradeModal,
}) => {
  return (
    <div className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] p-5 space-y-4">
      <div className="space-y-1.5">
        <h4 className="text-sm font-semibold text-[#15241D] dark:text-white">
          {formatINR(tierMaxLimit)} ({tierLabel}) plan cap reached
        </h4>
        <p className="text-[13px] text-[#52695E] dark:text-[#96ACA1] leading-relaxed">
          Your allocated capital (Available Cash{' '}
          <span className="font-mono font-medium text-[#15241D] dark:text-white">
            ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          {lockedMargin > 0 && (
            <>
              {' '}
              + Locked Margin{' '}
              <span className="font-mono font-medium text-[#15241D] dark:text-white">
                ₹{lockedMargin.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </>
          )}
          ) is at your {tierLabel} plan limit.{' '}
          {lockedMargin > 0
            ? 'Close open margin positions or cancel pending orders to release locked margin.'
            : 'Additional top-ups unlock automatically whenever your capital dips below your plan cap.'}
        </p>
      </div>

      {subscriptionTier === 'beginner' && (
        <button
          type="button"
          onClick={() => {
            setIsWalletModalOpen(false);
            openUpgradeModal({
              requiredTier: 'advanced',
              featureName: 'Expand Virtual Capital to ₹50,00,000 (50L)',
              featureDescription:
                'Upgrade from Beginner to Advanced by paying only the plan difference to unlock ₹50,00,000 (50L) virtual capital.',
            });
          }}
          className="h-10 px-4 rounded-xl bg-[#00B386] hover:bg-[#009B74] dark:bg-[#00D09C] dark:hover:bg-[#14E0AC] text-white dark:text-[#042218] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <span>Upgrade to Advanced (₹50L Cap)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
