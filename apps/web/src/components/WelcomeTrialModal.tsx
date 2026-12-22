import React from 'react';
import { ArrowRight, BarChart3, CheckCircle2, Crown, Radar, SlidersHorizontal, Wallet, X } from 'lucide-react';
import { useTrading } from '../context/TradingContext';
import { DEFAULT_TRIAL_DURATION_DAYS, DEFAULT_TRIAL_UPFRONT_INR, SUBSCRIPTION_PLANS } from '../lib/subscription';
import { formatINR, isClientTrialEligible } from '../utils/pricing';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';

const WELCOME_TRIAL_KEY_PREFIX = 'tradedia_welcome_trial_seen_';

export function hasSeenWelcomeTrial(uid?: string | null): boolean {
  if (!uid || typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(`${WELCOME_TRIAL_KEY_PREFIX}${uid}`) === '1';
  } catch {
    return false;
  }
}

export function markWelcomeTrialSeen(uid?: string | null): void {
  if (!uid || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${WELCOME_TRIAL_KEY_PREFIX}${uid}`, '1');
  } catch {}
}

const HIGHLIGHTS = [
  { icon: Wallet, title: '₹50L Virtual Capital', detail: '50× more margin than Starter' },
  { icon: Radar, title: 'Full Nifty 500 & 15m Intraday', detail: 'All swing setups + live auto-refresh' },
  { icon: SlidersHorizontal, title: '5× Intraday, MTF & SL Orders', detail: 'Full order desk + market depth' },
  { icon: BarChart3, title: 'Unlimited AI Stock Analysis', detail: '2-yr backtests + 10-Round Challenge' },
] as const;

interface WelcomeTrialModalViewProps {
  userName?: string;
  onStartTrial: () => void;
  onContinueFree: () => void;
}

export const WelcomeTrialModalView: React.FC<WelcomeTrialModalViewProps> = ({
  userName,
  onStartTrial,
  onContinueFree,
}) => {
  const firstName = userName?.trim().split(/\s+/)[0];
  const trialRenewalDate = new Date(
    Date.now() + DEFAULT_TRIAL_DURATION_DAYS * 86_400_000
  ).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const advMonthly = SUBSCRIPTION_PLANS.advanced.monthlyPrice;

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0A120F] border border-[#1C2F26] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] text-left max-h-[92vh] flex flex-col">
      <div className="px-5 pt-5 pb-4 border-b border-[#182921] bg-gradient-to-br from-[#0F241B] via-[#0C1914] to-[#0A120F] flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00D09C]/12 border border-[#00D09C]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#00D09C]">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{firstName ? `Welcome, ${firstName}` : 'Account Ready'} · ₹1,00,000 Starter Active</span>
          </div>
          <DialogTitle className="text-xl font-extrabold text-white tracking-tight leading-snug">
            Unlock Full Advanced for {DEFAULT_TRIAL_DURATION_DAYS} Days at{' '}
            <span className="text-[#00D09C]">{formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-[#9AB0A5] leading-relaxed">
            Test every Pro tool right from day one with ₹50L virtual capital — or keep trading on Free Starter anytime.
          </DialogDescription>
        </div>
        <button
          type="button"
          onClick={onContinueFree}
          aria-label="Close welcome offer"
          className="p-1.5 rounded-lg text-[#7D988B] hover:text-white hover:bg-white/5 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 space-y-4 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {HIGHLIGHTS.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="rounded-xl border border-[#1A2D24] bg-[#101C17] p-3 flex items-start gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#00D09C]/12 text-[#00D09C] flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white leading-snug">{title}</div>
                <div className="text-[11px] text-[#8EA69A] leading-snug mt-0.5">{detail}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={onStartTrial}
            className="w-full h-12 rounded-xl bg-[#00D09C] hover:bg-[#14E0AC] text-[#042218] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[0_8px_28px_-8px_rgba(0,208,156,0.5)] cursor-pointer transition-all active:scale-[0.99]"
          >
            <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Start {DEFAULT_TRIAL_DURATION_DAYS}-Day Trial · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onContinueFree}
            className="w-full h-10 rounded-xl border border-[#1E3228] bg-[#111C17] hover:bg-[#172620] text-[#BFD2C8] font-semibold text-xs cursor-pointer transition-colors"
          >
            Continue Free with ₹1,00,000 Starter
          </button>
        </div>

        <p className="text-[11px] text-center text-[#6C8579] leading-relaxed">
          {formatINR(DEFAULT_TRIAL_UPFRONT_INR)} today · Auto-renews at {formatINR(advMonthly)}/mo on{' '}
          {trialRenewalDate} via UPI AutoPay unless cancelled from Profile (portfolio resets to ₹1L if cancelled).
        </p>
      </div>
    </div>
  );
};

export const WelcomeTrialModal: React.FC = () => {
  const {
    user,
    subscriptionTier,
    isWelcomeTrialModalOpen,
    closeWelcomeTrialModal,
    razorpayModalState,
    openRazorpayCheckout,
  } = useTrading();

  const trialEligible = isClientTrialEligible({
    isLoggedIn: Boolean(user),
    subscriptionTier,
    trialUsedAt: user?.trialUsedAt,
    trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt,
    razorpaySubscriptionId: user?.razorpaySubscriptionId,
  });

  const isOpen = Boolean(
    isWelcomeTrialModalOpen &&
      user &&
      trialEligible &&
      !razorpayModalState.isOpen &&
      !user.trialPortfolioResetPending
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
    <Dialog
      open={isOpen}
      modal={false}
      onOpenChange={(open) => {
        if (!open) handleDismiss();
      }}
    >
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs animate-fade-in"
        onClick={handleDismiss}
      />
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 -translate-y-1/2 p-0 border-0 bg-transparent shadow-none focus:outline-none"
      >
        <WelcomeTrialModalView
          userName={user?.name}
          onStartTrial={handleStartTrial}
          onContinueFree={handleDismiss}
        />
      </DialogContent>
    </Dialog>
  );
};
