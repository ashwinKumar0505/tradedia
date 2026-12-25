import type { FeatureLandingContent } from '../types';

export const PAPER_TRADING_CONTENT: FeatureLandingContent = {
  route: '/paper-trading-india',
  breadcrumbLabel: 'Paper Trading India',
  eyebrow: 'Virtual Indian Stock Trading website',
  heroTitleStart: 'Free Paper Trading',
  heroTitleAccent: 'Platform in India',
  heroDescription:
    'Tradedia is free paper trading website in India accessible through desktop and mobile browsers. Open a free paper trading account, practice stock trading with virtual money across NSE equities, test strategies, and build confidence without risking real capital.',
  heroBullets: [
    'Free paper trading account with ₹1,00,000 virtual capital and monthly resets',
    'Accessible in desktop and mobile browsers — no downloads or demat needed',
    'Realistic NSE brokerage, STT, stamp duty, SEBI fees & GST simulation',
  ],
  illustration: {
    src: '/images/landing/virtual-trading.webp',
    alt: 'Tradedia free paper trading platform in India preview showing NIFTY 50 and SENSEX indices, ₹1,00,000 virtual portfolio, stock watchlist, and simulated NSE order execution',
    glowVariant: 'emerald',
  },
  primaryCta: {
    label: 'Start Paper Trading',
    href: '/trade',
    ctaId: 'start_paper_trading',
  },
  secondaryCta: {
    label: 'Compare Virtual Capital Plans',
    href: '/pricing',
    ctaId: 'paper_trading_view_pricing',
  },
  whatIsTitle: 'What Is Paper Trading & How Virtual Stock Trading Works?',
  whatIsParagraphs: [
    'Paper trading — also called virtual stock trading — lets you place simulated buy and sell orders on NSE stock market prices using virtual money instead of real savings. Every simulated trade updates your virtual wallet, holdings, weighted average buy price, and profit and loss so you can understand order execution before using a live brokerage account.',
    'Tradedia works instantly on desktop and mobile with no downloads or demat account required. You can start with a free paper trading account holding ₹1,00,000 in virtual capital, Delivery (CNC) Market orders, After-Market Orders (AMO), interactive charts, company fundamentals, and a watchlist. Paid Beginner and Advanced plans expand virtual capital up to ₹50,00,000 and unlock 5x Intraday (MIS), MTF 5.00x, Limit, SL, and SL-M orders.',
  ],
  featuresTitle: 'Free Features & Paper Trading Capabilities on Tradedia',
  featuresSubtitle:
    'Every feature below is live inside the Tradedia NSE virtual trading workspace — from order execution and holdings to realized P&L reports.',
  features: [
    {
      title: 'Free Paper Trading Account (₹1L to ₹50L)',
      badge: 'Free to Advanced',
      description:
        'Start free with ₹1,00,000 virtual capital and automatic monthly resets. Beginner (₹10L) and Advanced (₹50L) plans add free virtual top-ups and unlimited manual resets.',
    },
    {
      title: 'Simulated Order Modes & Product Types',
      badge: 'CNC · MIS · MTF',
      description:
        'Place Delivery (CNC) Market and After-Market Orders (AMO) on Free, unlock 5x Intraday (MIS), MTF 5.00x, and Limit orders on Beginner, and add SL and SL-M stop-loss orders on Advanced.',
    },
    {
      title: 'Multi-Timeframe Charts & Fundamentals',
      badge: '1D to ALL',
      description:
        'Study interactive NSE price charts across intraday and multi-year timeframes alongside company key ratios, valuation metrics, and watchlists right in your browser.',
    },
    {
      title: 'Portfolio, Holdings & Order Audit Trail',
      badge: 'Full Ledger',
      description:
        'Track open intraday positions, delivery holdings, weighted average cost, realized and unrealized P&L, wallet transactions, and every executed or pending simulated order.',
    },
    {
      title: 'Indian Brokerage & Statutory Charge Math',
      badge: 'STT · GST · Stamp Duty',
      description:
        'Simulated executions account for brokerage, STT, NSE exchange transaction charges, IPFT, SEBI fees, stamp duty, and GST so your practice P&L reflects real cost drag.',
    },
    {
      title: '3:20 PM IST Intraday Auto Square-Off',
      badge: 'RMS Simulation',
      description:
        'Simulated intraday (MIS) positions follow NSE session hours and automatically square off at 3:20 PM IST, helping you practice intraday risk discipline.',
    },
  ],
  stepsTitle: 'How to Get Started with Paper Trading in India',
  stepsSubtitle: 'Go from creating a free browser account to placing your first simulated NSE trade in minutes.',
  steps: [
    {
      step: '01',
      title: 'Create Your Free Tradedia Account',
      description:
        'Sign up with Google or Email in any desktop or mobile browser to activate ₹1,00,000 in virtual capital with automatic monthly resets.',
    },
    {
      step: '02',
      title: 'Explore NSE Stocks & Analyse Charts',
      description:
        'Browse NIFTY 50, SENSEX, and NSE stocks, review multi-timeframe charts and company ratios, and add setups to your watchlist.',
    },
    {
      step: '03',
      title: 'Place Virtual Orders & Review Results',
      description:
        'Submit simulated Delivery or Intraday orders, inspect itemized charges, and review your portfolio P&L and order history.',
    },
  ],
  audienceTitle: 'Benefits of Paper Trading for Stock Market Beginners',
  audienceSubtitle: 'Designed for Indian market learners building habits before deploying real savings.',
  audience: [
    {
      title: 'Learn Order Mechanics Without Financial Loss',
      description:
        'Understand Delivery (CNC), Intraday (MIS), Market, Limit, AMO, stop-loss placement, and statutory charges without losing real money to early mistakes.',
    },
    {
      title: 'Test Strategies with Structured Discipline',
      description:
        'Combine setups from the Tradedia AI Stock Screener and Learn Charts library with repeatable virtual position sizing and trade reviews.',
    },
    {
      title: 'Build Routine Before Opening Live Positions',
      description:
        'Practise pre-market checklists, 3:20 PM IST square-off discipline, and journal reviews at your own pace from desktop or mobile browsers.',
    },
  ],
  insightsSection: {
    id: 'paper-vs-real-limitations',
    title: 'Paper Trading vs Real Trading & Simulation Limitations',
    subtitle:
      'Virtual trading is a valuable learning bridge, but understanding where simulation differs from live NSE execution keeps expectations realistic.',
    items: [
      {
        title: 'Capital Risk & Trading Psychology',
        badge: 'Paper vs Real',
        description:
          'Virtual losses do not impact real household savings, so fear and greed feel milder in a simulator than in a live demat account. Treat virtual capital with written risk rules.',
      },
      {
        title: 'Liquidity, Slippage & Partial Fills',
        badge: 'Simulation Limit',
        description:
          'Paper fills execute against reference market quotes without matching a live exchange order book, so wide bid-ask spreads, slippage, partial fills, and circuit halts are not fully replicated.',
      },
      {
        title: 'Market Data Feed & Educational Scope',
        badge: 'Transparency',
        description:
          'Tradedia uses NSE benchmark quotes when available and transparently labels delayed or closed-market states. Simulated returns never guarantee live trading outcomes.',
      },
    ],
  },
  faqsTitle: 'Paper Trading in India — Frequently Asked Questions',
  faqs: [
    {
      q: 'Is Tradedia a free paper trading website in India?',
      a: 'Yes. Tradedia is a web application accessible on desktop and mobile browsers. Every Free Starter account includes ₹1,00,000 in virtual capital, automatic monthly resets, Delivery (CNC) Market orders, After-Market Orders (AMO), and 1 watchlist. Paid Beginner and Advanced plans expand virtual capital (₹10L–₹50L) and unlock 5x Intraday (MIS), MTF 5.00x, Limit, SL, and SL-M orders.',
    },
    {
      q: 'Does Tradedia have a native mobile app, or does it run in a browser?',
      a: 'Tradedia is currently a responsive web application designed for both desktop and mobile browsers. You can practice paper trading from your phone or computer without installing a separate mobile app.',
    },
    {
      q: 'Do I need real money or a demat account for virtual stock trading?',
      a: 'No. All balances, holdings, profits, and losses on Tradedia are 100% virtual money. No demat account is required, no real shares are bought or sold, and virtual profits cannot be withdrawn.',
    },
    {
      q: 'What are the limitations of paper trading compared to real trading?',
      a: 'Paper trading cannot reproduce the emotional pressure of risking real money, nor can it replicate live exchange order-book depth, slippage, partial fills, or sudden circuit limits. Use it to build process discipline and verify order mechanics, not as a guarantee of live profitability.',
    },
    {
      q: 'Can I reset or refill my virtual trading balance?',
      a: 'Free accounts receive an automatic monthly reset back to ₹1,00,000 at the start of each calendar month. Beginner and Advanced plans also include free virtual top-ups up to their tier cap and unlimited manual portfolio resets.',
    },
  ],
  readingSection: {
    title: 'Task Help & Recommended Paper Trading Guides',
    subtitle: 'Follow step-by-step task guides or read our in-depth Indian market articles to get more value from your virtual trading practice.',
    links: [
      {
        href: '/help/first-paper-trade',
        title: 'How to Place Your First Paper Trade in India',
        description: 'Step-by-step walkthrough from ₹1,00,000 virtual capital to your first Delivery (CNC) NSE order and holdings review.',
        ctaLabel: 'Open First-Trade Guide',
      },
      {
        href: '/help/cnc-vs-mis',
        title: 'CNC vs MIS: Delivery vs 5x Intraday Explained',
        description: 'Understand margin rules, 3:20 PM IST square-off, and which mode beginners should practice first.',
        ctaLabel: 'Read CNC vs MIS',
      },
      {
        href: '/blog/best-paper-trading-platforms-in-india',
        title: 'Best Paper Trading Platforms & Websites in India (Dec 2026)',
        description: 'Compare free virtual capital, NSE equity vs F&O tools, Indian statutory charges, and browser simulators.',
        ctaLabel: 'Compare Platforms',
      },
      {
        href: '/blog/complete-guide-to-paper-trading-in-india',
        title: 'Learn Paper Trading in India: Complete Beginner to Strategy Guide',
        description: 'Follow a 4-stage curriculum covering order mechanics, testable equity strategies, and key performance metrics.',
        ctaLabel: 'Start Learning Guide',
      },
      {
        href: '/blog/practise-stock-trading-without-real-money',
        title: 'How to Practise Stock Trading Without Real Money in India',
        description: 'Follow a structured 7-day virtual trading practice plan, journal checklist, and NSE order walkthrough.',
        ctaLabel: 'Read Practice Guide',
      },
      {
        href: '/blog/paper-trading-vs-real-trading',
        title: 'Paper Trading vs Real Trading: A Complete Beginner’s Guide',
        description: 'Compare capital risk, psychology, slippage, liquidity, and charges before moving to live markets.',
        ctaLabel: 'Compare Paper vs Real',
      },
    ],
  },
  relatedLinks: [
    {
      href: '/stock-screener',
      title: 'Stock Screener India',
      description: 'Scan Nifty 500 equities for intraday and swing setups using technical indicators and chart patterns.',
      ctaLabel: 'Explore Stock Screener',
    },
    {
      href: '/learn',
      title: 'Learn Stock Market Chart Patterns',
      description: 'Study 21 reversal, continuation, breakout, and candlestick patterns with entry, stop-loss, and target rules.',
      ctaLabel: 'Open Learn Charts',
    },
    {
      href: '/chart-patterns-pdf',
      title: 'Free Chart Patterns PDF',
      description: 'Download our free printable Chart Patterns Cheat Sheet covering candlestick and chart setups.',
      ctaLabel: 'Download Free PDF',
    },
  ],
  finalCta: {
    title: 'Ready to Practice Paper Trading in India Risk-Free?',
    description:
      'Start paper trading in your browser with ₹1,00,000 in free virtual money and practise NSE stock trades safely.',
    disclaimer:
      'Educational Disclaimer: Tradedia is an educational paper trading simulator and is not registered with SEBI as a stock broker, investment adviser, or research analyst. All trading balances and P&L are 100% simulated; past or simulated performance does not guarantee real-market results.',
  },
};
