import type { Holding, IntradayPosition, Order, QuoteFreshness, Stock, Watchlist } from '../types/market';
import type { MarketStatus } from './marketHours';
import { roundToTick } from './orderEngine';

export function portfolioQuoteSymbols(
  holdings: Holding[],
  positions: IntradayPosition[],
  orders: Order[],
  watchlists: Watchlist[] = []
): string[] {
  const tradeSymbols = [
    ...holdings,
    ...positions,
    ...orders.filter((o) => o.status === 'PENDING' || o.status === 'SCHEDULED'),
  ]
    .filter((item) => item.exchange === 'NSE')
    .map((item) => item.symbol.toUpperCase());

  const watchlistSymbols = watchlists
    .flatMap((wl) => (Array.isArray(wl.symbols) ? wl.symbols : []))
    .map((sym) => sym.trim().toUpperCase())
    .filter(Boolean);

  return [...new Set([...tradeSymbols, ...watchlistSymbols])].sort();
}

/** Reject failed/mismatched responses rather than inventing a price. */
export function mergePortfolioQuote(stocks: Stock[], symbol: string, quote: Stock): Stock[] {
  if (quote?.symbol !== symbol || quote.exchange !== 'NSE' || !Number.isFinite(quote.price) || quote.price <= 0) return stocks;
  const index = stocks.findIndex(s => s.symbol === symbol && s.exchange === quote.exchange);
  if (index === -1) return [...stocks, quote];
  return stocks.map((stock, i) => i === index ? { ...stock, ...quote } : stock);
}

function mergeSingleLiveQuote(
  localStock: Stock | undefined,
  liveStock: Stock,
  currentStatus: Pick<MarketStatus, 'isOpen'>,
  serverFreshness: QuoteFreshness,
  now: number
): Stock {
  const resolvedPrice = Number(liveStock.price.toFixed(2));
  const prevClose = Number(
    (liveStock.previousClose || localStock?.previousClose || resolvedPrice).toFixed(2)
  );
  const change = Number((resolvedPrice - prevClose).toFixed(2));
  const changePercent = prevClose > 0 ? Number(((change / prevClose) * 100).toFixed(2)) : 0;
  const tickDir =
    localStock && resolvedPrice > localStock.price
      ? ('up' as const)
      : localStock && resolvedPrice < localStock.price
        ? ('down' as const)
        : null;
  const providerAvailable = liveStock.providerAvailable !== false;
  const isStale = Boolean(liveStock.isStale || !providerAvailable || liveStock.freshness === 'STALE');
  const quoteFreshness = isStale ? 'STALE' : liveStock.freshness ?? serverFreshness;

  return {
    ...(localStock ?? liveStock),
    ...liveStock,
    name: liveStock.name || localStock?.name || liveStock.symbol,
    price: resolvedPrice,
    previousClose: prevClose,
    change,
    changePercent,
    open: liveStock.open || localStock?.open || prevClose,
    high: liveStock.high || Math.max(localStock?.high ?? resolvedPrice, resolvedPrice),
    low: liveStock.low || Math.min(localStock?.low ?? resolvedPrice, resolvedPrice),
    close: resolvedPrice,
    volume: liveStock.volume ?? localStock?.volume ?? 0,
    week52High: liveStock.week52High || localStock?.week52High || resolvedPrice,
    week52Low: liveStock.week52Low || localStock?.week52Low || resolvedPrice,
    lowerCircuit: liveStock.lowerCircuit ?? roundToTick(prevClose * 0.9),
    upperCircuit: liveStock.upperCircuit ?? roundToTick(prevClose * 1.1),
    fundamentals: liveStock.fundamentals?.available
      ? liveStock.fundamentals
      : localStock?.fundamentals?.available
        ? localStock.fundamentals
        : liveStock.fundamentals || localStock?.fundamentals,
    marketDepth: liveStock.marketDepth ?? localStock?.marketDepth,
    sparkline:
      liveStock.sparkline?.length > 0
        ? liveStock.sparkline
        : localStock?.sparkline?.length
          ? localStock.sparkline
          : [prevClose, resolvedPrice],
    tickDirection: tickDir,
    lastTickTime: now,
    quoteTimestamp: liveStock.quoteTimestamp ?? localStock?.quoteTimestamp,
    fetchedAt: liveStock.fetchedAt ?? now,
    freshness: quoteFreshness,
    freshnessLabel: liveStock.freshnessLabel,
    isTradableQuote:
      !isStale &&
      providerAvailable &&
      (liveStock.isTradableQuote ?? (currentStatus.isOpen && quoteFreshness !== 'STALE')),
    isStale,
    providerAvailable,
    staleWarning: liveStock.staleWarning,
    dataStatus: liveStock.dataStatus,
  };
}

