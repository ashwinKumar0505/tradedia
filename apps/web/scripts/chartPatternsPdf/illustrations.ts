/**
 * Original, programmatically drawn SVG illustrations for the Tradedia Chart Patterns Cheat Sheet.
 * Every shape below is drawn from simple coordinates written for Tradedia; no third-party artwork is used.
 */

export type Point = readonly [number, number];

export interface GuideLine {
  from: Point;
  to: Point;
  label?: string;
  labelAt?: Point;
  tone?: 'level' | 'bull' | 'bear';
}

export interface PatternSpec {
  id: string;
  title: string;
  /** Price path in a 240 x 130 box, y grows downwards. */
  path: readonly Point[];
  lines: readonly GuideLine[];
  /** Flip vertically to produce the mirrored bullish/bearish twin. */
  mirror?: boolean;
  /** Direction of the final (breakout / breakdown) leg, after mirroring. */
  direction: 'up' | 'down';
  alt: string;
}

const GREEN = '#00B386';
const RED = '#E5533D';
const INK = '#15241D';
const MUTED = '#5B7066';
const PANEL = '#F3F8F5';
const GRID = '#DCE8E1';

/** The pattern drawings are authored in a 240 x 130 box and squashed vertically so they stay legible when two fit per row. */
const Y_SCALE = 0.78;
const PATTERN_HEIGHT = Math.round(130 * Y_SCALE);

const TONE_COLOR = { level: MUTED, bull: GREEN, bear: RED } as const;

function flip(point: Point, mirror: boolean | undefined): Point {
  return [point[0], (mirror ? 130 - point[1] : point[1]) * Y_SCALE];
}

