import { AlertTriangle, Clock, Loader2, LogOut, X } from 'lucide-react';
import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/dialog';
import type { IntradayPosition, Stock } from '../../../types/market';
import { formatINR } from '../../../utils/orderEngine';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';
import { PositionActionBadge } from './PositionActionBadge';

export interface ExitAllPositionsModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  positions: IntradayPosition[];
  findStock: (symbol: string, exchange: string) => Stock | undefined;
  isMarketOpen: boolean;
  submitting: boolean;
}

export const ExitAllPositionsModal: React.FC<ExitAllPositionsModalProps> = ({
  open,
  onClose,
  onConfirm,
  positions,
  findStock,
  isMarketOpen,
  submitting,
}) => {
  const rows = positions.map((pos) => {
    const stock = findStock(pos.symbol, pos.exchange);
    const ltp = stock && Number.isFinite(stock.price) && stock.price > 0 ? stock.price : undefined;
    const pnl =
      ltp === undefined
        ? undefined
        : (ltp - pos.entryPrice) * pos.quantity * (pos.action === 'BUY' ? 1 : -1);
    const exitSide = pos.action === 'BUY' ? 'SELL' : 'BUY';
    return { pos, ltp, pnl, exitSide };
  });

  const missingCount = rows.filter((r) => r.ltp === undefined).length;
  const exitableCount = rows.length - missingCount;
  const totalMargin = rows.reduce((sum, r) => sum + r.pos.marginBlocked, 0);
  const allQuotesReady = missingCount === 0 && rows.length > 0;
  const totalPnl = allQuotesReady ? rows.reduce((sum, r) => sum + (r.pnl ?? 0), 0) : null;

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !submitting && onClose()}>
      <DialogContent
        overlayClassName="bg-black/65 backdrop-blur-xs"
        className="left-1/2 top-1/2 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1A1D24] text-gray-800 dark:text-gray-100 shadow-2xl overflow-hidden max-h-[88vh] flex flex-col focus:outline-none"
      >
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <div className="min-w-0">
            <DialogTitle className="text-lg font-semibold flex items-center gap-2">
              <LogOut className="w-5 h-5 text-[#d84949] dark:text-rose-400 shrink-0" aria-hidden="true" />
              <span>Exit all intraday positions?</span>
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {isMarketOpen
                ? 'All open intraday positions below will be squared off immediately at Market price.'
                : 'NSE market is currently closed. Market exit orders will be scheduled as AMO for the next trading session.'}
            </DialogDescription>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close exit all confirmation"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#252A36] cursor-pointer shrink-0 disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
          <div className="grid grid-cols-3 gap-3 rounded-xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-[#14171D] p-3.5 text-xs">
            <div>
              <p className="text-gray-500 dark:text-gray-400">Positions</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">{rows.length}</p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Margin used</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">{formatINR(totalMargin)}</p>
            </div>
            <div>
              <p className="text-gray-500 dark:text-gray-400">Open P&amp;L</p>
              <p className={`mt-1 text-sm font-semibold tabular-nums ${totalPnl !== null ? pnlTone(totalPnl) : ''}`}>
                {totalPnl === null ? '—' : signedINR(totalPnl)}
              </p>
            </div>
          </div>

          {!isMarketOpen && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-200">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Orders placed outside 9:15 AM – 3:30 PM IST will be queued as After-Market Orders (AMO).</span>
            </div>
          )}

          {missingCount > 0 && (
            <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-50/70 dark:bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Market quotes are unavailable for {missingCount} position{missingCount === 1 ? '' : 's'}; those will be skipped.
              </span>
            </div>
          )}

          <ul className="divide-y divide-gray-100 dark:divide-gray-700 rounded-xl border border-gray-200 dark:border-gray-700">
            {rows.map(({ pos, ltp, pnl, exitSide }) => (
              <li key={pos.id} className="px-3.5 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold truncate">{pos.symbol}</span>
                    <PositionActionBadge side={pos.action} />
                    <span className="text-[11px] text-gray-500 dark:text-gray-400">
                      Exit via {exitSide} · Qty {pos.quantity.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    Avg {formatINR(pos.entryPrice)} → LTP {ltp === undefined ? 'Unavailable' : formatINR(ltp)}
                  </p>
                </div>
                <div className={`text-right font-semibold tabular-nums shrink-0 ${pnl === undefined ? 'text-gray-400' : pnlTone(pnl)}`}>
                  {pnl === undefined ? 'Skipped' : signedINR(pnl)}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="shrink-0 flex items-center justify-end gap-3 px-5 sm:px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50/70 dark:bg-[#16181F]">
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-[#1A1D24] px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-[#232732] cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={submitting || exitableCount === 0}
            onClick={onConfirm}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d84949] hover:bg-[#c23b3b] px-4 py-2 text-sm font-semibold text-white cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
            <span>
              {submitting
                ? 'Exiting…'
                : isMarketOpen
                  ? `Exit All (${exitableCount})`
                  : `Schedule Exit All (${exitableCount})`}
            </span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
