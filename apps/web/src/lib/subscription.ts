export type SubscriptionTier = 'free' | 'beginner' | 'advanced';
export type BillingCycle = 'free' | 'monthly' | 'quarterly' | 'yearly';
export type SubscriptionStatus =
  | 'active'
  | 'trialing'
  | 'expired'
  | 'cancelled'
  | 'past_due'
  | 'halted';

export const DEFAULT_TRIAL_UPFRONT_INR = 9;
export const DEFAULT_TRIAL_DURATION_DAYS = 7;
export const TRIAL_TARGET_TIER = 'advanced' as const;
export const TRIAL_RENEWAL_CYCLE = 'monthly' as const;

export interface SubscriptionPlanConfig {
  id: SubscriptionTier;
  name: string;
  badge: string;
  tagline: string;
  monthlyPrice: number;
  quarterlyPrice: number;
  quarterlyMonthlyEquivalent: number;
  yearlyPrice: number;
  yearlyMonthlyEquivalent: number;
  maxWalletLimit: number;
  defaultStartingCash: number;
  maxWatchlists: number;
  maxStocksPerWatchlist: number;
  swingMaxSignals: number;
  swingAllowForceRefresh: boolean;
  intradayAccess: 'locked' | 'limited' | 'full';
  intradayMaxSignals: number;
  intradayAutoRefresh: boolean;
  analysisDailyLimit: number;
  analysisAllowAdvancedMode: boolean;
  analysisAllowFinancialsAndLevels: boolean;
  allowOneClickTradeFromScreener: 'none' | 'swing' | 'all';
  allowIntradayTrading: boolean;
  allowedOrderTypes: ('MARKET' | 'LIMIT' | 'SL' | 'SL-M')[];
  allowAmoOrders: boolean;
  allowMarketDepth: boolean;
  allowDetailedChargesBreakdown: boolean;
  allowUnlimitedWalletResets: boolean;
  patternLibraryMaxFreePatterns: number;
  patternLibraryAllowAllIndicators: boolean;
  patternLibraryAllowVariations: boolean;
  quizDailyLimit: number;
  quizAllowedModes: ('quiz' | 'survival' | 'tournament')[];
  quizAllowedDifficulties: ('Beginner' | 'Intermediate' | 'Advanced' | 'All')[];
  quizAllowHistoryDrawer: boolean;
  highlights: string[];
}

