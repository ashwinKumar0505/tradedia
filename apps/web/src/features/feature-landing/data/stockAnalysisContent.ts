import type { FeatureLandingContent } from '../types';
import { AI_CONFIDENCE_METHODOLOGY } from './aiConfidenceMethodology';

export const STOCK_ANALYSIS_CONTENT: FeatureLandingContent = {
  route: '/stock-technical-analysis',
  breadcrumbLabel: 'Stock Technical Analysis',
  eyebrow: 'NIFTY 500 Technical & Historical Study',
  heroTitleStart: 'Stock Technical Analysis',
  heroTitleAccent: 'with Transparent Backtests',
  heroDescription:
    'Learn how Tradedia’s AI Confidence Score (0–100), weighted technical indicators, support and resistance zones, company financials, and 2-year historical strategy backtests work on NSE equities — with transparent scoring math, sample-size warnings, and plain-English explanations.',
  heroBullets: [
    'AI Confidence Score (0–100, capped at 95) backed by transparent EMA, RSI, MACD, ADX, volume, strategy & pattern weights',
    'Simple Mode included free (3/day) · Financials & levels on Beginner (15/day)',
    'Advanced Mode unlocks unlimited analyses, pattern detection & 2-year stock backtests',
  ],
  illustration: {
    src: '/images/landing/stock-analysis.webp',
    alt: 'Tradedia Stock Technical Analysis illustration showing sample candlestick chart with support and resistance, RSI and MACD subplots, AI Score 84/100, and historical study curve with Past does not equal Future note',
    glowVariant: 'indigo-emerald',
  },
  primaryCta: {
    label: 'Analyse a Stock',
    href: '/screener/analysis',
    ctaId: 'analysis_pillar_open_tool',
  },
  secondaryCta: {
    label: 'Study 21 Chart Patterns',
    href: '/learn',
    ctaId: 'analysis_pillar_open_learn',
  },
  whatIsTitle: 'How to Read Technical Analysis & Backtested Setups Properly',
  whatIsParagraphs: [
    'Most retail portals dump a green “Strong Buy” meter without explaining which indicators drove the label or whether those rules ever worked historically on that stock. Tradedia’s Stock Analysis module breaks every NIFTY 500 symbol into an inspectable 0–100 AI Confidence Score (Technical Setup Score) built from four weighted layers: EMA trend structure, momentum and volume/VWAP, deterministic strategy triggers, and candlestick or chart patterns — minus bearish pattern penalties.',
    'Alongside the score, you can inspect support and resistance zones, yearly and quarterly company financials, and — in Advanced Mode — a 2-year historical rule backtest showing total historical setups on the stock, win rate, target precision, and whether the sample size is too small to draw conclusions.',
  ],
  featuresTitle: 'Inside Tradedia’s Stock Technical Analysis Output',
  featuresSubtitle:
    'Built to teach how quantitative technical indicators, AI Confidence scoring, and historical studies work together — including their blind spots.',
  features: [
    {
      title: 'AI Confidence Score (0–100, Capped at 95)',
      badge: 'Explainable Formula',
      description:
        'Combines EMA 20/50/200 trend (25 pts), RSI/MACD/ADX/VWAP & volume (25 pts), rule-based strategies (32 pts), and chart patterns (18 pts) minus bearish penalties — every reading and weight is shown openly.',
    },
    {
      title: 'Support, Resistance & Company Financials',
      badge: 'Beginner & Advanced',
      description:
        'Combine technical price zones with yearly and quarterly revenue, net profit, and valuation ratios so you never inspect a chart blind to underlying business trends.',
    },
    {
      title: '2-Year Historical Strategy Backtest',
      badge: 'Advanced Mode',
      description:
        'Inspect historical signal count, target hit rate, net average return per setup, and explicit low-sample warnings so you learn to evaluate statistical evidence critically.',
    },
  ],
  aiConfidenceMethodology: AI_CONFIDENCE_METHODOLOGY,
  stepsTitle: 'A Responsible 3-Step Stock Analysis Checklist',
  stepsSubtitle: 'Turn raw indicator numbers into an objective educational study.',
  steps: [
    {
      step: '01',
      title: 'Inspect the AI Confidence Score & Trend Drivers',
      description:
        'Check how the 0–100 AI Confidence Score was earned — verify whether price is above EMA 50/200 and whether RSI, MACD, ADX, and volume genuinely confirm or if bearish penalties are dragging the score down.',
    },
    {
      step: '02',
      title: 'Check Support/Resistance & Invalidation',
      description:
        'Locate nearby resistance ceilings where breakouts may stall and support floors where a bullish thesis is clearly invalidated.',
    },
    {
      step: '03',
      title: 'Audit Historical Sample Size & Caveats',
      description:
        'When reviewing 2-year backtest metrics in Advanced Mode, always check total historical signal count first — a high win rate over only 3 or 4 historical signals is statistically inconclusive.',
    },
  ],
  audienceTitle: 'Stock Analysis Access by Tier',
  audienceSubtitle: 'Every Tradedia plan includes daily NIFTY 500 technical analysis access.',
  audience: [
    {
      title: 'Free Starter (₹0)',
      badge: '3 Analyses / Day',
      description:
        'Run 3 Simple-Mode technical analyses per day on any NIFTY 500 stock with plain-English outlook summaries and 1-click Paper Trading handoff.',
    },
    {
      title: 'Beginner Package (₹249/mo)',
      badge: '15 / Day + Financials',
      description:
        'Unlocks 15 analyses per day plus yearly/quarterly company financials and key support/resistance price levels.',
    },
    {
      title: 'Advanced Package (₹599/mo · 7-Day Trial ₹9)',
      badge: 'Unlimited + 2Y Backtests',
      description:
        'Unlocks unlimited analyses and Advanced Mode: full weighted indicator table, chart pattern detection, active strategy checklist, and 2-year historical strategy backtests.',
    },
  ],
  insightsSection: {
    id: 'backtest-methodology',
    title: 'Backtest Methodology & Statistical Limitations',
    subtitle: 'Honest boundaries every Indian stock market learner must understand before trusting historical numbers.',
    items: [
      {
        title: 'Window, Costs & Slippage',
        badge: 'Assumptions Matter',
        description:
          'Historical backtests evaluate fixed mechanical rules over a rolling 2-year daily window. Live execution introduces brokerage, STT, stamp duty, bid-ask slippage, and circuit limits that can reduce realized returns.',
      },
      {
        title: 'Sample Size & Survivorship Bias',
        badge: 'Statistical Rigor',
        description:
          'Studying today’s NIFTY 500 constituents excludes companies removed after poor performance (survivorship bias), and small signal counts on an individual stock are inconclusive.',
      },
      {
        title: 'Past Performance ≠ Future Returns',
        badge: 'SEBI Disclosure',
        description:
          'Regime changes, interest-rate cycles, and earnings shocks invalidate historical patterns regularly. Tradedia is not SEBI-registered and never provides target-price recommendations.',
      },
    ],
  },
  faqsTitle: 'Stock Technical Analysis India — FAQs',
  faqs: [
    {
      q: 'How is Tradedia’s AI Confidence Score (0–100) measured?',
      a: 'It is a deterministic rule-based score summed across four weighted pillars on completed daily NSE candles: EMA 20/50/200 trend alignment (up to 25 pts), Momentum, ADX & 20-day VWAP/Volume (up to 25 pts: RSI 7, MACD 6.5, ADX 6, VWAP/Volume 5.5), 9 deterministic swing strategies (up to 32 pts), and bullish candlestick/chart patterns (up to 18 pts). Each detected bearish pattern deducts 8.5 points, and the final score is clipped to 0–95.',
    },
    {
      q: 'Why is the AI Confidence Score capped at 95/100, and does 85 mean an 85% chance of profit?',
      a: 'No. The AI Confidence Score measures multi-factor technical condition alignment, not a calibrated win probability. It is deliberately capped at 95/100 because no combination of technical indicators can guarantee future price direction.',
    },
    {
      q: 'Is Tradedia Stock Analysis giving me a “buy today” or target-price recommendation?',
      a: 'No. Tradedia is strictly an educational technical analysis platform and is not SEBI-registered. AI Confidence Scores, technical levels, and backtests illustrate rule-based historical chart structure only.',
    },
    {
      q: 'Which plans include the 2-year historical strategy backtest?',
      a: 'Free Starter (3/day) and Beginner (15/day, adding financials and support/resistance levels) use Simple Mode. The stock-specific 2-year historical strategy backtest and full weighted indicator table are part of Advanced Mode on the Advanced Package (₹599/mo, with a ₹9 7-day trial).',
    },
    {
      q: 'Why does a backtest flag “low sample size” on some NSE stocks?',
      a: 'Strict technical rules may trigger only a handful of times on a single stock over two years. Flagging small samples reminds learners not to overfit decisions to 3–5 historical data points.',
    },
  ],
  readingSection: {
    title: 'Deepen Your Technical Analysis Foundation',
    subtitle: 'Combine indicator study with candlestick pattern literacy and hands-on quizzes.',
    links: [
      {
        href: '/blog/how-to-read-candlestick-charts',
        title: 'How to Read Candlestick Charts for Beginners',
        description: 'Learn candle anatomy, wicks, support/resistance context, and multi-candle reversal patterns.',
        ctaLabel: 'Read Candlestick Guide',
      },
      {
        href: '/chart-patterns-pdf',
        title: 'Free Trading Chart Patterns PDF Cheat Sheet',
        description: 'Download a printable visual reference of bullish, bearish, reversal, and continuation patterns.',
        ctaLabel: 'Download Free PDF',
      },
    ],
  },
  relatedLinks: [
    {
      href: '/stock-screener',
      title: 'Stock Screener India Hub',
      description: 'Explore Swing EOD, 15-Minute Intraday, and Stock Analysis together.',
      ctaLabel: 'Back to Screener Hub',
    },
    {
      href: '/swing-trading-stock-screener',
      title: 'Swing Trading Stock Screener',
      description: 'Scan daily EOD NIFTY 500 charts for Confirmed vs Watchlist breakout setups.',
      ctaLabel: 'Explore Swing Screener',
    },
    {
      href: '/guess-the-chart',
      title: 'Guess the Chart Practice Quiz',
      description: 'Test whether you can spot pattern breakouts and invalidations on hidden charts.',
      ctaLabel: 'Play Guess the Chart',
    },
  ],
  finalCta: {
    title: 'Learn Technical Analysis Without Black-Box Guesswork',
    description:
      'Run 3 free NIFTY 500 stock analyses per day in your browser, or study our interactive 21-pattern library first.',
    disclaimer:
      'Not SEBI Registered · Educational Purpose Only: AI Confidence Scores, technical indicators, and 2-year backtests are for educational research only and cannot predict future stock performance.',
  },
};
