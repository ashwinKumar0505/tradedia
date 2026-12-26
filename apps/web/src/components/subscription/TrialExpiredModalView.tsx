import React from 'react';
import { AlertTriangle, ArrowRight, Crown, Loader2, RotateCcw, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../lib/subscription';
import { formatINR } from '../../utils/pricing';
import { Button } from '../ui/button';
import { DialogDescription, DialogTitle } from '../ui/dialog';

export interface TrialExpiredModalViewProps {
  isTrialExpiry: boolean;
  renewTier: 'beginner' | 'advanced';
  totalPortfolioValue: number;
  balance: number;
  netPnl: number;
  openAssetsCount: number;
  freeTargetCash: number;
  isResetting: boolean;
  onSelectPrimary: () => void;
  onSelectBeginner: () => void;
  onResetToFree: () => void;
}

export const TrialExpiredModalView: React.FC<TrialExpiredModalViewProps> = ({
  isTrialExpiry,
  renewTier,
  totalPortfolioValue,
  balance,
  netPnl,
  openAssetsCount,
  freeTargetCash,
  isResetting,
  onSelectPrimary,
  onSelectBeginner,
  onResetToFree,
}) => {
  const isProfitable = netPnl >= 0;
  const renewPlan = SUBSCRIPTION_PLANS[renewTier];
  const beginnerPlan = SUBSCRIPTION_PLANS.beginner;
  const showBeginnerSave = renewTier === 'advanced';
  const beginnerSavings = Math.max(0, renewPlan.monthlyPrice - beginnerPlan.monthlyPrice);
  const portfolioCapLabel = showBeginnerSave ? '₹50L' : '₹10L';

  return (
    <div className="rounded-2xl overflow-hidden bg-[#0B1310] border border-amber-400/35 shadow-2xl text-left max-h-[92vh] flex flex-col">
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
            ? 'Your 7-day Advanced trial is over. Subscribe to Advanced or switch to Beginner now to keep your virtual capital, open positions, and trading profits'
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
            <p className={`text-lg font-extrabold font-mono tabular-nums ${isProfitable ? 'text-[#00D09C]' : 'text-rose-400'}`}>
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
          {showBeginnerSave
            ? 'Subscribing to Advanced or switching to Beginner'
            : `Renewing ${renewPlan.name}`}{' '}
          keeps your entire portfolio untouched.
        </div>

        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            disabled={isResetting}
            onClick={onSelectPrimary}
            className="w-full h-12 rounded-xl bg-[#00D09C] hover:bg-[#14E0AC] text-[#042218] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[0_8px_28px_-8px_rgba(0,208,156,0.5)] cursor-pointer transition-all disabled:opacity-50"
          >
            <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {`${isTrialExpiry ? 'Subscribe to Advanced' : `Renew ${renewTier === 'advanced' ? 'Advanced' : 'Beginner'}`} (${formatINR(renewPlan.monthlyPrice)}/mo) & Keep Portfolio`}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {showBeginnerSave && (
            <button
              type="button"
              disabled={isResetting}
              onClick={onSelectBeginner}
              className="w-full h-11 rounded-xl border border-[#00D09C]/45 bg-[#00D09C]/12 hover:bg-[#00D09C]/20 text-[#A7F3D0] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 shrink-0 text-[#00D09C]" aria-hidden="true" />
              <span>
                {`Switch to Beginner (${formatINR(beginnerPlan.monthlyPrice)}/mo) — Save ${formatINR(beginnerSavings)}/mo`}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          )}

          <Button
            type="button"
            variant="outline"
            disabled={isResetting}
            onClick={onResetToFree}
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
    </div>
  );
};
