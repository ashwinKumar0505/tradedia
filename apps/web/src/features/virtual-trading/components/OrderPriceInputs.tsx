import { ChevronsUpDown,Lock } from 'lucide-react';
import { OrderType } from '../../../types/market';

import type { OrderTicket } from '../hooks/useOrderTicket';
import { inr, ORDER_TYPE_LABEL } from '../utils/orderTicket';

type Props = Pick<OrderTicket, 'planConfig' | 'orderType' | 'ltp' | 'priceText' | 'setPriceText' | 'triggerText' | 'setTriggerText' | 'setError' | 'showTypes' | 'setShowTypes' | 'accent' | 'needsPrice' | 'needsTrigger' | 'switchType'>;

const ORDER_TYPES: { id: OrderType; shortLabel: string; label: string; desc: string; tier: string }[] = [
  { id: 'MARKET', shortLabel: 'Market', label: 'Market', desc: 'Execute at best live price', tier: 'free' },
  { id: 'LIMIT', shortLabel: 'Limit', label: 'Limit', desc: 'Buy/Sell at a target price', tier: 'beginner' },
  { id: 'SL', shortLabel: 'SL', label: 'Stop Loss (SL)', desc: 'Trigger + Limit price', tier: 'beginner' },
  { id: 'SL-M', shortLabel: 'SL-M', label: 'SL-Market', desc: 'Trigger at price, fill at market', tier: 'beginner' },
];

export function OrderPriceInputs({ planConfig, orderType, ltp, priceText, setPriceText, triggerText, setTriggerText, setError, showTypes, setShowTypes, accent, needsPrice, needsTrigger, switchType }: Props) {
  return <>
        {/* Visible Order Type Pills (Market / Limit / SL / SL-M) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-gray-500 dark:text-gray-400">
            <span>Order type</span>
            {!planConfig.allowedOrderTypes.includes('LIMIT') && (
              <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                Limit &amp; SL on Beginner / Trial
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Order type">
            {ORDER_TYPES.map((item) => {
              const locked = !planConfig.allowedOrderTypes.includes(item.id);
              const active = orderType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchType(item.id)}
                  title={locked ? `${item.label} — Unlock on Beginner or 7-Day Trial` : item.desc}
                  className={`h-8 rounded-lg border text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    active
                      ? 'border-gray-800 dark:border-white bg-gray-100/90 dark:bg-[#252A36] text-gray-900 dark:text-white'
                      : 'border-gray-200 dark:border-[#2E3340] text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-[#3E4556]'
                  }`}
                >
                  <span>{item.shortLabel}</span>
                  {locked && <Lock className="w-2.5 h-2.5 text-amber-500 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Row + Order Type Selector */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowTypes((s) => !s)}
                className="flex h-9 items-center gap-1 text-xs text-gray-600 dark:text-gray-300 cursor-pointer"
              >
                <span>Price</span>
                <strong className="font-bold text-gray-900 dark:text-white">
                  {ORDER_TYPE_LABEL[orderType]}
                </strong>
                <ChevronsUpDown className="w-3 h-3 text-gray-400" />
              </button>

            {showTypes && (
              <div className="absolute left-0 z-30 mt-1.5 w-44 rounded-xl border border-gray-200 dark:border-[#2E3340] bg-white dark:bg-[#20242F] shadow-xl py-1">
                {ORDER_TYPES.map((item) => {
                  const locked = !planConfig.allowedOrderTypes.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => switchType(item.id)}
                      className={`w-full text-left px-3 py-2 hover:bg-gray-50 dark:hover:bg-[#282D3B] cursor-pointer ${
                        orderType === item.id ? 'bg-gray-50 dark:bg-[#282D3B]' : ''
                      }`}
                    >
                      <div
                        className="text-xs font-semibold flex items-center justify-between"
                        style={{ color: orderType === item.id ? accent : undefined }}
                      >
                        <span>{item.label}</span>
                        {locked && <Lock className="w-3 h-3 text-amber-500" />}
                      </div>
                      <div className="text-[10px] text-gray-400">
                        {locked ? 'Beginner & Advanced (₹9 Trial)' : item.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
            </div>
            {needsPrice && ltp > 0 && (
              <button
                type="button"
                onClick={() => {
                  setPriceText(ltp.toFixed(2));
                  setShowTypes(false);
                  setError('');
                }}
                title="Use current market price (LTP)"
                className="block -mt-1 text-[11px] text-gray-500 dark:text-gray-400 hover:text-[#00B386] cursor-pointer tabular-nums"
              >
                Use market ({inr(ltp)})
              </button>
            )}
          </div>

          {needsPrice ? (
            <input
              type="number"
              inputMode="decimal"
              aria-label="Limit price"
              step="0.01"
              min="0.01"
              value={priceText}
              onChange={(e) => {
                setPriceText(e.target.value);
                setError('');
              }}
              className="w-[148px] h-9 px-3 text-right text-sm font-semibold tabular-nums rounded-md border border-gray-300 dark:border-[#3A3F4B] bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white focus:outline-none focus:border-gray-800 dark:focus:border-white"
            />
          ) : (
            <div className="w-[148px] h-9 px-3 rounded-md bg-gray-100/90 dark:bg-[#232732] flex items-center justify-end text-xs font-semibold text-gray-700 dark:text-gray-300 select-none">
              At market
            </div>
          )}
        </div>

        {/* Trigger Price Row (for SL / SL-M orders) */}
        {needsTrigger && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Trigger price
            </span>
            <input
              type="number"
              inputMode="decimal"
              aria-label="Trigger price"
              step="0.01"
              min="0.01"
              value={triggerText}
              onChange={(e) => {
                setTriggerText(e.target.value);
                setError('');
              }}
              className="w-[148px] h-9 px-3 text-right text-sm font-semibold tabular-nums rounded-md border border-gray-300 dark:border-[#3A3F4B] bg-white dark:bg-[#1A1D24] text-gray-900 dark:text-white focus:outline-none focus:border-gray-800 dark:focus:border-white"
            />
          </div>
        )}

  </>;
}
