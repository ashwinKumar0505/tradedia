import React from 'react';
import { Check, Cpu, Factory, Info, RotateCcw, Sun, Wallet } from 'lucide-react';
import { formatINR } from '../../../utils/pricing';
import {
  DEMO_STARTING_CASH,
  SYNTHETIC_DEMO_STOCKS,
  type DemoChargeBreakdown,
  type DemoOrderSide,
  type DemoProductMode,
  type DemoSectorKey,
  type SyntheticStock,
} from '../utils/paperDemoSimulation';
import { DemoInfoTooltip } from './DemoInfoTooltip';

const QTY_PRESETS = [5, 10, 25, 50] as const;

const SECTOR_ICON_STYLES: Record<
  DemoSectorKey,
  { icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>; colorClass: string }
> = {
  capital_goods: { icon: Factory, colorClass: 'bg-sky-500/15 text-sky-300 border-sky-400/25' },
  it_services: { icon: Cpu, colorClass: 'bg-violet-500/15 text-violet-300 border-violet-400/25' },
  renewables: { icon: Sun, colorClass: 'bg-amber-500/15 text-amber-300 border-amber-400/25' },
};

interface PaperDemoOrderFormProps {
  selectedStock: SyntheticStock;
  mode: DemoProductMode;
  effectiveSide: DemoOrderSide;
  quantityText: string;
  quantityValue: number;
  estimate: DemoChargeBreakdown;
  errorMessage: string | null;
  hasActivePosition: boolean;
  availableBalance: number;
  onSelectStock: (stock: SyntheticStock) => void;
  onSelectMode: (mode: DemoProductMode) => void;
  onSelectSide: (side: DemoOrderSide) => void;
  onQuantityChange: (raw: string) => void;
  onSelectPresetQty: (qty: number) => void;
  onPlaceOrder: () => void;
  onReset: () => void;
}

