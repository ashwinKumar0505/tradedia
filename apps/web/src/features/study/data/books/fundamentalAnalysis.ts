/**
 * Static educational dataset for Series III: Fundamental Analysis & Valuation (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const FUNDAMENTAL_ANALYSIS_BOOK: StudyBookDocument = {
  slug: 'fundamental-analysis',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series III',
      bookTitle: 'Fundamental Analysis & Valuation',
      subtitle: 'Decoding Financial Statements, Ratios, Moats & Stock Valuation',
      whoIsItFor:
        'Built for Indian investors and positional traders who want to verify business durability, cash-flow quality, and fair valuation using real annual report concepts.',
      studyTips: [
        'Always read the three financial statements (Chapters 1–3) together—profit without cash is a warning sign.',
        'Compare every valuation ratio against both the company’s sector peers and its own 5-year history.',
        'Use the red-flag checklist in Chapter 5 to eliminate weak businesses before spending time on valuation.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'reading-the-profit-and-loss-statement',
      chapterTitle: 'Reading the Profit & Loss Statement',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Trace an Indian corporate P&L from Revenue from Operations down to Diluted EPS',
              'Calculate Gross, Operating (EBITDA), and Net (PAT) profit margins',
              'Understand why Consolidated financials supersede Standalone figures',
              'Separate repeatable operating earnings from one-time Other Income',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'What the Income Statement Measures',
            paragraphs: [
              'The Profit & Loss (P&L) statement—also called the Statement of Profit and Loss under Ind AS—summarizes a company’s sales, expenses, and net profit over a quarter or financial year (April 1 to March 31 in India).',
              'Always analyze Consolidated statements when a company owns subsidiaries (for example, Tata Motors or Reliance Industries). Standalone statements show only the parent entity and can hide debt or profits sitting in operating subsidiaries.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'financial-statements-flow',
            caption: 'Figure 1.1 — How P&L, Balance Sheet & Cash Flow Statement Connect Together',
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Sample P&L Waterfall (Deccan Components Ltd., FY26)',
            headers: ['Line Item', 'Amount (₹ Cr)', '% of Revenue'],
            rows: [
              ['Revenue from Operations', '₹1,000', '100.0%'],
              ['Cost of Materials & Direct Expenses', '(₹580)', '58.0%'],
              ['Gross Profit', '₹420', '42.0%'],
              ['Employee & Other Operating Costs', '(₹200)', '20.0%'],
              ['EBITDA (Operating Profit)', '₹220', '22.0%'],
              ['Depreciation & Interest', '(₹50)', '5.0%'],
              ['Profit After Tax (PAT @ 25% tax)', '₹127.5', '12.8%'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.2',
            heading: 'Margins, Operating Leverage & Diluted EPS',
            paragraphs: [
              'Expanding Operating Margins over 3–5 years often signal pricing power or operating leverage (fixed costs growing slower than sales). Conversely, falling margins despite rising revenue warn of intense competition or rising raw material costs.',
              'Earnings Per Share (EPS = PAT ÷ Total Shares) shows profit per share. Always check Diluted EPS, which accounts for employee stock options (ESOPs) or convertible warrants that increase share count.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'Watch Out for Inflated "Other Income"',
            body: [
              'If a manufacturing company reports ₹100 Cr PAT, but ₹45 Cr came from one-time land sale or treasury gains under "Other Income", its true core business profit is far weaker than the headline PAT suggests.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Seasonality: Compare YoY, Not Just QoQ',
            paragraphs: [
              'Businesses like air-conditioner makers, retail chains, or agro-chemicals experience sharp seasonal swings. Compare Q1 FY26 against Q1 FY25 (Year-on-Year) alongside sequential Quarter-on-Quarter trends so seasonality does not mislead you.',
            ],
          },
          {
            kind: 'check',
            question: 'When analyzing an Indian company that operates multiple domestic and overseas subsidiaries, which P&L statement should you inspect first?',
            options: [
              'Standalone P&L only',
              'Consolidated P&L',
              'Only the company’s press release headline',
              'Quarterly promoter dividend notice',
            ],
            correctIndex: 1,
            explanation:
              'Consolidated financials combine the parent and all subsidiaries, revealing true group-wide revenue, margins, and expenses.',
          },
          {
            kind: 'practice',
            title: 'Inspect Nifty 500 Financial Profiles',
            description: 'Combine fundamental quality checks with technical setups inside Tradedia’s stock screener.',
            href: '/stock-screener',
            ctaLabel: 'Explore Stock Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'balance-sheet-and-debt-analysis',
      chapterTitle: 'Decoding the Balance Sheet & Debt Health',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Understand the accounting identity: Assets = Liabilities + Shareholders’ Equity',
              'Evaluate financial safety using Debt-to-Equity and Interest Coverage Ratio',
              'Analyze working capital health via Receivables, Inventory, and Payables',
              'Recognize why Banks & NBFCs require specialized balance-sheet metrics',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Snapshot of Financial Strength',
            paragraphs: [
              'While the P&L is a movie of the full year, the Balance Sheet is a photograph taken on the final day of the period (March 31). It lists everything the business owns (Assets) and how those assets were funded—either via borrowings/obligations (Liabilities) or owners’ retained funds (Equity).',
              'A strong balance sheet lets a business survive economic recessions, invest during downturns, and avoid emergency equity dilution.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 2.1 — Key Balance Sheet Health Benchmarks (Non-Financial Companies)',
            headers: ['Metric', 'Formula', 'Healthy Zone (General)'],
            rows: [
              ['Debt-to-Equity (D/E)', 'Total Borrowings ÷ Shareholders’ Equity', '< 0.5× (conservative); > 1.5× warrants caution'],
              ['Interest Coverage', 'EBIT ÷ Interest Expense', '> 5× comfortably covers debt interest'],
              ['Current Ratio', 'Current Assets ÷ Current Liabilities', '1.2× – 2.5× (adequate short-term liquidity)'],
              ['Net Debt / EBITDA', '(Total Debt − Cash) ÷ EBITDA', '< 2.0× manageable repayment capacity'],
            ],
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'Working Capital Cycle: Where Cash Gets Trapped',
            paragraphs: [
              'Working capital measures day-to-day operational cash tied up in Inventory (unsold goods) and Trade Receivables (credit owed by customers) minus Trade Payables (credit granted by suppliers).',
              'If Receivables grow 40% while Sales grow only 10%, the company may be pushing aggressive credit to show artificial sales growth—creating future bad-debt risk.',
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Interest Coverage Stress Test',
            body: [
              'Company A earns ₹120 Cr EBIT and pays ₹15 Cr interest (Interest Coverage = 8×). Company B earns ₹120 Cr EBIT and pays ₹75 Cr interest (Interest Coverage = 1.6×).',
              'If a sector slowdown cuts EBIT by 40% to ₹72 Cr, Company A still thrives profitably, while Company B cannot even cover its interest obligations and faces severe distress.',
            ],
          },
          {
            kind: 'section',
            number: '2.3',
            heading: 'Special Note on Banks & NBFCs',
            paragraphs: [
              'For banks and NBFCs, money IS their raw material—so Debt-to-Equity is naturally 6× to 10× and meaningless on its own. Instead, inspect Capital Adequacy Ratio (CAR), Gross & Net Non-Performing Assets (GNPA/NNPA), CASA ratio, Net Interest Margin (NIM), and Return on Assets (ROA).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Check Contingent Liabilities in Footnotes',
            paragraphs: [
              'Always glance at the "Contingent Liabilities" note in the Annual Report: large pending tax disputes, corporate guarantees, or legal claims sit off the main balance sheet until they crystallize.',
            ],
          },
          {
            kind: 'check',
            question: 'If a manufacturing company’s Trade Receivables jump 50% in a year while Revenue grows only 12%, what is the primary concern?',
            options: [
              'The company is collecting cash faster than ever',
              'Customers are taking much longer to pay, tying up cash and raising bad-debt risk',
              'The company has zero inventory',
              'Shareholders automatically receive a bonus share',
            ],
            correctIndex: 1,
            explanation:
              'Receivables outpacing revenue indicates deteriorating collection discipline or aggressive channel stuffing—verify it immediately against Operating Cash Flow.',
          },
          {
            kind: 'practice',
            title: 'Screen Strong Balance Sheet Stocks',
            description: 'Use Tradedia’s screener to discover liquid Nifty 500 leaders aligned with technical momentum.',
            href: '/stock-screener',
            ctaLabel: 'Open Stock Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'cash-flow-statement-and-earnings-quality',
      chapterTitle: 'Cash Flow Statement & Earnings Quality',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish Cash Flow from Operations (CFO), Investing (CFI), and Financing (CFF)',
              'Calculate Free Cash Flow (FCF) and understand its role in compounding',
              'Apply the multi-year CFO-to-PAT earnings quality check',
              'Differentiate healthy expansion capex from chronic cash burn',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Profit Is Accounting; Cash Is Reality',
            paragraphs: [
              'Under accrual accounting, a company records revenue the moment an invoice is billed—even if the customer has not paid a single rupee yet. The Cash Flow Statement strips away non-cash accounting entries (like depreciation) and tracks actual rupees entering and leaving the company’s bank accounts.',
            ],
            bullets: [
              'CFO (Operating Cash Flow): Cash generated by core day-to-day business operations.',
              'CFI (Investing Cash Flow): Cash spent on factories/machinery (Capex) or acquisitions.',
              'CFF (Financing Cash Flow): Raising/repaying loans, issuing shares, or paying dividends.',
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Two Essential Cash Quality Checks',
            body: [
              'Free Cash Flow (FCF) = Cash Flow from Operations (CFO) − Capital Expenditure (Capex)',
              'Earnings Quality Ratio = Cumulative 5-Year CFO ÷ Cumulative 5-Year PAT (Healthy target: ≥ 0.80× to 1.0×)',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Reading Cash Flow Patterns Across Business Lifecycles',
            headers: ['CFO', 'CFI', 'CFF', 'Likely Business Profile'],
            rows: [
              ['Positive (+)', 'Negative (−)', 'Negative (−)', 'Healthy self-funding compounder (invests & repays debt/pays dividends)'],
              ['Positive (+)', 'Negative (−)', 'Positive (+)', 'Fast-growing firm funding heavy expansion with extra capital'],
              ['Negative (−)', 'Negative (−)', 'Positive (+)', 'Early-stage or cash-burning business dependent on outside funding'],
              ['Negative (−)', 'Positive (+)', 'Negative (−)', 'Distressed firm selling assets to repay lenders (major red flag)'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.2',
            heading: 'Why 5-Year Cumulative CFO Matters',
            paragraphs: [
              'In a single quarter or year, a healthy business might show lower CFO temporarily due to seasonal inventory stocking ahead of Diwali. That is why seasoned analysts sum CFO and PAT across 5 consecutive years.',
              'If a company reports ₹500 Cr cumulative PAT over 5 years, yet generated only ₹120 Cr cumulative CFO, ask immediately where the missing ₹380 Cr went—often stuck in bloated receivables or questionable inventory.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Free Cash Flow Generator',
            body: [
              'A software services company generates ₹400 Cr CFO and needs only ₹40 Cr maintenance Capex for laptops and offices → Free Cash Flow = ₹360 Cr (90% conversion!).',
              'That surplus cash enables debt-free growth, generous dividends, and buybacks without ever diluting shareholders.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Growth Capex vs Maintenance Capex',
            paragraphs: [
              'Negative Free Cash Flow is not automatically bad if a high-ROCE manufacturer is deliberately building a brand-new factory backed by strong customer demand. Verify whether CFO itself is strongly positive and whether past capex translated into higher revenue 18–24 months later.',
            ],
          },
          {
            kind: 'check',
            question: 'Which cash-flow signature represents a mature, self-funding, debt-reducing quality business?',
            options: [
              'Negative CFO, Positive CFI (selling factories), Negative CFF',
              'Positive CFO, Negative CFI (reinvesting in business), Negative CFF (repaying debt/paying dividends)',
              'Negative CFO, Negative CFI, Positive CFF',
              'Zero CFO every year',
            ],
            correctIndex: 1,
            explanation:
              'Strong positive operating cash flow that comfortably funds capex while also returning cash to shareholders or reducing debt is the hallmark of a high-quality compounder.',
          },
          {
            kind: 'practice',
            title: 'Pair Cash-Flow Quality with Chart Timing',
            description: 'Explore Nifty 500 stocks and study how institutional accumulation appears on daily charts.',
            href: '/stock-screener',
            ctaLabel: 'Explore Nifty 500 Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'key-financial-ratios-and-valuation',
      chapterTitle: 'Key Financial Ratios & Valuation Multiples',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Differentiate Return on Equity (ROE) from Return on Capital Employed (ROCE)',
              'Select the right valuation multiple (P/E, P/B, EV/EBITDA, PEG) by sector',
              'Benchmark ratios against both industry peers and historical 5-year medians',
              'Spot low-P/E "Value Traps" before buying declining businesses',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Capital Efficiency: ROE vs ROCE',
            paragraphs: [
              'Great businesses earn high returns on every rupee reinvested into operations. ROE (PAT ÷ Shareholders’ Equity) measures return on owners’ capital, while ROCE (EBIT ÷ Capital Employed, where Capital Employed = Equity + Debt) measures return on ALL long-term capital.',
              'Why check ROCE alongside ROE? A mediocre business can artificially inflate ROE by piling on massive debt—ROCE exposes that immediately because debt is included in its denominator.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'valuation-ratios-grid',
            caption: 'Figure 4.1 — Choosing the Right Valuation Multiple by Industry Type',
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — Core Valuation & Return Multiples Reference',
            headers: ['Ratio', 'Formula', 'Best Used For / Caution'],
            rows: [
              ['P/E Ratio', 'Share Price ÷ EPS', 'Steady profitable firms; misleading in cyclical peaks'],
              ['PEG Ratio', 'P/E ÷ Expected EPS Growth %', 'Growth stocks (~1.0–1.5 reasonable; verify sustainability)'],
              ['P/B Ratio', 'Share Price ÷ Book Value/Share', 'Banks, NBFCs, insurance, asset-heavy balance sheets'],
              ['EV / EBITDA', 'Enterprise Value ÷ EBITDA', 'Capital-intensive & leveraged firms (telecom, metals, hotels)'],
              ['ROCE (%)', 'EBIT ÷ (Equity + Total Debt)', 'Measures core operating efficiency independent of leverage'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'The Cyclical Low-P/E Trap',
            paragraphs: [
              'Beginners love buying stocks at a "cheap" 5× P/E. In cyclical commodities (steel, sugar, chemicals, shipping), P/E looks lowest right at the TOP of the profit cycle when temporary peak earnings inflate the denominator!',
              'Conversely, cyclical leaders often look expensive at 30× P/E near the cycle bottom right before earnings rebound. Always evaluate normalized mid-cycle margins and EV/EBITDA for cyclicals.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: High P/E vs Value Trap',
            body: [
              'Stock A trades at 10× P/E, earns 7% ROCE, and revenue has shrunk 3% yearly for 5 years. Stock B trades at 26× P/E, earns 28% ROCE debt-free, and compounds earnings at 20% annually.',
              'Over 5 years, Stock B’s earnings grow ~2.5× (bringing forward P/E down sharply), whereas Stock A often remains a stagnant value trap.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Context Always Beats Absolute Cutoffs',
            paragraphs: [
              'Never apply one rigid P/E cutoff across every sector. Compare a stock against (1) its top 3 listed peers in the same industry and (2) its own 5-year median multiple—then ask WHY it deserves a premium or discount.',
            ],
          },
          {
            kind: 'check',
            question: 'Why is ROCE generally more reliable than ROE alone when comparing a debt-free company with a heavily leveraged competitor?',
            options: [
              'ROCE ignores company revenue completely',
              'High debt can artificially boost ROE, whereas ROCE evaluates return on both equity and debt combined',
              'ROE only applies to government bonds',
              'ROCE is always higher than ROE',
            ],
            correctIndex: 1,
            explanation:
              'Because Capital Employed includes both Shareholders’ Equity and Debt, ROCE measures true operating profitability without leverage distortion.',
          },
          {
            kind: 'practice',
            title: 'Combine Fundamentals with Technical Momentum',
            description: 'Inspect technical indicators and historical studies alongside fundamental strength on Tradedia.',
            href: '/stock-technical-analysis',
            ctaLabel: 'Explore Stock Analysis',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'business-moats-and-red-flags',
      chapterTitle: 'Economic Moats, Management & Red Flags',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Identify the five durable sources of competitive advantage (Economic Moats)',
              'Evaluate promoter shareholding patterns, pledging, and institutional trust',
              'Spot Indian corporate governance and accounting red flags early',
              'Read a 300-page Indian Annual Report efficiently in 30 minutes',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'What Protects High Profits? Economic Moats',
            paragraphs: [
              'In capitalism, unusually high profits attract fierce competitors. An Economic Moat is a structural barrier that lets a business defend its market share and high ROCE for a decade or longer:',
            ],
            bullets: [
              'Switching Costs: Enterprise software, core banking systems, or critical industrial components.',
              'Intangible Assets: Trusted consumer brands, patents, or regulatory licenses.',
              'Network Effects: Exchanges, payment rails, and marketplaces that strengthen with every user.',
              'Cost Advantage & Scale: Unmatched distribution density or low-cost manufacturing scale.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Shareholding Pattern & Promoter Integrity',
            paragraphs: [
              'Every quarter, Indian listed companies disclose shareholding across Promoters, FIIs, DIIs, and Public retail investors. High promoter skin-in-the-game (often 40%–75% in promoter-led Indian firms) aligns incentives—provided governance is clean.',
              'Pay close attention to Promoter Pledging (promoters mortgaging their shares for loans). High pledged percentages (>20%–30%) create forced-selling cascade risk whenever the stock price dips.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — High-Priority Governance Red Flags Checklist',
            headers: ['Warning Signal', 'Why It Matters'],
            rows: [
              ['High / Rising Promoter Pledge', 'Lenders can dump shares on the open market during dips'],
              ['Sudden Auditor Resignation', 'Often signals disagreements over revenue or asset verification'],
              ['Heavy Related-Party Loans', 'Risk of cash siphoning into private promoter entities'],
              ['Frequent Equity Dilution', 'Chronic QIPs/warrants shrink existing minority ownership'],
              ['High PAT with Weak CFO', 'Possible aggressive revenue recognition or uncollectible dues'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'How to Read an Annual Report in 30 Minutes',
            paragraphs: [
              'You do not need to read every boilerplate statutory page. Focus your 30-minute scan on five high-signal sections:',
            ],
            bullets: [
              '1. Management Discussion & Analysis (MD&A): Industry drivers, risks, and volume vs price growth.',
              '2. Independent Auditor’s Report: Check for "Emphasis of Matter" or qualified opinions.',
              '3. Consolidated Financial Statements: 5-year trends in margins, debt, and CFO.',
              '4. Related Party Transactions & Contingent Liabilities notes.',
              '5. Compare last year’s management guidance against actual delivery—did they keep their word?',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Avoiding Blow-Ups Beats Finding Home Runs',
            body: [
              'In long-term Indian equity investing, simply filtering out companies with governance red flags, high promoter pledging, and weak cash flows eliminates the majority of permanent capital losses.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Qualitative + Quantitative Balance',
            paragraphs: [
              'A moat must eventually show up in the numbers: sustained pricing power, steady/high ROCE, and healthy cash conversion. A great narrative without financial evidence is only a story.',
            ],
          },
          {
            kind: 'check',
            question: 'Why is a high percentage of pledged promoter shares considered a serious risk for minority shareholders?',
            options: [
              'It prevents the stock from paying taxes',
              'If the share price falls, lenders may invoke the pledge and dump large blocks on the market, triggering sharp declines',
              'It automatically converts equity into government bonds',
              'It doubles the company’s free cash flow',
            ],
            correctIndex: 1,
            explanation:
              'When stock prices decline, lenders issue margin calls on pledged promoter shares and can forcibly liquidate them in the open market.',
          },
          {
            kind: 'practice',
            title: 'Deepen Your Market Research',
            description: 'Explore educational market guides and research breakdowns on the Tradedia Blog.',
            href: '/blog',
            ctaLabel: 'Browse Tradedia Blog',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'portfolio-construction-and-intrinsic-value',
      chapterTitle: 'Intrinsic Value, Margin of Safety & Portfolio Design',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Understand Intrinsic Value and Discounted Cash Flow (DCF) intuitively',
              'Apply Margin of Safety to cushion inevitable forecasting errors',
              'Balance portfolio concentration versus diversification across Indian sectors',
              'Establish objective thesis-break rules for knowing when to sell a stock',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Intrinsic Value & Discounted Cash Flow (DCF) Intuition',
            paragraphs: [
              'The intrinsic value of any business equals the total future Free Cash Flows it will generate over its lifetime, discounted back to today’s rupees to reflect time and risk (typically using a 11%–14% discount rate for Indian equities).',
              'Think of intrinsic value as a reasonable RANGE (e.g., ₹950–₹1,150), never a single decimal point like ₹1,042.37. Small tweaks to 10-year growth assumptions shift DCF outputs dramatically.',
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Margin of Safety Principle (Benjamin Graham)',
            body: [
              'Margin of Safety (%) = ((Estimated Intrinsic Value − Purchase Price) ÷ Estimated Intrinsic Value) × 100',
              'Example: If conservative value range centers on ₹1,000, buying near ₹750–₹800 builds a 20%–25% buffer against unexpected macro slowdowns or execution hiccups.',
            ],
          },
          {
            kind: 'section',
            number: '6.2',
            heading: 'Portfolio Diversification & Position Sizing',
            paragraphs: [
              'Owning 3 stocks exposes you to devastating single-company shocks; owning 65 stocks turns your portfolio into an unmonitored closet index fund. Most thoughtful retail investors hold 12 to 20 well-researched businesses spread across 5+ uncorrelated sectors (e.g., Financials, IT, Healthcare, Consumer, Industrials).',
              'Cap any single starting position around 5%–8% of portfolio equity so one surprise earnings miss can never derail your long-term financial goals.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'The Hardest Skill: When to Sell a Stock',
            paragraphs: [
              'Selling simply because a great stock rose 20% cuts off multi-year compounding. Instead, sell based on four disciplined criteria:',
            ],
            bullets: [
              '1. Thesis Broken: Moat erodes, margins structurally collapse, or governance red flags appear.',
              '2. Extreme Overvaluation: Stock trades at absurd multiples pricing in 5+ years of flawless perfection.',
              '3. Superior Opportunity Cost: A clearly stronger, cheaper business with wider Margin of Safety emerges.',
              '4. Portfolio Rebalancing / Goal Horizon: One winner swells to >15%–20% weight or you need cash within 2 years.',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Write a 5-Line Buy Thesis Before Buying',
            body: [
              'Before buying any delivery stock, record 5 sentences explaining why you own it and what exact evidence would prove you wrong. Review that note every two quarters.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Marrying Fundamentals with Discipline',
            paragraphs: [
              'Even brilliant fundamental research fails if panic makes you sell quality businesses during a 20% market correction. Series IV focuses entirely on Risk Management, Position Sizing, and Trading Psychology.',
            ],
          },
          {
            kind: 'check',
            question: 'What is the primary purpose of insisting on a "Margin of Safety" before buying an undervalued stock?',
            options: [
              'To guarantee the stock rises within 7 trading days',
              'To protect capital against inevitable forecasting errors, macro shocks, or unexpected business setbacks',
              'To eliminate brokerage charges completely',
              'To maximize intraday 5× leverage',
            ],
            correctIndex: 1,
            explanation:
              'Future earnings estimates are never exact; buying well below conservative intrinsic value cushions downside when reality falls short of projections.',
          },
          {
            kind: 'practice',
            title: 'Build & Track a Virtual Portfolio First',
            description: 'Construct a simulated 10–15 stock NSE delivery portfolio on Tradedia with zero financial risk.',
            href: '/paper-trading-india',
            ctaLabel: 'Start Virtual Portfolio',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Fundamental Analysis & Valuation',
      formulaTitle: 'Series III — Core Fundamental Analysis Formulas',
      formulaRows: [
        ['EBITDA Margin (%)', '(EBITDA ÷ Revenue from Operations) × 100'],
        ['Free Cash Flow (FCF)', 'Cash Flow from Operations (CFO) − Capital Expenditure'],
        ['Earnings Quality', '5-Year Cumulative CFO ÷ 5-Year Cumulative PAT'],
        ['ROE (%)', '(Profit After Tax ÷ Shareholders’ Equity) × 100'],
        ['ROCE (%)', '(EBIT ÷ (Shareholders’ Equity + Total Debt)) × 100'],
        ['P/E & PEG Ratio', 'P/E = Price ÷ EPS  |  PEG = P/E ÷ Annual EPS Growth %'],
      ],
      nextBookTitle: 'Series IV: Risk Management, Psychology & F&O Basics',
      nextBookHref: '/study/risk-management-and-psychology',
      nextBookNote:
        'Complete the Tradedia curriculum with Series IV: position sizing math, expectancy, logical stop-losses, overcoming behavioral biases, and understanding derivatives safely.',
    }),
  ],
  glossary: [
    { term: 'EBITDA', definition: 'Earnings Before Interest, Taxes, Depreciation, and Amortization—core operating profit.' },
    { term: 'Free Cash Flow', definition: 'Cash left over after funding operations and capital expenditure (CFO − Capex).' },
    { term: 'ROCE', definition: 'Return on Capital Employed—operating profit generated per rupee of equity plus debt.' },
    { term: 'Economic Moat', definition: 'Durable competitive advantage protecting long-term market share and margins.' },
    { term: 'Margin of Safety', definition: 'Discount between purchase price and conservative intrinsic value estimate.' },
    { term: 'Promoter Pledge', definition: 'Shares mortgaged by company promoters as collateral for loans.' },
  ],
};
