import type { Order, OrderAction, OrderProduct } from '../../../types/market';
import { calculateCharges } from '../../../utils/charges';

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
  entryCharges: number;
  exitCharges: number;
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
  openPositionCharges: number;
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

interface AllocatedLegCharges {
  entryCharges: number;
  exitCharges: number;
}

/**
 * Replays executed orders chronologically to pair each closing trade with its
 * proportional opening-leg charges (handling partial closes and intraday reversals).
 */
function buildRoundTripChargeMap(allOrders: Order[]): Map<string, AllocatedLegCharges> {
  const chrono = allOrders
    .map((order, idx) => ({ order, idx }))
    .filter(({ order }) => order.status === 'EXECUTED')
    .sort((a, b) => {
      const ta = a.order.executedAt ?? a.order.timestamp;
      const tb = b.order.executedAt ?? b.order.timestamp;
      return ta !== tb ? ta - tb : b.idx - a.idx;
    })
    .map(({ order }) => order);

  const deliveryPools = new Map<string, { openQty: number; entryCharges: number }>();
  const intradayPools = new Map<
    string,
    { openQty: number; openSide: OrderAction | null; entryCharges: number }
  >();
  const result = new Map<string, AllocatedLegCharges>();

  for (const order of chrono) {
    const qty = order.filledQuantity ?? order.quantity;
    if (!Number.isFinite(qty) || qty <= 0) continue;
    const orderCharges = order.charges ?? 0;
    const key = `${order.symbol.toUpperCase()}:${order.exchange}`;

    if (order.product === 'DELIVERY' || order.product === 'MTF') {
      const pool = deliveryPools.get(key) ?? { openQty: 0, entryCharges: 0 };
      if (order.action === 'BUY') {
        pool.openQty += qty;
        pool.entryCharges += orderCharges;
        deliveryPools.set(key, pool);
      } else {
        const matchedQty = Math.min(pool.openQty, qty);
        let allocatedEntry = matchedQty > 0 && pool.openQty > 0
          ? pool.entryCharges * (matchedQty / pool.openQty)
          : 0;
        const missingQty = qty - matchedQty;
        if (missingQty > 0) {
          const exitPx = order.executionPrice ?? order.avgPrice ?? order.price;
          const gross = order.grossRealizedPnl ?? ((order.realizedPnl ?? 0) + orderCharges);
          const derivedEntry = Math.max(0, exitPx - gross / qty);
          allocatedEntry += calculateCharges({
            product: order.product,
            action: 'BUY',
            quantity: missingQty,
            price: derivedEntry,
            exchange: order.exchange,
          }).total;
        }
        const remaining = pool.openQty - matchedQty;
        if (remaining <= 0) deliveryPools.set(key, { openQty: 0, entryCharges: 0 });
        else deliveryPools.set(key, { openQty: remaining, entryCharges: pool.entryCharges * (remaining / pool.openQty) });
        result.set(order.id, { entryCharges: r2(allocatedEntry), exitCharges: r2(orderCharges) });
      }
      continue;
    }

    // INTRADAY (MIS)
    const pool = intradayPools.get(key) ?? { openQty: 0, openSide: null, entryCharges: 0 };
    const isClosingOrder = order.realizedPnl !== undefined || order.grossRealizedPnl !== undefined;

    if (!pool.openSide || (pool.openSide === order.action && !isClosingOrder)) {
      pool.openQty += qty;
      pool.openSide = order.action;
      pool.entryCharges += orderCharges;
      intradayPools.set(key, pool);
    } else {
      const closeQty = pool.openQty > 0 ? Math.min(pool.openQty, qty) : parseClosedQuantity(order);
      const excessQty = Math.max(0, qty - closeQty);
      const exitPortion = qty > 0 ? orderCharges * (closeQty / qty) : orderCharges;
      const matchedQty = Math.min(pool.openQty, closeQty);
      let allocatedEntry = matchedQty > 0 && pool.openQty > 0
        ? pool.entryCharges * (matchedQty / pool.openQty)
        : 0;
      const missingQty = closeQty - matchedQty;
      if (missingQty > 0) {
        const entryAction: OrderAction = order.action === 'BUY' ? 'SELL' : 'BUY';
        const exitPx = order.executionPrice ?? order.avgPrice ?? order.price;
        const gross = order.grossRealizedPnl ?? ((order.realizedPnl ?? 0) + orderCharges);
        const derivedEntry = Math.max(
          0,
          entryAction === 'BUY' ? exitPx - gross / closeQty : exitPx + gross / closeQty
        );
        allocatedEntry += calculateCharges({
          product: 'INTRADAY',
          action: entryAction,
          quantity: missingQty,
          price: derivedEntry,
          exchange: order.exchange,
        }).total;
      }

      if (excessQty === 0) {
        const remaining = pool.openQty - matchedQty;
        if (remaining <= 0) intradayPools.set(key, { openQty: 0, openSide: null, entryCharges: 0 });
        else intradayPools.set(key, { openQty: remaining, openSide: pool.openSide, entryCharges: pool.entryCharges * (remaining / pool.openQty) });
      } else {
        intradayPools.set(key, {
          openQty: excessQty,
          openSide: order.action,
          entryCharges: orderCharges * (excessQty / qty),
        });
      }
      result.set(order.id, { entryCharges: r2(allocatedEntry), exitCharges: r2(exitPortion) });
    }
  }

  return result;
}

export function extractClosedTrades(scopedOrders: Order[], allOrders: Order[] = scopedOrders): ClosedTradeRecord[] {
  const chargeMap = buildRoundTripChargeMap(allOrders);
  const closed: ClosedTradeRecord[] = [];
  for (const order of scopedOrders) {
    if (order.status !== 'EXECUTED') continue;
    if (order.realizedPnl === undefined && order.grossRealizedPnl === undefined) continue;

    const executedAt = order.executedAt ?? order.timestamp;
    const quantity = parseClosedQuantity(order);
    const exitPrice = r2(order.executionPrice ?? order.avgPrice ?? order.price);
    const rawOrderCharges = r2(order.charges ?? 0);
    const grossPnl = r2(order.grossRealizedPnl ?? ((order.realizedPnl ?? 0) + rawOrderCharges));
    const allocated = chargeMap.get(order.id);
    const entryCharges = r2(allocated?.entryCharges ?? 0);
    const exitCharges = r2(allocated?.exitCharges ?? rawOrderCharges);
    const charges = r2(entryCharges + exitCharges);
    const netPnl = r2(grossPnl - charges);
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
      entryCharges,
      exitCharges,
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
