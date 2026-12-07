import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';
import type { HelpArticle } from '../types';

const HELP_UPDATED_ISO = '2026-12-07';
const HELP_UPDATED_DISPLAY = '7 December 2026';

export const HELP_ARTICLES_ONBOARDING: readonly HelpArticle[] = [
  {
    slug: 'is-paper-trading-legal-in-india',
    category: 'Getting Started',
    shortLabel: 'Is Paper Trading Legal in India?',
    title: 'Is Paper Trading Legal in India? SEBI Rules & Educational Scope',
    seoTitle: 'Is Paper Trading Legal in India? SEBI Rules Explained | Tradedia Help',
    seoDescription:
      'Yes — educational paper trading with virtual money is legal in India. Understand how simulated trading works, SEBI boundaries, and why no real securities change hands.',
    keywords:
      'is paper trading legal in India, SEBI paper trading rules, virtual stock trading legal India, Tradedia disclaimer',
    summary:
      'Understand why educational paper trading using virtual money is permitted in India, how it differs from regulated broking or advisory, and what SEBI boundaries matter.',
    readingMinutes: 4,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary:
      'Every Tradedia plan — Free Starter, Beginner, and Advanced — operates strictly as a 100% virtual educational simulation with zero real-money execution.',
    primaryAction: {
      label: 'Start Paper Trading',
      href: '/trade',
      ctaId: 'help_legal_open_desk',
    },
    secondaryAction: {
      label: 'Read Full SEBI Disclaimer',
      href: '/disclaimer',
      ctaId: 'help_legal_disclaimer',
    },
    sections: [
      {
        id: 'short-answer',
        heading: 'Short Answer: Yes, Educational Paper Trading Is Legal',
        paragraphs: [
          'Paper trading — practicing stock market concepts using simulated virtual money — is legal in India when operated strictly as an educational simulator. No real shares, derivatives, or funds are exchanged, no demat account is linked, and virtual profits have zero monetary value.',
          'What Indian regulations strictly govern are real-money stock broking, pooled investment schemes, unregistered advisory tips, and real-money gaming or betting disguised as trading.',
        ],
      },
      {
        id: 'sebi-distinction',
        heading: 'Educational Simulators vs SEBI-Registered Entities',
        paragraphs: [
          'Only SEBI-registered stock brokers may execute real orders on NSE or BSE, and only SEBI-registered Investment Advisers (RIA) or Research Analysts (RA) may offer personalized investment advice or stock recommendations.',
        ],
        bullets: [
          'Tradedia is NOT registered with SEBI as a stock broker, portfolio manager, research analyst, or investment adviser.',
          'Tradedia never accepts real trading deposits, never offers guaranteed return claims, and never issues buy/sell stock tips.',
          'All balances (₹1,00,000 to ₹50,00,000), holdings, and P&L figures on Tradedia are 100% simulated virtual money.',
        ],
        callout: {
          title: 'Beware of Unregulated Real-Money Lookalikes',
          body: 'Never deposit real money into any platform promising cash payouts, contests based on live stock prices, or “virtual trading with real profit withdrawals.” Genuine paper trading is strictly for learning without financial stakes.',
        },
      },
      {
        id: 'responsible-use',
        heading: 'How to Use Paper Trading Safely Before Live Markets',
        paragraphs: [
          'Treat paper trading as a flight simulator: practice order mechanics, position sizing, statutory fee awareness, and chart pattern discipline first. When you eventually decide to invest real capital, always use a SEBI-registered broker and consult a SEBI-registered adviser if you need personalized guidance.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I have to pay income tax on paper trading profits in India?',
        a: 'No. Because paper trading uses 100% fictional virtual money that cannot be withdrawn or converted into cash, there is no real capital gain or taxable income.',
      },
      {
        q: 'Does Tradedia need my PAN, Aadhaar, or demat account?',
        a: 'No. You only need a Google or Email login to save your educational progress and simulated portfolio.',
      },
    ],
    relatedSlugs: ['is-tradedia-free', 'first-paper-trade', 'virtual-capital'],
  },
  {
    slug: 'is-tradedia-free',
    category: 'Wallet & Plans',
    shortLabel: 'Is Tradedia Free?',
    title: 'Is Tradedia Free? Free Starter vs Beginner vs Advanced Explained',
    seoTitle: 'Is Tradedia Free? Free Paper Trading vs Paid Plans | Tradedia Help',
    seoDescription:
      'Yes — Tradedia Free Starter gives you ₹1,00,000 virtual capital, Delivery paper trades, Swing Screener previews, and 8 chart patterns free forever with no card required.',
    keywords:
      'is Tradedia free, free paper trading India without paying, Tradedia free vs paid plans, paper trading pricing India',
    summary:
      'Unlike platforms that restrict free accounts to view-only mode, Tradedia lets you place real simulated Delivery (CNC) trades with ₹1,00,000 virtual capital free forever.',
    readingMinutes: 4,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary: `Free Starter: ₹0 forever (${formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash)} capital). Beginner: ${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo (${formatINR(SUBSCRIPTION_PLANS.beginner.defaultStartingCash)}). Advanced: ${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo (${formatINR(SUBSCRIPTION_PLANS.advanced.defaultStartingCash)}).`,
    primaryAction: {
      label: 'Compare All Plans Side by Side',
      href: '/pricing',
      ctaId: 'help_free_pricing',
    },
    secondaryAction: {
      label: 'Start Free Paper Trading',
      href: '/trade',
      ctaId: 'help_free_start_desk',
    },
    sections: [
      {
        id: 'whats-free',
        heading: 'What You Get on Free Starter (₹0 Forever, No Card Needed)',
        paragraphs: [
          'You do not need a credit card or subscription to start practicing NSE paper trading on Tradedia. Creating a free account immediately unlocks:',
        ],
        bullets: [
          `${formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash)} virtual capital with automatic monthly reset.`,
          'Delivery (CNC) Market orders during NSE hours plus After-Market Orders (AMO) when markets are closed.',
          'Top 3 daily Swing Screener previews + 3 Simple-Mode NIFTY 500 Stock Analyses per day.',
          '8 foundational interactive chart patterns in Learn + 5 Guess the Chart practice questions per day.',
        ],
      },
      {
        id: 'when-to-upgrade',
        heading: 'What Unlocks on Beginner & Advanced Plans?',
        paragraphs: [
          'Paid packages are optional upgrades for active learners who want higher virtual capital caps, intraday leverage, deeper NIFTY 500 screening, and full pattern libraries:',
        ],
        bullets: [
          `Beginner (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo): ${formatINR(SUBSCRIPTION_PLANS.beginner.defaultStartingCash)} capital, unlimited top-ups & resets, 5x Intraday (MIS) & MTF 5.00x, Limit orders, Top 15 Swing setups, Top 5 15-min Intraday signals, 15 Stock Analyses/day with financials, and all 21 chart patterns.`,
          `Advanced (${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo): ${formatINR(SUBSCRIPTION_PLANS.advanced.defaultStartingCash)} capital, Stop-Loss (SL & SL-M) orders, full NIFTY 500 Swing setups, all Top 100 liquid 15-min Intraday signals with 5-min auto-refresh, and unlimited Advanced Mode Stock Analysis with 2-year historical backtests.`,
        ],
      },
      {
        id: 'cancellation-refund',
        heading: 'Cancellation & 7-Day First-Time Refund Policy',
        paragraphs: [
          'You can cancel any monthly or yearly subscription anytime. First-time subscribers are covered by our 7-day satisfaction refund policy processed via Razorpay.',
        ],
      },
    ],
    comparison: {
      heading: 'Free Starter vs Beginner vs Advanced Snapshot',
      leftHeader: 'Free Starter (₹0)',
      rightHeader: 'Beginner (₹299/mo) & Advanced (₹699/mo)',
      rows: [
        { feature: 'Virtual Capital', left: '₹1,00,000 (Auto monthly reset)', right: '₹10L (Beginner) / ₹50L (Advanced) + free top-ups' },
        { feature: 'Product Modes', left: 'Delivery (CNC)', right: 'Delivery + 5x Intraday (MIS) + MTF 5.00x' },
        { feature: 'Order Types', left: 'Market & AMO', right: 'Adds Limit (Beginner) and SL / SL-M (Advanced)' },
        { feature: 'Stock Screener', left: 'Top 3 Swing previews + 3 analyses/day', right: 'Top 15 / Full NIFTY 500 Swing + 15-Min Intraday + 2Y Backtests (Advanced)' },
      ],
    },
    faqs: [
      {
        q: 'Do I have to enter UPI or card details to create a Free Starter account?',
        a: 'No. Free Starter requires zero payment information and stays free indefinitely.',
      },
      {
        q: 'Will my holdings disappear if I stay on the Free plan?',
        a: 'No. Your simulated holdings, watchlist, and order history remain saved to your account.',
      },
    ],
    relatedSlugs: ['virtual-capital', 'first-paper-trade', 'is-paper-trading-legal-in-india'],
  },
  {
    slug: 'paper-trading-on-mobile',
    category: 'Getting Started',
    shortLabel: 'Mobile & Browser Access',
    title: 'How to Use Tradedia Paper Trading on Mobile & Desktop Browsers',
    seoTitle: 'Paper Trading on Mobile Browser India – No App Needed | Tradedia Help',
    seoDescription:
      'Practice NSE paper trading on Android, iPhone, or desktop browsers without downloading a heavy app. Learn how to pin Tradedia to your phone home screen.',
    keywords:
      'paper trading on mobile India, web paper trading app India, paper trading without download, Tradedia mobile web',
    summary:
      'Tradedia is built as a responsive web platform so you can practice NSE trades, read charts, and run stock screeners from Chrome or Safari on any phone or laptop.',
    readingMinutes: 3,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary:
      'Full mobile and desktop browser access is included across Free Starter, Beginner, and Advanced accounts with automatic cloud sync.',
    primaryAction: {
      label: 'Start Paper Trading',
      href: '/trade',
      ctaId: 'help_mobile_open_desk',
    },
    secondaryAction: {
      label: 'Explore Chart Patterns',
      href: '/learn',
      ctaId: 'help_mobile_open_learn',
    },
    sections: [
      {
        id: 'web-first',
        heading: 'Why Tradedia Runs Directly in Your Browser',
        paragraphs: [
          'Tradedia does not currently require a separate Play Store or App Store download. Every feature — Paper Trading, Stock Screener, Learn Chart Patterns, and Guess the Chart — adapts automatically to mobile screens with touch-friendly order tickets and synced cloud portfolios.',
          'Start a simulated trade on your laptop during NSE hours and check your holdings or scheduled orders from your phone later in the day with the same Google or Email login.',
        ],
      },
      {
        id: 'add-to-home-screen',
        heading: 'Pin Tradedia to Your Phone Home Screen (1-Tap Launch)',
        paragraphs: [
          'For an app-like experience on mobile without using storage space, add Tradedia to your home screen:',
        ],
        bullets: [
          'Android (Chrome): Open www.tradedia.in → tap the 3-dot menu (⋮) → select "Add to Home screen" → tap Add.',
          'iPhone / iPad (Safari): Open www.tradedia.in → tap the Share icon → scroll down and tap "Add to Home Screen".',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does Tradedia have an Android APK or iOS App Store app?',
        a: 'No — always access Tradedia only at https://www.tradedia.in through your official mobile or desktop browser. Never install unofficial third-party APK files claiming to be Tradedia.',
      },
      {
        q: 'Does my virtual portfolio sync between my phone and laptop?',
        a: 'Yes. Signing in with the same Tradedia account keeps your virtual balance, holdings, watchlists, and order history synced across devices.',
      },
    ],
    relatedSlugs: ['first-paper-trade', 'is-tradedia-free', 'nse-market-timings-and-amo'],
  },
];
