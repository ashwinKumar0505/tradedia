import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { TradingContextType } from '../types/tradingContext';

interface WalletFreeTierPromptProps {
  setIsWalletModalOpen: (open: boolean) => void;
  openUpgradeModal: TradingContextType['openUpgradeModal'];
}

export const WalletFreeTierPrompt: React.FC<WalletFreeTierPromptProps> = ({
  setIsWalletModalOpen,
  openUpgradeModal,
}) => {
  return (
    <div className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] p-5 space-y-4">
      <div className="space-y-1.5">
        <h4 className="text-sm font-semibold text-[#15241D] dark:text-white">
          Unlock ₹10L–₹50L Virtual Capital &amp; Free Refills
        </h4>
        <p className="text-[13px] text-[#52695E] dark:text-[#96ACA1] leading-relaxed">
          Free Starter includes ₹1,00,000 virtual capital with an automatic monthly reset. Upgrade
          to Beginner or Advanced for free refills up to your plan cap, unlimited portfolio resets,
          and full trading tools.
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          setIsWalletModalOpen(false);
          openUpgradeModal({
            requiredTier: 'beginner',
            featureName: 'Higher Paper Trading Capital & Free Refills',
            featureDescription:
              'Upgrade to Beginner (₹10L) or Advanced (₹50L) to unlock free virtual refills, unlimited portfolio resets, 5x Intraday & MTF, and full screener & learning tools.',
          });
        }}
        className="w-full h-11 px-4 rounded-xl bg-[#00B386] hover:bg-[#009B74] dark:bg-[#00D09C] dark:hover:bg-[#14E0AC] text-white dark:text-[#042218] font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>View Subscription Plans</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
