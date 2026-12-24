import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, Crown, Loader2, RotateCcw, TrendingUp, Wallet } from 'lucide-react';
import { useTrading } from '../context/TradingContext';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';
import { formatINR } from '../utils/pricing';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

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
  const isProfitable = netPnl >= 0;
  const openAssetsCount = holdings.length + intradayPositions.length;
  const freeTargetCash = SUBSCRIPTION_PLANS.free.defaultStartingCash + (user?.paidTopUpCredit || 0);
  const needsAdvanced = isTrialExpiry || totalPortfolioValue > SUBSCRIPTION_PLANS.beginner.maxWalletLimit;
  const renewTier: 'beginner' | 'advanced' = needsAdvanced ? 'advanced' : 'beginner';
  const renewPlan = SUBSCRIPTION_PLANS[renewTier];
  const portfolioCapLabel = needsAdvanced ? '₹50L' : '₹10L';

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
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden bg-[#0B1310] border border-amber-400/35 shadow-2xl text-left max-h-[92vh] flex flex-col focus:outline-none"
      >
        <div className="px-6 py-5 border-b border-[#1E2F28] bg-gradient-to-r from-[#161E14] via-[#111C17] to-[#0E1914] space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 border border-amber-400/35 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isTrialExpiry ? '7-Day Advanced Trial Ended' : 'Paid Subscription Expired'}</span>
          </div>
          <DialogTitle className="text-xl font-extrabold text-white tracking-tight">
            Keep Your Profits &amp; {portfolioCapLabel} Portfolio?
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-[#A3B8AE] leading-relaxed">
            {isTrialExpiry
              ? 'Your 7-day Advanced trial is over. Subscribe to Advanced now to keep your virtual capital, open positions, and trading profits'
              : `Your paid subscription has expired. Renew ${renewPlan.name} now to keep your virtual capital, open positions, and trading profits`}{' '}
            — otherwise continuing on Free Starter will reset your portfolio to{' '}
            <strong className="text-white">{formatINR(freeTargetCash)}</strong>.
          </DialogDescription>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#1E2F28] bg-[#111C17] p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#9AB0A5]">
                <Wallet className="w-3.5 h-3.5 text-[#00D09C]" aria-hidden="true" />
                <span>Current Portfolio</span>
              </div>
              <p className="text-lg font-extrabold font-mono tabular-nums text-white">
                {formatINR(totalPortfolioValue)}
              </p>
              <p className="text-[11px] text-[#6B8578]">
                {openAssetsCount > 0
                  ? `${openAssetsCount} open holding${openAssetsCount === 1 ? '' : 's'}/position${openAssetsCount === 1 ? '' : 's'}`
                  : `Cash balance ${formatINR(Math.round(balance))}`}
              </p>
            </div>

            <div className="rounded-xl border border-[#1E2F28] bg-[#111C17] p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#9AB0A5]">
                <TrendingUp className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>Unrealized P&amp;L</span>
              </div>
              <p
                className={`text-lg font-extrabold font-mono tabular-nums ${
                  isProfitable ? 'text-[#00D09C]' : 'text-rose-400'
                }`}
              >
                {isProfitable ? '+' : ''}
                {formatINR(netPnl)}
              </p>
              <p className="text-[11px] text-[#6B8578]">
                Preserved if you {isTrialExpiry ? 'subscribe' : 'renew'} now
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-400/25 bg-amber-400/10 p-3.5 text-xs text-amber-100 leading-relaxed">
            Choosing <strong>Free Starter</strong> closes open simulated holdings/orders from your{' '}
            {isTrialExpiry ? 'trial' : 'previous plan'} and resets your virtual cash to{' '}
            <strong>{formatINR(freeTargetCash)}</strong>.{' '}
            {isTrialExpiry ? 'Subscribing to Advanced' : `Renewing ${renewPlan.name}`} keeps your entire
            portfolio untouched.
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={isResetting}
              onClick={() => openRazorpayCheckout(renewTier, 'monthly', { startTrial: false })}
              className="w-full h-12 rounded-xl bg-[#00D09C] hover:bg-[#14E0AC] text-[#042218] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[0_8px_28px_-8px_rgba(0,208,156,0.5)] cursor-pointer transition-all disabled:opacity-50"
            >
              <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isTrialExpiry ? 'Subscribe to Advanced' : `Renew ${renewTier === 'advanced' ? 'Advanced' : 'Beginner'}`} (
                {formatINR(renewPlan.monthlyPrice)}/mo) &amp; Keep Portfolio
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <Button
              type="button"
              variant="outline"
              disabled={isResetting}
              onClick={handleResetToFree}
              className="w-full h-11 rounded-xl border-[#243B31] bg-[#111C17] hover:bg-[#172620] text-[#C5D6CE] font-semibold text-xs sm:text-sm cursor-pointer"
            >
              {isResetting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Resetting portfolio to {formatINR(freeTargetCash)}…</span>
                </>
              ) : (
                <>
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Continue on Free Starter (Reset Portfolio to {formatINR(freeTargetCash)})</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
