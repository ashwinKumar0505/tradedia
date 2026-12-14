import type { Exchange, Holding, IntradayPosition, Order, OrderAction, OrderProduct, Stock } from '../types/market';
import { calculateCharges, type ChargeBreakdown } from './charges';

export interface HoldingChargesDetail {
  key: string;
  symbol: string;
  stockName: string;
  exchange: Exchange;
  quantity: number;
  averagePrice: number;
  investedOrMargin: number;
  currentPrice: number | null;
  grossReturn: number | null;
  entryCharges: number;
  netReturnAfterCharges: number | null;
  entryBreakdown: ChargeBreakdown;
  orderCount: number;
  estimatedExitCharges: number | null;
  exitBreakdown: ChargeBreakdown | null;
  isEstimatedEntry: boolean;
  isMtf: boolean;
  side: OrderAction;
}

export interface TabChargesSummary {
  grossReturns: number | null;
  entryCharges: number;
  netReturnsAfterCharges: number | null;
  entryBreakdown: ChargeBreakdown;
  estimatedExitCharges: number | null;
  exitBreakdown: ChargeBreakdown | null;
  netReturnsIfExited: number | null;
  items: HoldingChargesDetail[];
  byKey: Record<string, HoldingChargesDetail>;
}

const r2 = (n: number) => Math.round(n * 100) / 100;
const KEYS: ReadonlyArray<keyof ChargeBreakdown> = [
  'brokerage', 'stt', 'exchangeTxn', 'sebi', 'ipft', 'stampDuty', 'gst', 'dp', 'total',
];

export const emptyChargeBreakdown = (): ChargeBreakdown => ({
  brokerage: 0, stt: 0, exchangeTxn: 0, sebi: 0, ipft: 0, stampDuty: 0, gst: 0, dp: 0, total: 0,
});

const mapBreakdown = (fn: (k: keyof ChargeBreakdown) => number): ChargeBreakdown => {
  const out = emptyChargeBreakdown();
  for (const k of KEYS) out[k] = fn(k);
  return out;
};

const addBreakdown = (a: ChargeBreakdown, b: ChargeBreakdown, totalOverride?: number): ChargeBreakdown =>
  mapBreakdown((k) => a[k] + (k === 'total' && totalOverride !== undefined ? totalOverride : b[k]));
const scaleBreakdown = (b: ChargeBreakdown, ratio: number): ChargeBreakdown => mapBreakdown((k) => b[k] * ratio);
const roundBreakdown = (b: ChargeBreakdown): ChargeBreakdown => mapBreakdown((k) => r2(b[k]));

function sortExecutedChronological(orders: Order[]): Order[] {
  return orders
    .map((order, idx) => ({ order, idx }))
    .filter(({ order }) => order.status === 'EXECUTED')
    .sort((a, b) => {
      const ta = a.order.executedAt ?? a.order.timestamp;
      const tb = b.order.executedAt ?? b.order.timestamp;
      return ta !== tb ? ta - tb : b.idx - a.idx;
    })
    .map(({ order }) => order);
}

function findQuotePrice(stocks: Stock[], symbol: string, exchange: Exchange): number | null {
  const upper = symbol.toUpperCase();
  const price = stocks.find((s) => s.symbol.toUpperCase() === upper && s.exchange === exchange)?.price;
  return price !== undefined && Number.isFinite(price) && price > 0 ? price : null;
}

export const holdingChargeKey = (symbol: string, exchange: Exchange): string => `${symbol.toUpperCase()}:${exchange}`;

function resetLot() {
  return { openQty: 0, breakdown: emptyChargeBreakdown(), orderCount: 0 };
}

