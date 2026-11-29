import type { FeatureLandingContent } from '../types';

export const GUESS_CHART_CONTENT: FeatureLandingContent = {
  route: '/guess-the-chart',
  breadcrumbLabel: 'Guess the Chart Quiz',
  eyebrow: 'Interactive Stock Market & Candlestick Quiz',
  heroTitleStart: 'Guess the Chart –',
  heroTitleAccent: 'Test Your Chart Reading Skills',
  heroDescription:
    'Turn passive reading into active skill with Tradedia’s interactive chart pattern quiz and trading practice game. Study developing synthetic candlestick charts, predict whether price breaks up or down, watch the outcome unfold candle by candle, and learn the trading logic behind every setup.',
  heroBullets: [
    '21 classic reversal, continuation, breakout & price-action setups',
    'Instant candle-by-candle outcome reveal & playbook explanation',
    'Practice, 3-Life Survival & 10-Round Cash Challenge modes',
  ],
  illustration: {
    src: '/images/landing/interactive-learning.webp',
    alt: 'Tradedia Guess the Chart stock market quiz and candlestick pattern recognition game illustration',
    glowVariant: 'indigo-emerald',
  },
  primaryCta: {
    label: 'Play Guess the Chart',
    href: '/quiz',
    ctaId: 'play_guess_the_chart',
  },
  secondaryCta: {
    label: 'Study 21 Chart Patterns Free',
    href: '/learn',
    ctaId: 'guess_chart_open_library',
  },
  whatIsTitle: 'What Is Guess the Chart?',
  whatIsParagraphs: [
    'Guess the Chart is Tradedia’s interactive stock market quiz and trading practice game built to sharpen your candlestick and chart pattern recognition before you risk real money. Instead of memorizing static textbook diagrams in hindsight, you inspect a developing setup, make an UP (Buy) or DOWN (Sell) call, and immediately watch the next 20 candles play out.',
    'Every round in this candlestick quiz is procedurally generated as a synthetic educational chart based on 21 classic reversal, continuation, bilateral breakout, and liquidity trap templates — followed by plain-English explanations covering why the pattern formed, its entry trigger, invalidation level, and measured target.',
  ],
  featuresTitle: 'Quiz Modes, Difficulty Levels & What You Can Learn',
  featuresSubtitle:
    'Start free with daily Beginner practice and unlock deeper trading quiz challenges as your chart-reading consistency improves.',
  features: [
    {
      title: 'Practice Mode (Free & Paid)',
      badge: 'Free: 5/Day · Paid: Unlimited',
      description:
        'Build chart pattern recognition one synthetic setup at a time with zero countdown pressure, live accuracy and streak counters, and detailed post-answer lessons.',
    },
    {
      title: '3-Life Survival Mode',
      badge: 'Beginner & Advanced Plans',
      description:
        'Test discipline under pressure: start with three lives, lose one life on an incorrect read, and chain accurate calls to beat your personal best streak.',
    },
    {
      title: '10-Round Cash Challenge',
      badge: 'Advanced Plan',
      description:
        'Single-player 10-round trading practice game with ₹10,000 separate challenge cash, dynamic position sizing per round, and a complete end-of-session scorecard.',
    },
    {
      title: '4 Structured Difficulty Levels',
      badge: 'Beginner to Mixed',
      description:
        'Progress from Beginner (clean shapes and trends, Free+) to Intermediate (Beginner+), Advanced (institutional sweeps and traps), and Mixed Levels (Advanced).',
    },
    {
      title: 'Interactive Indicator & Chart Toggles',
      badge: 'EMA · SMA · Vol · RSI',
      description:
        'Switch between candlestick and line chart styles and toggle optional EMA 20, SMA 50, support/resistance lines, volume bars, and RSI momentum guides while reading setups.',
    },
    {
      title: 'Post-Answer Playbook & Performance Journal',
      badge: 'Learn Every Call',
      description:
        'Every question explains the underlying chart structure, entry trigger, stop-loss invalidation, and target rule — plus an Advanced Performance Journal tracking category win rates.',
    },
  ],
  stepsTitle: 'How the Guess the Chart Challenge Works',
  stepsSubtitle: 'Three quick steps that turn chart theory into active visual judgment.',
  steps: [
    {
      step: '01',
      title: 'Inspect the Developing Chart Setup',
      description:
        'Study the candlestick structure, support and resistance zones, volume behavior, and optional moving average overlays before the breakout occurs.',
    },
    {
      step: '02',
      title: 'Commit to UP (Buy) or DOWN (Sell)',
      description:
        'Make your directional call using on-screen buttons or B / S keyboard shortcuts — practicing decisive analysis instead of hindsight bias.',
    },
    {
      step: '03',
      title: 'Watch the Reveal & Review Pattern Rules',
      description:
        'See the next 20 candles play out step by step, compare your call against the pattern bias, and review the exact entry, stop-loss, and target rules.',
    },
  ],
  audienceTitle: 'Interactive Stock Market Learning That Builds Pattern Fluency',
  audienceSubtitle: 'Active recall strengthens visual chart pattern recognition far faster than passive reading.',
  audience: [
    {
      title: 'Beat Hindsight Bias on Real Structures',
      description:
        'Patterns look obvious after a move finishes. Committing to a call before the right side of the chart appears trains real-time visual recognition.',
    },
    {
      title: 'Master All 21 Core Chart Setups',
      description:
        'Reinforce Double Tops, Double Bottoms, Head & Shoulders, Wedges, Rectangles, Pennants, Triangles, and liquidity sweeps across randomized variations.',
    },
    {
      title: 'Learn Risk Invalidation Along With Entries',
      description:
        'Every post-round breakdown highlights where a setup fails, reinforcing stop-loss thinking alongside breakout confirmation.',
    },
  ],
  insightsSection: {
    id: 'guess-chart-ecosystem',
    title: 'How Guess the Chart Complements Learn Charts & Paper Trading',
    subtitle:
      'Use Tradedia’s educational modules together as a three-step path from concept to virtual execution.',
    items: [
      {
        title: '1. Study Rules in Learn Charts & the PDF',
        badge: 'Learn First',
        description:
          'Start in the Learn Charts interactive library or download the free Chart Patterns PDF Cheat Sheet to learn candlestick anatomy, support/resistance, and pattern rules.',
      },
      {
        title: '2. Drill Recognition in Guess the Chart',
        badge: 'Test Recall',
        description:
          'Use Guess the Chart as a focused candlestick and chart pattern quiz to see whether you can spot setups quickly before the breakout candles print.',
      },
      {
        title: '3. Apply Execution in Paper Trading',
        badge: 'Practise Virtually',
        description:
          'Move to the Tradedia Paper Trading Desk to rehearse real NSE order types, position sizing, statutory charges, and portfolio management with virtual money.',
      },
    ],
  },
  faqsTitle: 'Guess the Chart — Frequently Asked Questions',
  faqs: [
    {
      q: 'Can I try this stock market chart quiz before creating an account?',
      a: 'Yes. You can try up to 2 interactive synthetic chart challenges right on this page without signing in, and you can also study 8 foundational beginner chart patterns for free in Learn Charts or download the free Chart Patterns PDF with no login required.',
    },
    {
      q: 'Are Guess the Chart scenarios real historical stock charts?',
      a: 'No. Scenarios are procedurally generated synthetic educational charts modeled on 21 classic candlestick and price-action patterns so learners can practice clean setups repeatedly. They are strictly educational and do not predict real market outcomes.',
    },
    {
      q: 'What quiz limits apply on Free, Beginner, and Advanced plans?',
      a: 'Free Starter includes Practice Mode (Beginner difficulty, 5 questions/day). Beginner (₹299/mo) unlocks unlimited Practice, 3-Life Survival Mode, and Intermediate setups. Advanced (₹699/mo) adds the 10-Round Cash Challenge, Advanced & Mixed difficulties, and the Quiz Performance Journal.',
    },
    {
      q: 'Does Challenge Cash in the 10-Round Quiz affect my Paper Trading wallet?',
      a: 'No. The ₹10,000 challenge balance inside the 10-Round Cash Challenge is completely separate from your virtual paper trading portfolio on /trade.',
    },
  ],
  readingSection: {
    title: 'Study Before You Play',
    subtitle: 'Brush up on candlestick reading and keep a printable reference beside your quiz sessions.',
    links: [
      {
        href: '/chart-patterns-pdf',
        title: 'Free Trading Chart Patterns PDF & Cheat Sheet',
        description: 'Download our free 10-page printable guide covering candlestick, bullish, bearish, reversal, and continuation patterns.',
        ctaLabel: 'Download Free PDF',
      },
      {
        href: '/blog/how-to-read-candlestick-charts',
        title: 'How to Read Candlestick Charts for Beginners',
        description: 'Learn OHLC anatomy, Doji, Hammer, Shooting Star, Engulfing, Morning Star, and support/resistance basics.',
        ctaLabel: 'Read Candlestick Guide',
      },
    ],
  },
  relatedLinks: [
    {
      href: '/paper-trading-india',
      title: 'Free Paper Trading in India',
      description: 'Apply your chart-reading instincts on NSE stocks in your browser using ₹1L–₹50L in virtual capital.',
      ctaLabel: 'Explore Paper Trading',
    },
    {
      href: '/ai-stock-screener',
      title: 'AI Stock Screener India',
      description: 'Discover daily swing and 15-minute intraday setups across NIFTY 500 using rule-based chart analysis.',
      ctaLabel: 'Explore AI Stock Screener',
    },
    {
      href: '/learn',
      title: 'Learn Stock Market Chart Patterns',
      description: 'Read step-by-step guides and interactive demonstrations for 21 classic candlestick and chart setups.',
      ctaLabel: 'Open Learn Charts',
    },
  ],
  finalCta: {
    title: 'Ready to Test Your Chart-Reading Skills?',
    description:
      'Launch the Guess the Chart Arena with a free Tradedia account or review our free Learn Charts library first.',
    disclaimer:
      'Educational Disclaimer: Guess the Chart uses synthetic educational chart scenarios for pattern learning only. Recognizing chart patterns never guarantees future price movement, and nothing on Tradedia constitutes SEBI investment advice.',
  },
};
