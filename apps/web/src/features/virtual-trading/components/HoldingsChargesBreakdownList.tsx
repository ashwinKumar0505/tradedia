import { ChevronDown } from 'lucide-react';
import React from 'react';
import type { ChargeBreakdown } from '../../../utils/charges';
import type { HoldingChargesDetail } from '../../../utils/holdingsCharges';
import { formatINR } from '../../../utils/orderEngine';
import { PositionActionBadge } from './PositionActionBadge';

export const signedINR = (n: number) => `${n < 0 ? '−' : '+'}${formatINR(Math.abs(n))}`;
export const pnlTone = (n: number) =>
  n < 0 ? 'text-[#d84949] dark:text-red-400' : 'text-[#008f75] dark:text-emerald-400';

export const ChargesBreakdownRows: React.FC<{
  breakdown: ChargeBreakdown;
  isDelivery: boolean;
  isExit?: boolean;
}> = ({ breakdown, isDelivery, isExit = false }) => {
  const rows: Array<{ label: string; hint?: string; value: number }> = [
    {
      label: 'STT (Securities Transaction Tax)',
      hint: isDelivery ? '0.1% on delivery buy & sell' : '0.025% on intraday sell',
      value: breakdown.stt,
    },
    { label: 'Brokerage', hint: '₹20/order or 0.1%', value: breakdown.brokerage },
    {
      label: 'Stamp duty',
      hint: isDelivery ? '0.015% on delivery buy' : '0.003% on intraday buy',
      value: breakdown.stampDuty,
    },
    { label: 'GST (18%)', hint: 'On brokerage, exchange, SEBI & IPFT', value: breakdown.gst },
    { label: 'Exchange txn charges', value: breakdown.exchangeTxn },
    { label: 'SEBI turnover fee', value: breakdown.sebi },
    { label: 'IPFT (NSE)', value: breakdown.ipft },
    ...(breakdown.dp > 0 || (isDelivery && isExit)
      ? [{ label: 'DP charges (incl. GST)', hint: '₹23.60 per stock on sell', value: breakdown.dp }]
      : []),
  ].filter((row) => row.value > 0 || row.label === 'Brokerage' || row.label.startsWith('STT'));

  return (
    <dl className="space-y-2 text-xs sm:text-sm">
      {rows.map((row) => (
        <div key={row.label} className="flex items-start justify-between gap-4">
          <dt className="text-gray-600 dark:text-gray-300">
            <span>{row.label}</span>
            {row.hint && <span className="block text-[11px] text-gray-400 dark:text-gray-500">{row.hint}</span>}
          </dt>
          <dd className="font-medium tabular-nums text-gray-800 dark:text-gray-100 shrink-0">
            {formatINR(row.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export const StockChargeAccordionItem: React.FC<{
  item: HoldingChargesDetail;
  isDelivery: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ item, isDelivery, isExpanded, onToggle }) => {
  const estIfSold =
    item.netReturnAfterCharges !== null && item.estimatedExitCharges !== null
      ? item.netReturnAfterCharges - item.estimatedExitCharges
      : null;

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={onToggle}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-gray-50 dark:hover:bg-[#20242F] cursor-pointer"
      >
        <div className="min-w-0">
          <div className="font-semibold text-sm flex items-center gap-2">
            <span>{item.symbol}</span>
            {!isDelivery && <PositionActionBadge side={item.side} />}
            {item.isEstimatedEntry && (
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-500">Est.</span>
            )}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
            {item.quantity.toLocaleString('en-IN')} qty · Avg {formatINR(item.averagePrice)} · {item.exchange}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right tabular-nums">
            <div className="text-sm font-semibold">{formatINR(item.entryCharges)}</div>
            <div className={`text-xs ${item.netReturnAfterCharges === null ? 'text-gray-400' : pnlTone(item.netReturnAfterCharges)}`}>
              Net {item.netReturnAfterCharges === null ? '—' : signedINR(item.netReturnAfterCharges)}
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </button>
      {isExpanded && (
        <div className="border-t border-gray-100 dark:border-gray-700 bg-gray-50/70 dark:bg-[#16181F]/70 px-4 py-3.5 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
            <div>
              <span className="text-gray-500 block">Gross</span>
              <strong className={item.grossReturn === null ? '' : pnlTone(item.grossReturn)}>
                {item.grossReturn === null ? '—' : signedINR(item.grossReturn)}
              </strong>
            </div>
            <div>
              <span className="text-gray-500 block">Entry charges</span>
              <strong className="text-[#d84949] dark:text-red-400">−{formatINR(item.entryCharges)}</strong>
            </div>
            <div className="text-right">
              <span className="text-gray-500 block">After charges</span>
              <strong className={item.netReturnAfterCharges === null ? '' : pnlTone(item.netReturnAfterCharges)}>
                {item.netReturnAfterCharges === null ? '—' : signedINR(item.netReturnAfterCharges)}
              </strong>
            </div>
          </div>
          <div className="border-t border-gray-200/70 dark:border-gray-700/70 pt-3">
            <ChargesBreakdownRows breakdown={item.entryBreakdown} isDelivery={isDelivery} />
          </div>
          {item.estimatedExitCharges !== null && estIfSold !== null && (
            <div className="border-t border-gray-200/70 dark:border-gray-700/70 pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400 tabular-nums">
              <span>
                Est. exit charges at LTP: <strong className="text-gray-700 dark:text-gray-200">{formatINR(item.estimatedExitCharges)}</strong>
                {isDelivery && item.exitBreakdown && item.exitBreakdown.dp > 0 ? ` (incl. ${formatINR(item.exitBreakdown.dp)} DP)` : ''}
              </span>
              <span>Est. net if exited: <strong className={pnlTone(estIfSold)}>{signedINR(estIfSold)}</strong></span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
