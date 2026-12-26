import React, { useEffect, useState } from 'react';
import { formatBillingCycleLabel, getCycleDurationMs } from '../utils/pricing';
import { fetchRazorpaySubscriptionStatus } from './checkout/razorpayApi';
import { CancelSubscriptionModalBody } from './subscription/CancelSubscriptionModalBody';
import { Dialog, DialogContent } from './ui/dialog';

export { CancelSubscriptionModalBody } from './subscription/CancelSubscriptionModalBody';

interface CancelSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  billingCycle: string;
  expiresAt?: number | null;
  updatedAt?: number;
  subscriptionId?: string;
  isTrial?: boolean;
  onConfirmCancel: () => Promise<{ success: boolean; expiresAt?: number; message?: string }>;
  onSwitchToBeginner?: () => void;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const CancelSubscriptionModal: React.FC<CancelSubscriptionModalProps> = ({
  isOpen, onClose, planName, billingCycle, expiresAt, updatedAt,
  subscriptionId, isTrial = false, onConfirmCancel, onSwitchToBeginner,
}) => {
  const cycleMs = isTrial
    ? 7 * 24 * 60 * 60 * 1000
    : getCycleDurationMs(billingCycle === 'yearly' ? 'yearly' : billingCycle === 'quarterly' ? 'quarterly' : 'monthly');
  const fallbackEndMs = expiresAt || (updatedAt ? updatedAt + cycleMs : Date.now() + cycleMs);

  const [lastActiveMs, setLastActiveMs] = useState<number>(fallbackEndMs);
  const [isCheckingDate, setIsCheckingDate] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isSwitchingToBeginner, setIsSwitchingToBeginner] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const isBusy = isCancelling || isSwitchingToBeginner;

  useEffect(() => {
    if (!isOpen) return;
    setLastActiveMs(fallbackEndMs);
    setErrorMsg(null);
    setIsCancelling(false);
    setIsSwitchingToBeginner(false);
    if (!subscriptionId || !subscriptionId.startsWith('sub_')) return;

    let active = true;
    setIsCheckingDate(true);
    fetchRazorpaySubscriptionStatus(subscriptionId)
      .then((res) => {
        if (!active) return;
        const liveEnd = res.currentEndMs || res.endedAtMs || res.chargeAtMs;
        if (res.success && liveEnd) setLastActiveMs(liveEnd);
      })
      .catch(() => {})
      .finally(() => { if (active) setIsCheckingDate(false); });
    return () => { active = false; };
  }, [isOpen, subscriptionId, fallbackEndMs]);

  if (!isOpen) return null;

  const lastDateLabel = formatDate(lastActiveMs);
  const cycleLabel = isTrial ? '7-Day Trial' : formatBillingCycleLabel(billingCycle);

  const handleConfirm = async () => {
    setErrorMsg(null);
    setIsCancelling(true);
    try {
      const result = await onConfirmCancel();
      if (result.success) onClose();
      else setErrorMsg(result.message || 'Unable to cancel subscription. Please try again.');
    } finally {
      setIsCancelling(false);
    }
  };

  const handleSwitchToBeginner = async () => {
    if (!onSwitchToBeginner) return;
    setErrorMsg(null);
    setIsSwitchingToBeginner(true);
    try {
      const result = await onConfirmCancel();
      if (result.success) {
        onClose();
        onSwitchToBeginner();
      } else {
        setErrorMsg(result.message || 'Unable to cancel trial renewal before switching. Please try again.');
      }
    } finally {
      setIsSwitchingToBeginner(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open && !isBusy) onClose(); }}>
      <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" onClick={() => !isBusy && onClose()} />
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-[#0B1310] border border-[#1E2F28] shadow-2xl p-6 space-y-4 text-left max-h-[92vh] overflow-y-auto focus:outline-none"
      >
        <CancelSubscriptionModalBody
          planName={planName}
          cycleLabel={cycleLabel}
          lastDateLabel={lastDateLabel}
          isTrial={isTrial}
          isCheckingDate={isCheckingDate}
          isCancelling={isCancelling}
          isSwitchingToBeginner={isSwitchingToBeginner}
          errorMsg={errorMsg}
          onClose={onClose}
          onConfirm={handleConfirm}
          onSwitchToBeginner={onSwitchToBeginner ? handleSwitchToBeginner : undefined}
        />
      </DialogContent>
    </Dialog>
  );
};
