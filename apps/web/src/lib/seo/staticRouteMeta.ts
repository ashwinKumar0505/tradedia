import type { FeatureLandingRoute } from '../../features/feature-landing/types';
import { BRAND_NAME } from './constants';

export type LegalRouteKey = 'terms' | 'privacy' | 'refund-policy' | 'disclaimer' | 'contact';

export const FEATURE_LANDING_META: Record<
  FeatureLandingRoute,
  { label: string; title: string; description: string; keywords: string; ogImageAlt: string }
> = {
  '/paper-trading-india': {
    label: 'Paper Trading India',
    title: `Free Paper Trading in India – Virtual Trading | ${BRAND_NAME}`,
    description:
      'Practice stock trading with virtual money on Tradedia. Explore paper trading in India, test trading strategies and build confidence without risking real money.',
    keywords:
      'paper trading India, free paper trading website India, virtual stock trading India, free paper trading account India, best paper trading platform in India, Tradedia',
    ogImageAlt: `${BRAND_NAME} Free Paper Trading platform for Indian stocks`,
  },
  '/stock-screener': {
    label: 'Stock Screener',
    title: `AI Powered Stock Screener India – Intraday & Swing | ${BRAND_NAME}`,
    description:
      "Explore Tradedia's AI-powered stock screener for Indian stocks. Discover intraday and swing trading setups using technical indicators and chart patterns.",
    keywords:
      'stock screener India, AI powered stock screener, stock screener Indian stocks, intraday stock screener, swing stock screener, bullish stock screener, Tradedia',
    ogImageAlt: `${BRAND_NAME} AI Powered Stock Screener for Indian equities`,
  },
  '/swing-trading-stock-screener': {
    label: 'Swing Trading Stock Screener',
    title: `Swing Trading Stock Screener India – Daily EOD | ${BRAND_NAME}`,
    description:
      'Scan daily EOD NIFTY 500 charts for swing trading breakouts, Confirmed vs Watchlist setups, EMA trend alignment, and rule-based setup criteria on Tradedia.',
    keywords:
      'swing trading stock screener India, NSE EOD breakout screener, NIFTY 500 swing screener, daily candlestick screener India, Tradedia',
    ogImageAlt: `${BRAND_NAME} Swing Trading Stock Screener for daily EOD NSE charts`,
  },
  '/intraday-stock-screener': {
    label: 'Intraday Stock Screener',
    title: `Intraday Stock Screener India – 15-Min NSE Scans | ${BRAND_NAME}`,
    description:
      'Learn how 15-minute intraday scanning evaluates top 100 liquid NSE equities using Session VWAP, Opening Range Breakouts, and volume surges on Tradedia.',
    keywords:
      'intraday stock screener India, 15 minute NSE scanner, session VWAP screener, opening range breakout scanner India, Tradedia',
    ogImageAlt: `${BRAND_NAME} 15-Minute Intraday Stock Screener for NSE sessions`,
  },
  '/stock-technical-analysis': {
    label: 'Stock Technical Analysis',
    title: `Stock Technical Analysis India – AI Confidence & Backtests | ${BRAND_NAME}`,
    description:
      'Understand NSE stock technical analysis, how the 0–100 AI Confidence Score is measured from EMA, RSI, MACD, ADX, strategies & patterns, and 2-year backtests.',
    keywords:
      'stock technical analysis India, AI confidence score stock analysis, NSE stock analysis, historical chart pattern analysis, NSE stock backtesting, technical setup score, Tradedia',
    ogImageAlt: `${BRAND_NAME} Stock Technical Analysis, AI Confidence Score, and historical study methodology`,
  },
  '/guess-the-chart': {
    label: 'Guess the Chart Quiz',
    title: `Guess the Chart – Stock Market Chart Quiz | ${BRAND_NAME}`,
    description:
      "Test your chart reading skills with Tradedia's Guess the Chart stock market quiz. Practice 21 candlestick and chart patterns with instant candle reveals.",
    keywords:
      'Guess the Chart, chart pattern quiz, stock market quiz, candlestick quiz, trading quiz, trading practice game, Tradedia',
    ogImageAlt: `${BRAND_NAME} Guess the Chart interactive stock market chart quiz`,
  },
};

