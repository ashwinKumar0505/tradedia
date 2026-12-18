import React from 'react';
import type { OrderAction } from '../../../types/market';

export const PositionActionBadge: React.FC<{ side: OrderAction }> = ({ side }) => {
  const isBuy = side === 'BUY';
  return (
    <span
      className={`inline-flex items-center text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md border ${
        isBuy
          ? 'bg-emerald-500/10 text-[#008f75] border-emerald-500/25 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30'
          : 'bg-rose-500/10 text-[#d84949] border-rose-500/25 dark:bg-rose-500/15 dark:text-rose-400 dark:border-rose-500/30'
      }`}
    >
      {isBuy ? 'BUY' : 'SELL'}
    </span>
  );
};
