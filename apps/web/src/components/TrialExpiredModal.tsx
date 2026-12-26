import React, { useState } from 'react';
import { useTrading } from '../context/TradingContext';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';
import { TrialExpiredModalView } from './subscription/TrialExpiredModalView';
import { Dialog, DialogContent } from './ui/dialog';

export { TrialExpiredModalView } from './subscription/TrialExpiredModalView';

export const TrialExpiredModal: React.FC = () => {
  const {
    user,
    subscriptionTier,
    balance,
    holdings,
    intradayPositions,
    portfolioSummary,
    razorpayModalState,
    openRazorpayCheckout,
    resolveTrialExpiryToFree,
  } = useTrading();

  const [isResetting, setIsResetting] = useState(false);

  const isOpen = Boolean(
    user?.trialPortfolioResetPending &&
      subscriptionTier === 'free' &&
      !razorpayModalState.isOpen
  );

  if (!isOpen) return null;

  const isTrialExpiry = Boolean(user?.trialStartedAt && !user?.trialConvertedAt);
  const totalPortfolioValue = Math.max(
    balance,
    Math.round(portfolioSummary.currentValue + portfolioSummary.availableCash)
  );
  const netPnl = Math.round(portfolioSummary.totalPnL);
  const openAssetsCount = holdings.length + intradayPositions.length;
  const freeTargetCash = SUBSCRIPTION_PLANS.free.defaultStartingCash + (user?.paidTopUpCredit || 0);
  const needsAdvanced = isTrialExpiry || totalPortfolioValue > SUBSCRIPTION_PLANS.beginner.maxWalletLimit;
  const renewTier: 'beginner' | 'advanced' = needsAdvanced ? 'advanced' : 'beginner';

  const handleResetToFree = async () => {
    setIsResetting(true);
    try {
      await resolveTrialExpiryToFree();
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <Dialog open={isOpen} modal={false}>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs animate-fade-in" />
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 p-0 border-0 bg-transparent shadow-none focus:outline-none"
      >
        <TrialExpiredModalView
          isTrialExpiry={isTrialExpiry}
          renewTier={renewTier}
          totalPortfolioValue={totalPortfolioValue}
          balance={balance}
          netPnl={netPnl}
          openAssetsCount={openAssetsCount}
          freeTargetCash={freeTargetCash}
          isResetting={isResetting}
          onSelectPrimary={() => openRazorpayCheckout(renewTier, 'monthly', { startTrial: false })}
          onSelectBeginner={() => openRazorpayCheckout('beginner', 'monthly', { startTrial: false })}
          onResetToFree={handleResetToFree}
        />
      </DialogContent>
    </Dialog>
  );
};