/**
 * Merges a batch of fetched quotes into local stocks without marking dynamically added
 * non-catalog stocks (e.g. search-discovered holdings like GAIL) as stale when absent from the batch.
 */
export function mergeLiveStocksBatch(params: {
  prevStocks: Stock[];
  incomingStocks: Stock[];
  expectedSymbols?: Set<string>;
  currentStatus: Pick<MarketStatus, 'isOpen'>;
  serverFreshness: QuoteFreshness;
  now: number;
}): Stock[] {
  const { prevStocks, incomingStocks, expectedSymbols, currentStatus, serverFreshness, now } = params;
  const incomingBySymbol = new Map<string, Stock>();
  for (const s of incomingStocks) {
    if (s && Number.isFinite(s.price) && s.price > 0) {
      incomingBySymbol.set(s.symbol.toUpperCase(), s);
    }
  }

  const seen = new Set<string>();
  const merged = prevStocks.map((localStock) => {
    const upper = localStock.symbol.toUpperCase();
    seen.add(upper);
    const liveStock = incomingBySymbol.get(upper);
    if (liveStock) {
      return mergeSingleLiveQuote(localStock, liveStock, currentStatus, serverFreshness, now);
    }
    if (expectedSymbols && !expectedSymbols.has(upper)) {
      return localStock;
    }
    return {
      ...localStock,
      providerAvailable: false,
      isStale: true,
      isTradableQuote: false,
      freshness: localStock.quoteTimestamp ? ('STALE' as const) : ('UNAVAILABLE' as const),
    };
  });

  for (const [upper, liveStock] of incomingBySymbol) {
    if (!seen.has(upper)) {
      merged.push(mergeSingleLiveQuote(undefined, liveStock, currentStatus, serverFreshness, now));
    }
  }
  return merged;
}

export function selectBestStockQuote(
  stocks: Stock[],
  selectedStock: Stock | null | undefined,
  symbol: string,
  exchange: string
): Stock | undefined {
  const upper = symbol.toUpperCase();
  const candidates = [
    stocks.find((s) => s.symbol.toUpperCase() === upper && s.exchange === exchange),
    selectedStock && selectedStock.symbol.toUpperCase() === upper && selectedStock.exchange === exchange
      ? selectedStock
      : undefined,
    stocks.find((s) => s.symbol.toUpperCase() === upper),
    selectedStock && selectedStock.symbol.toUpperCase() === upper ? selectedStock : undefined,
  ].filter((s): s is Stock => Boolean(s && Number.isFinite(s.price) && s.price > 0));

  if (candidates.length === 0) return undefined;
  const isFresh = (s: Stock) => s.providerAvailable !== false && !s.isStale && s.freshness !== 'STALE';
  return candidates.reduce((best, cur) => {
    const bestFresh = isFresh(best);
    const curFresh = isFresh(cur);
    if (curFresh !== bestFresh) return curFresh ? cur : best;
    const bestTs = best.fetchedAt ?? best.quoteTimestamp ?? 0;
    const curTs = cur.fetchedAt ?? cur.quoteTimestamp ?? 0;
    return curTs > bestTs ? cur : best;
  });
}

export function upsertStockQuote(prevStocks: Stock[], quote: Stock): Stock[] {
  if (!quote || !Number.isFinite(quote.price) || quote.price <= 0) return prevStocks;
  const upper = quote.symbol.toUpperCase();
  const idx = prevStocks.findIndex((s) => s.symbol.toUpperCase() === upper && s.exchange === quote.exchange);
  if (idx === -1) return [...prevStocks, quote];
  const existing = prevStocks[idx];
  return prevStocks.map((s, i) =>
    i === idx
      ? {
          ...existing,
          ...quote,
          fundamentals: quote.fundamentals?.available ? quote.fundamentals : existing.fundamentals,
          about: quote.about || existing.about,
        }
      : s
  );
}
