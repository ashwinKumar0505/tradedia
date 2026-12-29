import React, { useEffect, useState } from 'react';
import { Loader2, RotateCcw, X } from 'lucide-react';
import { formatINR } from '../../utils/pricing';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../ui/dialog';

interface ResetPortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  targetCash: number;
  holdingsCount: number;
  positionsCount: number;
  openOrdersCount: number;
  onConfirmReset: () => Promise<void>;
}

export const ResetPortfolioModal: React.FC<ResetPortfolioModalProps> = ({
  isOpen,
  onClose,
  planName,
  targetCash,
  holdingsCount,
  positionsCount,
  openOrdersCount,
  onConfirmReset,
}) => {
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (isOpen) setIsResetting(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsResetting(true);
    try {
      await onConfirmReset();
      onClose();
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isResetting) onClose();
      }}
    >
      <DialogContent
        overlayClassName="bg-black/65 backdrop-blur-xs"
        onOpenAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => {
          if (isResetting) e.preventDefault();
        }}
        onEscapeKeyDown={(e) => {
          if (isResetting) e.preventDefault();
        }}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden bg-white dark:bg-[#0C1411] border border-emerald-950/10 dark:border-[#1E2E27] shadow-[0_24px_70px_-16px_rgba(0,0,0,0.45)] dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.85)] text-left max-h-[92vh] flex flex-col focus:outline-none"
      >
        <div className="px-6 sm:px-7 pt-6 sm:pt-7 pb-5 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5">
            <DialogTitle className="text-xl font-semibold tracking-tight text-[#15241D] dark:text-white">
              Reset Portfolio &amp; Virtual Cash?
            </DialogTitle>
            <DialogDescription className="text-sm text-[#52695E] dark:text-[#96ACA1] leading-relaxed">
              Start fresh on your {planName} with {formatINR(targetCash)} virtual cash.
            </DialogDescription>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isResetting}
            aria-label="Close reset dialog"
            className="p-2 -mr-2 -mt-1.5 rounded-lg text-[#657C71] dark:text-[#869E92] hover:text-[#15241D] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 sm:px-7 pb-6 space-y-5 overflow-y-auto flex-1">
          <dl className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] divide-y divide-emerald-950/8 dark:divide-[#1C2B24] text-sm">
            <div className="px-4 py-3.5 flex items-center justify-between gap-4">
              <dt className="text-[#52695E] dark:text-[#8FA59A]">Restored Virtual Cash</dt>
              <dd className="font-mono font-semibold tabular-nums text-[#008F6B] dark:text-[#00D09C]">
                {formatINR(targetCash)}
              </dd>
            </div>
            <div className="px-4 py-3.5 flex items-center justify-between gap-4">
              <dt className="text-[#52695E] dark:text-[#8FA59A]">Delivery Holdings</dt>
              <dd className="font-medium tabular-nums text-[#15241D] dark:text-white">
                {holdingsCount === 0 ? 'None' : `${holdingsCount} will be cleared`}
              </dd>
            </div>
            <div className="px-4 py-3.5 flex items-center justify-between gap-4">
              <dt className="text-[#52695E] dark:text-[#8FA59A]">Open Intraday Positions</dt>
              <dd className="font-medium tabular-nums text-[#15241D] dark:text-white">
                {positionsCount === 0 ? 'None' : `${positionsCount} will be cleared`}
              </dd>
            </div>
            <div className="px-4 py-3.5 flex items-center justify-between gap-4">
              <dt className="text-[#52695E] dark:text-[#8FA59A]">Pending &amp; Scheduled Orders</dt>
              <dd className="font-medium tabular-nums text-[#15241D] dark:text-white">
                {openOrdersCount === 0 ? 'None' : `${openOrdersCount} will be cleared`}
              </dd>
            </div>
          </dl>

          <p className="text-[13px] text-[#52695E] dark:text-[#8FA59A] leading-relaxed">
            All current holdings, open positions, and order history will be permanently cleared.
            This action cannot be undone.
          </p>
        </div>

        <div className="px-6 sm:px-7 py-4 sm:py-5 border-t border-emerald-950/10 dark:border-[#1B2A23] bg-[#F8FAF9] dark:bg-[#0E1814] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isResetting}
            className="h-11 px-5 rounded-xl font-medium text-[#15241D] dark:text-[#E3EFE9] border-emerald-950/15 dark:border-[#24372F] bg-white dark:bg-[#13201A] hover:bg-[#F1F5F3] dark:hover:bg-[#192A22] whitespace-nowrap cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleConfirm}
            disabled={isResetting}
            className="h-11 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 dark:bg-rose-600 dark:hover:bg-rose-500 text-white dark:text-white font-semibold whitespace-nowrap cursor-pointer"
          >
            {isResetting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Resetting…</span>
              </>
            ) : (
              <>
                <RotateCcw className="w-4 h-4" />
                <span>Confirm Reset</span>
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