function computeDeliveryEntryCharges(holding: Holding, chronoOrders: Order[]) {
  const upper = holding.symbol.toUpperCase();
  const relevant = chronoOrders.filter(
    (o) => o.symbol.toUpperCase() === upper && o.exchange === holding.exchange && (o.product === 'DELIVERY' || o.product === 'MTF')
  );
  let { openQty, breakdown, orderCount } = resetLot();
  for (const order of relevant) {
    const qty = order.filledQuantity ?? order.quantity;
    if (qty <= 0) continue;
    const price = order.executionPrice ?? order.avgPrice ?? order.price;
    if (order.action === 'BUY') {
      const calc = calculateCharges({ product: order.product, action: 'BUY', quantity: qty, price, exchange: order.exchange });
      breakdown = addBreakdown(breakdown, calc, order.charges ?? calc.total);
      openQty += qty;
      orderCount += 1;
    } else if (openQty > 0) {
      const remaining = openQty - Math.min(openQty, qty);
      if (remaining <= 0) ({ openQty, breakdown, orderCount } = resetLot());
      else { breakdown = scaleBreakdown(breakdown, remaining / openQty); openQty = remaining; }
    }
  }
  const fallbackProduct: OrderProduct = (holding.mtfLoanAmount ?? 0) > 0 ? 'MTF' : 'DELIVERY';
  let isEstimatedEntry = false;
  if (openQty <= 0) {
    breakdown = calculateCharges({ product: fallbackProduct, action: 'BUY', quantity: holding.quantity, price: holding.averagePrice, exchange: holding.exchange });
    isEstimatedEntry = true;
  } else if (openQty !== holding.quantity) {
    breakdown = openQty > holding.quantity
      ? scaleBreakdown(breakdown, holding.quantity / openQty)
      : addBreakdown(breakdown, calculateCharges({ product: fallbackProduct, action: 'BUY', quantity: holding.quantity - openQty, price: holding.averagePrice, exchange: holding.exchange }));
    isEstimatedEntry = true;
  }
  return { entryBreakdown: roundBreakdown(breakdown), orderCount, isEstimatedEntry };
}

function computeIntradayEntryCharges(position: IntradayPosition, chronoOrders: Order[]) {
  const upper = position.symbol.toUpperCase();
  const relevant = chronoOrders.filter(
    (o) => o.symbol.toUpperCase() === upper && o.exchange === position.exchange && o.product === 'INTRADAY'
  );
  let { openQty, breakdown, orderCount } = resetLot();
  let openSide: OrderAction | null = null;
  for (const order of relevant) {
    const qty = order.filledQuantity ?? order.quantity;
    if (qty <= 0) continue;
    const price = order.executionPrice ?? order.avgPrice ?? order.price;
    const calc = calculateCharges({ product: 'INTRADAY', action: order.action, quantity: qty, price, exchange: order.exchange });
    const actualTotal = order.charges ?? calc.total;
    if (!openSide || openSide === order.action) {
      breakdown = addBreakdown(breakdown, calc, actualTotal);
      openQty += qty;
      openSide = order.action;
      orderCount += 1;
    } else {
      const closeQty = Math.min(openQty, qty);
      const excessQty = qty - closeQty;
      if (excessQty === 0) {
        const remaining = openQty - closeQty;
        if (remaining <= 0) { ({ openQty, breakdown, orderCount } = resetLot()); openSide = null; }
        else { breakdown = scaleBreakdown(breakdown, remaining / openQty); openQty = remaining; }
      } else {
        breakdown = scaleBreakdown({ ...calc, total: actualTotal }, excessQty / qty);
        openQty = excessQty;
        openSide = order.action;
        orderCount = 1;
      }
    }
  }
  let isEstimatedEntry = false;
  if (openQty <= 0 || openSide !== position.action) {
    breakdown = calculateCharges({ product: 'INTRADAY', action: position.action, quantity: position.quantity, price: position.entryPrice, exchange: position.exchange });
    isEstimatedEntry = true;
  } else if (openQty !== position.quantity) {
    breakdown = scaleBreakdown(breakdown, position.quantity / openQty);
    isEstimatedEntry = true;
  }
  return { entryBreakdown: roundBreakdown(breakdown), orderCount, isEstimatedEntry };
}

