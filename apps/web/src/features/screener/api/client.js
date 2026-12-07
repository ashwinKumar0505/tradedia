// Centralized Screener & Stock Analysis API Client
// Never fabricates signals, prices, candles, backtests, or financial statements ('Historical Financial Statements (Provider Feed)') on API failure.
import { getActiveBearerToken, setStoredSessionToken } from '../../../lib/authSession';
import { getIndianMarketStatus } from '../../../utils/marketHours';
import { NSE_SYMBOL_CATALOG } from '../../../server/providers/symbolCatalog';
import {
  adaptFinancialsResponse,
  adaptIntradayResponse,
  adaptStockAnalysisResponse,
  adaptSwingResponse,
} from './adapters';
import { syncActiveScreenerProvider } from '../utils/scanCache';

export {
  adaptFinancialsResponse,
  adaptIntradayResponse,
  adaptStockAnalysisResponse,
  adaptSwingResponse,
};

export const SCREENER_API_BASE =
  import.meta.env?.VITE_SCREENER_API_URL ||
  import.meta.env?.VITE_API_BASE_URL ||
  'http://localhost:8001/api/v1';

const SYMBOL_METADATA_LIST = Object.values(NSE_SYMBOL_CATALOG).map((item) => ({
  symbol: item.symbol,
  name: item.name,
  sector: item.sector,
  exchange: item.exchange,
}));

function buildCalendarMarketStatus(backendAvailable = true) {
  const status = getIndianMarketStatus();
  let sessionPhase = 'POST_CLOSE';
  if (status.isOpen) sessionPhase = 'LIVE_TRADING';
  else if (status.isWeekend) sessionPhase = 'WEEKEND_CLOSED';
  else if (status.sessionPhase === 'PRE_OPEN') sessionPhase = 'PRE_OPEN';

  return {
    is_market_open: status.isOpen,
    session_phase: sessionPhase,
    current_time_ist: status.istTimeString,
    next_trading_session_open_ist: status.nextOpenText.replace(/^Opens\s+/i, ''),
    intraday_refresh_interval_seconds: 900,
    session_date: status.dateKey,
    backend_available: backendAvailable,
  };
}

const statusListeners = new Set();

export function onScreenerApiStatus(listener) {
  statusListeners.add(listener);
  return () => statusListeners.delete(listener);
}

function emitScreenerApiStatus(event) {
  statusListeners.forEach((fn) => {
    try { fn(event); } catch {}
  });
}

function isSameOriginBase(base) {
  if (base.startsWith('/')) return true;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return base.startsWith(`${window.location.origin}/`);
  }
  return false;
}

async function getAuthHeaders({ forceRefresh = false } = {}) {
  try {
    const token = await getActiveBearerToken({ forceRefresh });
    return token ? { Authorization: `Bearer ${token}` } : {};
  } catch {
    return {};
  }
}

async function extractErrorDetail(res) {
  let detail = `HTTP ${res.status}`;
  try {
    const errJson = await res.json();
    detail = errJson.message || errJson.detail || detail;
    if (typeof detail === 'object') detail = detail.message || JSON.stringify(detail);
  } catch {}
  return String(detail);
}

function formatClientHttpError(status, detail) {
  if (status === 401) {
    return 'Your session has expired. Please sign in again to load screener setups for your plan.';
  }
  if (status === 403 && /Operation requires 'PRO' tier/i.test(detail)) {
    return 'This screener feature requires the Beginner Package or higher. If you already have an active plan, please refresh the page or sign in again.';
  }
  if (status === 403 && /Operation requires 'PREMIUM' tier/i.test(detail)) {
    return 'This screener feature requires the Advanced Package.';
  }
  return detail;
}

const DEFAULT_TIMEOUT_MS = 10000;
const SCANNER_TIMEOUT_MS = 120000;
const FORCE_REFRESH_TIMEOUT_MS = 180000;

const IS_PROD_BUILD = Boolean(import.meta.env?.PROD);

const CANDIDATE_API_BASES = [
  import.meta.env?.VITE_SCREENER_API_URL,
  import.meta.env?.VITE_API_BASE_URL,
  '/api/v1',
  ...(IS_PROD_BUILD
    ? []
    : [
        'http://localhost:8001/api/v1',
        'http://127.0.0.1:8001/api/v1',
        'http://localhost:8000/api/v1',
      ]),
].filter(Boolean);

