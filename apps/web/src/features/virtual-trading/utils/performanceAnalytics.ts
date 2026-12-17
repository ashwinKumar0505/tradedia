import type { Order, OrderProduct } from '../../../types/market';

export type PerformanceTimeframe = '7D' | '30D' | '90D' | 'FY' | 'ALL';
export type PerformanceProductFilter = 'ALL' | OrderProduct;
export type TradeOutcome = 'WIN' | 'LOSS' | 'BREAKEVEN';

export interface ClosedTradeRecord {
  id: string;
  symbol: string;
  stockName: string;
  exchange: Order['exchange'];
  product: OrderProduct;
  side: 'LONG' | 'SHORT';
  closingAction: Order['action'];
  quantity: number;
  entryPrice: number;
  exitPrice: number;
  investedValue: number;
  grossPnl: number;
  charges: number;
  netPnl: number;
  returnPct: number;
  outcome: TradeOutcome;
  executedAt: number;
  dateKey: string;
  dateLabel: string;
  timeLabel: string;
  note?: string;
}

export interface DailyPnlPoint {
  dateKey: string;
  dateLabel: string;
  shortLabel: string;
  netPnl: number;
  grossPnl: number;
  charges: number;
  cumulativePnl: number;
  tradesCount: number;
  wins: number;
  losses: number;
}

export interface ProductBreakdownRow {
  product: OrderProduct;
  label: string;
  trades: number;
  wins: number;
  winRatePct: number;
  netPnl: number;
  charges: number;
}

export interface SymbolPerformanceRow {
  symbol: string;
  stockName: string;
  trades: number;
  wins: number;
  winRatePct: number;
  netPnl: number;
}

export interface PerformanceMetrics {
  netRealizedPnl: number;
  grossRealizedPnl: number;
  totalCharges: number;
  closedTradeCharges: number;
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  breakevenTrades: number;
  winRatePct: number;
  profitFactor: number | null;
  avgWin: number;
  avgLoss: number;
  bestTrade: ClosedTradeRecord | null;
  worstTrade: ClosedTradeRecord | null;
  profitableDays: number;
  lossDays: number;
  bestDay: DailyPnlPoint | null;
  worstDay: DailyPnlPoint | null;
  byProduct: ProductBreakdownRow[];
  bySymbol: SymbolPerformanceRow[];
}

const r2 = (n: number) => Math.round(n * 100) / 100;

