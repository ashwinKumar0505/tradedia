import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Crown, LineChart, Sparkles, TrendingUp, X } from 'lucide-react';
import { useTrading } from '../../../context/TradingContext';
import { navigate } from '../../../lib/navigation';
import { DEFAULT_TRIAL_DURATION_DAYS, DEFAULT_TRIAL_UPFRONT_INR } from '../../../lib/subscription';
import { formatINR, isClientTrialEligible } from '../../../utils/pricing';

const DISMISS_KEY_PREFIX = 'tradedia_quickstart_dismissed_';
const TRADE_SAMPLE_SYMBOLS = ['RELIANCE', 'TCS', 'HDFCBANK'] as const;
const ANALYSIS_SAMPLE_SYMBOLS = ['RELIANCE', 'TCS', 'INFY'] as const;

function readDismissed(uid?: string | null): boolean {
  if (!uid || typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(`${DISMISS_KEY_PREFIX}${uid}`) === '1';
  } catch {
    return false;
  }
}

export const QuickStartCard: React.FC = () => {
  const {
    user,
    subscriptionTier,
    orders,
    usageQuota,
    marketStatus,
    selectStockBySymbol,
    openRazorpayCheckout,
  } = useTrading();
  const [dismissed, setDismissed] = useState<boolean>(() => readDismissed(user?.uid));

  useEffect(() => {
    setDismissed(readDismissed(user?.uid));
  }, [user?.uid]);

  if (!user || subscriptionTier !== 'free' || orders.length > 0 || dismissed) {
    return null;
  }

  const hasAnalysed = usageQuota.analysisSearchesCount > 0;
  const completedCount = hasAnalysed ? 1 : 0;
  const trialEligible = isClientTrialEligible({
    isLoggedIn: true,
    subscriptionTier,
    trialUsedAt: user.trialUsedAt,
    trialStartedAt: user.trialStartedAt,
    trialConvertedAt: user.trialConvertedAt,
    razorpaySubscriptionId: user.razorpaySubscriptionId,
  });

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(`${DISMISS_KEY_PREFIX}${user.uid}`, '1');
    } catch {}
  };

  return (
    <section
      aria-label="Quick start checklist"
      className="rounded-2xl border border-[#CFE3D9] dark:border-[#1E352B] bg-gradient-to-br from-white via-[#F6FBF8] to-[#EEF8F3] dark:from-[#101C16] dark:via-[#111E18] dark:to-[#0D1712] p-4 sm:p-6 shadow-xs space-y-3.5 sm:space-y-4"
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00B386]/12 dark:bg-[#00D09C]/15 border border-[#00B386]/25 dark:border-[#00D09C]/30 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
              <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Quick Start · 60 Seconds</span>
            </span>
            <span className="hidden md:inline text-[11px] font-bold text-[#5B7066] dark:text-[#8EA69A] tabular-nums">
              {completedCount} of 2 starter steps done
            </span>
            {!marketStatus.isOpen && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Markets closed · After-Market Orders (AMO) &amp; AI Analysis work 24/7</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss quick start checklist"
            className="shrink-0 -mr-1 -mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#CFE3D9] bg-white/80 text-[#5B7066] hover:border-[#00B386]/50 hover:bg-white hover:text-[#15241D] dark:border-[#243D32] dark:bg-[#14231C]/90 dark:text-[#9AB0A5] dark:hover:border-[#00D09C]/40 dark:hover:bg-[#1B2F26] dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-[#15241D] dark:text-white leading-snug">
          Make your first move with ₹1,00,000 virtual capital
        </h2>
      </div>

      <div className={`grid grid-cols-1 gap-3 ${trialEligible ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {/* Step 1: First Paper Trade */}
        <div className="rounded-xl border border-[#DCEAE3] dark:border-[#1E332A] bg-white/90 dark:bg-[#14231C] p-3.5 sm:p-4 flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#15241D] dark:text-white">
              <span className="inline-flex md:hidden w-5 h-5 rounded-full bg-[#00B386]/15 text-[#008F6B] dark:text-[#00D09C] items-center justify-center shrink-0">
                <TrendingUp className="w-3 h-3" aria-hidden="true" />
              </span>
              <span className="hidden md:inline-flex w-5 h-5 rounded-full bg-[#00B386]/15 text-[#008F6B] dark:text-[#00D09C] items-center justify-center text-[11px] shrink-0">
                1
              </span>
              <span>{marketStatus.isOpen ? 'Place your 1st Paper Trade' : 'Schedule your 1st AMO Trade'}</span>
            </div>
            <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
              Pick a liquid NSE stock below to practice a risk-free delivery order in seconds.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {TRADE_SAMPLE_SYMBOLS.map((symbol) => (
              <button
                key={symbol}
                type="button"
                onClick={() => void selectStockBySymbol(symbol)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#00B386]/35 bg-[#00B386]/10 hover:bg-[#00B386] text-[#008F6B] hover:text-white dark:border-[#00D09C]/35 dark:bg-[#00D09C]/12 dark:text-[#00D09C] dark:hover:bg-[#00D09C] dark:hover:text-[#042218] px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer"
              >
                <TrendingUp className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{symbol}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Run 1 AI Stock Analysis */}
        <div className="hidden md:flex rounded-xl border border-[#DCEAE3] dark:border-[#1E332A] bg-white/90 dark:bg-[#14231C] p-4 flex-col justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#15241D] dark:text-white">
              {hasAnalysed ? (
                <CheckCircle2 className="w-5 h-5 text-[#00B386] dark:text-[#00D09C] shrink-0" aria-hidden="true" />
              ) : (
                <span className="w-5 h-5 rounded-full bg-[#00B386]/15 text-[#008F6B] dark:text-[#00D09C] inline-flex items-center justify-center text-[11px]">
                  2
                </span>
              )}
              <span>Run 1 AI Stock Analysis</span>
            </div>
            <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
              {hasAnalysed
                ? 'Done! Explore more Nifty 500 charts, technical trends & AI scores.'
                : 'Inspect live chart signals, trend alignment & AI confidence on any Nifty 500 stock.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {ANALYSIS_SAMPLE_SYMBOLS.map((symbol) => (
              <button
                key={symbol}
                type="button"
                onClick={() => navigate(`/screener/analysis?symbol=${encodeURIComponent(symbol)}`)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#CFDCD5] dark:border-[#243B31] bg-[#F3F6F4] hover:border-[#00B386] dark:bg-[#101C17] dark:hover:border-[#00D09C] px-2.5 py-1.5 text-[11px] font-bold text-[#15241D] dark:text-[#E2EFE9] transition-colors cursor-pointer"
              >
                <LineChart className="w-3 h-3 text-[#00B386] dark:text-[#00D09C] shrink-0" aria-hidden="true" />
                <span>{symbol}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Optional ₹9 Trial Highlight */}
        {trialEligible && (
          <div className="hidden md:flex rounded-xl border border-amber-500/35 dark:border-amber-400/30 bg-gradient-to-br from-amber-50/90 to-white dark:from-[#1B1A10] dark:to-[#121A14] p-4 flex-col justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Unlock Full Pro Desk · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
              </div>
              <p className="text-xs text-[#5B7066] dark:text-[#B5C6BC] leading-relaxed">
                Try ₹50L capital, 5x Intraday (MIS), SL orders &amp; full Nifty 500 scans for{' '}
                {DEFAULT_TRIAL_DURATION_DAYS} days.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openRazorpayCheckout('advanced', 'monthly', { startTrial: true })}
              className="w-fit inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#1F1502] px-3.5 py-1.5 text-xs font-extrabold transition-colors cursor-pointer shadow-xs"
            >
              <span>Start {DEFAULT_TRIAL_DURATION_DAYS}-Day Trial · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