async function request(path, options = {}) {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, headers, ...fetchOptions } = options;
  let lastErr = null;

  for (const base of CANDIDATE_API_BASES) {
    const isSameOriginProxy = isSameOriginBase(base);
    const hasBody = Boolean(fetchOptions.body);
    const targetUrl = `${base.replace(/\/$/, '')}${path}`;

    const executeFetch = async (authHeaders) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);
      try {
        return await fetch(targetUrl, {
          headers: {
            ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
            ...authHeaders,
            ...(headers || {}),
          },
          signal: controller.signal,
          ...fetchOptions,
        });
      } finally {
        clearTimeout(timeout);
      }
    };

    try {
      let authHeaders = isSameOriginProxy ? await getAuthHeaders() : {};
      let res = await executeFetch(authHeaders);

      let detail = null;
      if (isSameOriginProxy && res.status === 401) {
        setStoredSessionToken(null);
        authHeaders = await getAuthHeaders({ forceRefresh: true });
        res = await executeFetch(authHeaders);
      } else if (isSameOriginProxy && res.status === 403) {
        detail = await extractErrorDetail(res);
        if (/verified caller tier:\s*'FREE'/i.test(detail)) {
          setStoredSessionToken(null);
          const refreshedHeaders = await getAuthHeaders({ forceRefresh: true });
          if (refreshedHeaders.Authorization && refreshedHeaders.Authorization !== authHeaders.Authorization) {
            authHeaders = refreshedHeaders;
            res = await executeFetch(authHeaders);
            detail = null;
          }
        }
      }

      if (res.status === 404 && isSameOriginProxy) continue;

      if (!res.ok) {
        detail = detail ?? (await extractErrorDetail(res));
        if (res.status === 503 && isSameOriginProxy) {
          lastErr = new Error(detail);
          continue;
        }
        if (res.status >= 400 && res.status < 500) {
          emitScreenerApiStatus({ ok: true, path });
          const clientErr = new Error(formatClientHttpError(res.status, detail));
          clientErr.status = res.status;
          clientErr.isClientError = true;
          throw clientErr;
        }
        throw new Error(detail);
      }
      const json = await res.json();
      if (path === '/health' && json?.provider) {
        syncActiveScreenerProvider(json.provider);
      } else if (json?.data_provenance?.provider_id) {
        syncActiveScreenerProvider(json.data_provenance.provider_id);
      }
      emitScreenerApiStatus({ ok: true, path });
      return json;
    } catch (err) {
      if (err?.isClientError) {
        throw err;
      }
      lastErr = err;
      if (err instanceof Error && /^HTTP 4\d\d|Invalid|Operation requires|Rate limit/i.test(err.message)) {
        break;
      }
    }
  }

  const err = lastErr;
  const message =
    err?.name === 'AbortError'
      ? 'Screener service request timed out. Please try again.'
      : err instanceof Error
        ? err.message
        : 'Screener analytics service is unreachable.';
  emitScreenerApiStatus({ ok: false, path, error: message });

  if (path.startsWith('/market/status')) return buildCalendarMarketStatus(false);
  if (path.startsWith('/stocks/search')) {
    const url = new URL(`http://localhost${path}`);
    const q = (url.searchParams.get('q') || '').toLowerCase();
    return SYMBOL_METADATA_LIST.filter(
      (s) => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q)
    ).slice(0, 8);
  }

  const unavailableErr = new Error(
    `Screener analytics service is currently unavailable (${message}). Authentic data could not be loaded.`
  );
  unavailableErr.isUnavailable = true;
  throw unavailableErr;
}

export const api = {
  getHealth: () => request('/health'),
  getMarketStatus: () => request('/market/status'),
  searchStocks: (q = '', limit = 25) => request(`/stocks/search?q=${encodeURIComponent(q)}&limit=${limit}`),
  getUniverse: () => request('/stocks/universe'),
  runSwingScanner: async ({ universeLimit = 500, minConfidence = 60, signalType = 'ALL', forceRefresh = false } = {}) => {
    const res = await request(
      `/scanner/swing?universe_limit=${universeLimit}&result_limit=${universeLimit}&min_confidence=${minConfidence}&signal_type=${signalType}&force_refresh=${forceRefresh}`,
      { method: 'POST', timeoutMs: forceRefresh ? FORCE_REFRESH_TIMEOUT_MS : SCANNER_TIMEOUT_MS }
    );
    return adaptSwingResponse(res);
  },
  runIntradayScanner: async ({ universeLimit = 100, forceRefresh = false, includeLastSession = true } = {}) => {
    const res = await request(
      `/scanner/intraday?universe_limit=${universeLimit}&force_refresh=${forceRefresh}&include_last_session_when_closed=${includeLastSession}`,
      { timeoutMs: forceRefresh ? FORCE_REFRESH_TIMEOUT_MS : SCANNER_TIMEOUT_MS }
    );
    return adaptIntradayResponse(res);
  },
  getStockAnalysis: async (symbol, forceRefresh = false) => {
    const res = await request(`/stocks/${encodeURIComponent(symbol)}/analysis?force_refresh=${forceRefresh}`, {
      timeoutMs: forceRefresh ? FORCE_REFRESH_TIMEOUT_MS : SCANNER_TIMEOUT_MS,
    });
    return adaptStockAnalysisResponse(res);
  },
  getStockFinancials: async (symbol, forceRefresh = false) => {
    const res = await request(`/stocks/${encodeURIComponent(symbol)}/financials?force_refresh=${forceRefresh}`, {
      timeoutMs: forceRefresh ? FORCE_REFRESH_TIMEOUT_MS : SCANNER_TIMEOUT_MS,
    });
    return adaptFinancialsResponse(res);
  },
};
