import type { StudyBookDocument, StudyBookSlug } from '../types';

const MAX_CACHED_BOOKS = 3;
const bookCache = new Map<StudyBookSlug, StudyBookDocument>();
const inFlightLoads = new Map<StudyBookSlug, Promise<StudyBookDocument>>();

function readCachedBook(slug: StudyBookSlug): StudyBookDocument | undefined {
  const existing = bookCache.get(slug);
  if (!existing) return undefined;
  // Refresh LRU order on read
  bookCache.delete(slug);
  bookCache.set(slug, existing);
  return existing;
}

function storeCachedBook(slug: StudyBookSlug, doc: StudyBookDocument): void {
  bookCache.delete(slug);
  while (bookCache.size >= MAX_CACHED_BOOKS) {
    const oldestKey = bookCache.keys().next().value;
    if (oldestKey === undefined) break;
    bookCache.delete(oldestKey);
  }
  bookCache.set(slug, doc);
}

async function importStudyBookDocument(slug: StudyBookSlug): Promise<StudyBookDocument> {
  switch (slug) {
    case 'stock-market-fundamentals':
      return (await import('./books/stockMarketFundamentals')).STOCK_MARKET_FUNDAMENTALS_BOOK;
    case 'technical-analysis':
      return (await import('./books/technicalAnalysis')).TECHNICAL_ANALYSIS_BOOK;
    case 'fundamental-analysis':
      return (await import('./books/fundamentalAnalysis')).FUNDAMENTAL_ANALYSIS_BOOK;
    case 'risk-management-and-psychology':
      return (await import('./books/riskManagementPsychology')).RISK_MANAGEMENT_PSYCHOLOGY_BOOK;
    case 'chart-and-candlestick-patterns':
      return (await import('./books/chartAndCandlestickPatterns'))
        .CHART_AND_CANDLESTICK_PATTERNS_BOOK;
    case 'swing-trading-playbook':
      return (await import('./books/swingTradingPlaybook')).SWING_TRADING_PLAYBOOK_BOOK;
    case 'intraday-trading-foundations':
      return (await import('./books/intradayTradingFoundations'))
        .INTRADAY_TRADING_FOUNDATIONS_BOOK;
    case 'paper-trading-to-live-markets-blueprint':
      return (await import('./books/paperTradingBlueprint')).PAPER_TRADING_BLUEPRINT_BOOK;
    case 'systematic-strategy-design-and-backtesting':
      return (await import('./books/systematicBacktesting')).SYSTEMATIC_BACKTESTING_BOOK;
    case 'advanced-price-action-and-order-flow':
      return (await import('./books/advancedPriceActionOrderFlow'))
        .ADVANCED_PRICE_ACTION_ORDER_FLOW_BOOK;
    case 'sector-analysis-and-macro-cycles':
      return (await import('./books/sectorAnalysisMacroCycles')).SECTOR_ANALYSIS_MACRO_CYCLES_BOOK;
  }
}

/**
 * Dynamically imports an individual workbook's full page dataset so non-study routes
 * download zero bytes of study content and opening one book never downloads the others.
 * Bounded LRU cache (max 3 books) prevents unbounded memory growth across long sessions.
 */
export async function loadStudyBookDocument(slug: StudyBookSlug): Promise<StudyBookDocument> {
  const cached = readCachedBook(slug);
  if (cached) return cached;

  const pending = inFlightLoads.get(slug);
  if (pending) return pending;

  const request = importStudyBookDocument(slug)
    .then((doc) => {
      storeCachedBook(slug, doc);
      return doc;
    })
    .finally(() => {
      inFlightLoads.delete(slug);
    });

  inFlightLoads.set(slug, request);
  return request;
}

export function __resetStudyBookCacheForTests(): void {
  bookCache.clear();
  inFlightLoads.clear();
}

export function __getStudyBookCacheSizeForTests(): number {
  return bookCache.size;
}
