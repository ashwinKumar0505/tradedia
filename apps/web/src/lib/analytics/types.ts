export type AnalyticsConsentStatus = 'unset' | 'granted' | 'denied';

export interface ConsentPreferences {
  analytics: AnalyticsConsentStatus;
  adMeasurement: AnalyticsConsentStatus;
}

export interface AnalyticsConsentRecord {
  status?: 'granted' | 'denied';
  analytics?: 'granted' | 'denied';
  adMeasurement?: 'granted' | 'denied';
  updatedAt: number;
  version: 1 | 2;
}

export type AnalyticsPrimitive = string | number | boolean;

export type AnalyticsEventParams = Record<string, AnalyticsPrimitive | undefined>;

export interface AnalyticsConfig {
  measurementId: string;
  isProduction: boolean;
  enabled: boolean;
}

export interface GoogleAdsConfig {
  conversionId: string;
  signupLabel: string;
  isProduction: boolean;
  tagEnabled: boolean;
  signupEnabled: boolean;
}

export interface GoogleAdsConversionInput {
  conversionLabel: string;
  transactionId: string;
  value?: number;
  currency?: string;
  sha256Email?: string | null;
}

export interface EnhancedConversionUserData {
  sha256_email_address: string;
}

export interface SignupConversionPayload {
  eligible: boolean;
  conversionId: string | null;
  method: AuthAnalyticsMethod;
}

export interface SanitizedPageData {
  pagePath: string;
  pageLocation: string;
  pageTitle: string;
  pageKey: string;
}

export type AuthAnalyticsMethod = 'google' | 'email';

export type FeatureLandingPath =
  | '/paper-trading-india'
  | '/stock-screener'
  | '/swing-trading-stock-screener'
  | '/intraday-stock-screener'
  | '/stock-technical-analysis'
  | '/guess-the-chart';

export interface FeatureCtaClickPayload {
  sourcePage: string;
  ctaId: string;
  destinationPath: string;
  placement: 'hero' | 'section' | 'final_cta';
}

export interface ProductNavigationPayload {
  sourcePage: string;
  targetPage: string;
  navLocation:
    | 'homepage_section'
    | 'feature_related'
    | 'footer'
    | 'inline'
    | 'blog'
    | 'resource'
    | 'help'
    | 'tool'
    | 'breadcrumb';
}

export interface PaperDemoActivityPayload {
  action: 'order_placed' | 'reset' | 'cta_clicked';
  productMode: 'delivery' | 'intraday';
  side: 'buy' | 'sell';
  sourcePage: string;
}

export interface PaperDemoInteractionPayload {
  sourcePage: string;
  tradingType?: 'delivery' | 'intraday';
  orderSide?: 'buy' | 'sell';
  sector?: string;
  moveDirection?: 'positive' | 'negative' | 'flat';
  ctaPlacement?: 'empty_state' | 'success_banner';
  authenticated?: boolean;
}

export interface CalculatorUsedPayload {
  toolId: 'stock_profit_calculator';
  action: 'calculated' | 'preset_loaded' | 'cta_clicked';
  tradeMode?: 'delivery' | 'intraday';
  sourcePage: string;
}

export interface ResourceDownloadPayload {
  resourceId: string;
  fileType: 'pdf';
  placement: 'hero' | 'preview' | 'final_cta';
  sourcePage: string;
}

export interface BlogListViewPayload {
  sourcePage: string;
}

export interface BlogArticleViewPayload {
  articleSlug: string;
  articleTitle: string;
  category: string;
  sourcePage: string;
}

export interface BlogSearchPayload {
  sourcePage: string;
  query: string;
  resultCount: number;
}

export interface BlogCategoryFilterPayload {
  category: string;
  sourcePage: string;
}

export interface BlogCtaClickPayload {
  articleSlug?: string;
  category?: string;
  ctaType: string;
  destinationPath: string;
  sourcePage: string;
}

export interface BlogSharePayload {
  articleSlug: string;
  articleTitle: string;
  category: string;
  shareMethod: 'native' | 'copy_link';
  sourcePage: string;
}

export interface BlogReadProgressPayload {
  articleSlug: string;
  articleTitle: string;
  category: string;
  scrollPercentage: 50 | 90;
  sourcePage: string;
}

export interface PaperTradeActivityPayload {
  activityType:
    | 'order_submitted'
    | 'position_exit'
    | 'order_cancelled'
    | 'wallet_topup'
    | 'portfolio_reset'
    | 'watchlist_add'
    | 'watchlist_remove'
    | 'watchlist_created';
  productType?: 'delivery' | 'intraday' | 'mtf';
  orderType?: 'market' | 'limit' | 'sl' | 'sl_m';
  orderStatus?: string;
}

export interface ScreenerUsagePayload {
  screenerMode: 'swing' | 'intraday' | 'stock_analysis';
  action: 'scan_completed' | 'force_refresh' | 'signal_inspected' | 'analysis_completed' | 'view_mode_changed';
  trigger?: 'initial' | 'manual';
  viewMode?: 'simple' | 'advanced';
}

export interface ChartPatternLearningPayload {
  action: 'pattern_selected' | 'outcome_revealed' | 'variation_generated' | 'guide_opened';
  patternName?: string;
  patternCategory?: string;
  difficulty?: string;
  isLocked?: boolean;
}

export interface QuizCompletionPayload {
  quizMode: 'practice' | 'survival' | 'tournament' | 'landing_preview';
  completionScope: 'question' | 'session';
  difficulty?: string;
  isCorrect?: boolean;
  patternCategory?: string;
  roundsCompleted?: number;
  correctCount?: number;
  bestStreak?: number;
}

export interface SubscriptionCompletedPayload {
  planTier: 'beginner' | 'advanced';
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  paymentType?: 'subscription' | 'order';
  previousTier?: 'free' | 'beginner' | 'advanced';
}

export type GtagFunction = (...args: unknown[]) => void;

declare global {
  interface ImportMetaEnv {
    readonly VITE_GA_MEASUREMENT_ID?: string;
    readonly VITE_GOOGLE_ADS_ID?: string;
    readonly VITE_GOOGLE_ADS_SIGNUP_LABEL?: string;
  }

  interface Window {
    dataLayer?: Array<IArguments | Record<string, unknown>>;
    gtag?: GtagFunction;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }

  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}