function fmt(point: Point): string {
  return `${point[0].toFixed(1)},${point[1].toFixed(1)}`;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function gridLines(width: number, height: number): string {
  const rows = [0.25, 0.5, 0.75].map((r) => `<line x1="0" y1="${height * r}" x2="${width}" y2="${height * r}" stroke="${GRID}" stroke-width="0.6"/>`);
  return rows.join('');
}

/** Line-chart style illustration for a classic chart pattern. */
export function patternSvg(spec: PatternSpec): string {
  const path = spec.path.map((p) => flip(p, spec.mirror));
  const last = path[path.length - 1];
  const prev = path[path.length - 2];
  const trunk = path.slice(0, -1).map(fmt).join(' ');
  const breakoutColor = spec.direction === 'up' ? GREEN : RED;
  const lines = spec.lines
    .map((line) => {
      const a = flip(line.from, spec.mirror);
      const b = flip(line.to, spec.mirror);
      const color = TONE_COLOR[line.tone ?? 'level'];
      const stroke = `<line x1="${a[0]}" y1="${a[1].toFixed(1)}" x2="${b[0]}" y2="${b[1].toFixed(1)}" stroke="${color}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
      if (!line.label) return stroke;
      const at = flip(line.labelAt ?? b, spec.mirror);
      return `${stroke}<text x="${at[0]}" y="${at[1].toFixed(1)}" font-size="9" font-weight="700" fill="${color}" text-anchor="end">${escapeXml(line.label)}</text>`;
    })
    .join('');
  const markerId = `arrow-${spec.id}`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 ${PATTERN_HEIGHT}" role="img" aria-label="${escapeXml(spec.alt)}">`,
    `<title>${escapeXml(spec.alt)}</title>`,
    `<defs><marker id="${markerId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${breakoutColor}"/></marker></defs>`,
    `<rect width="240" height="${PATTERN_HEIGHT}" rx="8" fill="${PANEL}"/>`,
    gridLines(240, PATTERN_HEIGHT),
    lines,
    `<polyline points="${trunk} ${fmt(prev)}" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>`,
    `<line x1="${prev[0]}" y1="${prev[1].toFixed(1)}" x2="${last[0]}" y2="${last[1].toFixed(1)}" stroke="${breakoutColor}" stroke-width="2.6" stroke-linecap="round" marker-end="url(#${markerId})"/>`,
    `</svg>`,
  ].join('');
}

/** One OHLC candle on a 0-100 price scale (higher number = higher price). */
export type Candle = readonly [open: number, high: number, low: number, close: number];

export interface CandleSpec {
  id: string;
  /** Candles that form the pattern are highlighted; the rest only provide trend context. */
  candles: readonly Candle[];
  highlightFrom: number;
  alt: string;
}

function priceY(price: number): number {
  return 8 + (100 - price) * 0.94;
}

export function candleSvg(spec: CandleSpec): string {
  const step = 26;
  const width = spec.candles.length * step + 10;
  const highlightX = 5 + spec.highlightFrom * step - 3;
  const shapes = spec.candles
    .map(([open, high, low, close], index) => {
      const x = 5 + index * step + 4;
      const center = x + 7;
      const color = close >= open ? GREEN : RED;
      const top = priceY(Math.max(open, close));
      const bodyHeight = Math.max(2.2, Math.abs(priceY(open) - priceY(close)));
      return [
        `<line x1="${center}" y1="${priceY(high).toFixed(1)}" x2="${center}" y2="${priceY(low).toFixed(1)}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/>`,
        `<rect x="${x}" y="${top.toFixed(1)}" width="14" height="${bodyHeight.toFixed(1)}" rx="1.4" fill="${color}"/>`,
      ].join('');
    })
    .join('');
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 110" role="img" aria-label="${escapeXml(spec.alt)}">`,
    `<title>${escapeXml(spec.alt)}</title>`,
    `<rect width="${width}" height="110" rx="8" fill="${PANEL}"/>`,
    gridLines(width, 110),
    `<rect x="${highlightX}" y="3" width="${width - highlightX - 2}" height="104" rx="6" fill="${GREEN}" fill-opacity="0.09" stroke="${GREEN}" stroke-opacity="0.35" stroke-dasharray="3 3"/>`,
    shapes,
    `</svg>`,
  ].join('');
}

/** Labelled anatomy diagram for the cover/intro page. */
export function anatomySvg(): string {
  const candle = (x: number, bull: boolean, label: string) => {
    const color = bull ? GREEN : RED;
    const open = bull ? 78 : 40;
    const close = bull ? 40 : 78;
    return [
      `<line x1="${x}" y1="18" x2="${x}" y2="102" stroke="${color}" stroke-width="3"/>`,
      `<rect x="${x - 14}" y="${Math.min(open, close)}" width="28" height="${Math.abs(open - close)}" rx="2" fill="${color}"/>`,
      `<text x="${x}" y="122" font-size="8.5" font-weight="700" fill="${INK}" text-anchor="middle">${label}</text>`,
    ].join('');
  };
  const note = (y: number, text: string, targetX: number, targetY: number) =>
    `<line x1="${targetX}" y1="${targetY}" x2="132" y2="${y - 3}" stroke="${MUTED}" stroke-width="0.8"/><text x="136" y="${y}" font-size="8" fill="${INK}" font-weight="600">${text}</text>`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 130" role="img" aria-label="Anatomy of a bullish and a bearish candlestick showing open, high, low, close, real body and wicks">`,
    `<title>Anatomy of a bullish and a bearish candlestick showing open, high, low, close, real body and wicks</title>`,
    `<rect width="250" height="130" rx="8" fill="${PANEL}"/>`,
    candle(34, true, 'Bullish'),
    candle(92, false, 'Bearish'),
    note(20, 'High: top of upper wick', 34, 18),
    note(46, 'Bull close · Bear open', 48, 40),
    note(70, 'Real body: open to close', 48, 60),
    note(92, 'Bull open · Bear close', 48, 78),
    note(112, 'Low: bottom of lower wick', 34, 102),
    `</svg>`,
  ].join('');
}

/** Support and resistance illustration with a breakout and a retest. */
export function supportResistanceSvg(): string {
  const path: Point[] = [[8, 100], [30, 70], [50, 92], [75, 40], [95, 78], [120, 40], [140, 74], [165, 40], [190, 20], [205, 38], [220, 14]];
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 130" role="img" aria-label="Price rejecting a resistance level three times, breaking above it, retesting it as support and continuing higher">`,
    `<title>Price rejecting a resistance level three times, breaking above it, retesting it as support and continuing higher</title>`,
    `<rect width="240" height="130" rx="8" fill="${PANEL}"/>`,
    gridLines(240, 130),
    `<line x1="60" y1="40" x2="232" y2="40" stroke="${RED}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
    `<text x="62" y="35" font-size="7.5" font-weight="700" fill="${RED}">Resistance</text>`,
    `<line x1="8" y1="92" x2="100" y2="92" stroke="${GREEN}" stroke-width="1.2" stroke-dasharray="4 3"/>`,
    `<text x="10" y="106" font-size="7.5" font-weight="700" fill="${GREEN}">Support</text>`,
    `<polyline points="${path.map(fmt).join(' ')}" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>`,
    `<text x="205" y="54" font-size="8.5" font-weight="700" fill="${GREEN}" text-anchor="middle">Retest</text>`,
    `</svg>`,
  ].join('');
}