export function toIstDateKey(timestampMs: number): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(timestampMs));
  const y = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const m = parts.find((p) => p.type === 'month')?.value ?? '01';
  const d = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${y}-${m}-${d}`;
}

export function formatIstShortDate(dateKey: string): string {
  const parsed = Date.parse(`${dateKey}T12:00:00+05:30`);
  if (!Number.isFinite(parsed)) return dateKey;
  return new Date(parsed).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
  });
}

function formatIstFullDate(timestampMs: number): string {
  return new Date(timestampMs).toLocaleDateString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatIstTime(timestampMs: number): string {
  return new Date(timestampMs).toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function parseClosedQuantity(order: Order): number {
  if (typeof order.note === 'string') {
    const match = order.note.match(/Squared off\s+(\d+)\s+qty/i);
    if (match) {
      const parsed = Number(match[1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  const qty = order.filledQuantity ?? order.quantity;
  return Number.isFinite(qty) && qty > 0 ? qty : 1;
}

export function extractClosedTrades(orders: Order[]): ClosedTradeRecord[] {
  const closed: ClosedTradeRecord[] = [];
  for (const order of orders) {
    if (order.status !== 'EXECUTED') continue;
    if (order.realizedPnl === undefined && order.grossRealizedPnl === undefined) continue;

    const executedAt = order.executedAt ?? order.timestamp;
    const quantity = parseClosedQuantity(order);
    const exitPrice = r2(order.executionPrice ?? order.avgPrice ?? order.price);
    const charges = r2(order.charges ?? 0);
    const grossPnl = r2(order.grossRealizedPnl ?? ((order.realizedPnl ?? 0) + charges));
    const netPnl = r2(order.realizedPnl ?? grossPnl - charges);
    const side: 'LONG' | 'SHORT' =
      order.product === 'INTRADAY' && order.action === 'BUY' ? 'SHORT' : 'LONG';
    const rawEntry =
      side === 'LONG' ? exitPrice - grossPnl / quantity : exitPrice + grossPnl / quantity;
    const entryPrice = r2(Math.max(0, rawEntry));
    const investedValue = r2(entryPrice * quantity);
    const returnPct = investedValue > 0 ? r2((netPnl / investedValue) * 100) : 0;
    const outcome: TradeOutcome = netPnl > 0 ? 'WIN' : netPnl < 0 ? 'LOSS' : 'BREAKEVEN';
    const dateKey = toIstDateKey(executedAt);

    closed.push({
      id: order.id,
      symbol: order.symbol,
      stockName: order.stockName,
      exchange: order.exchange,
      product: order.product,
      side,
      closingAction: order.action,
      quantity,
      entryPrice,
      exitPrice,
      investedValue,
      grossPnl,
      charges,
      netPnl,
      returnPct,
      outcome,
      executedAt,
      dateKey,
      dateLabel: formatIstFullDate(executedAt),
      timeLabel: formatIstTime(executedAt),
      note: order.note,
    });
  }
  return closed.sort((a, b) => b.executedAt - a.executedAt);
}

export function getTimeframeStartMs(timeframe: PerformanceTimeframe, nowMs = Date.now()): number | null {
  if (timeframe === 'ALL') return null;
  const dayMs = 24 * 60 * 60 * 1000;
  if (timeframe === '7D') return nowMs - 7 * dayMs;
  if (timeframe === '30D') return nowMs - 30 * dayMs;
  if (timeframe === '90D') return nowMs - 90 * dayMs;

  // Indian Financial Year starts April 1 (IST)
  const istKey = toIstDateKey(nowMs);
  const [yearStr, monthStr] = istKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const fyStartYear = month >= 4 ? year : year - 1;
  return Date.parse(`${fyStartYear}-04-01T00:00:00+05:30`);
}

export function filterOrdersByScope(
  orders: Order[],
  timeframe: PerformanceTimeframe,
  product: PerformanceProductFilter,
  nowMs = Date.now()
): Order[] {
  const startMs = getTimeframeStartMs(timeframe, nowMs);
  return orders.filter((o) => {
    if (o.status !== 'EXECUTED') return false;
    if (product !== 'ALL' && o.product !== product) return false;
    const ts = o.executedAt ?? o.timestamp;
    if (startMs !== null && ts < startMs) return false;
    return true;
  });
}

export function buildDailyPnlSeries(closedTrades: ClosedTradeRecord[]): DailyPnlPoint[] {
  const byDate = new Map<string, ClosedTradeRecord[]>();
  for (const trade of closedTrades) {
    const existing = byDate.get(trade.dateKey);
    if (existing) existing.push(trade);
    else byDate.set(trade.dateKey, [trade]);
  }
  const sortedKeys = Array.from(byDate.keys()).sort((a, b) => a.localeCompare(b));
  let cumulative = 0;
  return sortedKeys.map((dateKey) => {
    const dayTrades = byDate.get(dateKey) ?? [];
    const netPnl = r2(dayTrades.reduce((s, t) => s + t.netPnl, 0));
    const grossPnl = r2(dayTrades.reduce((s, t) => s + t.grossPnl, 0));
    const charges = r2(dayTrades.reduce((s, t) => s + t.charges, 0));
    cumulative = r2(cumulative + netPnl);
    return {
      dateKey,
      dateLabel: dayTrades[0]?.dateLabel ?? dateKey,
      shortLabel: formatIstShortDate(dateKey),
      netPnl,
      grossPnl,
      charges,
      cumulativePnl: cumulative,
      tradesCount: dayTrades.length,
      wins: dayTrades.filter((t) => t.outcome === 'WIN').length,
      losses: dayTrades.filter((t) => t.outcome === 'LOSS').length,
    };
  });
}
