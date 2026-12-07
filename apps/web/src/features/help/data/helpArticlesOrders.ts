import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';
import type { HelpArticle } from '../types';

const HELP_UPDATED_ISO = '2026-12-07';
const HELP_UPDATED_DISPLAY = '7 December 2026';

export const HELP_ARTICLES_ORDERS: readonly HelpArticle[] = [
  {
    slug: 'order-types-explained',
    category: 'Orders & Margins',
    shortLabel: 'Order Types (Market, Limit, SL, AMO)',
    title: 'NSE Order Types Explained: Market, Limit, Stop-Loss (SL/SL-M) & AMO',
    seoTitle: 'NSE Order Types Explained – Market, Limit, SL, SL-M & AMO | Tradedia Help',
    seoDescription:
      'Learn when to use Market, Limit, Stop-Loss (SL), Stop-Loss Market (SL-M), and After-Market Orders (AMO) in Indian equity paper trading on Tradedia.',
    keywords:
      'NSE order types explained, market order vs limit order India, SL vs SL-M order NSE, after market order AMO explained',
    summary:
      'Master every Indian equity order type supported in Tradedia Paper Trading so you stop chasing spikes with blind market orders and start planning precise entries and stops.',
    readingMinutes: 5,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary: `Free Starter: Market & AMO orders. Beginner (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo): adds Limit orders. Advanced (${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo): adds Stop-Loss (SL & SL-M) orders.`,
    primaryAction: {
      label: 'Start Paper Trading',
      href: '/trade',
      ctaId: 'help_order_types_desk',
    },
    secondaryAction: {
      label: 'Read CNC vs MIS Guide',
      href: '/help/cnc-vs-mis',
      ctaId: 'help_order_types_cnc',
    },
    sections: [
      {
        id: 'market-vs-limit',
        heading: '1. Market Order vs Limit Order',
        paragraphs: [
          'A Market order executes immediately at the best available simulated price during NSE market hours (9:15 AM – 3:30 PM IST). It prioritizes speed of fill over exact price.',
          'A Limit order lets you specify the maximum price you are willing to pay when buying (or the minimum price you will accept when selling). The order stays pending until the stock trades at or better than your limit price.',
        ],
      },
      {
        id: 'sl-vs-slm',
        heading: '2. Stop-Loss Limit (SL) vs Stop-Loss Market (SL-M)',
        paragraphs: [
          'Stop-loss orders protect an open position or trigger breakout entries once price crosses a predefined Trigger Price:',
        ],
        bullets: [
          'SL (Stop-Loss Limit): You set both a Trigger Price and a Limit Price. Once the trigger hits, a Limit order enters the book — protecting you from extreme slippage, though a fast gap past your limit can leave it unfilled.',
          'SL-M (Stop-Loss Market): You set only a Trigger Price. Once touched, it converts immediately into a Market order to prioritize exiting the trade quickly.',
        ],
        callout: {
          title: 'Order Confirmation Safety Step',
          body: 'Before any simulated order is submitted on Tradedia, a confirmation summary displays your exact side, quantity, product mode, order type, estimated charges, and margin required so you can verify everything first.',
        },
      },
      {
        id: 'amo-orders',
        heading: '3. After-Market Orders (AMO / Schedule Buy & Sell)',
        paragraphs: [
          'When the NSE cash market is closed (after 3:30 PM IST, before 9:15 AM IST, or on weekends/holidays), Tradedia switches the order button to Schedule Buy / Schedule Sell. Your order queues safely as an After-Market Order for the next eligible NSE market session.',
        ],
      },
    ],
    comparison: {
      heading: 'Quick Comparison of NSE Order Types on Tradedia',
      leftHeader: 'Order Type & Behavior',
      rightHeader: 'Best Use Case & Plan Access',
      rows: [
        { feature: 'Market', left: 'Immediate fill at active simulated price', right: 'Quick liquid entries/exits · Free, Beginner & Advanced' },
        { feature: 'AMO (Scheduled)', left: 'Queues outside 9:15–15:30 IST for next open', right: 'Planning trades after work · Free, Beginner & Advanced' },
        { feature: 'Limit', left: 'Fills only at your target price or better', right: 'Pullback entries & target exits · Beginner & Advanced' },
        { feature: 'SL / SL-M', left: 'Activates once Trigger Price is reached', right: 'Risk management & breakout triggers · Advanced' },
      ],
    },
    faqs: [
      {
        q: 'Why is my Limit order still showing as Pending instead of Executed?',
        a: 'A Buy Limit order set below the current market price (or Sell Limit above it) waits until the simulated stock price actually reaches your specified limit level during NSE hours.',
      },
      {
        q: 'Can I cancel a pending Limit, SL, or Scheduled AMO order?',
        a: 'Yes. Open the Orders tab inside Tradedia Paper Trading to inspect or cancel any open pending or scheduled order before execution.',
      },
    ],
    relatedSlugs: ['nse-market-timings-and-amo', 'cnc-vs-mis', 'first-paper-trade'],
  },
  {
    slug: 'nse-market-timings-and-amo',
    category: 'Orders & Margins',
    shortLabel: 'NSE Timings & 3:20 PM Square-Off',
    title: 'NSE Market Timings, Weekend Practice & 3:20 PM Auto Square-Off',
    seoTitle: 'NSE Market Timings, Weekend Paper Trading & 3:20 PM Square-Off | Tradedia Help',
    seoDescription:
      'Check regular NSE cash equity timings (9:15 AM – 3:30 PM IST), how Schedule Buy/Sell works after hours or on weekends, and why MIS positions square off at 3:20 PM IST.',
    keywords:
      'NSE market timings India IST, paper trading on weekends, 3:20 PM intraday auto square off, why is my order scheduled',
    summary:
      'Know exactly when simulated orders execute immediately versus queue for the next market open, and how the 3:20 PM IST intraday RMS square-off protects realistic practice.',
    readingMinutes: 4,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary:
      'Regular NSE session schedules and After-Market Order (AMO) queueing apply to every Tradedia account; 5x Intraday (MIS) and 3:20 PM square-off apply on Beginner and Advanced plans.',
    primaryAction: {
      label: 'Start Paper Trading',
      href: '/trade',
      ctaId: 'help_timings_open_desk',
    },
    secondaryAction: {
      label: 'Explore Intraday Screener Guide',
      href: '/intraday-stock-screener',
      ctaId: 'help_timings_intraday',
    },
    sections: [
      {
        id: 'nse-hours',
        heading: 'Regular NSE Cash Equity Timings (IST)',
        paragraphs: [
          'Indian cash equities trade on NSE Monday through Friday (excluding official NSE market holidays) during regular market hours from 9:15 AM IST to 3:30 PM IST.',
        ],
        bullets: [
          '9:00 AM – 9:15 AM IST: Pre-open equilibrium discovery window on NSE.',
          '9:15 AM – 3:30 PM IST: Continuous regular trading session — simulated Market orders execute immediately.',
          '3:20 PM IST: Intraday (MIS) auto square-off cut-off on Tradedia. New intraday entries are blocked after 3:20 PM IST and open MIS positions are squared off automatically.',
          'After 3:30 PM IST, Weekends & Holidays: Orders queue as Scheduled (AMO) for the next eligible NSE market open.',
        ],
      },
      {
        id: 'weekend-practice',
        heading: 'Can You Practice Paper Trading on Weekends or After Hours?',
        paragraphs: [
          'Yes! Even when the NSE cash market is closed, you can review daily charts, scan EOD Swing setups, queue Scheduled Delivery (CNC) orders for the next session, study all chart patterns in Learn, or play Guess the Chart to sharpen your chart reading.',
        ],
        callout: {
          title: 'Why Scheduled Fill Prices Can Differ',
          body: 'Because stock prices can gap up or down at the 9:15 AM IST opening bell due to overnight news or global markets, a scheduled market order fills at the next eligible session price — not necessarily the previous day’s closing price.',
        },
      },
      {
        id: 'intraday-square-off',
        heading: 'Why Simulated MIS Positions Auto Square-Off at 3:20 PM IST',
        paragraphs: [
          'Real Indian brokers automatically close open intraday positions 10–15 minutes before the 3:30 PM closing bell (and typically charge an auto square-off fee). Tradedia mirrors this 3:20 PM IST RMS behavior so intraday learners develop the habit of closing positions manually before the cut-off.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does the order button say “Schedule Buy” instead of “Buy”?',
        a: 'You are viewing the order ticket outside regular NSE trading hours (9:15 AM – 3:30 PM IST, Mon–Fri) or on an NSE holiday. Submitting queues an After-Market Order (AMO) for the next open session.',
      },
      {
        q: 'Are Delivery (CNC) holdings squared off at 3:20 PM IST?',
        a: 'Never. Only Intraday (MIS) positions are squared off at 3:20 PM IST. Delivery (CNC) and MTF holdings remain in your portfolio across days and weeks until you sell them.',
      },
    ],
    relatedSlugs: ['order-types-explained', 'cnc-vs-mis', 'paper-trading-charges'],
  },
];
