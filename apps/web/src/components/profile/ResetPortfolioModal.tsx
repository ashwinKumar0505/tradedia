import React, { useEffect, useState } from 'react';
import { AlertTriangle, Loader2, RotateCcw, X } from 'lucide-react';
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
      <div
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
        onClick={() => !isResetting && onClose()}
      />
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white dark:bg-[#0B1310] border border-emerald-900/15 dark:border-[#1E2F28] shadow-2xl p-6 space-y-5 text-left focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-[#15241D] dark:text-white">
                Reset Portfolio &amp; Virtual Cash?
              </DialogTitle>
              <DialogDescription className="text-xs text-[#4E655A] dark:text-[#9AB0A5] mt-0.5">
                {planName} · Restores cash to {formatINR(targetCash)}
              </DialogDescription>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isResetting}
            aria-label="Close reset dialog"
            className="p-1.5 rounded-lg text-[#5B7066] dark:text-[#8CA398] hover:bg-emerald-900/5 dark:hover:bg-[#16241E] transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-xl border border-rose-500/25 bg-rose-50 dark:bg-rose-950/25 p-4 text-xs text-rose-800 dark:text-rose-200 space-y-2 leading-relaxed">
          <p className="font-semibold">
            This will permanently clear your current paper trading activity and start fresh:
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Clear all delivery holdings ({holdingsCount}) and open intraday positions ({positionsCount})</li>
            <li>Clear order history and active pending/scheduled orders ({openOrdersCount})</li>
            <li>Reset available virtual cash to <strong>{formatINR(targetCash)}</strong></li>
          </ul>
        </div>

        <div className="flex items-center justify-end gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isResetting}
            className="cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleConfirm}
            disabled={isResetting}
            className="bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
          >
            {isResetting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Resetting...</span>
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
