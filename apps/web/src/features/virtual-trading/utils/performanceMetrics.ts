import type { Order, OrderProduct } from '../../../types/market';
import type {
  ClosedTradeRecord,
  DailyPnlPoint,
  PerformanceMetrics,
  ProductBreakdownRow,
  SymbolPerformanceRow,
} from './performanceAnalytics';

const r2 = (n: number) => Math.round(n * 100) / 100;

const PRODUCT_META: Record<OrderProduct, string> = {
  INTRADAY: 'Intraday (MIS 5x)',
  DELIVERY: 'Delivery (CNC)',
  MTF: 'MTF 5x',
};

export function formatProductBadge(product: OrderProduct): string {
  return PRODUCT_META[product] ?? product;
}

export function computePerformanceMetrics(
  closedTrades: ClosedTradeRecord[],
  dailySeries: DailyPnlPoint[],
  scopedExecutedOrders: Order[]
): PerformanceMetrics {
  const totalTrades = closedTrades.length;
  const wins = closedTrades.filter((t) => t.outcome === 'WIN');
  const losses = closedTrades.filter((t) => t.outcome === 'LOSS');
  const breakevens = closedTrades.filter((t) => t.outcome === 'BREAKEVEN');

  const grossRealizedPnl = r2(closedTrades.reduce((s, t) => s + t.grossPnl, 0));
  const netRealizedPnl = r2(closedTrades.reduce((s, t) => s + t.netPnl, 0));
  const closedTradeCharges = r2(closedTrades.reduce((s, t) => s + t.charges, 0));
  const rawScopedCharges = r2(scopedExecutedOrders.reduce((s, o) => s + (o.charges ?? 0), 0));
  const openPositionCharges = r2(Math.max(0, rawScopedCharges - closedTradeCharges));
  const totalCharges = r2(Math.max(closedTradeCharges, rawScopedCharges));

  const winSum = wins.reduce((s, t) => s + t.netPnl, 0);
  const lossAbsSum = losses.reduce((s, t) => s + Math.abs(t.netPnl), 0);
  const winRatePct = totalTrades > 0 ? r2((wins.length / totalTrades) * 100) : 0;
  const profitFactor = lossAbsSum > 0 ? r2(winSum / lossAbsSum) : null;
  const avgWin = wins.length > 0 ? r2(winSum / wins.length) : 0;
  const avgLoss = losses.length > 0 ? r2(-lossAbsSum / losses.length) : 0;

  let bestTrade: ClosedTradeRecord | null = null;
  let worstTrade: ClosedTradeRecord | null = null;
  for (const t of closedTrades) {
    if (!bestTrade || t.netPnl > bestTrade.netPnl) bestTrade = t;
    if (!worstTrade || t.netPnl < worstTrade.netPnl) worstTrade = t;
  }

  let bestDay: DailyPnlPoint | null = null;
  let worstDay: DailyPnlPoint | null = null;
  for (const d of dailySeries) {
    if (!bestDay || d.netPnl > bestDay.netPnl) bestDay = d;
    if (!worstDay || d.netPnl < worstDay.netPnl) worstDay = d;
  }

  const profitableDays = dailySeries.filter((d) => d.netPnl > 0).length;
  const lossDays = dailySeries.filter((d) => d.netPnl < 0).length;

  const products: OrderProduct[] = ['INTRADAY', 'DELIVERY', 'MTF'];
  const byProduct: ProductBreakdownRow[] = products
    .map((product) => {
      const list = closedTrades.filter((t) => t.product === product);
      const pWins = list.filter((t) => t.outcome === 'WIN').length;
      return {
        product,
        label: PRODUCT_META[product],
        trades: list.length,
        wins: pWins,
        winRatePct: list.length > 0 ? r2((pWins / list.length) * 100) : 0,
        netPnl: r2(list.reduce((s, t) => s + t.netPnl, 0)),
        charges: r2(list.reduce((s, t) => s + t.charges, 0)),
      };
    })
    .filter((row) => row.trades > 0);

  const symbolMap = new Map<string, { stockName: string; trades: ClosedTradeRecord[] }>();
  for (const t of closedTrades) {
    const existing = symbolMap.get(t.symbol);
    if (existing) existing.trades.push(t);
    else symbolMap.set(t.symbol, { stockName: t.stockName, trades: [t] });
  }
  const bySymbol: SymbolPerformanceRow[] = Array.from(symbolMap.entries())
    .map(([symbol, entry]) => {
      const sWins = entry.trades.filter((t) => t.outcome === 'WIN').length;
      return {
        symbol,
        stockName: entry.stockName,
        trades: entry.trades.length,
        wins: sWins,
        winRatePct: entry.trades.length > 0 ? r2((sWins / entry.trades.length) * 100) : 0,
        netPnl: r2(entry.trades.reduce((s, t) => s + t.netPnl, 0)),
      };
    })
    .sort((a, b) => b.netPnl - a.netPnl);

  return {
    netRealizedPnl,
    grossRealizedPnl,
    totalCharges,
    closedTradeCharges,
    openPositionCharges,
    totalTrades,
    winningTrades: wins.length,
    losingTrades: losses.length,
    breakevenTrades: breakevens.length,
    winRatePct,
    profitFactor,
    avgWin,
    avgLoss,
    bestTrade,
    worstTrade,
    profitableDays,
    lossDays,
    bestDay,
    worstDay,
    byProduct,
    bySymbol,
  };
}

function escapeCsvCell(value: string | number): string {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? String(value) : '0';
  }
  const raw = String(value);
  const isPlainNumber = /^-?\d+(?:\.\d+)?$/.test(raw);
  const safe = !isPlainNumber && /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function buildClosedTradesCsv(closedTrades: ClosedTradeRecord[]): string {
  const header = [
    'Date (IST)',
    'Time (IST)',
    'Symbol',
    'Company',
    'Exchange',
    'Product',
    'Position',
    'Qty',
    'Avg Entry (INR)',
    'Exit Price (INR)',
    'Gross P&L (INR)',
    'Entry Charges (INR)',
    'Exit Charges (INR)',
    'Total Charges (INR)',
    'Net P&L (INR)',
    'Return (%)',
  ];
  const rows = closedTrades.map((t) => [
    t.dateKey,
    t.timeLabel,
    t.symbol,
    t.stockName,
    t.exchange,
    t.product,
    t.side,
    t.quantity,
    t.entryPrice.toFixed(2),
    t.exitPrice.toFixed(2),
    t.grossPnl.toFixed(2),
    t.entryCharges.toFixed(2),
    t.exitCharges.toFixed(2),
    t.charges.toFixed(2),
    t.netPnl.toFixed(2),
    t.returnPct.toFixed(2),
  ]);
  return [header, ...rows].map((row) => row.map(escapeCsvCell).join(',')).join('\n');
}
