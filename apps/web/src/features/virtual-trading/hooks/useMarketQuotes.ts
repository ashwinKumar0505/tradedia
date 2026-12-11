import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { INITIAL_STOCKS } from '../../../data/mockStocks';
import type { IndexData, QuoteFreshness, Stock } from '../../../types/market';
import { getIndianMarketStatus, type MarketStatus } from '../../../utils/marketHours';
import { mergeLiveStocksBatch } from '../../../utils/portfolioQuotes';
import { fetchIndices, fetchStocks } from '../services/marketData';

const LIVE_QUOTE_POLL_MS = 5_000;
const MARKET_STATUS_POLL_MS = 30_000;
const CATALOG_SYMBOLS = INITIAL_STOCKS.map((s) => s.symbol.toUpperCase());

export function shouldFetchTradingMarketData(pathname: string, hasUser: boolean): boolean {
  if (!hasUser) return false;
  return pathname === '/trade' || pathname.startsWith('/trade/');
}

export function useMarketQuotes(
  setStocks: Dispatch<SetStateAction<Stock[]>>,
  setIndices: Dispatch<SetStateAction<IndexData[]>>,
  pathname: string = '/trade',
  enabled: boolean = true,
  extraSymbols: string[] = []
) {
  const [marketStatus, setMarketStatus] = useState<MarketStatus>(getIndianMarketStatus());
  const [isLiveConnected, setIsLiveConnected] = useState<boolean>(false);
  const [lastLiveUpdate, setLastLiveUpdate] = useState<Date | null>(null);
  const [isRefreshingLive, setIsRefreshingLive] = useState<boolean>(false);
  const [marketDataFreshness, setMarketDataFreshness] = useState<QuoteFreshness>('UNAVAILABLE');
  const inFlightRef = useRef<boolean>(false);
  const lastFetchAtRef = useRef<number>(0);
  const hasInitialFetchRef = useRef<boolean>(false);
  const extraSymbolsRef = useRef<string[]>(extraSymbols);
  useEffect(() => {
    extraSymbolsRef.current = extraSymbols;
  }, [extraSymbols]);

  const markQuotesUnavailableOrStale = useCallback(() => {
    setIsLiveConnected(false);
    setStocks((prev) =>
      prev.map((s) => ({
        ...s,
        providerAvailable: false,
        isStale: true,
        isTradableQuote: false,
        freshness: s.quoteTimestamp ? 'STALE' : 'UNAVAILABLE',
        freshnessLabel: s.quoteTimestamp ? 'Stale Quote' : 'Unavailable',
      }))
    );
    setMarketDataFreshness((prev) => (prev === 'UNAVAILABLE' ? 'UNAVAILABLE' : 'STALE'));
  }, [setStocks]);

  const refreshLiveMarketData = useCallback(async (forceRefresh = false) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setIsRefreshingLive(true);
    try {
      const now = Date.now();
      lastFetchAtRef.current = now;
      const currentStatus = getIndianMarketStatus(now);
      setMarketStatus(currentStatus);

      const extras = extraSymbolsRef.current
        .map((s) => s.trim().toUpperCase())
        .filter((s) => s && !CATALOG_SYMBOLS.includes(s));
      const requestedSymbols = extras.length > 0 ? [...CATALOG_SYMBOLS, ...extras] : undefined;

      const [indicesData, stocksData] = await Promise.all([
        fetchIndices({ forceRefresh }),
        fetchStocks({ symbols: requestedSymbols, forceRefresh }),
      ]);

      if (indicesData?.success && Array.isArray(indicesData.indices) && indicesData.indices.length > 0) {
        setIndices(indicesData.indices);
      }

      if (stocksData?.success && Array.isArray(stocksData.stocks) && stocksData.stocks.length > 0) {
        const anyProviderLive = stocksData.stocks.some((s) => s.providerAvailable !== false && !s.isStale);
        const serverFreshness: QuoteFreshness =
          stocksData.freshness ||
          stocksData.stocks[0]?.freshness ||
          (anyProviderLive ? (currentStatus.isOpen ? 'LIVE' : 'LAST_AVAILABLE') : 'STALE');
        setMarketDataFreshness(serverFreshness);

        const expectedSymbols = new Set(requestedSymbols ?? CATALOG_SYMBOLS);
        setStocks((prevStocks) =>
          mergeLiveStocksBatch({
            prevStocks,
            incomingStocks: stocksData.stocks,
            expectedSymbols,
            currentStatus,
            serverFreshness,
            now,
          })
        );
        setIsLiveConnected(anyProviderLive);
        if (anyProviderLive) {
          setLastLiveUpdate(new Date(now));
        }
      } else {
        markQuotesUnavailableOrStale();
      }
    } catch (err) {
      console.warn('Market data provider fetch error, marking quotes stale/unavailable:', err);
      markQuotesUnavailableOrStale();
    } finally {
      inFlightRef.current = false;
      setIsRefreshingLive(false);
    }
  }, [markQuotesUnavailableOrStale, setIndices, setStocks]);

  const isTradingRoute = enabled && (pathname === '/trade' || pathname.startsWith('/trade/'));

  useEffect(() => {
    if (!isTradingRoute) {
      return;
    }

    if (!hasInitialFetchRef.current) {
      hasInitialFetchRef.current = true;
      void refreshLiveMarketData();
    } else if (Date.now() - lastFetchAtRef.current >= LIVE_QUOTE_POLL_MS) {
      void refreshLiveMarketData();
    }

    const statusTimer = setInterval(() => {
      setMarketStatus(getIndianMarketStatus());
    }, MARKET_STATUS_POLL_MS);

    if (!marketStatus.isOpen) {
      return () => clearInterval(statusTimer);
    }

    const liveInterval = setInterval(() => {
      if (typeof document === 'undefined' || !document.hidden) {
        void refreshLiveMarketData();
      }
    }, LIVE_QUOTE_POLL_MS);

    const handleVisibilityChange = () => {
      if (
        typeof document !== 'undefined' &&
        !document.hidden &&
        Date.now() - lastFetchAtRef.current >= LIVE_QUOTE_POLL_MS
      ) {
        void refreshLiveMarketData();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      clearInterval(statusTimer);
      clearInterval(liveInterval);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, [refreshLiveMarketData, marketStatus.isOpen, isTradingRoute]);

  return {
    marketStatus,
    isLiveConnected,
    lastLiveUpdate,
    setLastLiveUpdate,
    isRefreshingLive,
    marketDataFreshness,
    refreshLiveMarketData,
  };
}
