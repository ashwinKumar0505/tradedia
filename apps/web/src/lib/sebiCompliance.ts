/**
 * SEBI-Registered Advisory Mode Feature Flag (Frontend-Only)
 *
 * Default: `false` (Non-SEBI Registered educational & technical-analysis mode).
 *
 * When `false`:
 * - Hides advisory trade levels (Recommended Entry, Target, Stop-Loss, Reward:Risk)
 *   across Swing Screener, Intraday Screener, Stock Analysis, PriceChart, and Drawers.
 * - Hides Intraday signal status/outcome tracking (Open/Closed/Target Hit/Stop-Loss Hit/P&L)
 *   and defaults Intraday view to ALL matching setups.
 * - Replaces advisory BUY/WAIT/AVOID summary strings and stop-loss invalidation lines
 *   with neutral technical-only phrasing.
 * - Retains all objective technical-analysis data (LTP, VWAP, AI Confidence Score,
 *   Swing Confirmed/Watchlist setup status, Patterns, Indicators, Support/Resistance,
 *   Financials, and Historical Backtests).
 *
 * Once SEBI registration is obtained, set `VITE_SEBI_REGISTERED_MODE=true` in the web
 * environment and rebuild to re-enable advisory trade levels and intraday lifecycle UI.
 */

let testOverride: boolean | null = null;

function readEnvFlag(): boolean {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env;
  const raw = metaEnv?.VITE_SEBI_REGISTERED_MODE;
  if (typeof raw !== 'string') return false;
  const normalized = raw.trim().toLowerCase();
  return normalized === 'true' || normalized === '1';
}

export function isSebiRegisteredMode(): boolean {
  if (testOverride !== null) return testOverride;
  return readEnvFlag();
}

export function __setSebiRegisteredModeForTests(value: boolean | null): void {
  testOverride = value;
}

const ADVISORY_PRICE_LINE_RE =
  /\b(stop[- ]?loss|target\s*(price|1|2)|recommended\s+entry|entry\s+zone|invalidation\s+if\s+daily\s+close\s+drops\s+below|reference\s+stop|reference\s+target)\b/i;

/**
 * Filters out advisory price-level lines (e.g. stop-loss invalidation prices)
 * from backend-generated technical note arrays when running in non-SEBI mode.
 */
export function filterComplianceNotes(notes: unknown): string[] {
  if (!Array.isArray(notes)) return [];
  const items = notes.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
  if (isSebiRegisteredMode()) return items;
  return items.filter((line) => !ADVISORY_PRICE_LINE_RE.test(line));
}

/**
 * Builds a neutral, non-advisory technical overview summary when SEBI mode is off.
 */
export function formatTechnicalOverviewSummary(outlookLabel: string, aiConfidenceScore: number): string {
  const score = Math.round(Number(aiConfidenceScore) || 0);
  return `Rule-based technical study: ${outlookLabel} trend alignment with an AI Confidence Score of ${score}/100 based on moving averages, momentum indicators, and chart structure.`;
}
