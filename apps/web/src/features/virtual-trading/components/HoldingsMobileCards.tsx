import { ArrowUpRight } from 'lucide-react';
import React from 'react';
import type { OrderProduct } from '../../../types/market';
import { formatINR } from '../../../utils/orderEngine';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';
import type { HoldingsTableProps } from './HoldingsTable';

export const HoldingsMobileCards: React.FC<HoldingsTableProps> = ({
  rows, isDelivery, findStock, selectStockBySymbol, openOrderModal,
}) => {
  const product: OrderProduct = isDelivery ? 'DELIVERY' : 'INTRADAY';
  return (
    <div className="lg:hidden divide-y divide-gray-100 dark:divide-gray-700">
      {rows.map((row) => {
        const stock = findStock(row.symbol, row.exchange);
        const price = stock && Number.isFinite(stock.price) && stock.price > 0 ? stock.price : undefined;
        const pnl = price === undefined ? undefined : (price - row.average) * row.quantity * (row.side === 'BUY' ? 1 : -1);

        return (
          <article key={row.key} className="p-5 space-y-4">
            <div className="flex justify-between gap-3">
              <button type="button" onClick={() => selectStockBySymbol(row.symbol)} className="font-semibold flex items-center gap-2 cursor-pointer">
                {row.symbol}
                <ArrowUpRight size={14} />
              </button>
              <span className="text-xs text-gray-500">
                {row.exchange} · {isDelivery ? (row.isMtf ? 'MTF 5x' : 'Delivery') : row.side === 'BUY' ? 'Long · Intraday' : 'Short · Intraday'}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-gray-500">Average price</dt>
                <dd className="mt-1 font-semibold tabular-nums">{formatINR(row.average)}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Current price (LTP)</dt>
                <dd className="mt-1 font-semibold tabular-nums">{price === undefined ? 'Unavailable' : formatINR(price)}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Quantity</dt>
                <dd className="mt-1 tabular-nums">{row.quantity.toLocaleString('en-IN')}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Returns</dt>
                <dd className={`mt-1 font-semibold tabular-nums ${pnl === undefined ? '' : pnlTone(pnl)}`}>
                  {pnl === undefined ? '—' : signedINR(pnl)}
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-gray-500">{isDelivery ? 'Invested' : 'Margin'}: {formatINR(row.cost)}</span>
              {stock && (
                <div className="flex gap-3">
                  <button type="button" onClick={() => openOrderModal(stock, row.side, product)} className="px-4 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-[#008f75] dark:text-emerald-400 font-semibold cursor-pointer">
                    Add
                  </button>
                  <button type="button" onClick={() => openOrderModal(stock, row.side === 'BUY' ? 'SELL' : 'BUY', product, row.quantity)} className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-600 cursor-pointer">
                    Exit
                  </button>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};
