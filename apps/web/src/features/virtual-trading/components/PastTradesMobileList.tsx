import React from 'react';
import { formatINR } from '../../../utils/orderEngine';
import type { ClosedTradeRecord } from '../utils/performanceAnalytics';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';

interface PastTradesMobileListProps {
  trades: ClosedTradeRecord[];
  onSelectStock: (symbol: string) => void;
}

export const PastTradesMobileList: React.FC<PastTradesMobileListProps> = ({
  trades,
  onSelectStock,
}) => (
  <div className="md:hidden divide-y divide-gray-100 dark:divide-[#242834]">
    {trades.map((trade) => (
      <div key={trade.id} className="p-4 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectStock(trade.symbol)}
            className="text-left cursor-pointer"
          >
            <div className="font-extrabold text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
              <span>{trade.symbol}</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-[#242834] text-gray-500">
                {trade.side} · {trade.product}
              </span>
            </div>
            <div className="text-[11px] text-gray-400 mt-0.5">
              {trade.dateLabel} · {trade.timeLabel}
            </div>
          </button>
          <div className="text-right font-mono tabular-nums">
            <div className={`text-sm font-extrabold ${pnlTone(trade.netPnl)}`}>
              {signedINR(trade.netPnl)}
            </div>
            <div className={`text-[11px] font-semibold ${pnlTone(trade.returnPct)}`}>
              {trade.returnPct >= 0 ? '+' : ''}
              {trade.returnPct.toFixed(2)}%
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-gray-50 dark:bg-[#14171E] p-2.5 text-[11px] font-mono tabular-nums">
          <div>
            <div className="text-gray-400 font-sans">Qty × Entry</div>
            <div className="font-semibold text-gray-800 dark:text-gray-200">
              {trade.quantity} × ₹{trade.entryPrice.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-gray-400 font-sans">Exit</div>
            <div className="font-semibold text-gray-800 dark:text-gray-200">
              ₹{trade.exitPrice.toFixed(2)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 font-sans">Charges</div>
            <div className="font-semibold text-gray-800 dark:text-gray-200">
              {formatINR(trade.charges)}
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);
