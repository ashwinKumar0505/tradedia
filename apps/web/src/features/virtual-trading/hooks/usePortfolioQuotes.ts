import { useEffect, type Dispatch, type SetStateAction } from 'react';
import type { Holding, IntradayPosition, Order, Stock, Watchlist } from '../../../types/market';
import { mergePortfolioQuote, portfolioQuoteSymbols } from '../../../utils/portfolioQuotes';
import { fetchPortfolioQuote, fetchStocks } from '../services/marketData';

const PORTFOLIO_QUOTE_POLL_MS = 5_000;

export function usePortfolioQuotes(
  holdings: Holding[],
  intradayPositions: IntradayPosition[],
  orders: Order[],
  setStocks: Dispatch<SetStateAction<Stock[]>>,
  watchlists: Watchlist[] = [],
  isMarketOpen = true,
  enabled = true,
  onQuotesUpdated?: (updatedAt: Date) => void
) {
  // Persisted trades and watchlists may refer to search results outside INITIAL_STOCKS.
  // Restore and keep those quotes fresh in a single fast bulk call (avoiding fundamentals overhead).
  const portfolioSymbolsKey = JSON.stringify(
    portfolioQuoteSymbols(holdings, intradayPositions, orders, watchlists)
  );
  useEffect(() => {
    if (!enabled) return;
    const symbols: string[] = JSON.parse(portfolioSymbolsKey);
    if (symbols.length === 0) return;
    const controller = new AbortController();
    const loadedSymbols = new Set<string>();
    let running = false;
    let timer: ReturnType<typeof setInterval> | null = null;
    const refresh = async () => {
      if (running) return;
      const targets = isMarketOpen ? symbols : symbols.filter((s) => !loadedSymbols.has(s));
      if (targets.length === 0) {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        return;
      }
      running = true;
      try {
        let updatedAny = false;
        const missing = new Set(targets);
        const batch = await fetchStocks({ symbols: targets, signal: controller.signal }).catch(() => null);
        if (!controller.signal.aborted && batch?.success && Array.isArray(batch.stocks)) {
          for (const quote of batch.stocks) {
            const sym = quote.symbol.toUpperCase();
            if (missing.has(sym) && Number.isFinite(quote.price) && quote.price > 0) {
              loadedSymbols.add(sym);
              missing.delete(sym);
              updatedAny = true;
              setStocks((previous) => mergePortfolioQuote(previous, sym, quote));
            }
          }
        }
        if (!controller.signal.aborted && missing.size > 0) {
          await Promise.allSettled(
            Array.from(missing).map(async (symbol) => {
              const data = await fetchPortfolioQuote(symbol, controller.signal);
              if (!data) return;
              if (!controller.signal.aborted && data.success && data.stock) {
                loadedSymbols.add(symbol);
                updatedAny = true;
                const quote = data.stock;
                setStocks((previous) => mergePortfolioQuote(previous, symbol, quote));
              }
            })
          );
        }
        if (!controller.signal.aborted && updatedAny) {
          onQuotesUpdated?.(new Date());
        }
        if (!isMarketOpen && loadedSymbols.size >= symbols.length && timer) {
          clearInterval(timer);
          timer = null;
        }
      } finally {
        running = false;
      }
    };
    void refresh();
    // Poll every 5s during live hours; when closed, retry only missing quotes until loaded.
    timer = setInterval(() => {
      if (typeof document === 'undefined' || !document.hidden) {
        void refresh();
      }
    }, PORTFOLIO_QUOTE_POLL_MS);
    return () => {
      controller.abort();
      if (timer) clearInterval(timer);
    };
  }, [portfolioSymbolsKey, isMarketOpen, enabled, setStocks, onQuotesUpdated]);
}
