import {
  BarChart3,
  Bookmark,
  ClipboardList,
  Clock,
  Layers,
  LineChart,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';

export type PaperPreviewTabId = 'explore' | 'holdings' | 'watchlist' | 'orders' | 'reports';

export interface PaperPreviewHighlight {
  title: string;
  tag: string;
  detail: string;
}

export interface PaperPreviewNote {
  label: string;
  text: string;
}

export interface PaperPreviewTab {
  id: PaperPreviewTabId;
  label: string;
  icon: LucideIcon;
  routeHint: string;
  contextBadge: string;
  headline: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  highlights: readonly PaperPreviewHighlight[];
  note: PaperPreviewNote;
}

export const PAPER_PREVIEW_TABS: readonly PaperPreviewTab[] = [
  {
    id: 'explore',
    label: 'Explore',
    icon: BarChart3,
    routeHint: 'tradedia.in/trade · Explore',
    contextBadge: 'Live NSE View',
    headline: 'Live NSE Market Explorer & Top Movers',
    caption:
      'Check NIFTY 50, SENSEX, and top moving Indian stocks before placing a virtual trade.',
    imageSrc: '/images/landing/paper-trading-explore.webp',
    imageAlt:
      'Tradedia Paper Trading Explore workspace showing NIFTY 50, SENSEX, BANK NIFTY ticker, popular NSE stocks, top gainers and losers, and NIFTY 50 stock explorer',
    highlights: [
      {
        title: 'Live NIFTY 50 & SENSEX Prices',
        tag: 'Live Quotes',
        detail: 'Track NIFTY 50, SENSEX, BANK NIFTY, and your free virtual cash at the top.',
      },
      {
        title: 'Today’s Top Gainers & Losers',
        tag: 'NSE Movers',
        detail: 'Spot the biggest rising and falling NSE stocks side by side during market hours.',
      },
      {
        title: 'Sector Filters & Quick Paper Buy',
        tag: '1-Click Buy',
        detail: 'Filter NIFTY 50 stocks by Banking, IT, Auto, or Pharma and buy with virtual money.',
      },
    ],
    note: {
      label: 'Quick tip',
      text: 'Click any stock to open its live chart, company ratios, and buy or sell order form.',
    },
  },
  {
    id: 'holdings',
    label: 'Holdings',
    icon: Wallet,
    routeHint: 'tradedia.in/trade · Holdings & Positions',
    contextBadge: 'Sample Portfolio',
    headline: 'Virtual Portfolio, Holdings & Live P&L',
    caption:
      'Track your virtual balance, open delivery stocks, intraday trades, and real profit or loss.',
    imageSrc: '/images/landing/paper-trading-holdings.webp',
    imageAlt:
      'Tradedia Paper Trading Holdings and Positions screen displaying virtual account value, open P&L, statutory charge deductions, and NSE equity holdings',
    highlights: [
      {
        title: 'Total Account Value & Free Cash',
        tag: 'Virtual Wallet',
        detail: 'See your total portfolio value, available cash, and margin used in one clear view.',
      },
      {
        title: 'Real Profit After Brokerage & Taxes',
        tag: 'STT & GST',
        detail: 'Check exact net returns after realistic Indian brokerage, STT, GST, and stamp duty.',
      },
      {
        title: 'Delivery, Intraday & Easy Exit',
        tag: 'Add / Exit',
        detail: 'Track Delivery (CNC), 5x Intraday (MIS), and MTF trades with one-click Add or Exit.',
      },
    ],
    note: {
      label: 'Intraday rule',
      text: 'Simulated intraday trades auto square off at 3:20 PM IST just like live NSE brokers.',
    },
  },
  {
    id: 'watchlist',
    label: 'Watchlist',
    icon: Bookmark,
    routeHint: 'tradedia.in/trade · Watchlist',
    contextBadge: 'Custom Lists',
    headline: 'Custom NSE Stock Watchlists',
    caption:
      'Save your favorite Indian stocks into clean lists and place virtual buy or sell orders fast.',
    imageSrc: '/images/landing/paper-trading-watchlist.webp',
    imageAlt:
      'Tradedia Paper Trading Watchlist view showing custom NSE watchlists, live LTP prices, 1D change, intraday sparklines, and quick Buy and Sell actions',
    highlights: [
      {
        title: 'Multiple Custom Stock Lists',
        tag: 'Multi-List',
        detail: 'Group NIFTY 50 stocks, swing ideas, and intraday picks into separate easy-to-scan tabs.',
      },
      {
        title: 'Live Prices & Daily Price Trends',
        tag: '1D Trend',
        detail: 'See live NSE prices, daily percentage changes, and mini intraday trend lines at a glance.',
      },
      {
        title: 'Fast Buy & Sell from Your List',
        tag: 'Quick Trade',
        detail: 'Search and add any NSE stock, then place a virtual Buy or Sell order in one click.',
      },
    ],
    note: {
      label: 'Free to start',
      text: 'Start with 1 free watchlist on Starter, or unlock multiple lists on Beginner and Advanced.',
    },
  },
  {
    id: 'orders',
    label: 'Orders',
    icon: ClipboardList,
    routeHint: 'tradedia.in/trade · Orders',
    contextBadge: 'Order History',
    headline: 'Paper Trading Order Book & History',
    caption:
      'Track pending limit orders, stop-loss triggers, after-market orders, and completed virtual trades.',
    imageSrc: '/images/landing/paper-trading-orders.webp',
    imageAlt:
      'Tradedia Paper Trading Order Book showing open pending limit and SL-M stop-loss orders alongside executed NSE intraday and delivery trades',
    highlights: [
      {
        title: 'Pending, Executed & AMO Filters',
        tag: 'All Orders',
        detail: 'Switch cleanly between open pending orders, scheduled AMO trades, and filled executions.',
      },
      {
        title: 'Market, Limit & Stop-Loss Details',
        tag: 'Order Types',
        detail: 'View buy or sell side, quantity, trigger price, and exact fill price for every trade.',
      },
      {
        title: 'One-Click Cancel & Date Search',
        tag: 'Full Record',
        detail: 'Cancel open orders anytime to free up virtual cash, or filter history by stock and date.',
      },
    ],
    note: {
      label: 'Full tracking',
      text: 'Every virtual trade gets a unique order ID and timestamp so you can review your history.',
    },
  },
  {
    id: 'reports',
    label: 'Reports & Performance',
    icon: LineChart,
    routeHint: 'tradedia.in/trade · Reports & Performance',
    contextBadge: 'Trade Reports',
    headline: 'Profit & Loss Reports & Trade Journal',
    caption:
      'Review your virtual trading accuracy, daily profit and loss bars, and total simulated charges.',
    imageSrc: '/images/landing/paper-trading-reports.webp',
    imageAlt:
      'Tradedia Paper Trading Reports and Performance dashboard displaying net realized P&L, win rate, profit factor, total charges, and green and red daily P&L bars',
    highlights: [
      {
        title: 'Net Profit, Win Rate & Profit Factor',
        tag: 'Key Stats',
        detail: 'See your total realized profit, win percentage, average win vs. loss, and total charges.',
      },
      {
        title: 'Green & Red Daily P&L Chart',
        tag: 'Visual Chart',
        detail: 'Track green profit days and red loss days across 7D, 30D, 90D, This FY, or All Time.',
      },
      {
        title: 'Segment Filters & Free CSV Export',
        tag: 'Export CSV',
        detail: 'Compare Intraday vs. Delivery performance and download your closed trades as a CSV file.',
      },
    ],
    note: {
      label: 'Learn faster',
      text: 'Click any bar on the daily P&L chart to filter and review the exact trades from that day.',
    },
  },
];

export const WORKSPACE_VIEWS = [
  {
    icon: BarChart3,
    label: 'Explore & Live Charts',
    detail: 'Track NIFTY 50, SENSEX, BANK NIFTY, and NSE stocks with 1D–ALL charts and key ratios.',
  },
  {
    icon: Layers,
    label: 'Order Ticket & Margins',
    detail: 'Switch between Delivery (CNC), 5x Intraday (MIS), and MTF 5.00x with Market, Limit, SL, SL-M, and AMO.',
  },
  {
    icon: Wallet,
    label: 'Holdings, Positions & Wallet',
    detail: 'Monitor weighted average cost, unrealized & realized P&L, wallet ledger, and resets.',
  },
  {
    icon: Clock,
    label: '3:20 PM IST Intraday RMS',
    detail: 'Simulated intraday positions follow NSE market hours with automatic 3:20 PM IST square-off.',
  },
] as const;

export const TIER_LIMITS = [
  {
    tier: SUBSCRIPTION_PLANS.free.name,
    capital: formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash),
    orders: 'Delivery (CNC) · Market & AMO',
    resets: 'Auto monthly reset',
  },
  {
    tier: SUBSCRIPTION_PLANS.beginner.name,
    capital: formatINR(SUBSCRIPTION_PLANS.beginner.defaultStartingCash),
    orders: 'CNC + 5x MIS + MTF · Market & Limit',
    resets: 'Free top-ups + unlimited resets',
  },
  {
    tier: SUBSCRIPTION_PLANS.advanced.name,
    capital: formatINR(SUBSCRIPTION_PLANS.advanced.defaultStartingCash),
    orders: 'All modes · Market, Limit, SL & SL-M',
    resets: 'Free top-ups + Market Depth*',
  },
] as const;
