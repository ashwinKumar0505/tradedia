import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import type { FeatureLandingContent } from '../types';

const SEBI_REGISTERED = isSebiRegisteredMode();

export const SCREENER_LANDING_CONTENT: FeatureLandingContent = {
  route: '/stock-screener',
  breadcrumbLabel: 'Stock Screener',
  eyebrow: 'NIFTY 500 Technical & Quantitative Stock Screener',
  heroTitleStart: 'AI Powered Stock Screener',
  heroTitleAccent: 'for Indian Stocks',
  heroDescription:
    'Scan Indian stocks faster with Tradedia’s AI-powered stock screener. Discover intraday and swing trading setups across NSE equities using rule-based technical indicators, classical chart pattern recognition, 2-year historical backtests, and plain-English quantitative commentary.',
  heroBullets: [
    'Swing Stock Screener on daily EOD candles (up to NIFTY 500 coverage)',
    '15-Min Intraday Stock Screener across the top 100 liquid NSE stocks',
    'Stock Analysis with technical indicators, financials & 2-year backtests',
  ],
  illustration: {
    src: '/images/landing/stock-screener.webp',
    alt: 'Tradedia AI Powered Stock Screener for Indian stocks showcasing intraday stock screener, swing stock screener, technical indicators, confidence scores, and historical backtests',
    glowVariant: 'blue-cyan',
  },
  primaryCta: {
    label: 'Explore Stock Screener',
    href: '/screener',
    ctaId: 'explore_stock_screener',
  },
  secondaryCta: {
    label: 'See Screener Plan Limits',
    href: '/pricing',
    ctaId: 'screener_view_pricing',
  },
  whatIsTitle: 'What Is a Stock Screener for Indian Stocks?',
  whatIsParagraphs: [
    'A stock screener filters hundreds of NSE-listed equities using objective price, volume, and indicator rules so you do not have to inspect 500 charts manually. Instead of relying on unverified tips, an intraday and swing stock screener highlights Indian stocks whose current chart structure aligns with repeatable technical conditions.',
    'Tradedia combines quantitative multi-indicator scoring (0–100), classical chart pattern recognition (such as Ascending Triangles, Double Bottoms, Bullish Engulfing, Morning Star, and 20-Day or 55-Day range breakouts), 2-year historical strategy backtests, and plain-English technical commentary — strictly for educational research.',
  ],
  featuresTitle: 'Intraday, Swing & Quantitative Stock Screening Modules',
  featuresSubtitle:
    'Three integrated modules built for Indian equity research, with transparent plan coverage and refresh rules.',
  features: [
    {
      title: 'Swing Trading Stock Screener',
      badge: 'Daily EOD Candles',
      description: SEBI_REGISTERED
        ? 'Evaluates NSE Nifty 500 stocks on daily end-of-day closes for breakout, trend-following, and bullish momentum setups with 0–100 confidence scores, Confirmed vs Watchlist states, and reference entry, target, and stop-loss levels. Free includes Top 3 Nifty 500 previews; Beginner unlocks Top 15; Advanced unlocks all matching Nifty 500 setups.'
        : 'Evaluates NSE Nifty 500 stocks on daily end-of-day closes for breakout, trend-following, and momentum setups with 0–100 AI Confidence Scores, Confirmed vs Watchlist states, and pattern diagnostics. Free includes Top 3 Nifty 500 previews; Beginner unlocks Top 15; Advanced unlocks all matching Nifty 500 setups.',
    },
    {
      title: '15-Min Intraday Stock Screener',
      badge: 'Top 100 Liquid NSE',
      description:
        'Scans the top 100 liquid NSE stocks on 15-minute candles during market hours (9:15 AM – 3:30 PM IST) using Session VWAP, EMA-9 institutional pullbacks, opening range breakouts (ORB), and Bollinger expansion with volume surges. Beginner unlocks Top 5 setups; Advanced unlocks full results with automatic refresh.',
    },
    {
      title: 'Stock Analysis (Any NIFTY 500 Symbol)',
      badge: 'Technical + Financials',
      description: SEBI_REGISTERED
        ? 'Search any NIFTY 500 stock for a quantitative technical outlook (Bullish technical setup, Neutral / Wait, or Bearish / Caution), weighted indicator table, support and resistance zones, quarterly/annual financials, and 2-year strategy backtests. Free includes 3 Simple-Mode analyses/day; Beginner unlocks 15/day; Advanced unlocks unlimited Advanced Mode.'
        : 'Search any NIFTY 500 stock for a quantitative trend outlook, AI Confidence Score (0–100), weighted indicator table, support and resistance zones, quarterly/annual financials, and 2-year strategy backtests. Free includes 3 Simple-Mode analyses/day; Beginner unlocks 15/day; Advanced unlocks unlimited Advanced Mode.',
    },
  ],
  stepsTitle: 'Quantitative Screening Methodology on Tradedia',
  stepsSubtitle: 'A transparent, rule-based pipeline from NSE candle history to plain-English technical study notes.',
  steps: [
    {
      step: '01',
      title: 'Technical Indicator & Pattern Detection',
      description:
        'The analytics engine computes EMA 20/50/200, EMA 9, RSI, MACD, Bollinger Bands, 20-day and Session VWAP, relative volume, and classical chart patterns on daily or 15-minute NSE candles.',
    },
    {
      step: '02',
      title: 'AI Confidence Score & 2-Year Backtests',
      description: SEBI_REGISTERED
        ? 'Aligned technical checks are combined into a 0–100 AI Confidence Score with Confirmed or Watchlist tagging, reference risk-reward levels, and 2-year historical strategy context.'
        : 'Aligned technical checks are combined into a 0–100 AI Confidence Score with Confirmed or Watchlist tagging, pattern detection, and 2-year historical strategy context.',
    },
    {
      step: '03',
      title: 'Plain-English Insights & Paper Trading Handoff',
      description:
        'Read clear explanations for every indicator weight, check company financials, and send screened setups into Tradedia Paper Trading to test execution without real risk.',
    },
  ],
  audienceTitle: 'Available Free Features & Why Learners Use the Screener',
  audienceSubtitle: 'Explore core Indian stock screening tools for free before deciding whether you need expanded limits.',
  audience: [
    {
      title: 'Free Plan Screening Access',
      badge: 'Included Free',
      description:
        'Every Free Starter account includes Top 3 Swing Screener signal previews, 3 Simple-Mode Stock Analyses per day on NIFTY 500 stocks, and 1-click handoff to Paper Trading.',
    },
    {
      title: 'Transparent Indicator Weights',
      badge: 'Educational Clarity',
      description:
        'Instead of opaque scores, each analysis breaks down trend, momentum, volume, and chart pattern contributions in plain English so beginners learn how indicators interact.',
    },
    {
      title: 'Direct Bridge to Virtual Execution',
      badge: 'Screen → Practise',
      description:
        'Move from Swing Screener setups or Stock Analysis straight into Tradedia Paper Trading on every plan (with intraday handoff on Advanced) to rehearse entries and exits safely.',
    },
  ],
  insightsSection: {
    id: 'screener-limitations',
    title: 'Screening Limitations & Risk Disclosures',
    subtitle:
      'Quantitative screeners organize market data objectively, but every technical tool carries important boundaries.',
    items: [
      {
        title: 'No Guaranteed Accuracy or Profits',
        badge: 'Probabilistic Only',
        description:
          'Technical indicators and chart patterns reflect historical price and volume behavior. Tradedia never guarantees profitable signals, breakout success, or future stock returns.',
      },
      {
        title: 'Data Cadence & Backtest Limits',
        badge: 'Methodology',
        description:
          'Swing scans rely on daily EOD closes, intraday scans evaluate 15-minute bars (with 5-minute refresh on Advanced), and 2-year backtests cannot anticipate sudden news, earnings gaps, or regime shifts.',
      },
      {
        title: 'Educational Research, Not SEBI Advice',
        badge: 'Compliance',
        description:
          'Tradedia is an educational screening and simulation platform — not a SEBI-registered Research Analyst or Investment Adviser. Always perform independent due diligence.',
      },
    ],
  },
  faqsTitle: 'Stock Screener India — Frequently Asked Questions',
  faqs: [
    {
      q: 'What is included for free in the Tradedia stock screener?',
      a: 'Free Starter accounts include Top 3 Swing Screener setup previews on daily NSE candles, 3 Simple-Mode Stock Analyses per day across NIFTY 500 stocks, and 1-click handoff into Paper Trading. Beginner (₹249/mo) unlocks Top 15 Swing setups, Top 5 intraday signals, and 15 analyses/day with company financials and support/resistance levels. Advanced (₹599/mo · 7-day trial at ₹9) unlocks full NIFTY 500 swing coverage, full Top 100 liquid intraday results with 15-minute auto-refresh, and unlimited Advanced Mode analyses with weighted indicators and 2-year historical backtests.',
    },
    {
      q: 'Which timeframes, indicators, and chart patterns does the screener evaluate?',
      a: 'The Swing Screener uses daily EOD candles and the Intraday Screener uses 15-minute candles during NSE hours (9:15 AM – 3:30 PM IST). Indicators include EMA 20/50/200, EMA 9, RSI, MACD, Bollinger Bands, 20-day and Session VWAP, and relative volume, alongside patterns such as Ascending Triangle, Double Bottom, Bullish Engulfing, Morning Star, Bullish Marubozu, and 20-day or 55-day range breakouts.',
    },
    {
      q: 'Are screener setups guaranteed profitable trades or SEBI stock tips?',
      a: SEBI_REGISTERED
        ? 'No. Tradedia is not SEBI-registered and does not offer stock tips, personalized investment advice, or guaranteed returns. All AI Confidence Scores, reference entry/target/stop-loss levels, and technical notes are automated educational research.'
        : 'No. Tradedia is not SEBI-registered and does not offer stock tips, entry/exit targets, personalized investment advice, or guaranteed returns. All AI Confidence Scores, technical setups, and indicator notes are automated educational research.',
    },
    {
      q: 'Do 2-year historical strategy backtests predict future stock performance?',
      a: 'Never. Backtests illustrate how fixed technical rules performed on historical NSE price series, but market conditions evolve and historical win rates do not guarantee future performance.',
    },
  ],
  readingSection: {
    title: 'In-Depth Stock Screener Guides',
    subtitle: 'Learn how to interpret swing and 15-minute intraday screening signals responsibly.',
    links: [
      {
        href: '/blog/best-free-stock-screeners-in-india',
        title: 'Best Free Stock Screeners in India for 2026: Complete Comparison',
        description: 'Compare top free Indian NSE technical, fundamental, and AI-assisted stock screeners side by side.',
        ctaLabel: 'Compare Stock Screeners',
      },
      {
        href: '/blog/ai-stock-screener-for-swing-trading',
        title: 'How to Use an AI Stock Screener for Swing Trading in India',
        description: 'Step-by-step guide to filtering daily EOD NSE setups with moving averages, RSI, volume, and backtests.',
        ctaLabel: 'Read Swing Screener Guide',
      },
      {
        href: '/blog/intraday-stock-screener-guide',
        title: 'How to Use an Intraday Stock Screener in India',
        description: 'Understand 15-minute candle scanning, Session VWAP, ORB breakouts, and intraday risk timing rules.',
        ctaLabel: 'Read Intraday Screener Guide',
      },
    ],
  },
  relatedLinks: [
    {
      href: '/paper-trading-india',
      title: 'Free Paper Trading in India',
      description: 'Test screened swing and intraday setups using ₹1L–₹50L virtual capital before risking real money.',
      ctaLabel: 'Explore Paper Trading',
    },
    {
      href: '/learn',
      title: 'Learn Stock Market Chart Patterns',
      description: 'Master the reversal, continuation, breakout, and candlestick structures detected by technical screeners.',
      ctaLabel: 'Open Learn Charts',
    },
    {
      href: '/guess-the-chart',
      title: 'Guess the Chart Quiz',
      description: 'Train your visual chart pattern recognition with interactive candlestick prediction challenges.',
      ctaLabel: 'Explore Guess the Chart',
    },
  ],
  finalCta: {
    title: 'Ready to Screen Indian Stocks with Quantitative Rules?',
    description:
      'Create a free Tradedia account in your browser to preview the Swing Stock Screener and run technical analysis on NIFTY 500 stocks.',
    disclaimer:
      'SEBI & Research Disclaimer: Tradedia is an educational screening and technical analysis platform, not a SEBI-registered Research Analyst, Investment Adviser, or Stock Broker. Screener outputs, technical indicators, and historical backtests are educational only and never guarantee accuracy or future returns.',
  },
};
