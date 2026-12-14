import { ChevronRight, ReceiptText, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/dialog';
import type { TabChargesSummary } from '../../../utils/holdingsCharges';
import { formatINR } from '../../../utils/orderEngine';
import { ChargesBreakdownRows, pnlTone, signedINR, StockChargeAccordionItem } from './HoldingsChargesBreakdownList';

export interface HoldingsChargesModalProps {
  open: boolean;
  onClose: () => void;
  isDelivery: boolean;
  investedOrMargin: number;
  chargesSummary: TabChargesSummary;
  accountNetPnl: number | null;
  realizedPnl: number;
  totalAccountCharges: number;
  initialExpandedKey?: string | null;
}

export const HoldingsChargesModal: React.FC<HoldingsChargesModalProps> = ({
  open, onClose, isDelivery, investedOrMargin, chargesSummary,
  accountNetPnl, realizedPnl, totalAccountCharges, initialExpandedKey = null,
}) => {
  const [expandedKey, setExpandedKey] = useState<string | null>(initialExpandedKey);
  const [showExitEstimate, setShowExitEstimate] = useState(false);

  useEffect(() => {
    if (open) {
      setExpandedKey(initialExpandedKey);
      setShowExitEstimate(false);
    }
  }, [open, initialExpandedKey]);

  const {
    grossReturns, entryCharges, netReturnsAfterCharges, entryBreakdown,
    estimatedExitCharges, exitBreakdown, netReturnsIfExited, items,
  } = chargesSummary;
  const netPct = netReturnsAfterCharges !== null && investedOrMargin > 0 ? (netReturnsAfterCharges / investedOrMargin) * 100 : null;
  const otherCharges = Math.max(0, Math.round((totalAccountCharges - entryCharges) * 100) / 100);
  const showReconcile = Math.abs(realizedPnl) > 0.005 || otherCharges > 0.005;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        overlayClassName="bg-black/65 backdrop-blur-xs"
        className="left-1/2 top-1/2 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1A1D24] text-gray-800 dark:text-gray-100 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col focus:outline-none"
      >
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <div className="min-w-0">
            <DialogTitle className="text-lg font-semibold flex items-center gap-2">
              <ReceiptText className="w-5 h-5 text-[#008f75] dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{isDelivery ? 'Total returns after charges' : 'Unrealized P&L after charges'}</span>
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Statutory taxes and brokerage paid on your open {isDelivery ? 'holdings' : 'intraday positions'}.
            </DialogDescription>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close charges breakdown"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#252A36] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#16181F] p-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-600 dark:text-gray-400">
                {isDelivery ? 'Total returns (before charges)' : 'Unrealized P&L (before charges)'}
              </span>
              <span className={`font-semibold tabular-nums ${grossReturns === null ? '' : pnlTone(grossReturns)}`}>
                {grossReturns === null ? '—' : signedINR(grossReturns)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-600 dark:text-gray-400">
                Less: Entry charges paid ({items.length} {items.length === 1 ? 'stock' : 'stocks'})
              </span>
              <span className="font-semibold tabular-nums text-[#d84949] dark:text-red-400">−{formatINR(entryCharges)}</span>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-2.5 flex items-baseline justify-between gap-4">
              <span className="font-semibold text-gray-900 dark:text-white">
                {isDelivery ? 'Total returns after charges' : 'Unrealized P&L after charges'}
              </span>
              <div className="text-right">
                <span className={`text-lg font-semibold tabular-nums ${netReturnsAfterCharges === null ? '' : pnlTone(netReturnsAfterCharges)}`}>
                  {netReturnsAfterCharges === null ? '—' : signedINR(netReturnsAfterCharges)}
                </span>
                {netPct !== null && (
                  <span className={`block text-xs tabular-nums ${pnlTone(netPct)}`}>
                    {netPct >= 0 ? '+' : ''}{netPct.toFixed(2)}% on {isDelivery ? 'invested' : 'margin'}
                  </span>
                )}
              </div>
            </div>
            {showReconcile && accountNetPnl !== null && (
              <p className="pt-2 border-t border-gray-200/70 dark:border-gray-700/70 text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Account Net P&amp;L ({signedINR(accountNetPnl)}) also includes realized P&amp;L ({signedINR(realizedPnl)}) and{' '}
                {formatINR(otherCharges)} in charges from closed or other-tab trades.
              </p>
            )}
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Entry charges breakdown (already debited)
            </h3>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-3">
              <ChargesBreakdownRows breakdown={entryBreakdown} isDelivery={isDelivery} />
              <div className="border-t border-gray-100 dark:border-gray-700 pt-2.5 flex items-center justify-between text-sm font-semibold">
                <span>Total entry charges paid</span>
                <span className="tabular-nums">{formatINR(entryCharges)}</span>
              </div>
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Per-stock charges ({items.length})
            </h3>
            <div className="space-y-2">
              {items.map((item) => (
                <StockChargeAccordionItem
                  key={item.key}
                  item={item}
                  isDelivery={isDelivery}
                  isExpanded={expandedKey === item.key}
                  onToggle={() => setExpandedKey(expandedKey === item.key ? null : item.key)}
                />
              ))}
            </div>
          </section>

          {exitBreakdown && estimatedExitCharges !== null && netReturnsIfExited !== null && (
            <section className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
              <button
                type="button"
                aria-expanded={showExitEstimate}
                onClick={() => setShowExitEstimate((prev) => !prev)}
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left text-sm hover:bg-gray-50 dark:hover:bg-[#20242F] cursor-pointer"
              >
                <div>
                  <span className="font-medium text-gray-800 dark:text-gray-100">Estimated exit charges if sold at current LTP</span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">Not yet deducted · Includes sell-side STT{isDelivery ? ' & DP charges' : ''}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0 tabular-nums">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">~{formatINR(estimatedExitCharges)}</span>
                  <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${showExitEstimate ? 'rotate-90' : ''}`} />
                </div>
              </button>
              {showExitEstimate && (
                <div className="border-t border-gray-100 dark:border-gray-700 bg-gray-50/70 dark:bg-[#16181F]/70 px-4 py-3.5 space-y-3">
                  <ChargesBreakdownRows breakdown={exitBreakdown} isDelivery={isDelivery} isExit />
                  <div className="border-t border-gray-200/70 dark:border-gray-700/70 pt-2.5 flex items-center justify-between text-sm font-semibold tabular-nums">
                    <span>Est. net P&amp;L if exited now</span>
                    <span className={pnlTone(netReturnsIfExited)}>{signedINR(netReturnsIfExited)}</span>
                  </div>
                </div>
              )}
            </section>
          )}

          <p className="text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
            Simulated paper charges follow Indian equity statutory levies (STT, stamp duty, exchange txn, SEBI fee, IPFT, 18% GST{isDelivery ? ', and DP charges on delivery sell' : ''}) plus discount brokerage. Estimates only.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
