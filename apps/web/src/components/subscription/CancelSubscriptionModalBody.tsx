import React from 'react';
import { AlertTriangle, Calendar, Loader2, X } from 'lucide-react';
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
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <DialogTitle className="text-lg font-bold text-white">
              {isTrial ? 'Cancel 7-Day Trial?' : 'Cancel Subscription?'}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#9AB0A5] mt-0.5">
              {planName} · {cycleLabel}
            </DialogDescription>
          </div>
        </div>
        <button
          type="button"
          disabled={isBusy}
          onClick={onClose}
          aria-label="Close modal"
          className="p-1.5 rounded-lg text-[#9AB0A5] hover:text-white hover:bg-white/5 cursor-pointer disabled:opacity-50"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-sm text-[#D1DED7] leading-relaxed">
        Are you sure you want to cancel your <span className="font-semibold text-white">{planName}</span> subscription?
      </p>

      <div className="rounded-xl bg-[#111C17] border border-[#1E2F28] p-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#9AB0A5] flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#10B981]" />
            <span>Active Until (Last Date)</span>
          </span>
          <span className="font-semibold text-white flex items-center gap-1.5">
            {isCheckingDate && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10B981]" />}
            {lastDateLabel}
          </span>
        </div>
        <p className="text-xs text-[#9AB0A5] leading-relaxed border-t border-[#1E2F28] pt-2.5">
          {isTrial ? (
            <>
              Cancelling stops the{' '}
              <span className="text-white font-medium">
                {`${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/month`}
              </span>{' '}
              auto-debit immediately. You keep full Advanced access until{' '}
              <span className="text-white font-medium">{lastDateLabel}</span>; after that you can
              subscribe to keep your ₹50L portfolio &amp; profits or reset to ₹1,00,000 on Free Starter.
            </>
          ) : (
            <>
              You will keep full {planName} access until{' '}
              <span className="text-white font-medium">{lastDateLabel}</span>. After that date,
              auto-renewal will stop and your account will automatically move to the{' '}
              <span className="text-white font-medium">Free Starter</span> plan (₹1,00,000 virtual
              capital limit).
            </>
          )}
        </p>
      </div>

      {isTrial && onSwitchToBeginner && (
        <TrialCancelBeginnerOffer
          disabled={isBusy || isCheckingDate}
          isSwitching={isSwitchingToBeginner}
          onSwitchToBeginner={onSwitchToBeginner}
        />
      )}

      {errorMsg && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
        <Button type="button" variant="outline" disabled={isBusy} onClick={onClose} className="flex-1 whitespace-nowrap cursor-pointer">
          Keep Subscription
        </Button>
        <Button
          type="button"
          disabled={isBusy || isCheckingDate}
          onClick={onConfirm}
          className="flex-1 whitespace-nowrap bg-rose-600 hover:bg-rose-500 dark:bg-rose-600 dark:hover:bg-rose-500 text-white font-semibold cursor-pointer"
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
