import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import type { FeatureLandingContent } from '../types';

const SEBI_REGISTERED = isSebiRegisteredMode();

export const SWING_SCREENER_CONTENT: FeatureLandingContent = {
  route: '/swing-trading-stock-screener',
  breadcrumbLabel: 'Swing Trading Stock Screener',
  eyebrow: 'Daily EOD NSE Swing Screener',
  heroTitleStart: 'Swing Trading Stock Screener',
  heroTitleAccent: 'for NSE Equities',
  heroDescription: SEBI_REGISTERED
    ? 'Filter daily end-of-day (EOD) NSE charts for multi-day breakout, trend-following, and volume-backed swing setups. Compare Confirmed closes against Watchlist setups with transparent AI Confidence Scores (0–100) and reference risk-reward levels.'
    : 'Filter daily end-of-day (EOD) NSE charts for multi-day breakout, trend-following, and volume-backed swing setups. Compare Confirmed closes against Watchlist setups with transparent AI Confidence Scores (0–100) and pattern diagnostics.',
  heroBullets: [
    'Daily EOD candle scans across NIFTY 500 stocks — built for multi-day Delivery (CNC) study',
    'Separates Confirmed breakout closes from developing Watchlist setups',
    'Free Starter includes Top 3 previews · Beginner Top 15 · Advanced full NIFTY 500',
  ],
  illustration: {
    src: '/images/landing/swing-screener.webp',
    alt: 'Tradedia Swing Trading Stock Screener illustration showing sample daily EOD candlestick breakout chart, EMA 20 and EMA 50 alignment, setup score 88/100, and reference trade plan',
    glowVariant: 'emerald',
  },
  primaryCta: {
    label: 'Open Swing Screener',
    href: '/screener',
    ctaId: 'swing_pillar_open_screener',
  },
  secondaryCta: {
    label: 'Try Free Trading Demo',
    href: '/paper-trading-india#demo',
    ctaId: 'swing_pillar_open_demo',
  },
  whatIsTitle: 'How a Daily EOD Swing Trading Screener Works in India',
  whatIsParagraphs: [
    'Swing trading in Indian equities focuses on multi-day to multi-week price moves using Delivery (CNC) positions rather than rapid intraday scalping. Evaluating daily end-of-day (EOD) candles after the 3:30 PM IST NSE close removes intraday noise and highlights stocks where closing price, moving averages, and relative volume genuinely align.',
    'Instead of giving you an empty custom filter builder to guess formulas from scratch, Tradedia runs finite, deterministic EOD swing checks across NIFTY 500 equities and explains why each setup scored as Confirmed or Watchlist.',
  ],
  featuresTitle: 'What the Tradedia Swing Screener Evaluates on Daily Candles',
  featuresSubtitle: SEBI_REGISTERED
    ? 'Every screened setup shows its exact price-action inputs, invalidation level, and tier visibility.'
    : 'Every screened setup shows its price-action inputs, pattern alignment, and AI Confidence Score.',
  features: [
    {
      title: 'AI Confidence Score (0–100)',
      badge: 'Weighted Inputs',
      description:
        'Combines trend alignment (EMA 20/50/200), breakout structure, RSI momentum, and relative volume expansion into an interpretable 0–100 educational score — never a guaranteed win probability.',
    },
    {
      title: 'Confirmed vs Watchlist Tagging',
      badge: 'Close Discipline',
      description:
        'Distinguishes setups that already closed decisively above resistance with volume confirmation from developing Watchlist charts still testing a level.',
    },
    SEBI_REGISTERED
      ? {
          title: 'Reference Entry, Stop-Loss & Target Plan',
          badge: 'Risk Context',
          description:
            'Displays an illustrative entry zone, structural stop-loss invalidation, and target range so learners can calculate risk-reward ratios before practicing in Delivery (CNC) paper trading.',
        }
      : {
          title: 'Pattern & Indicator Breakdown',
          badge: 'Technical Context',
          description:
            'Highlights matched strategies, classical chart patterns, and objective market price context so learners can study setups independently before practicing in Delivery (CNC) paper trading.',
        },
  ],
  stepsTitle: 'How to Evaluate a Swing Setup Before Practising',
  stepsSubtitle: 'A disciplined three-step checklist to inspect any EOD swing candidate responsibly.',
  steps: [
    {
      step: '01',
      title: 'Check Trend Context & Breakout Close',
      description:
        'Verify that daily price closed cleanly above prior resistance with EMA 20 positioned above EMA 50 rather than chasing an extended vertical candle.',
    },
    {
      step: '02',
      title: 'Inspect Volume & Failure Cases',
      description:
        'Confirm above-average daily volume on the breakout day and identify what price close would invalidate the setup (failed breakout / bull trap).',
    },
    {
      step: '03',
      title: 'Rehearse Position Sizing in Paper Trading',
      description:
        'Use the 1-click Paper Trading handoff (included on Free, Beginner & Advanced) to test Delivery (CNC) sizing and stop-loss placement using virtual capital.',
    },
  ],
  audienceTitle: 'Swing Screener Access by Plan',
  audienceSubtitle: 'Start with free daily previews and upgrade only if you need broader NIFTY 500 coverage.',
  audience: [
    {
      title: 'Free Starter (₹0)',
      badge: 'Top 3 Previews',
      description:
        'Preview the Top 3 daily EOD swing setups with setup scores, reasoning notes, and 1-click handoff to ₹1,00,000 Delivery (CNC) paper trading.',
    },
    {
      title: 'Beginner Package (₹249/mo)',
      badge: 'Top 15 Setups',
      description:
        'Unlocks Top 15 daily swing setups alongside 15 stock analyses/day with company financials and ₹10,00,000 virtual capital.',
    },
    {
      title: 'Advanced Package (₹599/mo · 7-Day Trial ₹9)',
      badge: 'Full NIFTY 500',
      description:
        'Unlocks all matching NIFTY 500 EOD swing setups, manual scan refresh, and unlimited Advanced Mode stock analysis with 2-year backtests.',
    },
  ],
  insightsSection: {
    id: 'swing-limitations',
    title: 'When Daily Swing Setups Fail (Key Limitations)',
    subtitle: 'Understanding failure modes is essential before trusting any EOD breakout scan.',
    items: [
      {
        title: 'Overnight Gaps & Earnings Shocks',
        badge: 'Gap Risk',
        description:
          'Daily EOD scans cannot predict after-hours corporate announcements, quarterly earnings surprises, or global macro gaps at the 9:15 AM NSE open.',
      },
      {
        title: 'False Breakouts in Choppy Markets',
        badge: 'Regime Risk',
        description:
          'When NIFTY 50 is range-bound or trending lower, breakouts on weak volume frequently reverse back inside resistance within 1–3 sessions.',
      },
      {
        title: 'Educational Research Only',
        badge: 'Not SEBI Advice',
        description: SEBI_REGISTERED
          ? 'All scores, entry zones, and reference targets are automated rule outputs for study and paper trading — never SEBI-registered recommendations.'
          : 'All AI Confidence Scores, chart patterns, and strategy tags are automated technical outputs for study and paper trading — never SEBI-registered recommendations or entry/exit calls.',
      },
    ],
  },
  faqsTitle: 'Swing Trading Stock Screener India — FAQs',
  faqs: [
    {
      q: 'What timeframe does the Tradedia Swing Trading Screener use?',
      a: 'It scans daily end-of-day (EOD) NSE equity candles so swing learners evaluate completed daily closes without intraday noise.',
    },
    {
      q: 'Can I build arbitrary custom scan formulas like a query language?',
      a: 'No. Tradedia runs a curated set of deterministic trend, breakout, momentum, and classical pattern rules across NIFTY 500 so beginners can inspect clear reasoning without writing filter syntax.',
    },
    {
      q: 'Does a high Technical Setup Score guarantee a profitable swing trade?',
      a: 'No. A high score only indicates multiple historical price and volume criteria aligned on the latest daily candle. Every breakout can fail and requires independent analysis and stop-loss discipline.',
    },
  ],
  readingSection: {
    title: 'Continue Learning Swing & Technical Screening',
    subtitle: 'Pair EOD scanning with structured guides and related screener workflows.',
    links: [
      {
        href: '/blog/ai-stock-screener-for-swing-trading',
        title: 'How to Use an AI Stock Screener for Swing Trading in India',
        description: 'Deep-dive editorial guide to filtering daily NSE setups with moving averages, RSI, and volume.',
        ctaLabel: 'Read Swing Guide',
      },
      {
        href: '/help/cnc-vs-mis',
        title: 'CNC vs MIS: Why Swing Trades Use Delivery',
        description: 'Compare 1x Delivery margin rules against 5x Intraday square-off before placing virtual trades.',
        ctaLabel: 'Read CNC vs MIS',
      },
    ],
  },
  relatedLinks: [
    {
      href: '/stock-screener',
      title: 'Stock Screener India Hub',
      description: 'Compare all three Tradedia screening modules: Swing, 15-Min Intraday, and Stock Analysis.',
      ctaLabel: 'Back to Screener Hub',
    },
    {
      href: '/intraday-stock-screener',
      title: 'Intraday Stock Screener India',
      description: 'See how 15-minute session scans track VWAP, opening range breakouts, and volume spikes.',
      ctaLabel: 'Explore Intraday Screener',
    },
    {
      href: '/stock-technical-analysis',
      title: 'Stock Technical Analysis India',
      description: 'Learn how to interpret weighted indicators and 2-year historical strategy backtest metrics.',
      ctaLabel: 'Explore Stock Analysis',
    },
  ],
  finalCta: {
    title: 'Preview Daily NSE Swing Setups for Free',
    description:
      'Open the signed-in Swing Screener to inspect Top 3 daily setups free, or practice Delivery (CNC) execution in our browser demo first.',
    disclaimer: SEBI_REGISTERED
      ? 'Not SEBI Registered · Educational Purpose Only: Tradedia swing screener scores and reference levels are rule-based educational illustrations, not investment advice.'
      : 'Not SEBI Registered · Educational Purpose Only: Tradedia swing screener setups and AI Confidence Scores are rule-based educational illustrations, not investment advice or entry/exit targets.',
  },
};
