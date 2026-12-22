import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import type { FeatureLandingContent } from '../types';

const SEBI_REGISTERED = isSebiRegisteredMode();

export const INTRADAY_SCREENER_CONTENT: FeatureLandingContent = {
  route: '/intraday-stock-screener',
  breadcrumbLabel: 'Intraday Stock Screener',
  eyebrow: '15-Minute NSE Session Scanner',
  heroTitleStart: 'Intraday Stock Screener',
  heroTitleAccent: 'for 15-Min NSE Sessions',
  heroDescription: SEBI_REGISTERED
    ? 'Understand how 15-minute intraday scanning works across the top 100 liquid NSE equities during market hours (9:15 AM – 3:30 PM IST). Track Session VWAP alignment, Opening Range Breakouts (ORB), and volume surges with clear session-state labels.'
    : 'Understand how 15-minute intraday scanning works across the top 100 liquid NSE equities during market hours (9:15 AM – 3:30 PM IST). Study Session VWAP alignment, Opening Range Breakouts (ORB), and volume surges with transparent AI Confidence Scores.',
  heroBullets: [
    'Focused on the top 100 liquid NSE equities on 15-minute intraday bars',
    'Highlights Session VWAP, Opening Range Breakouts (ORB), EMA-9 pullbacks & volume spikes',
    'Beginner unlocks Top 5 signals · Advanced unlocks full list with 5-minute auto-refresh',
  ],
  illustration: {
    src: '/images/landing/intraday-screener.webp',
    alt: 'Tradedia Intraday Stock Screener illustration showing sample 15-minute intraday candlesticks, Session VWAP curve, Opening Range Breakout box, 3:20 PM square-off clock, and volume surge meter',
    glowVariant: 'blue-cyan',
  },
  primaryCta: {
    label: 'Open Intraday Screener',
    href: '/screener/intraday',
    ctaId: 'intraday_pillar_open_screener',
  },
  secondaryCta: {
    label: 'Compare Plan Access',
    href: '/pricing',
    ctaId: 'intraday_pillar_view_pricing',
  },
  whatIsTitle: 'How a 15-Minute Intraday Stock Screener Differs from EOD Swing Scans',
  whatIsParagraphs: [
    'Intraday scanning operates inside a single NSE cash session (9:15 AM – 3:30 PM IST). Instead of waiting for a daily closing candle, Tradedia evaluates 15-minute intraday bars across the top 100 liquid NSE stocks where bid-ask spreads and session volume support clean technical structure.',
    SEBI_REGISTERED
      ? 'Because intraday setups expire before the closing bell, every result carries explicit session lifecycle tags — Active, Target Reached, Stopped, or Session Closed — and pairs directly with the 3:20 PM IST simulated MIS auto square-off rule.'
      : 'Because intraday setups develop rapidly inside the trading day, every matching stock is presented with its current market price, Session VWAP context, AI Confidence Score (0–100), and plain-English technical reasoning.',
  ],
  featuresTitle: 'Core 15-Minute Intraday Signals & Session Rules',
  featuresSubtitle:
    'Structured intraday criteria built for disciplined learners studying same-day momentum and risk limits.',
  features: [
    {
      title: 'Session VWAP & EMA-9 Pullbacks',
      badge: 'Institutional Benchmarks',
      description:
        'Measures whether 15-minute price holds above Session VWAP and respects short-term EMA-9 structure rather than chasing overextended spikes.',
    },
    {
      title: 'Opening Range Breakout (ORB) & Volume Surge',
      badge: 'Momentum Checks',
      description:
        'Flags stocks breaking cleanly outside their opening session range accompanied by above-average 15-minute relative volume expansion.',
    },
    {
      title: 'Market Open vs Post-Close Clarity',
      badge: '9:15 AM – 3:30 PM IST',
      description: SEBI_REGISTERED
        ? 'During NSE hours, signals update with active session status (and 5-minute auto-refresh on Advanced). After 3:30 PM IST or on weekends, the scanner clearly displays the latest completed session summary rather than fabricating live ticks.'
        : 'During NSE hours, matching 15-minute technical setups refresh periodically (with automatic refresh on Advanced). After 3:30 PM IST or on weekends, the scanner clearly displays the latest completed session’s setups rather than fabricating live ticks.',
    },
  ],
  stepsTitle: 'Reading a 15-Minute Intraday Scan Step by Step',
  stepsSubtitle: 'Avoid impulsive clicks by checking session timing, liquidity, and invalidation first.',
  steps: [
    {
      step: '01',
      title: SEBI_REGISTERED ? 'Confirm Session Window & Status Badge' : 'Confirm Session Window & Market Hours',
      description: SEBI_REGISTERED
        ? 'Check whether the NSE cash market is currently open (9:15 AM – 3:30 PM IST) and whether the setup is still Active or already extended past its reference zone.'
        : 'Check whether the NSE cash market is currently open (9:15 AM – 3:30 PM IST) or whether you are reviewing setups from the most recent completed session.',
    },
    {
      step: '02',
      title: SEBI_REGISTERED ? 'Verify VWAP Distance & Stop-Loss Width' : 'Inspect VWAP Alignment & Volume Strength',
      description: SEBI_REGISTERED
        ? 'Inspect how far price has moved from Session VWAP and verify whether the stop-loss distance fits your fixed INR risk budget after intraday charges.'
        : 'Compare current price against Session VWAP, relative volume expansion, and the AI Confidence Score to understand the intraday structure.',
    },
    {
      step: '03',
      title: 'Respect the 3:20 PM IST Square-Off Clock',
      description:
        'In Tradedia paper trading, open 5x MIS intraday positions automatically square off at 3:20 PM IST. Practice exiting cleanly before late-session volatility.',
    },
  ],
  audienceTitle: 'Intraday Screener Plan Eligibility',
  audienceSubtitle: 'Know exactly what is unlocked on each tier before signing in.',
  audience: [
    {
      title: 'Free Starter (₹0)',
      badge: 'Locked for Intraday',
      description:
        'Free Starter focuses on Delivery (CNC) paper trading and Top 3 EOD Swing previews so new learners master daily structure before adding intraday speed.',
    },
    {
      title: 'Beginner Package (₹249/mo)',
      badge: 'Top 5 Intraday Signals',
      description:
        'Unlocks Top 5 15-minute intraday scan results per session plus 5x MIS paper trading with ₹10,00,000 virtual capital and Limit orders.',
    },
    {
      title: 'Advanced Package (₹599/mo · 7-Day Trial ₹9)',
      badge: 'Full Top 100 + Auto-Refresh',
      description:
        'Unlocks the full Top 100 liquid NSE intraday list, 5-minute automatic refresh during NSE hours, 1-click intraday paper trade handoff, and SL/SL-M orders.',
    },
  ],
  insightsSection: {
    id: 'intraday-risks',
    title: 'Intraday Risks & Simulation Boundaries',
    subtitle: 'Intraday trading carries high turnover friction and rapid reversals — study these limits carefully.',
    items: [
      {
        title: 'Whipsaws & Lunch-Hour Chop',
        badge: 'Session Noise',
        description:
          'Mid-session low-volume consolidations often trigger false 15-minute breakouts around VWAP. Not every active scan signal reaches its illustrative target.',
      },
      {
        title: 'Brokerage, STT & Slippage Drag',
        badge: 'Cost Friction',
        description:
          'Frequent intraday trades compound statutory fees and real-world order-book slippage. Test net break-even points using our INR Profit Calculator first.',
      },
      {
        title: 'Educational Tool — Not Live Tips',
        badge: 'Not SEBI Advice',
        description:
          'Tradedia is not SEBI-registered and does not issue actionable intraday buy/sell recommendations. Treat every scan output strictly as an educational case study.',
      },
    ],
  },
  faqsTitle: 'Intraday Stock Screener India — FAQs',
  faqs: [
    {
      q: 'What does the Intraday Screener show when the NSE market is closed?',
      a: 'Outside regular NSE hours (before 9:15 AM IST, after 3:30 PM IST, or on weekends/holidays), the screener labels the market as closed and shows the latest completed session snapshot for post-market review.',
    },
    {
      q: 'Is the 15-minute Intraday Screener included in the Free plan?',
      a: 'No. Free Starter includes Top 3 daily Swing Screener previews and ₹1L Delivery (CNC) paper trading. Intraday screening unlocks on Beginner (Top 5 signals) and Advanced (full Top 100 list + 5-min auto-refresh).',
    },
    {
      q: 'Why does Tradedia scan the top 100 liquid NSE stocks for intraday?',
      a: 'Illiquid small-cap stocks experience wide bid-ask spreads and sudden circuit locks that make 15-minute intraday technical signals unreliable. Focusing on top liquid NSE equities improves chart structure quality.',
    },
  ],
  readingSection: {
    title: 'Intraday Learning Guides & Tools',
    subtitle: 'Build intraday risk discipline before activating 5x MIS simulation.',
    links: [
      {
        href: '/blog/intraday-stock-screener-guide',
        title: 'How to Use an Intraday Stock Screener in India',
        description: 'Complete walkthrough of 15-minute VWAP, ORB breakouts, volume surges, and session timing.',
        ctaLabel: 'Read Intraday Guide',
      },
      {
        href: '/tools/stock-profit-calculator',
        title: 'Free INR Intraday & Delivery Profit Calculator',
        description: 'Check exact net P&L and breakeven move after fees before planning a same-day trade.',
        ctaLabel: 'Open Profit Calculator',
      },
    ],
  },
  relatedLinks: [
    {
      href: '/stock-screener',
      title: 'Stock Screener India Hub',
      description: 'Compare Swing EOD, 15-Minute Intraday, and Stock Analysis side by side.',
      ctaLabel: 'Back to Screener Hub',
    },
    {
      href: '/swing-trading-stock-screener',
      title: 'Swing Trading Stock Screener',
      description: 'Prefer slower daily candles? Explore multi-day EOD breakout and trend scans.',
      ctaLabel: 'Explore Swing Screener',
    },
    {
      href: '/help/cnc-vs-mis',
      title: 'CNC vs MIS Margin & Square-Off Guide',
      description: 'Learn how 5x intraday leverage and 3:20 PM IST auto square-off work on Tradedia.',
      ctaLabel: 'Read CNC vs MIS',
    },
  ],
  finalCta: {
    title: 'Study 15-Minute NSE Intraday Structure Responsibly',
    description:
      'Review our Beginner and Advanced plans for 15-minute intraday scanning, or start learning risk-free with our free trading demo.',
    disclaimer:
      'Not SEBI Registered · Educational Purpose Only: Intraday screener outputs are automated educational studies, not SEBI-registered intraday calls or tips.',
  },
};
