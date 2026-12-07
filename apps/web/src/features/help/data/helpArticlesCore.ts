import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';
import type { HelpArticle } from '../types';

const HELP_UPDATED_ISO = '2026-12-07';
const HELP_UPDATED_DISPLAY = '7 December 2026';

export const HELP_ARTICLES_CORE: readonly HelpArticle[] = [
  {
    slug: 'first-paper-trade',
    category: 'Getting Started',
    shortLabel: 'Place Your First Paper Trade',
    title: 'How to Place Your First Paper Trade in India on Tradedia',
    seoTitle: 'How to Place Your First Paper Trade in India | Tradedia Help',
    seoDescription:
      'Step-by-step guide to placing your first simulated NSE equity delivery order on Tradedia with virtual capital, charges, and portfolio tracking.',
    keywords:
      'how to start paper trading in India, first paper trade NSE, place virtual stock order India, Tradedia help',
    summary:
      'Follow four clear steps to open a free browser account, pick an NSE stock, submit a simulated Delivery (CNC) order, and review your virtual holdings.',
    readingMinutes: 4,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary: `Free Starter includes ${formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash)} virtual capital with Delivery (CNC) Market & AMO orders. Beginner (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo) adds Limit, 5x MIS & MTF; Advanced (${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo) adds SL & SL-M.`,
    primaryAction: {
      label: 'Try Free Trading Demo',
      href: '/paper-trading-india#demo',
      ctaId: 'help_first_trade_demo',
    },
    secondaryAction: {
      label: 'Start Paper Trading',
      href: '/trade',
      ctaId: 'help_first_trade_desk',
    },
    sections: [
      {
        id: 'step-1-account',
        heading: '1. Open Your Free Paper Trading Workspace',
        paragraphs: [
          `Tradedia runs directly in desktop and mobile browsers — no demat account, broker KYC, or app download is required. When you sign in with Google or Email, your Free Starter account starts with ${formatINR(SUBSCRIPTION_PLANS.free.defaultStartingCash)} in simulated virtual capital.`,
          'Want to see how the order ticket behaves before signing up? Try the free trading demo on our Paper Trading India page first using sample stocks and simulated prices.',
        ],
      },
      {
        id: 'step-2-choose-stock',
        heading: '2. Choose an NSE Cash Equity & Review the Chart',
        paragraphs: [
          'Open the Explore tab inside Tradedia Paper Trading to search NSE equities or browse NIFTY 50 constituents. Review the price chart, day range, and basic financial ratios before opening the order ticket.',
        ],
        bullets: [
          'Tradedia paper trading focuses on NSE cash equities — not index futures, options (F&O), commodities, or currencies.',
          'Add interesting setups to your Watchlist so you can monitor price action across sessions.',
        ],
      },
      {
        id: 'step-3-submit-order',
        heading: '3. Configure Delivery (CNC), Quantity & Order Type',
        paragraphs: [
          'For your first simulated trade, select BUY and keep the product mode on Delivery (CNC). Enter an integer share quantity that fits within your available virtual margin.',
        ],
        bullets: [
          'During regular NSE hours (9:15 AM – 3:30 PM IST), Market orders execute immediately against the active simulated quote.',
          'Outside NSE hours, you can queue an After-Market Order (AMO) for the next market open.',
          'Limit orders unlock on Beginner and Advanced plans; Stop-Loss (SL / SL-M) orders unlock on Advanced.',
        ],
        callout: {
          title: 'Worked Example (Illustrative Only)',
          body: 'Buying 10 shares of a sample NSE stock at ₹1,000 requires ₹10,000 in virtual capital plus simulated statutory charges. Once executed, the position appears in your Holdings tab with weighted average cost and live unrealized P&L.',
        },
      },
      {
        id: 'step-4-track-exit',
        heading: '4. Review Holdings, Charges & Exit Your Position',
        paragraphs: [
          'Every simulated fill updates your virtual wallet ledger, realized/unrealized P&L, and order history. To close a Delivery holding, open the stock ticket, switch to SELL under Delivery (CNC), and verify your net P&L after estimated charges.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a demat account or real money to place my first paper trade?',
        a: 'No. Tradedia uses 100% virtual capital for educational practice. No real securities are bought or sold.',
      },
      {
        q: 'What happens if I place an order after 3:30 PM IST or on weekends?',
        a: 'Orders placed outside NSE regular market hours can be queued as After-Market Orders (AMO) so you can practice planning entries even when markets are closed.',
      },
    ],
    relatedSlugs: ['cnc-vs-mis', 'virtual-capital', 'paper-trading-charges'],
  },
  {
    slug: 'cnc-vs-mis',
    category: 'Orders & Margins',
    shortLabel: 'CNC vs MIS Explained',
    title: 'CNC vs MIS in Paper Trading: Delivery vs Intraday Explained',
    seoTitle: 'CNC vs MIS in Paper Trading India – Delivery vs Intraday | Tradedia Help',
    seoDescription:
      'Learn the exact difference between Delivery (CNC) and 5x Intraday (MIS) orders in Indian equity paper trading, including margins, STT, and 3:20 PM IST square-off.',
    keywords:
      'CNC vs MIS India, delivery vs intraday trading India, 5x MIS margin paper trading, 3:20 PM square off NSE',
    summary:
      'Understand when to select Delivery (CNC) versus 5x Intraday (MIS) in Indian equity paper trading, how leverage affects margin, and how the 3:20 PM IST square-off rule works.',
    readingMinutes: 4,
    updatedAt: HELP_UPDATED_ISO,
    updatedDisplay: HELP_UPDATED_DISPLAY,
    planSummary: `Delivery (CNC) is available on Free Starter, Beginner, and Advanced. 5x Intraday (MIS) and MTF 5.00x unlock on Beginner (${formatINR(SUBSCRIPTION_PLANS.beginner.monthlyPrice)}/mo) and Advanced (${formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo).`,
    primaryAction: {
      label: 'Try Free Trading Demo',
      href: '/paper-trading-india#demo',
      ctaId: 'help_cnc_mis_demo',
    },
    secondaryAction: {
      label: 'Calculate Intraday vs Delivery P&L',
      href: '/tools/stock-profit-calculator',
      ctaId: 'help_cnc_mis_calculator',
    },
    sections: [
      {
        id: 'what-is-cnc',
        heading: 'What Is Delivery (CNC)?',
        paragraphs: [
          'CNC stands for Cash and Carry. In Indian equity trading, CNC means paying 100% of the trade value upfront (1x margin) with no mandatory same-day close. You can hold simulated Delivery shares across days or weeks to practice swing setups and multi-day trend following.',
          'Because CNC requires full cash upfront, you cannot short-sell a stock in Delivery mode without already holding those shares in your virtual portfolio.',
        ],
      },
      {
        id: 'what-is-mis',
        heading: 'What Is Intraday (MIS)?',
        paragraphs: [
          'MIS stands for Margin Intraday Square-off. In Tradedia’s simulator, MIS provides up to 5x intraday leverage (requiring 20% virtual margin) and allows both long (buy first) and short (sell first) intraday practice during NSE market hours.',
          'Every open MIS position must be closed within the same session. If an MIS position remains open at 3:20 PM IST, Tradedia’s simulated RMS automatically squares it off before the 3:30 PM NSE close.',
        ],
        callout: {
          title: 'Why 5x Leverage Cuts Both Ways',
          body: 'With 5x MIS margin, ₹20,000 of virtual margin controls ₹1,00,000 of stock exposure. A 2% favorable move produces +₹2,000 (+10% on margin), while a 2% adverse move produces −₹2,000 (−10% on margin) before charges.',
        },
      },
      {
        id: 'choosing-mode',
        heading: 'Which Mode Should Beginners Practice First?',
        paragraphs: [
          'Start with Delivery (CNC) on daily charts to build habits around position sizing, stop-loss placement, and emotional discipline without leverage pressure. Move to 5x MIS only after you understand intraday volatility, VWAP/ORB structure, and strict risk-per-trade limits.',
        ],
      },
    ],
    comparison: {
      heading: 'CNC (Delivery) vs MIS (Intraday) at a Glance',
      leftHeader: 'Delivery (CNC)',
      rightHeader: 'Intraday (MIS)',
      rows: [
        { feature: 'Holding Period', left: 'Multi-day / weeks (no auto close)', right: 'Same NSE session only' },
        { feature: 'Simulated Margin', left: '1x (100% virtual cash upfront)', right: '5x leverage (20% margin required)' },
        { feature: 'Short Selling', left: 'Not permitted (sell existing holdings only)', right: 'Supported during NSE market hours' },
        { feature: 'Auto Square-Off', left: 'None', right: '3:20 PM IST simulated RMS square-off' },
        { feature: 'Tradedia Plan Access', left: 'Free Starter, Beginner & Advanced', right: 'Beginner & Advanced plans' },
      ],
    },
    faqs: [
      {
        q: 'Can I convert a simulated MIS position into CNC delivery?',
        a: 'No — keep delivery and intraday practice separate in the simulator so your margin accounting and 3:20 PM IST intraday discipline remain clear.',
      },
      {
        q: 'Why did my simulated MIS position close automatically at 3:20 PM IST?',
        a: 'Indian brokers enforce intraday auto square-off windows prior to the 3:30 PM NSE close. Tradedia mirrors this RMS behavior at 3:20 PM IST so learners experience realistic session constraints.',
      },
    ],
    relatedSlugs: ['first-paper-trade', 'paper-trading-charges', 'virtual-capital'],
  },
];
