import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';
import type { HelpArticle } from '../types';

const HELP_UPDATED_ISO = '2026-12-07';
const HELP_UPDATED_DISPLAY = '7 December 2026';

export const HELP_ARTICLES_EXTRA: readonly HelpArticle[] = [
  {
    slug: 'virtual-capital',
    category: 'Wallet & Plans',
    shortLabel: 'Virtual Capital & Resets',
    title: 'Virtual Capital, Monthly Resets & Top-Ups on Tradedia',
    seoTitle: 'Virtual Capital, Resets & Top-Ups in Paper Trading | Tradedia Help',
    seoDescription:
      'Understand Tradedia virtual capital limits (₹1 Lakh to ₹50 Lakhs), automatic monthly resets, free wallet top-ups, and how holdings affect your simulated balance.',
    keywords:
      'paper trading virtual capital India, reset paper trading balance, virtual wallet top up, Tradedia plans',
    summary:
      'See how much virtual cash each Tradedia plan provides, how monthly resets work alongside open holdings, and when you can use free top-ups or manual resets.',
    readingMinutes: 3,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary: `Free Starter: ${formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash)} (auto monthly reset). Beginner: ${formatINR(SUBSCRIPTION_PLANS.beginner.defaultStartingCash)} (free top-ups + unlimited resets). Advanced: ${formatINR(SUBSCRIPTION_PLANS.advanced.defaultStartingCash)} (free top-ups + unlimited resets).`,
    primaryAction: {
      label: 'Compare All Plans & Caps',
      href: '/pricing',
      ctaId: 'help_virtual_capital_pricing',
    },
    secondaryAction: {
      label: 'Place Your First Paper Trade',
      href: '/help/first-paper-trade',
      ctaId: 'help_virtual_capital_first_trade',
    },
    sections: [
      {
        id: 'capital-by-tier',
        heading: 'Virtual Capital Caps by Subscription Tier',
        paragraphs: [
          'Every Tradedia account starts with virtual money strictly for educational practice. Virtual money has zero real-world cash value and cannot be withdrawn or transferred.',
        ],
        bullets: [
          `Free Starter (₹0 forever): ${formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash)} starting virtual capital with automatic monthly refresh.`,
          `Beginner Package (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo): Up to ${formatINR(SUBSCRIPTION_PLANS.beginner.maxWalletLimit)} virtual capital, unlimited free top-ups up to cap, and unlimited manual portfolio resets.`,
          `Advanced Package (${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo): Up to ${formatINR(SUBSCRIPTION_PLANS.advanced.maxWalletLimit)} virtual capital, unlimited free top-ups up to cap, and unlimited manual portfolio resets.`,
        ],
      },
      {
        id: 'how-resets-work',
        heading: 'How Automatic Monthly Refresh & Manual Resets Work',
        paragraphs: [
          'On the automatic monthly cycle, Tradedia evaluates your total virtual equity (available cash plus invested holdings) so active positions are preserved while depleted free cash can replenish up to your tier’s baseline cap.',
          'On Beginner and Advanced plans, a manual reset clears open simulated positions, holdings, and pending orders and restores your virtual cash balance to a clean starting slate — ideal when testing a brand-new swing or intraday strategy.',
        ],
        callout: {
          title: 'Best Practice for Realistic Learning',
          body: 'Avoid resetting your portfolio immediately after a single losing trade. Reviewing a full sequence of 15–20 simulated trades in your order ledger teaches far more about drawdown management than restarting after every red day.',
        },
      },
      {
        id: 'wallet-ledger',
        heading: 'Available Cash vs Blocked Margin vs Realized P&L',
        paragraphs: [
          'When you place a Delivery (CNC) buy order, the full trade value plus simulated fees is deducted from available cash. When you open a 5x MIS position, 20% margin is blocked until you square off, at which point blocked margin plus net realized P&L returns to your virtual cash balance.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I withdraw virtual profits earned on Tradedia?',
        a: 'Never. All balances, holdings, and P&L on Tradedia are 100% simulated virtual money with no monetary value.',
      },
      {
        q: 'What happens to my virtual capital if I upgrade from Free to Beginner or Advanced?',
        a: 'Your wallet cap increases immediately to ₹10,00,000 on Beginner or ₹50,00,000 on Advanced, and you unlock free top-ups and unlimited manual resets in the Wallet tab.',
      },
    ],
    relatedSlugs: ['first-paper-trade', 'cnc-vs-mis', 'paper-trading-charges'],
  },
  {
    slug: 'paper-trading-charges',
    category: 'Charges & Math',
    shortLabel: 'Simulated NSE Charges',
    title: 'Simulated NSE Trading Charges, Brokerage, STT & GST Explained',
    seoTitle: 'Simulated NSE Paper Trading Charges, Brokerage & STT | Tradedia Help',
    seoDescription:
      'Learn how brokerage, STT, NSE exchange fees, SEBI turnover charges, stamp duty, and GST affect Indian equity delivery and intraday P&L in paper trading.',
    keywords:
      'NSE trading charges explained, paper trading charges India, STT delivery vs intraday, stock brokerage GST stamp duty India',
    summary:
      'Why gross profit is not net profit in Indian stocks: see every line item modeled in Tradedia’s simulator so your paper trading P&L reflects realistic cost drag.',
    readingMinutes: 5,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary:
      'All simulated trades include statutory charge deductions in your virtual wallet. Detailed line-by-line charge breakdowns inside the order ticket unlock on Beginner and Advanced plans.',
    primaryAction: {
      label: 'Try the Free INR Profit Calculator',
      href: '/tools/stock-profit-calculator',
      ctaId: 'help_charges_profit_calc',
    },
    secondaryAction: {
      label: 'Try Free Trading Demo',
      href: '/paper-trading-india#demo',
      ctaId: 'help_charges_demo',
    },
    sections: [
      {
        id: 'why-charges-matter',
        heading: 'Why Paper Trading Must Include Transaction Costs',
        paragraphs: [
          'A strategy that makes +0.15% per intraday trade looks profitable if you ignore costs, yet can quietly lose money once brokerage, Securities Transaction Tax (STT), exchange fees, stamp duty, and GST are subtracted.',
          'Modeling realistic Indian statutory levies inside a paper trading simulator prevents beginners from overtrading tiny price moves.',
        ],
      },
      {
        id: 'charge-components',
        heading: 'The 7 Statutory & Brokerage Line Items in Indian Equities',
        paragraphs: [
          'Actual broker schedules vary by broker plan and change over time with SEBI/NSE circulars. Tradedia’s simulator applies an illustrative discount-broker style NSE equity schedule:',
        ],
        bullets: [
          'Brokerage: Illustrative flat/capped per-order model (e.g., up to ₹20 per executed order or percentage cap, depending on segment).',
          'STT (Securities Transaction Tax): Higher on Delivery (both buy & sell sides) than on Intraday (sell side only).',
          'NSE Exchange Transaction Charges & IPFT: Small turnover-based percentage levied on every buy and sell leg.',
          'SEBI Turnover Charges: Small statutory regulatory fee calculated on total traded turnover.',
          'Stamp Duty: Charged on the buy leg only (higher percentage for Delivery than Intraday).',
          'GST (18%): Applied on brokerage, exchange transaction charges, and SEBI fees (not on STT or stamp duty).',
        ],
        callout: {
          title: 'Important Schedule Note',
          body: 'Statutory tax rates, STT slabs, and broker DP charges are updated periodically by the Government of India, SEBI, NSE, and individual brokers. Always verify current fee schedules directly on your broker’s pricing page and NSE circulars before placing real trades.',
        },
      },
      {
        id: 'breakeven-example',
        heading: 'Calculating Your Net P&L and Breakeven Price',
        paragraphs: [
          'Before entering any trade, divide total round-trip charges by your share quantity to see how many rupees per share the stock must move just to break even. Use our free browser-only INR Stock Profit Calculator to test gross vs net P&L with your own custom fee estimate.',
        ],
      },
    ],
    comparison: {
      heading: 'How Cost Structure Differs: Delivery (CNC) vs Intraday (MIS)',
      leftHeader: 'Delivery (CNC)',
      rightHeader: 'Intraday (MIS)',
      rows: [
        { feature: 'STT Applies On', left: 'Both Buy & Sell turnover', right: 'Sell turnover only' },
        { feature: 'Stamp Duty (Buy Side)', left: 'Higher delivery slab', right: 'Lower intraday slab' },
        { feature: 'DP Charges (Real Brokers)', left: 'Often charged per scrip on sell', right: 'Not applicable (no demat delivery)' },
        { feature: 'Impact of Overtrading', left: 'Lower if held for multi-day swings', right: 'High — frequent scalps erode net edge' },
      ],
    },
    faqs: [
      {
        q: 'Are Tradedia’s simulated charges exact for every Indian stock broker?',
        a: 'No. Brokerages differ on zero-brokerage delivery, flat ₹20 caps, DP charges, and GST rounding. Tradedia’s figures are educational estimates designed to teach cost-aware trading.',
      },
      {
        q: 'How can I calculate net INR profit with my own broker’s exact fees?',
        a: 'Open our free Stock Profit Calculator at /tools/stock-profit-calculator, enter buy price, sell price, share quantity, and your estimated total fees to inspect exact gross P&L, net P&L, ROI %, and breakeven price.',
      },
    ],
    relatedSlugs: ['cnc-vs-mis', 'first-paper-trade', 'virtual-capital'],
  },
];
