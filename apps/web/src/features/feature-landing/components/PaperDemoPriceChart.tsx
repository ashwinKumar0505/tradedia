import React, { useId } from 'react';
import { buildSimulatedPricePath, type DemoOrderSide } from '../utils/paperDemoSimulation';

interface PaperDemoPriceChartProps {
  symbol: string;
  entryPrice: number;
  simulatedLtp: number;
  priceShiftPct: number;
  side: DemoOrderSide;
}

const VIEW_W = 560;
const VIEW_H = 188;
const PLOT_LEFT = 8;
const PLOT_RIGHT = 480;
const PLOT_TOP = 16;
const PLOT_BOTTOM = 172;
const AXIS_SCALE_PCT = 0.06;
const TICK_OFFSETS = [0.06, 0.03, 0, -0.03, -0.06] as const;

function formatAxisInr(value: number): string {
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: value >= 1000 ? 0 : 1,
    maximumFractionDigits: value >= 1000 ? 0 : 1,
  })}`;
}

function buildSmoothLinePath(coords: ReadonlyArray<{ x: number; y: number }>): string {
  if (coords.length === 0) return '';
  if (coords.length === 1) return `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const curr = coords[i];
    const next = coords[i + 1];
    const midX = ((curr.x + next.x) / 2).toFixed(1);
    d += ` C ${midX} ${curr.y.toFixed(1)}, ${midX} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }
  return d;
}

export const PaperDemoPriceChart: React.FC<PaperDemoPriceChartProps> = ({
  symbol,
  entryPrice,
  simulatedLtp,
  priceShiftPct,
  side,
}) => {
  const gradientId = useId();
  const points = buildSimulatedPricePath(entryPrice, priceShiftPct);

  // Chart colour strictly reflects stock price movement direction (not Buy/Sell P&L)
  const priceDirection =
    priceShiftPct > 0 ? 'up' : priceShiftPct < 0 ? 'down' : 'flat';

  const strokeColor =
    priceDirection === 'up'
      ? '#00D09C'
      : priceDirection === 'down'
        ? '#F43F5E'
        : '#94A3B8';

  const badgeTone =
    priceDirection === 'up'
      ? 'bg-[#00D09C]/15 text-[#00D09C] border-[#00D09C]/30'
      : priceDirection === 'down'
        ? 'bg-rose-500/15 text-rose-300 border-rose-400/30'
        : 'bg-[#173026] text-[#CBDAD3] border-[#294A3B]';

  // Fixed symmetric ±6% scale around entry price prevents Y-axis jumping while dragging slider
  const minVal = entryPrice * (1 - AXIS_SCALE_PCT);
  const maxVal = entryPrice * (1 + AXIS_SCALE_PCT);
  const span = maxVal - minVal || 1;
  const plotW = PLOT_RIGHT - PLOT_LEFT;
  const plotH = PLOT_BOTTOM - PLOT_TOP;

  const toX = (idx: number) => PLOT_LEFT + (idx / (points.length - 1)) * plotW;
  const toY = (price: number) => PLOT_TOP + (1 - (price - minVal) / span) * plotH;

  const coords = points.map((price, idx) => ({ x: toX(idx), y: toY(price) }));
  const linePath = buildSmoothLinePath(coords);
  const last = coords[coords.length - 1];
  const areaPath = `${linePath} L ${last.x.toFixed(1)} ${PLOT_BOTTOM.toFixed(1)} L ${coords[0].x.toFixed(1)} ${PLOT_BOTTOM.toFixed(1)} Z`;
  const entryY = toY(entryPrice);

  // Place Entry tag below the dashed line when price rises (above when price drops) to avoid overlap
  const entryTagY = priceShiftPct >= 0 ? entryY + 14 : entryY - 7;
  const pctFormatted =
    priceShiftPct > 0
      ? `+${priceShiftPct.toFixed(1)}%`
      : priceShiftPct < 0
        ? `−${Math.abs(priceShiftPct).toFixed(1)}%`
        : '0.0%';

  const pnlImpact =
    priceShiftPct === 0
      ? 'flat'
      : (side === 'buy' ? priceShiftPct > 0 : priceShiftPct < 0)
        ? 'favourable'
        : 'unfavourable';

  return (
    <div className="rounded-xl border border-[#1E3B2E] bg-[#07130E] p-3.5 sm:p-4 space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <p className="text-[11px] font-semibold text-[#9AB8AA]">
            Simulated Price · <span className="text-[#D5E6DE]">{symbol}</span>
          </p>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-2xl font-black tracking-tight text-white">
              ₹{simulatedLtp.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-extrabold transition-colors duration-150 motion-reduce:transition-none ${badgeTone}`}
            >
              {pctFormatted}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-1">
          <span className="rounded-md bg-[#11261D] border border-[#1E3B2E] px-2 py-0.5 text-[10px] font-semibold text-[#A7C4B6]">
            Illustrative · Not Live NSE Data
          </span>
          <span className="text-[11px] text-[#9AB8AA] font-mono">
            Entry ₹{entryPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        role="img"
        aria-label={`Illustrative simulated price chart for ${symbol}. Entry price ₹${entryPrice.toFixed(2)}, current simulated price ₹${simulatedLtp.toFixed(2)} (${pctFormatted}, ${pnlImpact} for a ${side} position). Not live or historical NSE data.`}
        className="block w-full h-40 sm:h-44 select-none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
            <stop offset="85%" stopColor={strokeColor} stopOpacity="0.04" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle horizontal gridlines + stable right-side INR price axis */}
        {TICK_OFFSETS.map((offset) => {
          const tickPrice = entryPrice * (1 + offset);
          const y = toY(tickPrice);
          const isEntry = offset === 0;
          return (
            <g key={offset}>
              <line
                x1={PLOT_LEFT}
                y1={y}
                x2={PLOT_RIGHT}
                y2={y}
                stroke={isEntry ? '#5F8474' : '#1B3529'}
                strokeWidth={isEntry ? '1.25' : '1'}
                strokeDasharray={isEntry ? '4 4' : undefined}
              />
              <text
                x={VIEW_W - 4}
                y={y + 3.5}
                textAnchor="end"
                fill={isEntry ? '#CBE0D6' : '#85A697'}
                fontSize="10.5"
                fontWeight={isEntry ? '700' : '500'}
                fontFamily="JetBrains Mono, ui-monospace, monospace"
              >
                {formatAxisInr(tickPrice)}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path
          d={areaPath}
          fill={`url(#${gradientId})`}
          className="transition-all duration-200 motion-reduce:transition-none"
        />

        {/* Smooth price line */}
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-200 motion-reduce:transition-none"
        />

        {/* Entry price pill label positioned to avoid overlapping curve */}
        <text
          x={PLOT_LEFT + 2}
          y={entryTagY}
          fill="#A7C4B6"
          fontSize="10.5"
          fontWeight="600"
        >
          Entry ₹{entryPrice.toFixed(2)}
        </text>

        {/* Entry start anchor */}
        <circle cx={coords[0].x} cy={entryY} r="3" fill="#7DA392" />

        {/* Current price endpoint with subtle outer ring */}
        <circle
          cx={last.x}
          cy={last.y}
          r="9"
          fill={strokeColor}
          fillOpacity="0.22"
          className="transition-all duration-200 motion-reduce:transition-none"
        />
        <circle
          cx={last.x}
          cy={last.y}
          r="4.5"
          fill={strokeColor}
          stroke="#07130E"
          strokeWidth="2"
          className="transition-all duration-200 motion-reduce:transition-none"
        />
      </svg>
    </div>
  );
};