export const CORE_KEYWORDS =
  'Tradedia, paper trading in India, virtual trading India, AI stock screener India, NSE stock screener, learn chart patterns, candlestick patterns, Nifty 500 analysis';

export const PUBLIC_PAGE_COPY = {
  home: {
    title: `${BRAND_NAME} – Paper Trading in India, AI Stock Screener & Chart Patterns`,
    description:
      'Practice paper trading in India with virtual capital, scan Nifty 500 stocks using the Tradedia AI stock screener, and learn chart patterns interactively.',
    keywords: CORE_KEYWORDS,
  },
  learnHub: {
    title: `Learn Trading Chart & Candlestick Patterns | ${BRAND_NAME}`,
    description:
      'Learn stock market chart patterns and candlestick setups on Tradedia. Study bullish, bearish, reversal, continuation, and breakout patterns with clear rules.',
    keywords:
      'chart patterns, trading chart patterns, stock market chart patterns, candlestick trading chart patterns, bullish chart patterns, bearish chart patterns, reversal chart patterns, continuation chart patterns, breakout chart patterns, Tradedia',
    ogImageAlt: `Learn Stock Market Chart Patterns on ${BRAND_NAME}`,
  },
  chartPatternsPdf: {
    title: `Free Trading Chart Patterns PDF & Cheat Sheet | ${BRAND_NAME}`,
    description:
      'Download a free trading chart patterns PDF from Tradedia featuring candlestick, bullish, bearish, reversal and continuation patterns with visual examples.',
    keywords:
      'chart patterns PDF, candle chart patterns PDF, trading chart patterns PDF, all chart patterns PDF, chart patterns cheat sheet, Tradedia',
    ogImageAlt: `${BRAND_NAME} Free Trading Chart Patterns PDF & Cheat Sheet`,
  },
  pricing: {
    title: `Pricing & Plans – Paper Trading & AI Stock Screener | ${BRAND_NAME}`,
    description:
      'Compare Tradedia Free, Beginner, and Advanced plans for virtual paper trading in India, AI-powered Nifty 500 stock screening, and interactive chart pattern lessons.',
    keywords:
      'Tradedia pricing, paper trading India plans, AI stock screener subscription, virtual trading India, chart pattern library',
    ogImageAlt: `${BRAND_NAME} Pricing & Membership Plans`,
  },
  helpHub: {
    title: `Help Center – How to Use ${BRAND_NAME}, Guides & FAQs`,
    description:
      'Learn how to use Tradedia with step-by-step guides and video walkthroughs for Paper Trading, AI Stock Screener, Stock Analysis, Learn Charts, and Study.',
    keywords:
      'how to use Tradedia, Tradedia help center, Tradedia features, NSE paper trading guide, AI stock screener guide, CNC vs MIS, paper trading charges India',
    ogImageAlt: `${BRAND_NAME} Help Center – Feature Guides & Video Walkthroughs`,
  },
  stockProfitCalculator: {
    title: `Stock Profit & Loss Calculator India – INR P&L | ${BRAND_NAME}`,
    description:
      'Free INR stock profit and loss calculator for Indian equities. Compute gross P&L, net profit after brokerage and taxes, percentage return, and breakeven price.',
    keywords:
      'stock profit calculator India, stock loss calculator India, intraday P&L calculator, stock percentage return, breakeven calculator India, Tradedia',
    ogImageAlt: `${BRAND_NAME} Free INR Stock Profit and Loss Calculator`,
  },
  studyHub: {
    title: `Free Interactive Stock Market Courses & Workbooks India | ${BRAND_NAME}`,
    description:
      'Learn stock market trading with free interactive workbooks in India. Explore chapters, questions and answers, and practise with virtual money on Tradedia.',
    keywords:
      'interactive stock market courses, free stock market courses in India, stock market learning for beginners, interactive trading workbooks, stock market questions and answers, technical analysis learning, intraday trading education, paper trading practice, Tradedia',
    ogImageAlt: `${BRAND_NAME} Free Interactive Stock Market Courses & Workbooks India`,
  },
} as const;

