import React from 'react';
import type { PnlChartMode } from './DailyPnlChart';

export interface ChartBarDatum {
  key: string;
  label: string;
  title: string;
  subtitle: string;
  netPnl: number;
  grossPnl: number;
  charges: number;
  dateKey: string;
}

interface DailyPnlSvgProps {
  bars: ChartBarDatum[];
  mode: PnlChartMode;
  hoverIdx: number | null;
  selectedDateKey: string | null;
  onHoverChange: (index: number | null) => void;
  onSelectDateKey: (dateKey: string | null) => void;
}

function formatCompactINR(val: number): string {
  const abs = Math.abs(val);
  const sign = val > 0 ? '+' : val < 0 ? '-' : '';
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1)}L`;
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}K`;
  return `${sign}₹${Math.round(abs)}`;
}

export const DailyPnlSvg: React.FC<DailyPnlSvgProps> = ({
  bars,
  mode,
  hoverIdx,
  selectedDateKey,
  onHoverChange,
  onSelectDateKey,
}) => {
  const width = 880;
  const height = 270;
  const pad = { top: 20, right: 16, bottom: 34, left: 68 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const values = bars.map((b) => b.netPnl);
  const maxVal = Math.max(0, ...values);
  const minVal = Math.min(0, ...values);
  const rawSpan = maxVal - minVal;
  const paddingSpan = rawSpan > 0 ? rawSpan * 0.14 : 100;
  const yMax = maxVal + (maxVal > 0 ? paddingSpan : rawSpan === 0 ? 100 : paddingSpan * 0.3);
  const yMin = minVal - (minVal < 0 ? paddingSpan : rawSpan === 0 ? 100 : paddingSpan * 0.3);
  const ySpan = Math.max(yMax - yMin, 1);

  const yFor = (v: number) => pad.top + ((yMax - v) / ySpan) * plotH;
  const zeroY = yFor(0);
  const stepX = plotW / Math.max(bars.length, 1);
  const barWidth = Math.max(8, Math.min(44, stepX * 0.62));
  const xCenter = (i: number) =>
    bars.length === 1 ? pad.left + plotW / 2 : pad.left + stepX * i + stepX / 2;

  const yTicks = [yMax, yMax > 0 && yMin < 0 ? 0 : (yMax + yMin) / 2, yMin];
  const labelStride = Math.max(1, Math.ceil(bars.length / 8));
  const cumulativeLine =
    mode === 'cumulative' && bars.length > 0
      ? bars
          .map((b, i) => `${i === 0 ? 'M' : 'L'}${xCenter(i).toFixed(1)},${yFor(b.netPnl).toFixed(1)}`)
          .join(' ')
      : '';
  const latestCum = bars.length > 0 ? bars[bars.length - 1].netPnl : 0;
  const cumStroke = latestCum >= 0 ? '#00B386' : '#EB5B5B';

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[460px] h-auto select-none"
        role="img"
        aria-label="Realized profit and loss performance chart"
        onMouseLeave={() => onHoverChange(null)}
      >
        {yTicks.map((tick, idx) => {
          const y = yFor(tick);
          const isZero = Math.abs(tick) < 0.01;
          return (
            <g key={idx}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="currentColor"
                className={isZero ? 'text-gray-300 dark:text-gray-600' : 'text-gray-100 dark:text-[#252A36]'}
                strokeWidth={isZero ? 1.4 : 1}
                strokeDasharray={isZero ? undefined : '3 4'}
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                className="fill-gray-400 dark:fill-gray-500 font-mono"
              >
                {formatCompactINR(tick)}
              </text>
            </g>
          );
        })}

        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={zeroY}
          y2={zeroY}
          stroke="currentColor"
          className="text-gray-300 dark:text-gray-600"
          strokeWidth="1.4"
        />

        {mode !== 'cumulative' &&
          bars.map((bar, i) => {
            const cx = xCenter(i);
            const valY = yFor(bar.netPnl);
            const isPos = bar.netPnl >= 0;
            const barY = isPos ? valY : zeroY;
            const barH = Math.max(3, Math.abs(valY - zeroY));
            const isSelected = mode === 'daily' && selectedDateKey === bar.dateKey;
            const isHovered = hoverIdx === i;
            return (
              <g
                key={bar.key}
                className="cursor-pointer"
                onMouseEnter={() => onHoverChange(i)}
                onClick={() => {
                  if (mode === 'daily') {
                    onSelectDateKey(selectedDateKey === bar.dateKey ? null : bar.dateKey);
                  }
                }}
              >
                <rect x={cx - stepX / 2} y={pad.top} width={stepX} height={plotH} fill="transparent" />
                <rect
                  x={cx - barWidth / 2}
                  y={barY}
                  width={barWidth}
                  height={barH}
                  rx={4}
                  fill={isPos ? '#00B386' : '#EB5B5B'}
                  opacity={isSelected || isHovered || hoverIdx === null ? 0.95 : 0.45}
                  stroke={isSelected ? '#10B981' : 'none'}
                  strokeWidth={isSelected ? 2 : 0}
                />
                {(i % labelStride === 0 || i === bars.length - 1) && (
                  <text
                    x={cx}
                    y={height - 10}
                    textAnchor="middle"
                    fontSize="10.5"
                    className="fill-gray-500 dark:fill-gray-400 font-mono"
                  >
                    {bar.label}
                  </text>
                )}
              </g>
            );
          })}

        {mode === 'cumulative' && bars.length > 0 && (
          <>
            <path
              d={cumulativeLine}
              fill="none"
              stroke={cumStroke}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {bars.map((bar, i) => {
              const cx = xCenter(i);
              const cy = yFor(bar.netPnl);
              const isPos = bar.netPnl >= 0;
              return (
                <g key={bar.key} onMouseEnter={() => onHoverChange(i)} className="cursor-pointer">
                  <rect x={cx - stepX / 2} y={pad.top} width={stepX} height={plotH} fill="transparent" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={hoverIdx === i ? 5.5 : 3.8}
                    fill={isPos ? '#00B386' : '#EB5B5B'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  {(i % labelStride === 0 || i === bars.length - 1) && (
                    <text
                      x={cx}
                      y={height - 10}
                      textAnchor="middle"
                      fontSize="10.5"
                      className="fill-gray-500 dark:fill-gray-400 font-mono"
                    >
                      {bar.label}
                    </text>
                  )}
                </g>
              );
            })}
          </>
        )}
      </svg>
    </div>
  );
};
