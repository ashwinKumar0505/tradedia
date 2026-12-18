import React from 'react';
import type { Exchange, OrderAction, OrderProduct, Stock } from '../../../types/market';
import { formatINR } from '../../../utils/orderEngine';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';
import { HoldingsMobileCards } from './HoldingsMobileCards';
import { PositionActionBadge } from './PositionActionBadge';

export interface HoldingsTableRow {
  key: string;
  symbol: string;
  name: string;
  exchange: Exchange;
  quantity: number;
  average: number;
  cost: number;
  side: OrderAction;
  isMtf?: boolean;
}

export interface HoldingsTableProps {
  rows: HoldingsTableRow[];
  isDelivery: boolean;
  findStock: (symbol: string, exchange: string) => Stock | undefined;
  selectStockBySymbol: (symbol: string) => void;
  openOrderModal: (stock: Stock, action: OrderAction, product: OrderProduct, initialQuantity?: number) => void;
}

export const HoldingsTable: React.FC<HoldingsTableProps> = (props) => {
  const { rows, isDelivery, findStock, selectStockBySymbol, openOrderModal } = props;
  const product: OrderProduct = isDelivery ? 'DELIVERY' : 'INTRADAY';
  const headers = isDelivery
    ? ['Stock', 'Quantity', 'Average price', 'Current price (LTP)', 'Invested / Current value', 'Returns', '']
    : ['Stock', 'Action', 'Quantity', 'Average price', 'Current price (LTP)', 'Margin used', 'Returns', ''];
  const cellPad = isDelivery ? 'px-5' : 'px-4 xl:px-5';

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1A1D24] overflow-hidden">
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          <thead className="bg-gray-50 dark:bg-[#16181F] text-gray-500 text-right">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className={`${cellPad} py-4 font-medium ${i === 0 || (!isDelivery && i === 1) ? 'text-left' : ''}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {rows.map((row) => {
              const stock = findStock(row.symbol, row.exchange);
              const price = stock && Number.isFinite(stock.price) && stock.price > 0 ? stock.price : undefined;
              const pnl = price === undefined ? undefined : (price - row.average) * row.quantity * (row.side === 'BUY' ? 1 : -1);
              const tradeValue = row.average * row.quantity;

              const exitSide: OrderAction = row.side === 'BUY' ? 'SELL' : 'BUY';
              const addTone = isDelivery || row.side === 'BUY'
                ? 'border-emerald-200 dark:border-emerald-800 text-[#008f75] dark:text-emerald-400'
                : 'border-rose-200 dark:border-rose-800 text-[#d84949] dark:text-rose-400';

              return (
                <tr key={row.key} className="hover:bg-gray-50 dark:hover:bg-[#20242F]">
                  <td className={`${cellPad} py-6`}>
                    <button type="button" onClick={() => selectStockBySymbol(row.symbol)} className="font-semibold hover:text-[#008f75] text-left cursor-pointer">
                      {row.symbol}
                    </button>
                    <div className="mt-1 text-xs text-gray-500">
                      {row.exchange} · {isDelivery ? (row.isMtf ? 'MTF 5x' : 'Delivery') : `${row.side === 'BUY' ? 'Long' : 'Short'} · Intraday`}
                    </div>
                    <div className="text-xs text-gray-500 mt-1 max-w-52 truncate">{row.name}</div>
                  </td>
                  {!isDelivery && (
                    <td className={`${cellPad} py-6 text-left`}>
                      <PositionActionBadge side={row.side} />
                    </td>
                  )}
                  <td className={`${cellPad} py-6 text-right tabular-nums`}>{row.quantity.toLocaleString('en-IN')}</td>
                  <td className={`${cellPad} py-6 text-right tabular-nums font-semibold`}>{formatINR(row.average)}</td>
                  <td className={`${cellPad} py-6 text-right tabular-nums font-semibold`}>{price === undefined ? 'Unavailable' : formatINR(price)}</td>
                  <td className={`${cellPad} py-6 text-right tabular-nums`}>
                    {formatINR(row.cost)}
                    {isDelivery && <div className="text-xs text-gray-500 mt-1">{price === undefined ? '—' : formatINR(price * row.quantity)}</div>}
                  </td>
                  <td className={`${cellPad} py-6 text-right tabular-nums font-semibold ${pnl === undefined ? '' : pnlTone(pnl)}`}>
                    {pnl === undefined ? '—' : signedINR(pnl)}
                    <div className="text-xs mt-1 font-normal">
                      {pnl === undefined ? 'Quote unavailable' : `${(pnl / tradeValue * 100).toFixed(2)}%${isDelivery ? '' : ' on trade value'}`}
                    </div>
                  </td>
                  <td className={`${cellPad} py-6`}>
                    <div className="flex justify-end gap-2">
                      {stock && (
                        <>
                          <button
                            type="button"
                            onClick={() => openOrderModal(stock, row.side, product)}
                            aria-label={`Add ${row.side} order for ${row.symbol}`}
                            title={isDelivery ? `Buy more ${row.symbol}` : `Add to ${row.side} intraday position`}
                            className={`rounded-lg border px-3 py-2 font-semibold cursor-pointer ${addTone}`}
                          >
                            Add
                          </button>
                          <button
                            type="button"
                            onClick={() => openOrderModal(stock, exitSide, product, row.quantity)}
                            aria-label={`Exit ${row.symbol} with ${exitSide} order`}
                            title={`Exit position with ${exitSide} order`}
                            className="rounded-lg border border-gray-200 dark:border-gray-600 px-3 py-2 font-semibold cursor-pointer"
                          >
                            Exit
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <HoldingsMobileCards {...props} />
    </div>
  );
};
