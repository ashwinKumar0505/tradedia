import { GUESS_CHART_CONTENT } from './guessChartContent';
import { INTRADAY_SCREENER_CONTENT } from './intradayScreenerContent';
import { PAPER_TRADING_CONTENT } from './paperTradingContent';
import { SCREENER_LANDING_CONTENT } from './screenerLandingContent';
import { STOCK_ANALYSIS_CONTENT } from './stockAnalysisContent';
import { SWING_SCREENER_CONTENT } from './swingScreenerContent';
import type { FeatureLandingContent, FeatureLandingRoute } from '../types';

export const FEATURE_LANDING_CONTENT: Record<FeatureLandingRoute, FeatureLandingContent> = {
  '/paper-trading-india': PAPER_TRADING_CONTENT,
  '/stock-screener': SCREENER_LANDING_CONTENT,
  '/swing-trading-stock-screener': SWING_SCREENER_CONTENT,
  '/intraday-stock-screener': INTRADAY_SCREENER_CONTENT,
  '/stock-technical-analysis': STOCK_ANALYSIS_CONTENT,
  '/guess-the-chart': GUESS_CHART_CONTENT,
};

export function getFeatureLandingContent(pathname: string): FeatureLandingContent | null {
  if (pathname in FEATURE_LANDING_CONTENT) {
    return FEATURE_LANDING_CONTENT[pathname as FeatureLandingRoute];
  }
  return null;
}
