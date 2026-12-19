/**
 * Static metadata dataset for Track 01 (Foundations): Series I–IV workbooks.
 * Retained as a cohesive static catalog dataset; full 28-page bodies are dynamically imported per book.
 */
import type { StudyBookSummary } from '../types';
import { STUDY_LIBRARY_UPDATED_ISO } from './studyConstants';

export const FOUNDATIONS_STUDY_BOOKS: readonly StudyBookSummary[] = [
  {
    slug: 'stock-market-fundamentals',
    seriesCode: 'Series I',
    title: 'Stock Market Fundamentals',
    subtitle: 'Complete Beginner’s Workbook for Indian Equities (NSE & BSE)',
    seoTitle: 'Stock Market Fundamentals Workbook – Free Beginner Course India | Tradedia',
    seoDescription:
      'Read our free 28-page Stock Market Fundamentals workbook for Indian beginners covering equity vs debt, NSE, BSE, SEBI, IPOs, order types, indices, and charges.',
    keywords:
      'stock market basics India, learn stock market for beginners, share market study material, NSE BSE SEBI guide, demat trading account basics, Tradedia study',
    level: 'Beginner',
    track: 'foundations',
    requiredTier: 'free',
    accentColor: '#008F6B',
    accentBg: 'from-[#063A2C] via-[#0A5741] to-[#008F6B]',
    coverTagline: 'Equity, Markets, Orders & Indian Market Infrastructure',
    totalPages: 28,
    estimatedHours: '2.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'First-time learners who want a structured, textbook-grade foundation in how the Indian share market operates before placing their first virtual or live trade.',
    faqs: [
      {
        q: 'Do I need a Demat account to start reading Stock Market Fundamentals?',
        a: 'No. You can read all 28 pages without opening a Demat or broker account, and practice placing simulated NSE delivery orders on Tradedia using virtual INR capital.',
      },
      {
        q: 'Does this workbook cover Indian trading charges and T+1 settlement?',
        a: 'Yes. Chapters 4 and 6 explain NSE order types, CNC vs MIS, India’s T+1 rolling settlement cycle, brokerage, STT, stamp duty, exchange fees, SEBI turnover fees, GST, and high-level STCG/LTCG concepts.',
      },
      {
        q: 'What should I read right after completing Series I?',
        a: 'Continue to Series II (Technical Analysis & Price Action) to learn chart reading, or jump to Series VIII (Paper Trading to Live Markets: 90-Day Blueprint) for a structured virtual practice routine.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'introduction-to-equity-and-markets',
        title: 'Introduction to Equity, Debt & Capital Markets',
        shortTitle: 'Equity & Capital Markets',
        seoTitle: 'Chapter 1: Introduction to Equity, Debt & Capital Markets | Tradedia Study',
        seoDescription:
          'Understand how businesses raise capital through equity and debt, shareholder rights, limited liability, and why stock markets exist in India.',
        keywords:
          'equity vs debt capital, what is equity share, capital market basics India, shareholder rights limited liability',
        summary:
          'Learn how promoters and public investors fund companies via equity and debt, what ownership entitles you to, and how wealth compounds.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 15,
        isFreePreview: true,
        objectives: [
          'Distinguish between equity capital and debt capital',
          'Understand shareholder rights, dividends, and limited liability',
          'Recognize the role of capital markets in price discovery and liquidity',
          'Identify how risk and return differ across asset classes',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Explore Virtual Paper Trading',
      },
      {
        number: 2,
        slug: 'market-participants-and-sebi',
        title: 'NSE, BSE, Depositories & Role of SEBI',
        shortTitle: 'Exchanges, Depositories & SEBI',
        seoTitle: 'Chapter 2: NSE, BSE, NSDL, CDSL & Role of SEBI Explained | Tradedia Study',
        seoDescription:
          'Learn how Indian stock market infrastructure works: NSE & BSE exchanges, clearing corporations, NSDL/CDSL demat accounts, brokers, and SEBI investor protection.',
        keywords:
          'NSE vs BSE, NSDL CDSL depository, demat account vs trading account, role of SEBI in stock market',
        summary:
          'Map the complete Indian market ecosystem—exchanges, clearing corporations, depositories, stock brokers, and SEBI.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 15,
        objectives: [
          'Explain the distinct roles of your bank, trading, and Demat accounts',
          'Understand how NSE, BSE, and clearing corporations guarantee settlement',
          'Know how NSDL and CDSL safeguard electronic shares',
          'Recognize how SEBI regulates brokers, disclosures, and investor safety',
        ],
        practiceHref: '/help/is-paper-trading-legal-in-india',
        practiceLabel: 'Read Indian Market Compliance Guide',
      },
      {
        number: 3,
        slug: 'primary-and-secondary-markets',
        title: 'Primary Markets (IPOs) vs Secondary Market Trading',
        shortTitle: 'Primary & Secondary Markets',
        seoTitle: 'Chapter 3: Primary Market (IPO) vs Secondary Market India | Tradedia Study',
        seoDescription:
          'Understand how companies launch IPOs via book building, ASBA allotment, listing gains vs long-term value, and how order books match buyers and sellers.',
        keywords:
          'primary market vs secondary market, how IPO works India, book building price band, order book bid ask spread',
        summary:
          'Follow a company’s journey from private firm to IPO listing and learn how bid-ask order books determine live prices.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 15,
        objectives: [
          'Differentiate between primary issuance (IPO/FPO) and secondary trading',
          'Understand fresh issue vs Offer for Sale (OFS) in an IPO',
          'Read an exchange order book, bid-ask spread, and market depth',
          'Recognize why liquidity and circuit filters matter for retail traders',
        ],
        practiceHref: '/trade',
        practiceLabel: 'Inspect Live Order Flow in Paper Trading',
      },
      {
        number: 4,
        slug: 'order-types-and-trade-execution',
        title: 'Order Types, CNC vs MIS & T+1 Settlement',
        shortTitle: 'Order Types & Execution',
        seoTitle: 'Chapter 4: Stock Market Order Types, CNC vs MIS & T+1 Settlement | Tradedia Study',
        seoDescription:
          'Master Market, Limit, Stop-Loss (SL/SL-M), and AMO orders in NSE, compare Delivery (CNC) vs Intraday (MIS) margins, and understand T+1 settlement.',
        keywords:
          'market vs limit order NSE, stop loss limit vs SL-M, CNC vs MIS India, T+1 settlement cycle India',
        summary:
          'Choose the right order type and product mode for every trade while avoiding slippage and forced intraday square-offs.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 18,
        objectives: [
          'Compare Market, Limit, Stop-Loss Limit (SL), and SL-M orders',
          'Understand Delivery (CNC) vs Intraday (MIS) leverage and auto square-off',
          'Learn how Pre-Open (9:00–9:15 AM) and After-Market Orders (AMO) work',
          'Trace India’s T+1 rolling settlement cycle from trade to Demat credit',
        ],
        practiceHref: '/help/order-types-explained',
        practiceLabel: 'Practice Order Types Guide',
      },
      {
        number: 5,
        slug: 'market-indices-and-corporate-actions',
        title: 'Market Indices & Corporate Actions',
        shortTitle: 'Indices & Corporate Actions',
        seoTitle: 'Chapter 5: Nifty 50, Sensex & Corporate Actions Explained | Tradedia Study',
        seoDescription:
          'Learn how Nifty 50 and Sensex are calculated using free-float market cap, plus how dividends, stock splits, bonus issues, and rights issues affect your holdings.',
        keywords:
          'how Nifty 50 is calculated, free float market cap, ex-dividend date vs record date, stock split vs bonus issue',
        summary:
          'Understand market benchmarks, sectoral indices, and how corporate actions adjust share price and portfolio quantity.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 15,
        objectives: [
          'Understand free-float market capitalization weighting in Nifty 50 & Sensex',
          'Interpret Ex-Date, Record Date, and Dividend Yield accurately',
          'Compare stock splits, bonus issues, buybacks, and rights issues',
          'Avoid common beginner traps around ex-date price adjustments',
        ],
        practiceHref: '/stock-screener',
        practiceLabel: 'Explore Nifty 500 Stocks',
      },
      {
        number: 6,
        slug: 'charges-taxes-and-first-trade-checklist',
        title: 'Brokerage, Statutory Charges & Capital Gains Tax',
        shortTitle: 'Charges, Taxes & Checklist',
        seoTitle: 'Chapter 6: Stock Trading Charges, STT & Capital Gains Tax India | Tradedia Study',
        seoDescription:
          'Break down every Indian stock trading cost—brokerage, STT, exchange fees, SEBI charges, stamp duty, GST, and STCG/LTCG taxation—plus a first-trade checklist.',
        keywords:
          'stock trading charges India, STT calculation delivery intraday, breakeven price stock trading, STCG LTCG equity India',
        summary:
          'Calculate real breakeven points after statutory fees and follow a disciplined checklist before placing your first trade.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 15,
        objectives: [
          'Identify all statutory components on an Indian contract note',
          'Calculate net P&L and breakeven price for delivery vs intraday trades',
          'Understand high-level differences between STCG, LTCG, and intraday income',
          'Apply a structured 7-point pre-trade checklist in paper trading first',
        ],
        practiceHref: '/tools/stock-profit-calculator',
        practiceLabel: 'Use Free INR Profit Calculator',
      },
    ],
  },
  {
    slug: 'technical-analysis',
    seriesCode: 'Series II',
    title: 'Technical Analysis & Price Action',
    subtitle: 'Structured Workbook on Trends, Candlesticks, Volume & Indicators',
    seoTitle: 'Technical Analysis & Price Action Workbook – Free Study Book | Tradedia',
    seoDescription:
      'Study technical analysis like a textbook: Dow Theory, market structure, candlesticks, support & resistance, volume breakouts, EMA, RSI, MACD, VWAP, and trade plans.',
    keywords:
      'technical analysis study material, price action book India, learn technical analysis step by step, candlestick volume indicators workbook, Tradedia study',
    level: 'Beginner to Intermediate',
    track: 'foundations',
    requiredTier: 'free',
    accentColor: '#0F6CBD',
    accentBg: 'from-[#092847] via-[#0E447A] to-[#0F6CBD]',
    coverTagline: 'Market Structure, Candlesticks, Volume & Multi-Timeframe Setups',
    totalPages: 28,
    estimatedHours: '3 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Swing and intraday learners who want a systematic, rule-based approach to reading NSE charts without indicator overload.',
    faqs: [
      {
        q: 'Which technical indicators does Series II focus on?',
        a: 'It covers one non-redundant toolkit across four roles: trend (EMA), momentum (RSI and MACD), intraday fair value (VWAP), and volatility (ATR), plus volume confirmation.',
      },
      {
        q: 'How is Series II different from Series V (Chart & Candlestick Patterns Playbook)?',
        a: 'Series II builds core chart-reading foundations (Dow Theory, OHLC anatomy, support/resistance, volume, indicators, and MTF plans). Series V goes deeper into specific reversal, continuation, and bilateral pattern setups plus fakeout traps.',
      },
      {
        q: 'Can technical analysis guarantee future stock prices?',
        a: 'No. Technical analysis studies historical price and volume behavior to frame probabilities and objective invalidation levels; it cannot guarantee future market outcomes.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'dow-theory-and-market-structure',
        title: 'Dow Theory, Trends & Market Structure',
        shortTitle: 'Dow Theory & Structure',
        seoTitle: 'Chapter 1: Dow Theory & Market Structure (HH/HL vs LH/LL) | Tradedia Study',
        seoDescription:
          'Master technical analysis foundations: Dow Theory tenets, primary vs secondary trends, accumulation/distribution phases, and Higher Highs & Higher Lows.',
        keywords:
          'Dow theory technical analysis, market structure HH HL LH LL, trend identification NSE stocks, accumulation distribution phase',
        summary:
          'Read market phases objectively by identifying trend direction, swing structure, and structural breaks before picking entries.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 16,
        isFreePreview: true,
        objectives: [
          'Apply the core principles of Dow Theory to modern equity charts',
          'Distinguish uptrends (HH/HL), downtrends (LH/LL), and sideways ranges',
          'Recognize the four market phases: Accumulation, Markup, Distribution, Markdown',
          'Identify Break of Structure (BOS) vs Change of Character (CHoCH)',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'Explore Technical Analysis Guide',
      },
      {
        number: 2,
        slug: 'reading-candlesticks-and-price-action',
        title: 'Candlestick Anatomy & Buyer–Seller Psychology',
        shortTitle: 'Candlestick Psychology',
        seoTitle: 'Chapter 2: Candlestick Anatomy & Price Action Psychology | Tradedia Study',
        seoDescription:
          'Go beyond memorizing shapes: understand OHLC candlestick anatomy, body-to-wick ratios, rejection wicks, momentum candles, and context-driven confirmation.',
        keywords:
          'candlestick anatomy OHLC, price action buyer seller psychology, wick rejection trading, marubozu doji engulfing context',
        summary:
          'Decode the auction between buyers and sellers inside every candle so you read price context instead of guessing shapes.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 16,
        objectives: [
          'Read OHLC structure, real body momentum, and upper/lower rejection wicks',
          'Understand why candle location matters more than candle name alone',
          'Distinguish high-conviction reversal bars from noisy indecision bars',
          'Combine 2–3 candle sequences into a single higher-timeframe narrative',
        ],
        practiceHref: '/learn',
        practiceLabel: 'Practice in 21-Pattern Library',
      },
      {
        number: 3,
        slug: 'support-resistance-and-trendlines',
        title: 'Support, Resistance, Zones & Trendlines',
        shortTitle: 'Support, Resistance & Zones',
        seoTitle: 'Chapter 3: Support, Resistance, Supply–Demand Zones & Trendlines | Tradedia Study',
        seoDescription:
          'Learn how to draw horizontal support and resistance zones, apply role reversal (polarity), dynamic EMA support, and trendline validation on NSE charts.',
        keywords:
          'how to draw support and resistance zones, polarity role reversal trading, trendline rules technical analysis, supply demand zones NSE',
        summary:
          'Map institutional memory zones where orders cluster and avoid drawing cluttered, subjective chart lines.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 18,
        objectives: [
          'Plot clean horizontal support and resistance zones using swing closes and wicks',
          'Apply the Polarity Principle (broken resistance turning into support)',
          'Draw valid trendlines using at least two confirmed touches and slope discipline',
          'Combine static horizontal zones with dynamic 20/50 EMA support',
        ],
        practiceHref: '/guess-the-chart',
        practiceLabel: 'Test Yourself in Guess the Chart',
      },
      {
        number: 4,
        slug: 'volume-analysis-and-breakouts',
        title: 'Volume Confirmation, Breakouts & Retests',
        shortTitle: 'Volume & Breakouts',
        seoTitle: 'Chapter 4: Volume Analysis, Breakout Confirmation & Fakeouts | Tradedia Study',
        seoDescription:
          'Learn how volume validates price trends, spot genuine institutional breakouts versus retail bull traps, and trade pullback retests with tight risk.',
        keywords:
          'volume confirmation breakout trading, how to avoid fakeouts NSE, breakout retest strategy, price volume divergence',
        summary:
          'Use volume as the fuel gauge of every move to separate high-conviction breakouts from low-volume traps.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 18,
        objectives: [
          'Read the four price–volume relationship states accurately',
          'Apply a 4-point breakout validation filter (close, range, volume, retest)',
          'Spot retail bull traps and bear traps early',
          'Compare aggressive breakout entries vs conservative retest entries',
        ],
        practiceHref: '/swing-trading-stock-screener',
        practiceLabel: 'See EOD Breakout Screening',
      },
      {
        number: 5,
        slug: 'core-technical-indicators',
        title: 'Core Indicators: EMA, RSI, MACD, VWAP & ATR',
        shortTitle: 'Core Indicators',
        seoTitle: 'Chapter 5: EMA, RSI, MACD, VWAP & ATR Explained Clearly | Tradedia Study',
        seoDescription:
          'Understand what each indicator actually measures—trend (EMA), momentum (RSI, MACD), intraday fair value (VWAP), and volatility (ATR)—and avoid collinear clutter.',
        keywords:
          'EMA vs SMA trading, RSI divergence overbought myth, MACD histogram signal, VWAP intraday NSE, ATR volatility stop loss',
        summary:
          'Build a clean, non-redundant indicator toolkit where every tool answers a distinct market question.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 20,
        objectives: [
          'Categorize indicators into Trend, Momentum, Fair Value, and Volatility',
          'Understand why RSI above 70 in a strong uptrend is not an automatic sell',
          'Use Session VWAP as an institutional intraday benchmark on NSE stocks',
          'Use ATR to measure realistic stop distances and daily noise',
        ],
        practiceHref: '/intraday-stock-screener',
        practiceLabel: 'Explore VWAP & Intraday Scans',
      },
      {
        number: 6,
        slug: 'multi-timeframe-analysis-and-trade-plan',
        title: 'Multi-Timeframe Analysis & Rule-Based Trade Plans',
        shortTitle: 'MTF Analysis & Trade Plan',
        seoTitle: 'Chapter 6: Multi-Timeframe Analysis & Structured Trade Plans | Tradedia Study',
        seoDescription:
          'Align Weekly, Daily, and 15-minute charts using top-down analysis and convert chart observations into an objective Entry, Stop-Loss, and Target plan.',
        keywords:
          'multi timeframe analysis India, top down technical analysis, swing trading timeframe combination, rule based trade plan',
        summary:
          'Bring structure, zones, volume, and indicators together into a repeatable top-down execution workflow.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 18,
        objectives: [
          'Use the 3-timeframe rule (Bias, Setup, Execution) for swing and intraday trades',
          'Prevent lower-timeframe noise from contradicting higher-timeframe trends',
          'Write a complete pre-trade plan: Trigger, Invalidation, Targets, and R:R',
          'Backtest and paper-trade a setup for 30+ samples before evaluating edge',
        ],
        practiceHref: '/trade',
        practiceLabel: 'Test Your Trade Plan on Paper',
      },
    ],
  },
  {
    slug: 'fundamental-analysis',
    seriesCode: 'Series III',
    title: 'Fundamental Analysis & Valuation',
    subtitle: 'Decoding Financial Statements, Ratios, Moats & Stock Valuation',
    seoTitle: 'Fundamental Analysis & Stock Valuation Workbook India | Tradedia Study',
    seoDescription:
      'Learn fundamental analysis for Indian stocks: P&L, Balance Sheet & Cash Flow statements, P/E, P/B, ROE, ROCE, economic moats, red flags, and intrinsic value.',
    keywords:
      'fundamental analysis study material India, how to read financial statements, ROE vs ROCE explained, stock valuation guide India, Tradedia study',
    level: 'Intermediate',
    track: 'foundations',
    requiredTier: 'free',
    accentColor: '#7C3AED',
    accentBg: 'from-[#2A1459] via-[#4C1D95] to-[#7C3AED]',
    coverTagline: 'Financial Statements, Ratios, Moats & Long-Term Investing',
    totalPages: 28,
    estimatedHours: '3 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Long-term investors and swing traders who want to verify business quality, profitability, and fair valuation before buying Indian equities.',
    faqs: [
      {
        q: 'Does Series III require an accounting or commerce background?',
        a: 'No. Every financial statement—Profit & Loss, Balance Sheet, and Cash Flow—is explained from first principles with plain-English Indian corporate examples in rupees.',
      },
      {
        q: 'Why does this workbook highlight the CFO-to-PAT ratio and promoter pledging?',
        a: 'Accounting profits can sometimes diverge from real cash collection. Checking multi-year operating cash flow alongside governance indicators helps learners spot balance-sheet or disclosure red flags early.',
      },
      {
        q: 'Which workbook continues fundamental investing after Series III?',
        a: 'Move to Series XI (Sector Analysis, Macro Cycles & Institutions) to learn RBI policy, FII/DII flows, specialized Bank/NBFC metrics (NIM, CASA, GNPA), and forensic checks.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'reading-the-profit-and-loss-statement',
        title: 'Reading the Profit & Loss Statement',
        shortTitle: 'Profit & Loss Statement',
        seoTitle: 'Chapter 1: Reading the Profit & Loss Statement (India) | Tradedia Study',
        seoDescription:
          'Decode an Indian company’s P&L statement line by line: Revenue from Operations, EBITDA, Operating Margin, Depreciation, Interest, PAT, and Diluted EPS.',
        keywords:
          'how to read profit and loss statement India, EBITDA vs operating profit, PAT margin EPS explained, standalone vs consolidated P&L',
        summary:
          'Trace every rupee of company sales down to net profit and separate core operating strength from one-time accounting gains.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 18,
        isFreePreview: true,
        objectives: [
          'Read an Indian corporate P&L from Revenue to Diluted EPS',
          'Distinguish Gross Margin, Operating (EBITDA) Margin, and Net (PAT) Margin',
          'Know why Consolidated statements matter over Standalone results',
          'Spot non-operating "Other Income" that can artificially inflate profits',
        ],
        practiceHref: '/stock-screener',
        practiceLabel: 'Analyze Nifty 500 Fundamentals',
      },
      {
        number: 2,
        slug: 'balance-sheet-and-debt-analysis',
        title: 'Decoding the Balance Sheet & Debt Health',
        shortTitle: 'Balance Sheet & Debt',
        seoTitle: 'Chapter 2: Balance Sheet, Debt-to-Equity & Working Capital | Tradedia Study',
        seoDescription:
          'Understand Assets, Liabilities, and Shareholders’ Equity, evaluate Debt-to-Equity and Interest Coverage ratios, and read working capital cycles.',
        keywords:
          'how to read balance sheet India, debt to equity ratio analysis, interest coverage ratio, working capital cycle inventory receivables',
        summary:
          'Inspect a company’s financial fortress to verify whether it can survive downturns and fund growth without dangerous leverage.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 18,
        objectives: [
          'Understand the accounting equation: Assets = Liabilities + Equity',
          'Evaluate leverage safely using Debt-to-Equity and Interest Coverage',
          'Track working capital efficiency across Receivables, Inventory, and Payables',
          'Understand why banks and NBFCs must be evaluated differently from manufacturers',
        ],
        practiceHref: '/stock-screener',
        practiceLabel: 'Open Stock Screener',
      },
      {
        number: 3,
        slug: 'cash-flow-statement-and-earnings-quality',
        title: 'Cash Flow Statement & Earnings Quality',
        shortTitle: 'Cash Flow & Quality',
        seoTitle: 'Chapter 3: Cash Flow Statement, CFO & Free Cash Flow | Tradedia Study',
        seoDescription:
          'Learn why Profit is an opinion while Cash is a fact: analyze CFO, CFI, CFF, Free Cash Flow (FCF), and the CFO-to-PAT earnings quality check.',
        keywords:
          'cash flow statement explained India, CFO to PAT ratio, free cash flow calculation, earnings quality check stocks',
        summary:
          'Verify whether reported accounting profits actually convert into real bank cash and self-funded expansion.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 18,
        objectives: [
          'Separate Operating (CFO), Investing (CFI), and Financing (CFF) cash flows',
          'Compute Free Cash Flow (FCF = CFO − Capex) accurately',
          'Use the multi-year CFO / PAT ratio to verify earnings quality',
          'Recognize healthy growth capex vs cash-burning red flags',
        ],
        practiceHref: '/stock-screener',
        practiceLabel: 'Screen Quality Businesses',
      },
      {
        number: 4,
        slug: 'key-financial-ratios-and-valuation',
        title: 'Key Financial Ratios & Valuation Multiples',
        shortTitle: 'Ratios & Valuation',
        seoTitle: 'Chapter 4: P/E, P/B, PEG, ROE & ROCE Ratios Explained | Tradedia Study',
        seoDescription:
          'Master valuation and capital-efficiency ratios—P/E, P/B, EV/EBITDA, PEG, ROE, and ROCE—and learn when each metric works or misleads.',
        keywords:
          'ROCE vs ROE difference, PE ratio explained India, EV EBITDA vs PE, PEG ratio valuation, value trap stocks',
        summary:
          'Compare businesses apples-to-apples using capital efficiency and valuation multiples tailored to each sector.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 20,
        objectives: [
          'Compare ROE and ROCE and understand why debt can distort ROE',
          'Apply P/E, P/B, EV/EBITDA, and PEG to the right industry types',
          'Compare a stock’s multiple against both sector peers and its 5-year median',
          'Distinguish genuine undervalued compounders from low-P/E value traps',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'Combine Fundamentals & Technicals',
      },
      {
        number: 5,
        slug: 'business-moats-and-red-flags',
        title: 'Economic Moats, Management & Red Flags',
        shortTitle: 'Moats & Red Flags',
        seoTitle: 'Chapter 5: Economic Moats, Promoter Pledging & Red Flags | Tradedia Study',
        seoDescription:
          'Identify durable competitive advantages (switching costs, brand, network effects, cost leadership) and spot Indian corporate governance red flags early.',
        keywords:
          'economic moat stocks India, promoter pledging red flag, related party transactions stock market, corporate governance checklist',
        summary:
          'Look beyond spreadsheets to evaluate competitive durability, management integrity, and early governance warning signs.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 16,
        objectives: [
          'Recognize the five durable sources of competitive advantage (moats)',
          'Analyze promoter shareholding trends, pledging, and institutional ownership',
          'Spot auditor resignations, related-party leakage, and chronic equity dilution',
          'Read an Annual Report efficiently in 30 minutes',
        ],
        practiceHref: '/blog',
        practiceLabel: 'Read Market Research Articles',
      },
      {
        number: 6,
        slug: 'portfolio-construction-and-intrinsic-value',
        title: 'Intrinsic Value, Margin of Safety & Portfolio Design',
        shortTitle: 'Intrinsic Value & Portfolio',
        seoTitle: 'Chapter 6: Margin of Safety, Intrinsic Value & Portfolio Allocation | Tradedia Study',
        seoDescription:
          'Learn how DCF thinking works conceptually, why Margin of Safety protects against forecast errors, and how to diversify and review an Indian equity portfolio.',
        keywords:
          'margin of safety investing, intrinsic value DCF basics, stock portfolio diversification India, when to sell a stock',
        summary:
          'Turn company research into a resilient, properly sized portfolio with clear buy, hold, and sell discipline.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 18,
        objectives: [
          'Understand Discounted Cash Flow (DCF) intuition and sensitivity to assumptions',
          'Apply Margin of Safety before committing capital to any stock',
          'Balance concentration vs diversification across uncorrelated sectors',
          'Define objective thesis-break criteria for selling a holding',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Build a Virtual Long-Term Portfolio',
      },
    ],
  },
  {
    slug: 'risk-management-and-psychology',
    seriesCode: 'Series IV',
    title: 'Risk Management, Psychology & F&O Basics',
    subtitle: 'Capital Preservation, Trading Discipline & Derivatives Foundations',
    seoTitle: 'Risk Management, Trading Psychology & F&O Basics Workbook | Tradedia Study',
    seoDescription:
      'Master trading survival and discipline: position sizing, 1–2% risk rule, drawdown math, expectancy, stop-loss placement, trading psychology, and F&O basics.',
    keywords:
      'risk management in trading India, position sizing formula stock market, trading psychology FOMO revenge trading, futures and options basics India, Tradedia study',
    level: 'Intermediate',
    track: 'foundations',
    requiredTier: 'free',
    accentColor: '#C25E00',
    accentBg: 'from-[#4A1D05] via-[#7C3208] to-[#C25E00]',
    coverTagline: 'Position Sizing, Expectancy, Behavioral Control & Derivatives',
    totalPages: 28,
    estimatedHours: '2.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Active paper and live traders who already know charts or fundamentals and want to protect capital, control emotions, and understand derivatives safely.',
    faqs: [
      {
        q: 'What is the 1–2% risk rule covered in Series IV?',
        a: 'It limits the planned rupee loss on any single trade (from entry to stop-loss) to 1%–2% of total trading capital—not the total position value—so a normal losing streak stays survivable.',
      },
      {
        q: 'Does Tradedia offer F&O paper trading for Chapter 6?',
        a: 'No. Chapter 6 teaches Futures and Options concepts and SEBI’s retail risk findings purely for conceptual understanding. Tradedia’s virtual desk simulates NSE cash equities (CNC, MIS, and MTF).',
      },
      {
        q: 'What should I study after finishing Risk Management & Psychology?',
        a: 'Continue to the Practical Trading Playbooks (Series V–VIII), starting with the trending 90-Day Paper Trading to Live Markets Blueprint (Series VIII) or Chart & Candlestick Patterns (Series V).',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'position-sizing-and-capital-preservation',
        title: 'Position Sizing & Capital Preservation Math',
        shortTitle: 'Position Sizing Math',
        seoTitle: 'Chapter 1: Position Sizing Formula & The 1–2% Risk Rule | Tradedia Study',
        seoDescription:
          'Learn the exact position sizing formula for Indian equities, why asymmetric drawdown recovery destroys oversized accounts, and how to cap daily/portfolio risk.',
        keywords:
          'position sizing formula India, 1 percent risk rule trading, drawdown recovery math, capital preservation stock market',
        summary:
          'Control how much you can lose on any single idea so a normal losing streak never knocks you out of the market.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 16,
        isFreePreview: true,
        objectives: [
          'Compute exact share quantity from Capital, Risk %, Entry, and Stop-Loss',
          'Understand asymmetric drawdown recovery math (a 50% loss requires +100%)',
          'Separate position value from actual rupee risk at stake',
          'Set portfolio-level heat limits and daily maximum loss caps',
        ],
        practiceHref: '/tools/stock-profit-calculator',
        practiceLabel: 'Verify Risk & P&L Math',
      },
      {
        number: 2,
        slug: 'risk-reward-ratio-and-expectancy',
        title: 'Risk-Reward Ratio, Win Rate & Expectancy',
        shortTitle: 'R:R & Expectancy',
        seoTitle: 'Chapter 2: Risk-Reward Ratio, Win Rate & Trading Expectancy | Tradedia Study',
        seoDescription:
          'Discover why a 45% win rate can outperform an 80% win rate: calculate breakeven win rate, mathematical expectancy per trade, and R-multiples.',
        keywords:
          'risk reward ratio trading, trading expectancy formula, win rate vs risk reward, R multiple trading system',
        summary:
          'Think in probabilities and R-multiples over 50+ trades instead of judging your strategy by a single win or loss.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 16,
        objectives: [
          'Calculate Risk-Reward (R:R) ratio and minimum breakeven win rate',
          'Compute system Expectancy = (Win% × Avg Win) − (Loss% × Avg Loss)',
          'Measure every trade outcome in standardized R-multiples',
          'Understand why cutting winners early ruins positive expectancy',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Track Expectancy in Paper Trading',
      },
      {
        number: 3,
        slug: 'stop-loss-strategies-and-trailing-rules',
        title: 'Logical Stop-Loss Placement & Trailing Rules',
        shortTitle: 'Stop-Loss & Trailing',
        seoTitle: 'Chapter 3: Stop-Loss Placement, ATR Stops & Trailing Profit Rules | Tradedia Study',
        seoDescription:
          'Place stops at technical invalidation points instead of arbitrary percentages, size volatility buffers using ATR, and lock in gains with structured trailing methods.',
        keywords:
          'where to place stop loss, ATR stop loss calculation, trailing stop loss swing trading, mental stop loss mistake',
        summary:
          'Design stop-loss and profit-trailing rules that survive normal market noise while exiting decisively when your thesis breaks.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 16,
        objectives: [
          'Place structural stop-losses beyond invalidation levels, not round numbers',
          'Use ATR multiples to avoid getting stopped out by normal daily volatility',
          'Compare breakeven moves, swing-low trailing, and EMA trailing exits',
          'Understand overnight gap risk and why position sizing protects against gaps',
        ],
        practiceHref: '/trade',
        practiceLabel: 'Practice SL Orders on Paper',
      },
      {
        number: 4,
        slug: 'trading-psychology-and-cognitive-biases',
        title: 'Trading Psychology & Cognitive Biases',
        shortTitle: 'Trading Psychology',
        seoTitle: 'Chapter 4: Trading Psychology – FOMO, Revenge Trading & Biases | Tradedia Study',
        seoDescription:
          'Identify cognitive traps hurting Indian retail traders—FOMO, loss aversion, disposition effect, confirmation bias, and revenge trading—with practical guardrails.',
        keywords:
          'trading psychology India, how to stop revenge trading, FOMO in stock market, disposition effect loss aversion',
        summary:
          'Build mechanical behavioral guardrails so emotions do not override your trading rules during live market volatility.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 16,
        objectives: [
          'Recognize FOMO, Loss Aversion, Disposition Effect, and Overconfidence in real time',
          'Understand the biochemical loop behind tilt and revenge trading',
          'Install concrete behavioral circuit breakers (cooldown timers, daily loss locks)',
          'Shift focus from P&L outcome obsession to process-score execution',
        ],
        practiceHref: '/blog/paper-trading-vs-real-trading',
        practiceLabel: 'Read Psychology in Paper vs Real Trading',
      },
      {
        number: 5,
        slug: 'trading-plan-and-performance-journal',
        title: 'Building a Trading Plan & Post-Trade Journal',
        shortTitle: 'Plan & Trade Journal',
        seoTitle: 'Chapter 5: Written Trading Plan & Performance Journal System | Tradedia Study',
        seoDescription:
          'Turn scattered ideas into a repeatable trading playbook with entry/exit checklists, weekend review metrics, and a structured trade journal.',
        keywords:
          'how to write a trading plan, trading journal template metrics, profit factor drawdown review, disciplined trading routine',
        summary:
          'Document your playbook and audit your own trades weekly so every mistake turns into measurable edge improvement.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 15,
        objectives: [
          'Draft a concise 1-page trading playbook covering markets, setups, and risk',
          'Log the 8 fields that matter most in a trading journal',
          'Separate "good loss" (followed rules) from "bad win" (broke rules)',
          'Run a structured 20-minute weekend review to refine your edge',
        ],
        practiceHref: '/trade',
        practiceLabel: 'Review Your Paper Trade History',
      },
      {
        number: 6,
        slug: 'futures-and-options-fundamentals',
        title: 'Futures & Options Basics & Leverage Risks',
        shortTitle: 'F&O Basics & Risks',
        seoTitle: 'Chapter 6: Futures & Options (F&O) Basics & SEBI Risk Reality | Tradedia Study',
        seoDescription:
          'Understand Indian F&O contracts conceptually: Futures margin & MTM, Call & Put payoffs, intrinsic vs time value (Theta decay), and SEBI’s retail risk warnings.',
        keywords:
          'futures and options basics India, call vs put option payoff, option time decay theta, SEBI F&O retail study risk',
        summary:
          'Learn how equity derivatives work conceptually—and why mastering spot equity risk management must come first.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 20,
        objectives: [
          'Understand Futures contracts, lot sizes, leverage, and daily Mark-to-Market (MTM)',
          'Explain Call and Put options from both Buyer and Seller perspectives',
          'Distinguish Intrinsic Value, Time Value, and Theta decay near expiry',
          'Understand SEBI’s findings on retail F&O losses and hedging vs speculation',
        ],
        practiceHref: '/disclaimer',
        practiceLabel: 'Read SEBI Market Risk Disclosures',
      },
    ],
  },
];