export const LEGAL_META: Record<
  LegalRouteKey,
  { label: string; title: string; description: string }
> = {
  terms: {
    label: 'Terms of Service',
    title: `Terms of Service | ${BRAND_NAME}`,
    description:
      'Read Tradedia Terms of Service for educational paper trading in India, AI-powered stock screening tools, subscriptions, and Indian law disclosures.',
  },
  privacy: {
    label: 'Privacy Policy',
    title: `Privacy Policy | ${BRAND_NAME}`,
    description:
      'Learn how Tradedia collects, stores, and protects your account, virtual trading simulation data, Razorpay payment metadata, and consent-based analytics.',
  },
  'refund-policy': {
    label: 'Cancellation & Refund Policy',
    title: `Cancellation & Refund Policy | ${BRAND_NAME}`,
    description:
      'Review Tradedia subscription cancellation rules, 7-day first-time refund eligibility window, and Razorpay refund processing timelines.',
  },
  disclaimer: {
    label: 'SEBI & Market Risk Disclaimer',
    title: `SEBI & Market Risk Disclaimer | ${BRAND_NAME}`,
    description:
      'Statutory SEBI and market risk disclosures for Tradedia. Tradedia is an educational paper trading and chart learning platform, not a SEBI-registered adviser.',
  },
  contact: {
    label: 'Contact & Support',
    title: `Contact & Support | ${BRAND_NAME}`,
    description:
      'Contact Tradedia customer support, billing assistance, and our compliance team in Bengaluru, India for account or subscription questions.',
  },
};

export interface AuthGatedRouteMeta {
  title: string;
  description: string;
  robots: 'noindex, follow' | 'noindex, nofollow';
}

export const AUTH_GATED_META: Record<string, AuthGatedRouteMeta> = {
  '/trade': {
    title: `Paper Trading Desk | ${BRAND_NAME}`,
    description:
      'Sign in to Tradedia to practice risk-free virtual paper trading on NSE stocks with Delivery (CNC) and 5x Intraday (MIS) orders.',
    robots: 'noindex, follow',
  },
  '/screener': {
    title: `AI-Powered Swing Stock Screener | ${BRAND_NAME}`,
    description:
      'Sign in to scan Nifty 500 equities with Tradedia AI-powered swing trading strategies, technical scores, and 2-year historical backtests.',
    robots: 'noindex, follow',
  },
  '/screener/intraday': {
    title: `Intraday Stock Screener | ${BRAND_NAME}`,
    description:
      'Sign in to view 15-minute intraday stock setups and live technical signals across top liquid NSE stocks on Tradedia.',
    robots: 'noindex, follow',
  },
  '/screener/analysis': {
    title: `Stock Analysis & Backtesting | ${BRAND_NAME}`,
    description:
      'Sign in to run AI-powered technical analysis, financials, support/resistance levels, and 2-year strategy backtests on any Nifty 500 stock.',
    robots: 'noindex, follow',
  },
  '/quiz': {
    title: `Guess the Chart Quiz | ${BRAND_NAME}`,
    description:
      'Sign in to sharpen your candlestick and chart pattern reading skills in Tradedia Guess the Chart practice, survival, and challenge modes.',
    robots: 'noindex, follow',
  },
  '/quiz/play': {
    title: `Guess the Chart Arena | ${BRAND_NAME}`,
    description:
      'Sign in to play Guess the Chart on Tradedia and test your chart pattern recognition skills.',
    robots: 'noindex, follow',
  },
  '/profile': {
    title: `My Profile & Subscription | ${BRAND_NAME}`,
    description: 'Manage your Tradedia account, virtual capital limits, and subscription billing.',
    robots: 'noindex, nofollow',
  },
  '/admin': {
    title: `Admin Workspace | ${BRAND_NAME}`,
    description: 'Internal Tradedia administration workspace.',
    robots: 'noindex, nofollow',
  },
};
