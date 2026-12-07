import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, RotateCcw, TrendingUp } from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import { formatINR } from '../../../utils/pricing';
import {
  DEMO_STARTING_CASH,
  type DemoPosition,
  type DemoPositionMetrics,
} from '../utils/paperDemoSimulation';
import { DemoInfoTooltip } from './DemoInfoTooltip';
import { PaperDemoPriceChart } from './PaperDemoPriceChart';

const QUICK_MOVES = [-5, -2, 0, 2, 5] as const;

interface PaperDemoTradeSummaryProps {
  position: DemoPosition | null;
  metrics: DemoPositionMetrics | null;
  priceShiftPct: number;
  isAuthenticated: boolean;
  onSliderInput: (nextPct: number) => void;
  onSliderCommit: (finalPct: number) => void;
  onQuickMove: (nextPct: number) => void;
  onReset: () => void;
  onEmptyCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

function formatSignedRupees(value: number): string {
  const abs = Math.abs(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (value > 0) return `+₹${abs}`;
  if (value < 0) return `−₹${abs}`;
  return `₹${abs}`;
}

export const PaperDemoTradeSummary: React.FC<PaperDemoTradeSummaryProps> = ({
  position,
  metrics,
  priceShiftPct,
  isAuthenticated,
  onSliderInput,
  onSliderCommit,
  onQuickMove,
  onReset,
  onEmptyCtaClick,
}) => {
  const [chargesOpen, setChargesOpen] = useState(false);

  if (!position || !metrics) {
    const emptyCards = [
      { label: 'Available Virtual Balance', value: formatINR(DEMO_STARTING_CASH), tone: 'text-[#00D09C]' },
      { label: 'Position Value', value: '₹0.00', tone: 'text-white' },
      { label: 'Unrealized P&L', value: '₹0.00', tone: 'text-white' },
      { label: 'Estimated Charges', value: '₹0.00', tone: 'text-amber-300' },
    ];

    return (
      <div className="w-full flex-1 flex flex-col justify-between gap-5 rounded-2xl border border-[#1E3B2E] bg-[#0A1812] p-5 sm:p-6 transition-all duration-200 motion-reduce:transition-none">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#1E3B2E]">
            <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              Your Trade Summary
            </h3>
            <span className="text-[11px] font-semibold text-[#9AB8AA]">Awaiting First Order</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {emptyCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-[#1B3529] bg-[#0E2019] p-3.5 space-y-1"
              >
                <p className="text-[11px] font-medium text-[#9AB8AA]">{card.label}</p>
                <p className={`font-mono text-base sm:text-lg font-extrabold ${card.tone}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-dashed border-[#244637] bg-[#0D1E17] p-5 text-center space-y-3">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D09C]/30 bg-[#00D09C]/10 text-[#00D09C]">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-extrabold text-white">
                Ready to place your first trade?
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed text-[#B5CCC1] max-w-md mx-auto">
                Select a stock and place a demo order to see how your profit, loss, and trading
                charges change.
              </p>
            </div>
            <ol className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-[11px] font-semibold text-[#9AB8AA]">
              <li>1. Select a stock</li>
              <li aria-hidden="true" className="text-[#2E5946]">·</li>
              <li>2. Place a demo order</li>
              <li aria-hidden="true" className="text-[#2E5946]">·</li>
              <li>3. Simulate price movements</li>
            </ol>
          </div>
        </div>

        <div className="pt-4 border-t border-[#1E3B2E] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <p className="text-xs text-[#9AB8AA]">Virtual money. No real financial risk.</p>
          <AppLink
            href="/trade"
            onClick={onEmptyCtaClick}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#00D09C] hover:text-[#3CE8B9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] rounded shrink-0"
          >
            <span>{isAuthenticated ? 'Go to Paper Trading Dashboard' : 'Start Paper Trading for Free'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    );
  }

  const grossColor =
    metrics.grossPnl > 0 ? 'text-[#00D09C]' : metrics.grossPnl < 0 ? 'text-rose-400' : 'text-white';
  const netColor =
    metrics.netPnl > 0 ? 'text-[#00D09C]' : metrics.netPnl < 0 ? 'text-rose-400' : 'text-white';
  const entry = position.entryCharges;
  const exit = metrics.exitCharges;

  return (
    <div className="w-full flex-1 flex flex-col justify-between gap-4 rounded-2xl border border-[#1E3B2E] bg-[#0A1812] p-5 sm:p-6 transition-all duration-200 motion-reduce:transition-none">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#1E3B2E]">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              Your Trade Summary
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#00D09C]/35 bg-[#00D09C]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#00D09C]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo Order Executed</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#9AB8AA] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Simulation</span>
          </button>
        </div>

        {/* Active Position Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1B3529] bg-[#0E2019] px-3.5 py-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-extrabold text-white">{position.symbol}</span>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold uppercase ${
                position.side === 'buy'
                  ? 'bg-[#00D09C]/15 text-[#00D09C]'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {position.side === 'buy' ? 'Buy' : 'Sell'}
            </span>
            <span className="text-[#B5CCC1] font-semibold">
              {position.quantity} {position.quantity === 1 ? 'Share' : 'Shares'} ·{' '}
              {position.mode === 'delivery' ? 'Delivery (CNC)' : 'Intraday (5x MIS)'}
            </span>
          </div>
          <span className="font-mono text-[#D5E6DE] font-semibold">
            ₹{position.entryPrice.toFixed(2)} → <strong className="text-white">₹{metrics.simulatedLtp.toFixed(2)}</strong>
          </span>
        </div>

        {/* Interactive Simulated Price Chart */}
        <PaperDemoPriceChart
          symbol={position.symbol}
          entryPrice={position.entryPrice}
          simulatedLtp={metrics.simulatedLtp}
          priceShiftPct={priceShiftPct}
          side={position.side}
        />

        {/* Price Movement Slider & Quick Buttons */}
        <div className="space-y-2.5 rounded-xl border border-[#1B3529] bg-[#0E2019] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="demo-price-slider" className="text-xs font-bold text-[#C5D9CF]">
              Simulate Price Movement
            </label>
            <span
              className={`rounded-lg px-2.5 py-0.5 font-mono text-xs font-extrabold ${
                priceShiftPct > 0
                  ? 'bg-[#00D09C]/15 text-[#00D09C]'
                  : priceShiftPct < 0
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-[#173026] text-[#D5E6DE]'
              }`}
            >
              {priceShiftPct > 0 ? `+${priceShiftPct.toFixed(1)}%` : `${priceShiftPct.toFixed(1)}%`}
            </span>
          </div>

          <input
            id="demo-price-slider"
            type="range"
            min={-5}
            max={5}
            step={0.5}
            value={priceShiftPct}
            aria-valuetext={`${priceShiftPct >= 0 ? '+' : ''}${priceShiftPct.toFixed(1)} percent, simulated price ₹${metrics.simulatedLtp.toFixed(2)}`}
            onChange={(e) => onSliderInput(Number(e.target.value))}
            onPointerUp={() => onSliderCommit(priceShiftPct)}
            onKeyUp={() => onSliderCommit(priceShiftPct)}
            onBlur={() => onSliderCommit(priceShiftPct)}
            className="w-full h-2 accent-[#00D09C] cursor-pointer"
          />

          <div className="flex items-center justify-between text-[10px] font-mono text-[#9AB8AA]">
            <span>-5%</span>
            <span>0%</span>
            <span>+5%</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5" role="group" aria-label="Quick price movement buttons">
            {QUICK_MOVES.map((pct) => {
              const active = priceShiftPct === pct;
              return (
                <button
                  key={pct}
                  type="button"
                  onClick={() => onQuickMove(pct)}
                  className={`min-h-8 flex-1 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] cursor-pointer ${
                    active
                      ? pct > 0
                        ? 'border-[#00D09C] bg-[#00D09C]/15 text-[#00D09C]'
                        : pct < 0
                          ? 'border-rose-400 bg-rose-500/20 text-rose-300'
                          : 'border-[#7DA392] bg-[#173026] text-white'
                      : 'border-[#1E3B2E] bg-[#091510] text-[#B5CCC1] hover:border-[#2E5946] hover:text-white'
                  }`}
                >
                  {pct > 0 ? `+${pct}%` : `${pct}%`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Prominent Gross & Net P&L Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#1B3529] bg-[#0E2019] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#9AB8AA]">Gross P&amp;L</p>
            <p className={`font-mono text-2xl font-black tracking-tight transition-colors duration-150 ${grossColor}`}>
              {formatSignedRupees(metrics.grossPnl)}
            </p>
          </div>
          <div className="rounded-xl border border-[#224637] bg-[#10261D] p-4 space-y-1">
            <div className="flex items-center gap-1">
              <p className="text-xs font-semibold text-[#B5CCC1]">Net P&amp;L After Charges</p>
              <DemoInfoTooltip
                label="How is Net P&L After Charges computed?"
                content="Gross P&L minus estimated entry and exit trading charges (brokerage, STT, exchange & SEBI fees, stamp duty, and GST)."
              />
            </div>
            <p className={`font-mono text-2xl font-black tracking-tight transition-colors duration-150 ${netColor}`}>
              {formatSignedRupees(metrics.netPnl)}
            </p>
          </div>
        </div>

        {/* Position Metrics Strip */}
        <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-[#1B3529] bg-[#0E2019] p-3 text-xs">
          <div>
            <p className="text-[11px] text-[#9AB8AA]">Position Value</p>
            <p className="font-mono font-bold text-white mt-0.5">
              ₹{metrics.positionValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#9AB8AA]">Required Margin</p>
            <p className="font-mono font-bold text-white mt-0.5">
              ₹{position.marginBlocked.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#9AB8AA]">Virtual Balance</p>
            <p className="font-mono font-bold text-[#00D09C] mt-0.5">
              ₹{metrics.availableCash.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Collapsible Trading Charge Breakdown */}
        <div className="rounded-xl border border-[#1E3B2E] bg-[#0D1E17] overflow-hidden">
          <button
            type="button"
            aria-expanded={chargesOpen}
            onClick={() => setChargesOpen((prev) => !prev)}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-bold text-[#D5E6DE] hover:bg-[#122920] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <span>Estimated Round-Trip Trading Charges</span>
              <span className="font-mono text-amber-300">
                −₹{metrics.totalRoundTripCharges.toFixed(2)}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#9AB8AA] transition-transform duration-150 motion-reduce:transition-none ${
                chargesOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {chargesOpen && (
            <div className="px-3.5 pb-3 pt-1 border-t border-[#1B3529] space-y-1.5 text-[11px] text-[#B5CCC1]">
              <div className="flex justify-between">
                <span>Brokerage (Entry + Exit)</span>
                <span className="font-mono text-white">₹{(entry.brokerage + exit.brokerage).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>STT (Securities Transaction Tax)</span>
                <span className="font-mono text-white">₹{(entry.stt + exit.stt).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Exchange &amp; SEBI Charges</span>
                <span className="font-mono text-white">₹{(entry.exchangeAndSebi + exit.exchangeAndSebi).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Stamp Duty (Buy Leg)</span>
                <span className="font-mono text-white">₹{(entry.stampDuty + exit.stampDuty).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span className="font-mono text-white">₹{(entry.gst + exit.gst).toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[#1B3529] font-bold text-amber-300">
                <span>Total Estimated Charges (Entry ₹{entry.totalCharges.toFixed(2)} + Exit ₹{exit.totalCharges.toFixed(2)})</span>
                <span className="font-mono">₹{metrics.totalRoundTripCharges.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