export const SUBSCRIPTION_PLANS: Record<SubscriptionTier, SubscriptionPlanConfig> = {
  free: {
    id: 'free',
    name: 'Free Starter',
    badge: 'FREE FOREVER',
    tagline: 'Essential tools to explore Indian stocks, learn core patterns, and place delivery paper trades with ₹1 Lakh capital.',
    monthlyPrice: 0, quarterlyPrice: 0, quarterlyMonthlyEquivalent: 0, yearlyPrice: 0, yearlyMonthlyEquivalent: 0,
    maxWalletLimit: 100000, defaultStartingCash: 100000,
    maxWatchlists: 1, maxStocksPerWatchlist: 10,
    swingMaxSignals: 3, swingAllowForceRefresh: false,
    intradayAccess: 'locked', intradayMaxSignals: 0, intradayAutoRefresh: false,
    analysisDailyLimit: 3, analysisAllowAdvancedMode: false, analysisAllowFinancialsAndLevels: false,
    allowOneClickTradeFromScreener: 'swing', allowIntradayTrading: false,
    allowedOrderTypes: ['MARKET'], allowAmoOrders: true,
    allowMarketDepth: false, allowDetailedChargesBreakdown: false, allowUnlimitedWalletResets: false,
    patternLibraryMaxFreePatterns: 999, patternLibraryAllowAllIndicators: true, patternLibraryAllowVariations: true,
    quizDailyLimit: 5, quizAllowedModes: ['quiz'], quizAllowedDifficulties: ['Beginner'], quizAllowHistoryDrawer: false,
    highlights: [
      '₹1,00,000 (1L) Virtual Capital + Auto Monthly Reset',
      'Delivery (CNC) Market & After-Market Orders (AMO)',
      'Top 3 Backtested Swing Screener Signals Preview + 1-Click Paper Trade',
      '3 Chart, Strategy & Rule-Based Stock Analyses / Day (Simple Mode)',
      'All 21 Interactive Chart Patterns Unlocked (with Indicator Overlays)',
      'Guess the Chart Practice Mode (5 Questions / Day)',
      '1 Watchlist (up to 10 stocks)',
    ],
  },
  beginner: {
    id: 'beginner',
    name: 'Beginner Package',
    badge: 'MOST POPULAR',
    tagline: 'Built for developing swing & intraday traders who want ₹10 Lakhs capital, 5x MIS leverage, SL/SL-M orders, and deeper scans.',
    monthlyPrice: 249, quarterlyPrice: 649, quarterlyMonthlyEquivalent: 216, yearlyPrice: 1999, yearlyMonthlyEquivalent: 167,
    maxWalletLimit: 1000000, defaultStartingCash: 1000000,
    maxWatchlists: 3, maxStocksPerWatchlist: 25,
    swingMaxSignals: 15, swingAllowForceRefresh: false,
    intradayAccess: 'limited', intradayMaxSignals: 5, intradayAutoRefresh: false,
    analysisDailyLimit: 15, analysisAllowAdvancedMode: false, analysisAllowFinancialsAndLevels: true,
    allowOneClickTradeFromScreener: 'swing', allowIntradayTrading: true,
    allowedOrderTypes: ['MARKET', 'LIMIT', 'SL', 'SL-M'], allowAmoOrders: true,
    allowMarketDepth: false, allowDetailedChargesBreakdown: true, allowUnlimitedWalletResets: true,
    patternLibraryMaxFreePatterns: 999, patternLibraryAllowAllIndicators: true, patternLibraryAllowVariations: true,
    quizDailyLimit: 999999, quizAllowedModes: ['quiz', 'survival'],
    quizAllowedDifficulties: ['Beginner', 'Intermediate'], quizAllowHistoryDrawer: false,
    highlights: [
      '₹10,00,000 (10L) Virtual Capital + Auto Monthly 10L Reset',
      'Unlimited Free Top-Ups (up to ₹10L Cap) & One-Click Portfolio & Cash Resets (My Profile & Wallet)',
      'Delivery (CNC) + 5x Intraday (MIS) + MTF 5.00x Leverage',
      'All Order Types: Market, Limit, SL & SL-M + Statutory Charges Breakdown',
      'Nifty 500 Swing Screener (Top 15 Backtested Setups) + 1-Click Trade',
      '15-Min Intraday Screener (Top 5 Strategy Picks / Session)',
      '15 Chart & Technical Stock Analyses / Day + 2-Year Backtests, Levels & Financials',
      'Unlimited Practice + 3-Life Survival Quiz (Beginner & Intermediate)',
    ],
  },
  advanced: {
    id: 'advanced',
    name: 'Advanced Package',
    badge: '7-DAY TRIAL · ₹9',
    tagline: 'Complete institutional-style workspace: full Nifty 500 scans, 15-min live intraday auto-refresh, 2Y backtests & ₹50L capital.',
    monthlyPrice: 599, quarterlyPrice: 1499, quarterlyMonthlyEquivalent: 500, yearlyPrice: 4499, yearlyMonthlyEquivalent: 375,
    maxWalletLimit: 5000000, defaultStartingCash: 5000000,
    maxWatchlists: 50, maxStocksPerWatchlist: 100,
    swingMaxSignals: 500, swingAllowForceRefresh: true,
    intradayAccess: 'full', intradayMaxSignals: 100, intradayAutoRefresh: true,
    analysisDailyLimit: 999999, analysisAllowAdvancedMode: true, analysisAllowFinancialsAndLevels: true,
    allowOneClickTradeFromScreener: 'all', allowIntradayTrading: true,
    allowedOrderTypes: ['MARKET', 'LIMIT', 'SL', 'SL-M'], allowAmoOrders: true,
    allowMarketDepth: true, allowDetailedChargesBreakdown: true, allowUnlimitedWalletResets: true,
    patternLibraryMaxFreePatterns: 999, patternLibraryAllowAllIndicators: true, patternLibraryAllowVariations: true,
    quizDailyLimit: 999999, quizAllowedModes: ['quiz', 'survival', 'tournament'],
    quizAllowedDifficulties: ['Beginner', 'Intermediate', 'Advanced', 'All'], quizAllowHistoryDrawer: true,
    highlights: [
      '₹50,00,000 (50L) Max Virtual Capital + Auto Monthly 50L Reset',
      'Unlimited Free Top-Ups (up to ₹50L Cap) & One-Click Portfolio & Cash Resets (My Profile & Wallet)',
      'Full Nifty 500 Backtested Swing Screener + On-Demand Force Refresh',
      'Real-Time 15-Min Auto-Refresh Intraday Screener (All Top 100 Liquid + 1-Click Trade)',
      'Unlimited Chart & Technical Stock Analysis + Advanced Mode & 2-Year Historical Strategy Backtests',
      'Market Depth (When Supported by Data Feed) + Detailed Brokerage, STT & GST Breakdowns',
      'Up to 50 Watchlists (100 stocks each) & Full Performance Analytics',
      '10-Round Single-Player Cash Challenge Mode, All Difficulties & Quiz Performance Journal',
    ],
  },
};

export interface UserUsageQuota {
  dateKey: string;
  analysisSearchesCount: number;
  quizQuestionsCount: number;
  lastPortfolioResetMonth: string;
  portfolioResetsThisMonth: number;
  lastAutoResetMonth?: string;
}

export function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getCurrentMonthKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function normalizeUsageQuota(raw?: Partial<UserUsageQuota> | null): UserUsageQuota {
  const today = getTodayKey();
  const month = getCurrentMonthKey();
  return {
    dateKey: today,
    analysisSearchesCount: raw?.dateKey === today ? (raw.analysisSearchesCount || 0) : 0,
    quizQuestionsCount: raw?.dateKey === today ? (raw.quizQuestionsCount || 0) : 0,
    lastPortfolioResetMonth: month,
    portfolioResetsThisMonth: raw?.lastPortfolioResetMonth === month ? (raw.portfolioResetsThisMonth || 0) : 0,
    lastAutoResetMonth: raw?.lastAutoResetMonth || month,
  };
}

export function tierRank(tier: SubscriptionTier): number {
  if (tier === 'advanced') return 3;
  if (tier === 'beginner') return 2;
  return 1;
}

export function hasTierAccess(userTier: SubscriptionTier, requiredTier: SubscriptionTier): boolean {
  return tierRank(userTier) >= tierRank(requiredTier);
}

export function canUseOneClickPaperTrade(
  planConfig: Pick<SubscriptionPlanConfig, 'allowOneClickTradeFromScreener'>,
  source: 'swing' | 'intraday' | 'analysis'
): boolean {
  if (planConfig.allowOneClickTradeFromScreener === 'all') return true;
  if (planConfig.allowOneClickTradeFromScreener === 'swing') {
    return source === 'swing' || source === 'analysis';
  }
  return false;
}
