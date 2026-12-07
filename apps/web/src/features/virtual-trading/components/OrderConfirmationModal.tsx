import { Clock, ShieldCheck, X } from 'lucide-react';
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Exchange, OrderAction, OrderProduct, OrderType, Stock } from '../../../types/market';
import { inr } from '../utils/orderTicket';

export interface OrderConfirmationModalProps {
  open: boolean;
  stock: Stock;
  action: OrderAction;
  product: OrderProduct;
  exchange: Exchange;
  orderType: OrderType;
  qty: number;
  effPrice: number;
  limitPrice: number;
  triggerPrice: number;
  value: number;
  chargesTotal: number;
  required: number;
  balance: number;
  tradable: boolean;
  accent: string;
  submitLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const PRODUCT_DISPLAY: Record<OrderProduct, string> = {
  DELIVERY: 'Delivery',
  INTRADAY: 'Intraday 5x',
  MTF: 'MTF 5.00x',
};

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  open,
  stock,
  action,
  product,
  exchange,
  orderType,
  qty,
  effPrice,
  limitPrice,
  triggerPrice,
  value,
  chargesTotal,
  required,
  balance,
  tradable,
  accent,
  submitLabel,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onCancel]);

  if (!open) return null;

  const isBuy = action === 'BUY';
  const isDeliveryOrMtfSell = (product === 'DELIVERY' || product === 'MTF') && !isBuy;
  const remainingBalance = Math.max(0, balance - required);

  let orderTypeSummary = `Market · ~${inr(effPrice)}`;
  if (orderType === 'LIMIT') orderTypeSummary = `Limit · ${inr(limitPrice)}`;
  else if (orderType === 'SL') orderTypeSummary = `SL · Trig ${inr(triggerPrice)} / Lim ${inr(limitPrice)}`;
  else if (orderType === 'SL-M') orderTypeSummary = `SL-M · Trig ${inr(triggerPrice)}`;

  const modalNode = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs animate-fade-in font-sans overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-confirm-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          e.stopPropagation();
          onCancel();
        }
      }}
    >
      <div
        className="relative w-full max-w-md max-h-[calc(100dvh-2rem)] flex flex-col overflow-hidden bg-white dark:bg-[#1A1D24] rounded-2xl shadow-2xl border border-gray-200 dark:border-[#2B303C] text-left font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 pt-5 pb-4 border-b border-gray-100 dark:border-[#262B36]">
          <div className="space-y-1 min-w-0">
            <h3
              id="order-confirm-title"
              className="text-lg sm:text-xl font-extrabold tracking-tight text-gray-900 dark:text-white"
            >
              Confirm {submitLabel}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-snug truncate">
              {stock.name}{' '}
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                ({stock.symbol} · {exchange})
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close order confirmation"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#252A36] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-4 space-y-4">
          {!tradable && (
            <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-800/40 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
              <Clock className="w-4 h-4 shrink-0 mt-0.5 text-amber-500 dark:text-amber-400" aria-hidden="true" />
              <span>
                Queued for next NSE session (9:15 AM IST). Fill price may vary at market open.
              </span>
            </div>
          )}

          <div className="p-4 sm:p-5 rounded-xl bg-gray-50 dark:bg-[#20242F] border border-gray-100 dark:border-[#2B303C] space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Action &amp; Quantity</span>
              <span className="font-bold" style={{ color: accent }}>
                {isBuy ? 'BUY' : 'SELL'} · {qty} {qty === 1 ? 'Share' : 'Shares'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Product</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {PRODUCT_DISPLAY[product]}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Order Type</span>
              <span className="font-semibold text-gray-900 dark:text-white text-right">
                {orderTypeSummary}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Order Value</span>
              <span className="font-mono font-semibold text-gray-900 dark:text-white">
                {inr(value)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-gray-500 dark:text-gray-400">Est. Charges</span>
              <span className="font-mono font-semibold text-gray-900 dark:text-white">
                {inr(chargesTotal)}
              </span>
            </div>

            <div className="pt-3 mt-1 border-t border-gray-200 dark:border-[#2E3340] space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  {isDeliveryOrMtfSell ? 'Est. Total Charges' : 'Approx. Margin Required'}
                </span>
                <span className="font-mono text-base font-extrabold text-gray-900 dark:text-white">
                  {isDeliveryOrMtfSell ? inr(chargesTotal) : inr(required)}
                </span>
              </div>
              {!isDeliveryOrMtfSell && (
                <div className="flex items-center justify-between gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <span>Est. Balance After Order</span>
                  <span className="font-mono font-semibold text-gray-700 dark:text-gray-300">
                    {inr(remainingBalance, 0)}
                  </span>
                </div>
              )}
            </div>
          </div>

          <p className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <ShieldCheck className="w-4 h-4 text-[#00D09C] shrink-0" aria-hidden="true" />
            <span>100% virtual paper trading order · No real money involved.</span>
          </p>
        </div>

        <div className="shrink-0 flex items-center gap-3 px-6 pb-5 pt-4 border-t border-gray-100 dark:border-[#262B36]">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-11 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-[#252A36] hover:bg-gray-200 dark:hover:bg-[#2F3545] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-11 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-95 cursor-pointer shadow-xs"
            style={{ backgroundColor: accent }}
          >
            Confirm {submitLabel}
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(modalNode, document.body);
  }
  return modalNode;
};
