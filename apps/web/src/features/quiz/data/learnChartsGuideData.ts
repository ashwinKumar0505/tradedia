export interface LearnGuideGroup {
  id: string;
  title: string;
  badge: string;
  summary: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}

export interface LearnResourceLink {
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export const LEARN_CHARTS_SEO_INTRO = {
  h1: 'Learn Stock Market Chart Patterns',
  subtitle:
    'Study trading chart patterns and candlestick formations interactively on Tradedia. Review bullish, bearish, reversal, continuation, and breakout setups with plain-English entry triggers, invalidation levels, and measured targets.',
};

export const LEARN_GUIDE_GROUPS: readonly LearnGuideGroup[] = [
  {
    id: 'candlestick-patterns',
    title: 'Candlestick Patterns',
    badge: 'OHLC Basics',
    summary:
      'Candlestick trading chart patterns summarize open, high, low, and close (OHLC) pressure within one to three bars — including Doji, Hammer, Shooting Star, Engulfing, and Morning/Evening Star formations.',
    links: [
      { label: 'Candlestick Charts Beginner Guide', href: '/blog/how-to-read-candlestick-charts' },
      { label: 'Chart Patterns Cheat Sheet', href: '/blog/chart-patterns-cheat-sheet-guide' },
      { label: 'Free Chart Patterns PDF', href: '/chart-patterns-pdf' },
    ],
  },
  {
    id: 'bullish-patterns',
    title: 'Bullish Chart Patterns',
    badge: 'Upward Bias',
    summary:
      'Bullish share market chart patterns signal potential upside breakouts or recoveries after sellers lose momentum at support or following an uptrend pause.',
    links: [
      { label: 'Double Bottom', href: '/learn/double-bottom' },
      { label: 'Bullish Rectangle', href: '/learn/bullish-rectangle-consolidation' },
      { label: 'Bullish Pennant', href: '/learn/bullish-pennant' },
      { label: 'Trampoline Bounce', href: '/learn/the-trampoline-bounce' },
    ],
  },
  {
    id: 'bearish-patterns',
    title: 'Bearish Chart Patterns',
    badge: 'Downward Bias',
    summary:
      'Bearish chart patterns highlight overhead supply, buyer exhaustion, or broken support floors where downward breakdowns frequently follow confirmation closes.',
    links: [
      { label: 'Double Top', href: '/learn/double-top' },
      { label: 'Bearish Rectangle', href: '/learn/bearish-rectangle-consolidation' },
      { label: 'Bearish Pennant', href: '/learn/bearish-pennant' },
      { label: 'Broken Floor Slip', href: '/learn/the-broken-floor-slip' },
    ],
  },
  {
    id: 'reversal-patterns',
    title: 'Reversal Chart Patterns',
    badge: 'Trend Shift',
    summary:
      'Reversal patterns form after extended rallies or declines when the prevailing trend loses steam — including Double Tops, Double Bottoms, Head & Shoulders, Inverse Head & Shoulders, and Rising or Falling Wedges.',
    links: [
      { label: 'Double Top Guide', href: '/learn/double-top' },
      { label: 'Double Bottom Guide', href: '/learn/double-bottom' },
    ],
  },
  {
    id: 'continuation-patterns',
    title: 'Continuation Chart Patterns',
    badge: 'Trend Pause',
    summary:
      'Continuation patterns mark brief sideways or converging consolidations inside an active trend — such as Bullish and Bearish Rectangles, Pennants, and continuation wedges.',
    links: [
      { label: 'Bullish Pennant', href: '/learn/bullish-pennant' },
      { label: 'Bearish Pennant', href: '/learn/bearish-pennant' },
    ],
  },
  {
    id: 'breakout-patterns',
    title: 'Breakout Chart Patterns',
    badge: 'Compression',
    summary:
      'Breakout chart patterns — including Ascending, Descending, and Symmetrical Triangles plus tight ranges — compress price volatility until a decisive close and volume expansion confirm direction.',
    links: [
      { label: 'Bullish Rectangle', href: '/learn/bullish-rectangle-consolidation' },
      { label: 'Bearish Rectangle', href: '/learn/bearish-rectangle-consolidation' },
    ],
  },
  {
    id: 'support-and-resistance',
    title: 'Support and Resistance',
    badge: 'Market Context',
    summary:
      'Support floors, resistance ceilings, moving average trendlines, and role-reversal retests give candlestick and intraday trading chart patterns the location context needed to filter false signals.',
    links: [
      { label: 'Trend Line Bounce', href: '/learn/the-trampoline-bounce' },
      { label: 'Trendline Breakdown', href: '/learn/the-broken-floor-slip' },
    ],
  },
];

export const LEARN_NEXT_RESOURCES: readonly LearnResourceLink[] = [
  {
    href: '/blog/chart-patterns-cheat-sheet-guide',
    title: 'Chart Patterns Cheat Sheet (Dec 2026)',
    description: 'Master reversal, continuation, and breakout chart patterns with an all-in-one reference table, breakout checklist, and visuals.',
    ctaLabel: 'Read Cheat Sheet Guide',
  },
  {
    href: '/chart-patterns-pdf',
    title: 'Free Chart Patterns PDF & Cheat Sheet',
    description: 'Download our free 10-page printable cheat sheet covering 16 candlestick patterns, 13 chart patterns, and support & resistance.',
    ctaLabel: 'Download Free PDF',
  },
  {
    href: '/blog/how-to-read-candlestick-charts',
    title: 'Candlestick Charts Beginner Guide',
    description: 'Read our step-by-step Indian market article on OHLC anatomy, single/multi-candle setups, and volume confirmation.',
    ctaLabel: 'Read Candlestick Guide',
  },
  {
    href: '/blog/complete-guide-to-paper-trading-in-india',
    title: 'Learn Paper Trading in India Guide',
    description: 'Follow our 4-stage beginner-to-strategy paper trading curriculum covering CNC/MIS orders, risk sizing, and trade review.',
    ctaLabel: 'Learn Paper Trading',
  },
  {
    href: '/guess-the-chart',
    title: 'Guess the Chart Quiz',
    description: 'Put your pattern reading to the test on developing synthetic candlestick setups before the next 20 candles reveal.',
    ctaLabel: 'Explore Guess the Chart',
  },
  {
    href: '/paper-trading-india',
    title: 'Free Paper Trading in India',
    description: 'Apply chart pattern analysis on NSE stocks in your browser with ₹1,00,000 in free virtual capital.',
    ctaLabel: 'Start Paper Trading',
  },
];