export const PaperDemoOrderForm: React.FC<PaperDemoOrderFormProps> = ({
  selectedStock,
  mode,
  effectiveSide,
  quantityText,
  quantityValue,
  estimate,
  errorMessage,
  hasActivePosition,
  availableBalance,
  onSelectStock,
  onSelectMode,
  onSelectSide,
  onQuantityChange,
  onSelectPresetQty,
  onPlaceOrder,
  onReset,
}) => {
  const isBuy = effectiveSide === 'buy';

  return (
    <div className="lg:col-span-6 flex flex-col justify-between gap-5 rounded-2xl border border-[#1E3B2E] bg-[#0F231B] p-5 sm:p-6">
      <div className="space-y-5">
        {/* 1. Header & Virtual Balance */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1E3B2E]">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              Place a Demo Trade
            </h3>
            <span className="rounded-full border border-[#254738] bg-[#132D22] px-2.5 py-0.5 text-[11px] font-semibold text-[#B5CCC1]">
              Sample Stocks
            </span>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#214536] bg-[#0A1812] px-3 py-1.5 text-xs">
            <Wallet className="h-3.5 w-3.5 text-[#00D09C]" aria-hidden="true" />
            <span className="text-[#9AB8AA] font-medium">Virtual Balance:</span>
            <span className="font-mono font-bold text-[#00D09C]">
              {formatINR(hasActivePosition ? availableBalance : DEMO_STARTING_CASH)}
            </span>
          </div>
        </div>

        {/* 2. Stock Selection Cards */}
        <fieldset className="space-y-2">
          <legend className="text-xs font-bold uppercase tracking-wider text-[#B5CCC1]">
            Select a Sample Stock
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {SYNTHETIC_DEMO_STOCKS.map((stock) => {
              const active = stock.symbol === selectedStock.symbol;
              const sectorMeta = SECTOR_ICON_STYLES[stock.sectorKey];
              const SectorIcon = sectorMeta.icon;
              return (
                <button
                  key={stock.symbol}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectStock(stock)}
                  className={`relative rounded-xl border p-3.5 text-left transition-all duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] cursor-pointer ${
                    active
                      ? 'border-[#00D09C] bg-[#00D09C]/12 text-white shadow-xs'
                      : 'border-[#1E3B2E] bg-[#0B1A14] text-[#C5D9CF] hover:border-[#2E5946] hover:bg-[#10251D]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${sectorMeta.colorClass}`}
                    >
                      <SectorIcon className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {active && (
                      <span
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#00D09C] text-[#04261C]"
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-tight text-white">
                      {stock.symbol}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#00D09C]">
                      ₹{stock.basePrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#9AB8AA] truncate">{stock.sector}</p>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 3. Trading Type — Delivery or Intraday */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B5CCC1]">
              Trading Type
            </span>
            <DemoInfoTooltip
              label="What are Delivery (CNC) and Intraday (5x MIS)?"
              content="Delivery (CNC) lets you hold shares across days using 100% margin (1x). Intraday (5x MIS) is for same-day trades with 5x leverage (20% margin) and auto square-off at 3:20 PM IST."
            />
          </div>
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#1E3B2E] bg-[#091510] p-1">
            {(['delivery', 'intraday'] as const).map((item) => {
              const active = mode === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectMode(item)}
                  className={`min-h-10 rounded-lg px-3 py-2 text-xs font-bold transition-all duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] cursor-pointer ${
                    active
                      ? 'bg-[#00D09C] text-[#04261C] shadow-xs'
                      : 'text-[#B5CCC1] hover:text-white hover:bg-[#11261D]'
                  }`}
                >
                  {item === 'delivery' ? 'Delivery (CNC)' : 'Intraday (5x MIS)'}
                </button>
              );
            })}
          </div>

          {mode === 'intraday' && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-500/8 px-3 py-2 text-[11px] leading-relaxed text-[#E9DFC3]">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
              <span>
                <strong>Demo preview:</strong> Try Intraday (5x MIS) leverage right here. In the
                full Tradedia platform, Free accounts include Delivery (CNC), while Intraday (5x
                MIS) unlocks on Beginner &amp; Advanced plans.
              </span>
            </div>
          )}
        </div>

        {/* 4. Order Side — Buy or Sell */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B5CCC1]">
              Buy or Sell
            </span>
            {mode === 'delivery' && (
              <DemoInfoTooltip
                label="Why is Sell disabled in Delivery (CNC) mode?"
                content="In NSE Delivery (CNC) trading, you can only sell shares you already hold in your portfolio. Switch to Intraday (5x MIS) to simulate a short sell order."
              />
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#1E3B2E] bg-[#091510] p-1">
            <button
              type="button"
              aria-pressed={isBuy}
              onClick={() => onSelectSide('buy')}
              className={`min-h-10 rounded-lg py-2 text-xs font-extrabold transition-all duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] cursor-pointer ${
                isBuy
                  ? 'bg-[#00D09C] text-[#04261C] shadow-xs'
                  : 'text-[#B5CCC1] hover:text-white hover:bg-[#11261D]'
              }`}
            >
              Buy
            </button>
            <button
              type="button"
              aria-pressed={!isBuy}
              disabled={mode === 'delivery'}
              onClick={() => onSelectSide('sell')}
              className={`min-h-10 rounded-lg py-2 text-xs font-extrabold transition-all duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                !isBuy
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'text-[#B5CCC1] hover:text-white hover:bg-[#11261D]'
              }`}
            >
              Sell
            </button>
          </div>
          {mode === 'delivery' && (
            <p className="text-[11px] text-[#9AB8AA]">
              Selling in Delivery (CNC) requires holding shares first. Switch to Intraday (5x MIS) to
              simulate a Sell order.
            </p>
          )}
        </div>

        {/* 5. Quantity Input & Quick Quantity Buttons */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="demo-qty-input"
              className="text-xs font-bold uppercase tracking-wider text-[#B5CCC1]"
            >
              Quantity (Shares)
            </label>
            <div className="flex items-center gap-1.5" role="group" aria-label="Quick quantity shortcuts">
              {QTY_PRESETS.map((preset) => {
                const active = quantityValue === preset && quantityText.trim() === String(preset);
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onSelectPresetQty(preset)}
                    className={`min-h-7 min-w-9 rounded-lg px-2.5 py-1 text-xs font-bold border transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] cursor-pointer ${
                      active
                        ? 'border-[#00D09C] bg-[#00D09C]/15 text-[#00D09C]'
                        : 'border-[#1E3B2E] bg-[#0B1A14] text-[#B5CCC1] hover:border-[#2E5946] hover:text-white'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
          </div>
          <input
            id="demo-qty-input"
            type="number"
            inputMode="numeric"
            min={1}
            max={500}
            step={1}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? 'demo-form-error' : undefined}
            value={quantityText}
            onChange={(e) => onQuantityChange(e.target.value)}
            className={`w-full min-h-11 rounded-xl border bg-[#091510] px-3.5 py-2.5 font-mono text-sm font-bold text-white focus:outline-none focus:ring-2 transition-colors duration-150 ${
              errorMessage
                ? 'border-rose-500/80 focus:ring-rose-400'
                : 'border-[#1E3B2E] focus:ring-[#00D09C]'
            }`}
          />
        </div>

        {/* 6. Order Value, Required Margin & Estimated Entry Charges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-xl border border-[#1E3B2E] bg-[#091510] p-3.5 text-xs">
          <div>
            <p className="text-[11px] font-medium text-[#9AB8AA]">Order Value</p>
            <p className="font-mono text-sm font-bold text-white mt-0.5">
              ₹{estimate.turnover.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <p className="text-[11px] font-medium text-[#9AB8AA]">Required Margin</p>
              <DemoInfoTooltip
                label="What is Required Margin?"
                content="Virtual cash blocked to place this order: 100% of order value for Delivery (CNC), or 20% for Intraday (5x MIS) leverage."
              />
            </div>
            <p className="font-mono text-sm font-bold text-[#00D09C] mt-0.5">
              ₹{estimate.marginRequired.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <p className="text-[11px] font-medium text-[#9AB8AA]">Estimated Entry Charges</p>
              <DemoInfoTooltip
                label="What are Estimated Entry Charges?"
                content="Illustrative Indian equity costs including brokerage, STT, NSE exchange & SEBI fees, buy-side stamp duty, and 18% GST."
              />
            </div>
            <p className="font-mono text-sm font-bold text-amber-300 mt-0.5">
              ₹{estimate.totalCharges.toFixed(2)}
            </p>
          </div>
        </div>

        {errorMessage && (
          <p id="demo-form-error" role="alert" className="text-xs font-semibold text-rose-300">
            {errorMessage}
          </p>
        )}
      </div>

      {/* 7. Primary Order Placement Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onPlaceOrder}
          className={`min-h-12 flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold transition-all duration-150 motion-reduce:transition-none active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F231B] cursor-pointer ${
            isBuy
              ? 'bg-[#00D09C] hover:bg-[#22E0B0] text-[#04261C] focus-visible:ring-[#00D09C]'
              : 'bg-rose-500 hover:bg-rose-400 text-white focus-visible:ring-rose-400'
          }`}
        >
          <span>{isBuy ? 'Place Demo Buy Order' : 'Place Demo Sell Order'}</span>
        </button>

        {hasActivePosition && (
          <button
            type="button"
            onClick={onReset}
            className="min-h-12 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#244637] bg-[#0B1A14] px-4 py-3 text-xs font-bold text-[#D5E6DE] hover:border-[#00D09C] hover:text-white transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
};
