import React from 'react';
import { Loader2, X } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../lib/subscription';
import { formatINR } from '../../utils/pricing';
import { Button } from '../ui/button';
import { DialogDescription, DialogTitle } from '../ui/dialog';
import { TrialCancelBeginnerOffer } from './TrialCancelBeginnerOffer';

export interface CancelSubscriptionModalBodyProps {
  planName: string;
  cycleLabel: string;
  lastDateLabel: string;
  isTrial: boolean;
  isCheckingDate: boolean;
  isCancelling: boolean;
  isSwitchingToBeginner: boolean;
  errorMsg: string | null;
  onClose: () => void;
  onConfirm: () => void;
  onSwitchToBeginner?: () => void;
}

export const CancelSubscriptionModalBody: React.FC<CancelSubscriptionModalBodyProps> = ({
  planName,
  cycleLabel,
  lastDateLabel,
  isTrial,
  isCheckingDate,
  isCancelling,
  isSwitchingToBeginner,
  errorMsg,
  onClose,
  onConfirm,
  onSwitchToBeginner,
}) => {
  const isBusy = isCancelling || isSwitchingToBeginner;

  return (
    <>
      <div className="px-6 sm:px-7 pt-6 sm:pt-7 pb-5 flex items-start justify-between gap-4 shrink-0">
        <div className="space-y-1.5">
          <DialogTitle className="text-xl font-semibold tracking-tight text-[#15241D] dark:text-white">
            {isTrial ? 'Cancel 7-Day Trial?' : 'Cancel Subscription?'}
          </DialogTitle>
          <DialogDescription className="text-sm text-[#52695E] dark:text-[#96ACA1] leading-relaxed">
            {isTrial
              ? `Your ${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/month auto-debit stops immediately.`
              : "Auto-renewal stops immediately and you won't be billed again."}
          </DialogDescription>
        </div>

        <button
          type="button"
          disabled={isBusy}
          onClick={onClose}
          aria-label="Close modal"
          className="p-2 -mr-2 -mt-1.5 rounded-lg text-[#657C71] dark:text-[#869E92] hover:text-[#15241D] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-6 sm:px-7 pb-6 space-y-5 overflow-y-auto flex-1">
        <dl className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] divide-y divide-emerald-950/8 dark:divide-[#1C2B24] text-sm">
          <div className="px-4 py-3.5 flex items-center justify-between gap-4">
            <dt className="text-[#52695E] dark:text-[#8FA59A]">Current Plan</dt>
            <dd className="font-medium text-[#15241D] dark:text-white text-right">
              {planName} · {cycleLabel}
            </dd>
          </div>
          <div className="px-4 py-3.5 flex items-center justify-between gap-4">
            <dt className="text-[#52695E] dark:text-[#8FA59A]">Active Until</dt>
            <dd className="font-semibold text-[#15241D] dark:text-white tabular-nums flex items-center gap-2">
              {isCheckingDate && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#00D09C]" />}
              <span>{lastDateLabel}</span>
            </dd>
          </div>
          <div className="px-4 py-3.5 flex items-center justify-between gap-4">
            <dt className="text-[#52695E] dark:text-[#8FA59A]">After {lastDateLabel}</dt>
            <dd className="font-medium text-[#15241D] dark:text-[#D5E3DC] text-right">
              Free Starter (₹1,00,000 cap)
            </dd>
          </div>
        </dl>

        <p className="text-[13px] text-[#52695E] dark:text-[#8FA59A] leading-relaxed">
          {isTrial ? (
            <>
              You keep full Advanced access through{' '}
              <span className="font-medium text-[#15241D] dark:text-white">{lastDateLabel}</span>.
              After that you can subscribe to keep your ₹50L portfolio &amp; profits, or reset to
              ₹1,00,000 on Free Starter.
            </>
          ) : (
            <>
              You will keep full {planName} access through{' '}
              <span className="font-medium text-[#15241D] dark:text-white">{lastDateLabel}</span>.
              You can renew or switch to Beginner anytime from Profile before your plan ends.
            </>
          )}
        </p>

        {isTrial && onSwitchToBeginner && (
          <TrialCancelBeginnerOffer
            disabled={isBusy || isCheckingDate}
            isSwitching={isSwitchingToBeginner}
            onSwitchToBeginner={onSwitchToBeginner}
          />
        )}

        {errorMsg && (
          <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-200 leading-relaxed">
            {errorMsg}
          </div>
        )}
      </div>

      <div className="px-6 sm:px-7 py-4 sm:py-5 border-t border-emerald-950/10 dark:border-[#1B2A23] bg-[#F8FAF9] dark:bg-[#0E1814] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 shrink-0">
        <Button
          type="button"
          variant="outline"
          disabled={isBusy}
          onClick={onClose}
          className="h-11 px-5 rounded-xl font-medium text-[#15241D] dark:text-[#E3EFE9] border-emerald-950/15 dark:border-[#24372F] bg-white dark:bg-[#13201A] hover:bg-[#F1F5F3] dark:hover:bg-[#192A22] whitespace-nowrap cursor-pointer"
        >
          Keep Subscription
        </Button>
        <Button
          type="button"
          disabled={isBusy || isCheckingDate}
          onClick={onConfirm}
          className="h-11 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 dark:bg-rose-600 dark:hover:bg-rose-500 text-white dark:text-white font-semibold whitespace-nowrap cursor-pointer"
        >
          {isCancelling ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Cancelling…</span>
            </>
          ) : (
            <span>Yes, Cancel Subscription</span>
          )}
        </Button>
      </div>
    </>
  );
};