function aggregateItems(items: HoldingChargesDetail[]): TabChargesSummary {
  const missingAnyQuote = items.some((item) => item.grossReturn === null);
  let rawEntry = emptyChargeBreakdown();
  let rawExit = emptyChargeBreakdown();
  const byKey: Record<string, HoldingChargesDetail> = {};
  for (const item of items) {
    byKey[item.key] = item;
    rawEntry = addBreakdown(rawEntry, item.entryBreakdown, item.entryCharges);
    if (item.exitBreakdown) rawExit = addBreakdown(rawExit, item.exitBreakdown, item.estimatedExitCharges ?? item.exitBreakdown.total);
  }
  const entryBreakdown = roundBreakdown(rawEntry);
  const entryCharges = entryBreakdown.total;
  const grossReturns = missingAnyQuote ? null : r2(items.reduce((s, item) => s + (item.grossReturn ?? 0), 0));
  const netReturnsAfterCharges = grossReturns === null ? null : r2(grossReturns - entryCharges);
  const exitBreakdown = missingAnyQuote ? null : roundBreakdown(rawExit);
  const estimatedExitCharges = exitBreakdown ? exitBreakdown.total : null;
  const netReturnsIfExited = netReturnsAfterCharges === null || estimatedExitCharges === null ? null : r2(netReturnsAfterCharges - estimatedExitCharges);
  return { grossReturns, entryCharges, netReturnsAfterCharges, entryBreakdown, estimatedExitCharges, exitBreakdown, netReturnsIfExited, items, byKey };
}

export function summarizeHoldingsCharges(holdings: Holding[], orders: Order[], stocks: Stock[]): TabChargesSummary {
  const chronoOrders = sortExecutedChronological(orders);
  return aggregateItems(holdings.map((h) => {
    const averagePrice = h.quantity > 0 ? h.totalInvested / h.quantity : h.averagePrice;
    const isMtf = (h.mtfLoanAmount ?? 0) > 0;
    const product: OrderProduct = isMtf ? 'MTF' : 'DELIVERY';
    const currentPrice = findQuotePrice(stocks, h.symbol, h.exchange);
    const { entryBreakdown, orderCount, isEstimatedEntry } = computeDeliveryEntryCharges(h, chronoOrders);
    const grossReturn = currentPrice === null ? null : r2((currentPrice - averagePrice) * h.quantity);
    const exitBreakdown = currentPrice === null ? null : calculateCharges({ product, action: 'SELL', quantity: h.quantity, price: currentPrice, exchange: h.exchange });
    return {
      key: holdingChargeKey(h.symbol, h.exchange), symbol: h.symbol, stockName: h.stockName, exchange: h.exchange,
      quantity: h.quantity, averagePrice, investedOrMargin: h.totalInvested, currentPrice, grossReturn,
      entryCharges: entryBreakdown.total, netReturnAfterCharges: grossReturn === null ? null : r2(grossReturn - entryBreakdown.total),
      entryBreakdown, orderCount, estimatedExitCharges: exitBreakdown ? exitBreakdown.total : null, exitBreakdown, isEstimatedEntry, isMtf, side: 'BUY',
    };
  }));
}

export function summarizePositionsCharges(positions: IntradayPosition[], orders: Order[], stocks: Stock[]): TabChargesSummary {
  const chronoOrders = sortExecutedChronological(orders);
  return aggregateItems(positions.map((p) => {
    const currentPrice = findQuotePrice(stocks, p.symbol, p.exchange);
    const { entryBreakdown, orderCount, isEstimatedEntry } = computeIntradayEntryCharges(p, chronoOrders);
    const grossReturn = currentPrice === null ? null : r2((currentPrice - p.entryPrice) * p.quantity * (p.action === 'BUY' ? 1 : -1));
    const exitAction: OrderAction = p.action === 'BUY' ? 'SELL' : 'BUY';
    const exitBreakdown = currentPrice === null ? null : calculateCharges({ product: 'INTRADAY', action: exitAction, quantity: p.quantity, price: currentPrice, exchange: p.exchange });
    return {
      key: p.id, symbol: p.symbol, stockName: p.stockName, exchange: p.exchange,
      quantity: p.quantity, averagePrice: p.entryPrice, investedOrMargin: p.marginBlocked, currentPrice, grossReturn,
      entryCharges: entryBreakdown.total, netReturnAfterCharges: grossReturn === null ? null : r2(grossReturn - entryBreakdown.total),
      entryBreakdown, orderCount, estimatedExitCharges: exitBreakdown ? exitBreakdown.total : null, exitBreakdown, isEstimatedEntry, isMtf: false, side: p.action,
    };
  }));
}
