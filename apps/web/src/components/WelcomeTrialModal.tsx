import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Clock, Gift, X } from 'lucide-react';
import { useTrading } from '../context/TradingContext';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
} from '../lib/subscription';
import { formatINR, isClientTrialEligible } from '../utils/pricing';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';
import {
  formatOfferCountdown,
  getOrCreateOfferDeadline,
  hasSeenWelcomeTrial,
  markWelcomeTrialSeen,
} from './welcomeOfferStorage';

export { formatOfferCountdown, hasSeenWelcomeTrial, markWelcomeTrialSeen };

const OFFER_PERKS = [
  '₹50,00,000 virtual capital (50x your Free Starter balance)',
  'Full Nifty 500 Swing & 15-min Live Auto-Refresh Intraday screener',
  '5x Intraday (MIS), MTF, Limit & Stop-Loss (SL / SL-M) orders',
  'Unlimited AI Stock Analysis & 2-year historical strategy backtests',
] as const;

interface WelcomeTrialModalViewProps {
  uid?: string | null;
  userName?: string;
  initialRemainingSeconds?: number;
  onStartTrial: () => void;
  onContinueFree: () => void;
}

export const WelcomeTrialModalView: React.FC<WelcomeTrialModalViewProps> = ({
  uid,
  userName,
  initialRemainingSeconds,
  onStartTrial,
  onContinueFree,
}) => {
  const firstName = userName?.trim().split(/\s+/)[0];
  const advMonthly = SUBSCRIPTION_PLANS.advanced.monthlyPrice;
  const trialRenewalDate = new Date(
    Date.now() + DEFAULT_TRIAL_DURATION_DAYS * 86_400_000
  ).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

  const [remainingSeconds, setRemainingSeconds] = useState<number>(() => {
    if (typeof initialRemainingSeconds === 'number') return initialRemainingSeconds;
    return Math.max(0, Math.floor((getOrCreateOfferDeadline(uid) - Date.now()) / 1000));
  });

  useEffect(() => {
    if (typeof initialRemainingSeconds === 'number') return;
    const deadline = getOrCreateOfferDeadline(uid);
    const sync = () => setRemainingSeconds(Math.max(0, Math.floor((deadline - Date.now()) / 1000)));
    sync();
    const timer = window.setInterval(sync, 1000);
    return () => window.clearInterval(timer);
  }, [uid, initialRemainingSeconds]);

  const countdownLabel = formatOfferCountdown(remainingSeconds);

  return (
    <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#0B1410] border border-[#D4E2DA] dark:border-[#1E352B] shadow-2xl text-left max-h-[92dvh] flex flex-col">
      <div className="px-5 py-3 bg-amber-50 dark:bg-[#19180F] border-b border-amber-500/25 dark:border-amber-400/20 flex items-center justify-between gap-3 shrink-0">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
          <Gift className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Special Welcome Offer</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            aria-label={`Offer expires in ${countdownLabel}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:border-amber-400/35 dark:bg-amber-400/12 dark:text-amber-200 tabular-nums"
          >
            <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>Ends in {countdownLabel}</span>
          </div>
          <button
            type="button"
            onClick={onContinueFree}
            aria-label="Close welcome offer"
            className="p-1 rounded-lg text-[#6B8578] hover:text-[#15241D] hover:bg-black/5 dark:text-[#8EA69A] dark:hover:text-white dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
        <div className="space-y-1">
          <DialogTitle className="text-xl sm:text-[22px] font-extrabold tracking-[-0.02em] text-[#15241D] dark:text-white leading-snug">
            {firstName ? `${firstName}, we have an exclusive offer for you` : 'We have an exclusive offer for you'}
          </DialogTitle>
          <DialogDescription className="text-[13px] text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
            Claim this limited-time offer in the next 24 hours to unlock full Tradedia Advanced for{' '}
            {DEFAULT_TRIAL_DURATION_DAYS} days.
          </DialogDescription>
        </div>

        <div className="rounded-xl border border-amber-500/35 bg-gradient-to-r from-[#F4FAF7] to-amber-50/60 dark:border-amber-400/25 dark:from-[#102019] dark:to-[#171A11] px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-[#15241D] dark:text-white">
              {DEFAULT_TRIAL_DURATION_DAYS}-Day Advanced Pass
            </div>
            <div className="text-xs text-[#5B7066] dark:text-[#9AB0A5] mt-0.5">
              One-time welcome trial · Cancel anytime
            </div>
          </div>

          <div className="text-right shrink-0 tabular-nums">
            <div className="flex items-baseline justify-end gap-1.5">
              <span className="text-sm font-semibold text-[#7A8F85] line-through">{formatINR(advMonthly)}</span>
              <span className="text-3xl font-black tracking-tight text-[#008F6B] dark:text-amber-300 leading-none">
                {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}
              </span>
            </div>
            <div className="text-[11px] font-bold text-[#008F6B] dark:text-[#00D09C] mt-1">
              for {DEFAULT_TRIAL_DURATION_DAYS} days
            </div>
          </div>
        </div>

        <ul className="space-y-2">
          {OFFER_PERKS.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5 text-[13px] text-[#283E34] dark:text-[#D3E3DB]">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00B386]/15 text-[#008F6B] dark:bg-[#00D09C]/15 dark:text-[#00D09C]">
                <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
              </span>
              <span className="leading-snug">{perk}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={onStartTrial}
            className="w-full h-11 rounded-xl bg-[#00B386] hover:bg-[#009A73] dark:bg-[#00D09C] dark:hover:bg-[#12DFA8] text-white dark:text-[#042218] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Claim {DEFAULT_TRIAL_DURATION_DAYS}-Day Offer for {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onContinueFree}
            className="w-full py-1.5 text-xs font-semibold text-[#5B7066] hover:text-[#15241D] dark:text-[#8EA69A] dark:hover:text-white transition-colors cursor-pointer"
          >
            No thanks, continue with Free Starter (₹1,00,000)
          </button>
        </div>

        <p className="text-[11px] text-center text-[#6B8578] dark:text-[#708B7E] leading-snug">
          {formatINR(DEFAULT_TRIAL_UPFRONT_INR)} today via UPI AutoPay · Renews at {formatINR(advMonthly)}/mo on{' '}
          {trialRenewalDate} · Cancel in 1 click anytime from Profile, or switch to Beginner (₹249/mo).
        </p>
      </div>
    </div>
  );
};

export const WelcomeTrialModal: React.FC = () => {
  const {
    user, subscriptionTier, isWelcomeTrialModalOpen,
    closeWelcomeTrialModal, razorpayModalState, openRazorpayCheckout,
  } = useTrading();

  const trialEligible = isClientTrialEligible({
    isLoggedIn: Boolean(user), subscriptionTier,
    trialUsedAt: user?.trialUsedAt, trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt, razorpaySubscriptionId: user?.razorpaySubscriptionId,
  });

  const isOpen = Boolean(
    isWelcomeTrialModalOpen && user && trialEligible && !razorpayModalState.isOpen && !user.trialPortfolioResetPending
  );
  if (!isOpen) return null;

  const handleDismiss = () => {
    markWelcomeTrialSeen(user?.uid);
    closeWelcomeTrialModal();
  };
  const handleStartTrial = () => {
    markWelcomeTrialSeen(user?.uid);
    closeWelcomeTrialModal();
    openRazorpayCheckout('advanced', 'monthly', { startTrial: true });
  };

  return (
    <Dialog open={isOpen} modal={false} onOpenChange={(open) => !open && handleDismiss()}>
      <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs animate-fade-in" onClick={handleDismiss} />
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 p-0 border-0 bg-transparent shadow-none focus:outline-none"
      >
        <WelcomeTrialModalView
          uid={user?.uid} userName={user?.name}
          onStartTrial={handleStartTrial} onContinueFree={handleDismiss}
        />
      </DialogContent>
    </Dialog>
  );
};
