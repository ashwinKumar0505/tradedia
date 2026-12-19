/**
 * Static educational dataset for Series XI: Sector Analysis, Macro Cycles & Institutions (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const SECTOR_ANALYSIS_MACRO_CYCLES_BOOK: StudyBookDocument = {
  slug: 'sector-analysis-and-macro-cycles',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series XI',
      bookTitle: 'Sector Analysis, Macro Cycles & Institutions',
      subtitle: 'RBI Policy, FII/DII Flows, Sector Metrics & Forensic Equity Checks',
      whoIsItFor:
        'Intermediate-to-advanced investors who already read financial statements and want to connect Indian macro cycles, institutional flows, and sector-specific KPIs into a cohesive thesis.',
      studyTips: [
        'Never force one valuation ratio across all sectors—match each industry to the economic driver and KPI toolkit covered in Chapters 3 and 4.',
        'Read RBI policy, FII/DII flows, and sector rotation as multi-quarter context rather than single-day trading triggers.',
        'Apply the Chapter 6 forensic checklist to any company’s annual report and concall history before building a virtual portfolio.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'rbi-policy-inflation-and-bond-yields',
      chapterTitle: 'RBI Policy, Inflation, Repo Rate & Bond Yields',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Explain the link between CPI inflation, RBI MPC decisions, and the repo rate',
              'Understand why rising 10-year G-Sec yields compress high-P/E growth multiples',
              'Distinguish rate-sensitive sectors (Banks, Auto, Realty) from defensives',
              'Read policy stance language (neutral, accommodative, withdrawal) neutrally',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'CPI Inflation, RBI MPC & the Repo Transmission Chain',
            paragraphs: [
              'Every bi-monthly meeting of the Reserve Bank of India’s Monetary Policy Committee (MPC) commands equity investors’ attention because interest rates set the baseline price of money across the economy. Under India’s flexible inflation-targeting framework, the MPC aims to keep headline Consumer Price Index (CPI) inflation centered around 4% (within a ±2% tolerance band) while supporting growth.',
              'The MPC’s primary lever is the Repo Rate—the rate at which commercial banks borrow overnight funds from the RBI against government securities. Alongside the repo rate, RBI uses tools like the Cash Reserve Ratio (CRR) and Open Market Operations (OMOs) to tighten or ease banking-system liquidity, which gradually transmits into home loans, auto EMIs, and corporate borrowing costs.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.2',
            heading: 'Why 10-Year G-Sec Yields Act Like Gravity on Multiples',
            paragraphs: [
              'Equity investors always compare stock returns against the safest rupee alternative: the Government of India 10-year bond yield (10Y G-Sec). Because intrinsic value equals the present value of all future cash flows discounted back to today, a higher risk-free yield raises the discount rate and lowers today’s fair multiple—especially for fast-growing companies whose biggest cash flows lie 7 to 15 years in the future.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Equity Discount Rate & Duration Sensitivity',
            body: [
              'Required Equity Return (r) = 10-Year G-Sec Yield (Risk-Free) + Equity Risk Premium (ERP)',
              'Present Value of Cash Flow in Year t = Cash Flowₜ ÷ (1 + r)ᵗ',
              'Higher t (distant high-growth earnings) creates steeper percentage compression when r rises.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: +100 bps Yield Jump on Growth vs Value',
            body: [
              'Assume Equity Risk Premium = 5.0%. When the 10Y G-Sec yield rises from 6.5% to 7.5%, the discount rate shifts from 11.5% to 12.5%.',
              'For Deccan Utilities Ltd. (steady cash flows next year, t = 1): Present value factor changes from 0.8969 to 0.8889 (just −0.9% impact).',
              'For Satpura Infotech Ltd. (high-P/E growth firm with heavy cash flows in Year 10, t = 10): Present value factor drops from 0.3367 to 0.3079 (an −8.6% valuation hit)—even if business execution did not change at all!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Rate-Sensitive Sectors vs Defensives & Policy Stances',
            paragraphs: [
              'Different industries feel RBI policy shifts with vastly different intensity. Businesses funded heavily by consumer EMIs or capital leverage react quickly to borrowing costs, whereas everyday consumer staples and healthcare demand remain steadier across cycles.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — RBI Policy Stances & Illustrative Sector Rate Sensitivity',
            headers: ['Macro / Policy Element', 'Plain-English Meaning', 'Typical Sector Sensitivity'],
            rows: [
              ['Accommodative Stance', 'Bias toward rate cuts or keeping rates low to aid growth', 'Tailwind for Realty, Auto, NBFCs, rate-sensitives'],
              ['Neutral Stance', 'Data-dependent flexibility to hike, hold, or cut next', 'Focus shifts back to company earnings & valuations'],
              ['Withdrawal / Tightening', 'Bias toward higher rates or tighter liquidity to curb CPI', 'Headwind for high-leverage & long-duration P/E stocks'],
              ['Defensive Sectors', 'Low-elasticity household & medical demand', 'FMCG & Pharma hold steadier volumes in tight cycles'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Reading Policy Day Without Knee-Jerk Reactions',
            paragraphs: [
              'Bond yields and bank indices frequently price in a widely anticipated 25 bps repo move weeks before announcement morning. As a result, equities often react less to the headline rate number and more to the RBI Governor’s commentary on liquidity, food-inflation forecasts, and GDP growth outlook.',
            ],
          },
          {
            kind: 'check',
            question: 'Holding earnings expectations constant, why does a sharp rise in the India 10-year G-Sec yield typically compress a 45× P/E growth stock more than a 12× P/E steady utility?',
            options: [
              'Because high-P/E companies are legally barred from borrowing from Indian banks',
              'Because utilities do not report quarterly profit and loss statements',
              'Because a larger share of a high-P/E growth stock’s intrinsic value sits in distant future cash flows, which lose more present value when discount rates rise',
              'Because rising bond yields automatically increase corporate tax rates on technology firms',
            ],
            correctIndex: 2,
            explanation:
              'Long-duration cash flows (higher year exponent t) are mathematically far more sensitive to changes in the discount rate (risk-free yield + equity risk premium).',
          },
          {
            kind: 'practice',
            title: 'Connect Macro Yields to Valuation Multiples',
            description: 'Revisit P/E, P/B, ROE, and intrinsic value foundations in Series III of the Tradedia Study Library.',
            href: '/study/fundamental-analysis',
            ctaLabel: 'Review Fundamental Valuation Book',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'fii-dii-flows-and-currency-cycles',
      chapterTitle: 'FII/DII Flows, Global Liquidity & USD/INR',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compare FII sensitivity to US yields/dollar index with steady domestic DII SIP flows',
              'Trace USD/INR depreciation tailwinds (exporters) vs headwinds (importers)',
              'Understand how Brent crude spikes affect inflation, CAD, paints, and aviation',
              'Filter noisy single-day flow figures from sustained multi-week capital shifts',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'India’s Institutional Tug-of-War: FIIs vs DIIs',
            paragraphs: [
              'Large price trends in Nifty 50 and Nifty 500 stocks reflect the tug-of-war between two institutional forces. Foreign Portfolio Investors (FPIs/FIIs) allocate globally across developed and emerging markets; when US 10-year Treasury yields surge or the US Dollar Index (DXY) strengthens sharply, global funds frequently trim emerging-market equity exposure—selling liquid Indian large-caps first.',
              'On the domestic side, Domestic Institutional Investors (DIIs)—mutual funds powered by recurring monthly retail Systematic Investment Plans (SIPs), insurance pools, and pension funds—provide a persistent structural rupee bid that often absorbs FII selling waves during global risk-off episodes.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.2',
            heading: 'USD/INR Currency Swings & Global Commodity Linkages',
            paragraphs: [
              'India imports over 80% of its crude oil requirements while exporting world-class IT services and generic pharmaceuticals. Consequently, shifts in USD/INR and Brent crude ripple unevenly across NSE sectors—lifting operating margins for one group while squeezing another simultaneously.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Key Global Macro Variables & Illustrative NSE Sector Impact',
            headers: ['Macro Shift', 'Economy-Level Channel', 'Illustrative Beneficiaries', 'Illustrative Headwinds'],
            rows: [
              ['USD/INR Weakens (₹82 → ₹85)', 'Higher rupee per $1 earned; costlier imports', 'IT Services, Export Pharma, Textiles', 'Oil-importing refiners, Aviation, Importers'],
              ['Brent Crude Spikes (+$20/bbl)', 'Higher CPI inflation & wider CAD deficit', 'Upstream Oil/Energy producers', 'Paints, Tyres, Aviation, Logistics, OMCs'],
              ['US 10Y Yields Drop Sharply', 'Global liquidity eases; EM carry improves', 'FII-heavy Large-Cap Financials & IT', 'Defensive cash proxies lag temporarily'],
              ['Sustained DII SIP Inflows', 'Steady monthly domestic equity demand', 'Broad Nifty 500 & Midcap liquidity', 'Can stretch valuations if earnings lag'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Tracing Net Currency & Crude Sensitivity on Margins',
            paragraphs: [
              'To assess currency impact honestly, always look at net foreign-exchange exposure—foreign revenue minus foreign-currency expenses (such as onshore overseas salaries or imported raw materials), plus hedging policies disclosed in annual report notes.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: USD/INR Move on Satpura Infotech vs Sahyadri Paints',
            body: [
              'Satpura Infotech Ltd. bills $100 million/year in USD, incurs $20 million in onshore US expenses, and pays ₹492 crore in India rupee salaries. At ₹82/USD: Revenue = ₹820 Cr, Costs = ₹164 Cr + ₹492 Cr = ₹656 Cr → Operating Profit = ₹164 Cr (20.0% margin).',
              'If USD/INR weakens to ₹85/USD (unhedged): Revenue jumps to ₹850 Cr, onshore costs rise slightly to ₹170 Cr, India costs stay ₹492 Cr → Operating Profit rises to ₹188 Cr (22.1% margin, +14.6% profit lift!).',
              'Conversely, Sahyadri Paints Ltd. buys crude-derived monomers and titanium dioxide priced in USD—when both Brent crude and USD/INR climb together, gross margins compress unless it passes price hikes to dealers.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Filtering Noisy Daily FII/DII Prints',
            paragraphs: [
              'Television tickers broadcast daily provisional FII/DII buy–sell numbers every evening, yet single-day figures are notoriously noisy: one ₹4,000 crore promoter block deal, an IPO anchor allocation, or semi-annual MSCI/FTSE index rebalancing can flip a day’s figure completely. Track rolling 20-day or quarterly cumulative flows alongside earnings revisions instead.',
            ],
          },
          {
            kind: 'check',
            question: 'Why does a weakening Indian rupee (e.g., USD/INR moving from ₹82 to ₹85) generally act as an operating-margin tailwind for an Indian IT exporter with mostly India-based engineers?',
            options: [
              'USD-billed revenues translate into more rupees while domestic rupee-denominated employee costs remain largely fixed in INR',
              'A weaker rupee eliminates India’s corporate income tax',
              'US clients automatically pay double in dollar terms when the rupee weakens',
              'A weaker rupee lowers crude oil and import bills across India',
            ],
            correctIndex: 0,
            explanation:
              'When revenues are predominantly in USD and a large share of operating expenses is paid in INR, rupee depreciation expands realized rupee revenue faster than costs.',
          },
          {
            kind: 'practice',
            title: 'Compare Export & Domestic Sectors Across Nifty 500',
            description: 'Filter Indian stocks by sector and inspect technical plus fundamental profiles inside Tradedia’s screener.',
            href: '/stock-screener',
            ctaLabel: 'Explore Nifty 500 Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'evaluating-banks-and-nbfcs-in-india',
      chapterTitle: 'Analyzing Banks & NBFCs: NIM, CASA & Asset Quality',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compute Net Interest Income (NII) and Net Interest Margin (NIM)',
              'Evaluate liability strength via CASA ratio and credit-deposit (CD) ratio',
              'Read asset quality: GNPA, NNPA, Provision Coverage Ratio (PCR), and credit cost',
              'Link ROA, leverage, ROE, and CRAR to fair Price-to-Book (P/B) ranges',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Why Standard Corporate Ratios Break Down on Lenders',
            paragraphs: [
              'Banking and financial services form the single heaviest sector weight in India’s benchmark indices. Yet learners who apply standard manufacturing checklists—like "avoid Debt-to-Equity above 1.0" or "screen by EV/EBITDA"—immediately reject every bank in the country!',
              'For a lender, money itself is raw inventory: deposits and borrowings fund loans (advances). Rather than Debt-to-Equity, bank analysts examine four specialized pillars: Funding Franchise (CASA & Cost of Funds), Core Profitability (NIM & Cost-to-Income), Asset Quality (GNPA, NNPA, PCR, Slippages), and Capital Adequacy (CRAR).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.2',
            heading: 'Comparing a Commercial Bank vs an NBFC',
            paragraphs: [
              'Scheduled Commercial Banks enjoy a structural moat: access to low-cost Current Account & Savings Account (CASA) deposits from millions of households and businesses. Non-Banking Financial Companies (NBFCs) generally cannot accept demand CASA deposits, so they raise wholesale funds via bonds, commercial paper, and bank credit lines—requiring higher lending yields and strict Asset–Liability Maturity (ALM) management.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Illustrative Lender Scorecard: Narmada Bank Ltd. vs Kaveri Finance NBFC',
            headers: ['Banking / NBFC Metric', 'Narmada Bank Ltd. (Illustrative)', 'Kaveri Finance NBFC (Illustrative)', 'What Analysts Check'],
            rows: [
              ['CASA Ratio', '44.0% of total deposits', 'Not applicable (wholesale)', 'Higher CASA = cheaper, stickier funding'],
              ['Net Interest Margin (NIM)', '4.20%', '6.80% (higher-yield loans)', 'Spread earned after interest cost'],
              ['Cost-to-Income Ratio', '41.5%', '36.0%', 'Operating efficiency per ₹1 income'],
              ['GNPA / NNPA', '1.80% / 0.46%', '2.40% / 0.85%', 'Loan book stress before & after provisions'],
              ['Provision Coverage (PCR)', '75.0%', '65.0%', 'Cushion already set aside for bad loans'],
              ['ROA / ROE / CRAR', '1.80% / 16.2% / 17.5%', '2.60% / 15.6% / 22.0%', 'Clean return on assets & capital buffer'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Worked Banking Math: NIM, PCR & P/B Valuation Link',
            paragraphs: [
              'In banking, fast loan growth is easy to manufacture simply by lending to risky borrowers—until credit costs explode two years later. Sustainable banking wealth comes from consistently earning high Return on Assets (ROA of 1.5%–2.0%+) across economic cycles without diluting book value during downturns.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Core Bank & NBFC Formulas',
            body: [
              'Net Interest Income (NII) = Interest Earned − Interest Expended',
              'NIM (%) = (NII ÷ Average Interest-Earning Assets) × 100',
              'PCR (%) = (Provisions Held for NPAs ÷ Gross NPAs) × 100',
              'Bank ROE = Return on Assets (ROA) × Leverage Multiplier (Assets ÷ Equity)',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Decomposing Narmada Bank Ltd.',
            body: [
              'Narmada Bank Ltd. has Average Interest-Earning Assets of ₹1,00,000 Cr. It earns ₹9,200 Cr interest (9.20% yield) and pays ₹5,000 Cr on deposits/borrowings (5.00% cost) → NII = ₹4,200 Cr and NIM = 4.20%.',
              'On Gross Advances of ₹80,000 Cr, Gross NPAs are ₹1,440 Cr (GNPA = 1.80%). With ₹1,080 Cr in provisions (PCR = 75.0%), Net NPAs fall to ₹360 Cr (NNPA ≈ 0.46% of net advances).',
              'Earning 1.80% ROA at 9× leverage generates 16.2% ROE with a healthy 17.5% CRAR buffer—explaining why clean, high-ROE lenders typically justify higher Price-to-Book (P/B) multiples than peers earning 9% ROE.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Early Warning Clues: Slippages & Credit–Deposit Ratio',
            paragraphs: [
              'Always track fresh Slippages (loans newly turning non-performing each quarter) and the Credit-to-Deposit (CD) Ratio. When a bank’s CD ratio stretches aggressively above 85%–90% in a tight liquidity market, deposit competition heats up—forcing higher term-deposit rates that squeeze NIMs over subsequent quarters.',
            ],
          },
          {
            kind: 'check',
            question: 'A bank reports ₹80,000 crore in Gross Advances, ₹1,600 crore in Gross NPAs (2.0% GNPA), and ₹1,200 crore in NPA provisions. What is its Provision Coverage Ratio (PCR)?',
            options: [
              '25.0%',
              '75.0%',
              '2.0%',
              '133.3%',
            ],
            correctIndex: 1,
            explanation:
              'PCR = Provisions Held ÷ Gross NPAs = ₹1,200 Cr ÷ ₹1,600 Cr = 75.0%. A higher PCR signals a stronger balance-sheet buffer against recognized bad loans.',
          },
          {
            kind: 'practice',
            title: 'Review Price-to-Book & ROE Valuation Foundations',
            description: 'Revisit how P/B, ROE, and capital efficiency link together in Series III Chapter 4.',
            href: '/study/fundamental-analysis/key-financial-ratios-and-valuation',
            ctaLabel: 'Review Valuation Multiples Chapter',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'sector-frameworks-it-pharma-and-cyclicals',
      chapterTitle: 'IT, Pharma, Auto & Capital-Cycle Sectors',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Track IT services KPIs: constant-currency growth, deal TCV, utilization, attrition',
              'Assess Pharma risks: USFDA inspections, R&D %, ANDA pipeline, domestic vs export',
              'Evaluate Auto & FMCG via volume growth, ASP/product mix, and input costs',
              'Understand the cyclical P/E trap (low P/E at peak margins, high P/E at troughs)',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Leading Operational KPIs vs Lagging P&L Headlines',
            paragraphs: [
              'Headline quarterly net profit is a rear-view mirror. Institutional sector analysts spend far more time reading operational leading indicators—because deal bookings, plant approvals, dealer volumes, and industry-wide capacity additions show up 2 to 6 quarters before they hit reported Earnings Per Share (EPS).',
              'Every Indian industry speaks its own operational language. Learning 3 to 4 core KPIs per sector turns confusing earnings presentations into structured, comparable scorecards.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'valuation-ratios-grid',
            caption: 'Figure 4.1 — Matching the Right Valuation Toolkit to Each Indian Sector’s Business Economics',
          },
          {
            kind: 'section',
            number: '4.2',
            heading: 'Sector KPI Playbook: IT, Pharma, Auto & FMCG',
            paragraphs: [
              'Notice how each sector’s margin durability hinges on completely distinct operational levers:',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — Sector-Specific Operational KPIs Across Major Indian Industries',
            headers: ['Indian Sector', 'Primary Leading KPIs', 'Key Margin / Execution Risks'],
            rows: [
              ['IT Services', 'Constant-currency (CC) growth, Deal TCV, Utilization %, Attrition %', 'Client discretionary spend pauses, wage hikes, FX'],
              ['Pharmaceuticals', 'USFDA plant status (NAI/VAI/OAI), R&D %, ANDA filings, India branded %', 'US generic price erosion, USFDA warning letters'],
              ['Automobiles', 'Monthly wholesale/retail volumes, Product mix (ASP), EBITDA/vehicle', 'Steel/aluminium spikes, EV transition, rate hikes'],
              ['FMCG / Consumer', 'Underlying volume growth vs price growth, Rural/Urban split, Gross margin', 'Palm oil/agri inflation, ad-spend intensity'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'The Cyclical P/E Trap & Capital-Cycle Analysis',
            paragraphs: [
              'Deeply cyclical industries—metals, steel, cement, shipping, and bulk chemicals—invert the classic beginner P/E rule completely. Near the bottom of a commodity slump, prices crash and earnings shrink near zero, causing trailing P/E ratios to look absurdly "expensive" (30×–50×) right when capacity cuts are setting up the next recovery.',
              'Conversely, at the euphoric peak of a commodity boom, super-normal margins inflate EPS so sharply that trailing P/E looks temptingly "cheap" (6×–8×)—just as every producer announces giant new factories that will flood supply two years later and crush spreads. For cyclicals, institutional analysts rely on EV/EBITDA on mid-cycle margins, Price-to-Book, and industry capacity utilization rather than spot trailing P/E.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: The Cyclical P/E Trap (Konkan Metals Ltd.)',
            body: [
              'Cycle Trough (Year 1): Global metal spreads plunge. Konkan Metals Ltd. earns EPS of just ₹8 while trading at ₹240 → Trailing P/E = 30.0× (looks "overpriced" on a basic screener).',
              'Cycle Peak (Year 3): Supply tightness drives super-normal spreads. EPS leaps to ₹60 and the stock climbs to ₹480 → Trailing P/E = 8.0× (looks like a "deep bargain"!). Yet four rivals simultaneously commission new plants; next year EPS reverts to ₹22 and the stock corrects sharply.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Reading Industry Supply Before Demand Forecasts',
            paragraphs: [
              'Demand forecasts are notoriously hard to predict accurately, but industry supply additions (new mills, plants, and capex announcements) are visible years in advance because heavy factories take 2 to 4 years to build. Capital-cycle discipline asks one sharp question: is capital rushing INTO this industry or leaving it?',
            ],
          },
          {
            kind: 'check',
            question: 'Why is a very low trailing P/E ratio (e.g., 6×–8×) often a warning sign rather than an automatic bargain in cyclical commodity sectors like steel or bulk chemicals?',
            options: [
              'Because commodity producers are prohibited from paying dividends',
              'Because trailing P/E ignores share price',
              'Because NSE suspends trading on stocks below 10× P/E',
              'Because trailing earnings may be temporarily inflated at peak-cycle spreads right before rising industry supply compresses margins and EPS',
            ],
            correctIndex: 3,
            explanation:
              'In cyclical sectors, earnings swing dramatically; a low P/E at peak margins frequently marks a cycle top rather than sustainable cheapness.',
          },
          {
            kind: 'practice',
            title: 'Explore Sector & Market Structure Articles',
            description: 'Read deep-dive educational articles covering Indian market concepts and analytical frameworks on the Tradedia blog.',
            href: '/blog',
            ctaLabel: 'Read Market Research Blog',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'sector-rotation-and-relative-strength',
      chapterTitle: 'Sector Rotation & Relative Strength vs Nifty 50',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish Relative Strength (price ÷ benchmark) from the RSI oscillator',
              'Map the illustrative 4-stage sector rotation cycle (early, mid, late, slowdown)',
              'Monitor market breadth (% of stocks above 50/200 DMA) alongside index levels',
              'Combine top-down sector strength with bottom-up company fundamentals',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Relative Strength (RS) Line vs RSI: Ending the Confusion',
            paragraphs: [
              'Even experienced learners frequently confuse two totally different tools because of similar names. RSI (Relative Strength Index) is a bounded 0–100 momentum oscillator calculated purely from a single stock’s own recent up-closes versus down-closes. It tells you nothing about whether the stock is beating the broader market.',
              'A Relative Strength (RS) Ratio Line compares two securities directly by dividing a stock or sectoral index (e.g., Nifty Auto or Vindhya Motors Ltd.) by a benchmark index (Nifty 50). A rising RS line proves outperformance—even during a choppy market correction, a stock falling −2% while Nifty 50 falls −7% prints a surging RS line, quietly revealing institutional accumulation.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'sector-rotation-cycle',
            caption: 'Figure 5.1 — Illustrative Economic-Cycle Sector Rotation Map (Always Verify Against Earnings & Valuations)',
          },
          {
            kind: 'section',
            number: '5.2',
            heading: 'Understanding the Four-Stage Sector Rotation Lens',
            paragraphs: [
              'Because stock markets are forward-looking discounting mechanisms, institutional leadership often rotates 3 to 9 months ahead of official GDP prints. Rate-sensitive Financials, Autos, and Realty often lead Early Recovery as policy eases; Capital Goods, Industrials, and IT tend to broaden in Mid Expansion; Metals and Energy frequently rally during Late-Cycle inflation; and FMCG, Pharma, and Utilities typically hold up better during Slowdowns.',
              'Treat this cycle strictly as an illustrative framework—not a rigid clock. Starting valuations, policy reforms, global shocks, and sector-specific earnings surprises frequently alter which sector leads in any given Indian cycle.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Worked RS Ratio Calculation & Market Breadth Health',
            paragraphs: [
              'A headline index like Nifty 50 can hit a fresh high driven by just 5 heavyweight stocks while 350 stocks in the Nifty 500 quietly slide below their 50-day moving averages. Monitoring Market Breadth—the percentage of Nifty 500 stocks trading above their 50-DMA and 200-DMA—reveals whether a rally is broad and healthy or narrow and fragile.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Computing Sector RS vs Nifty 50',
            body: [
              'Over two quarters, suppose Nifty Auto advances from 20,000 to 22,400 (+12.0%) while Nifty 50 advances from 22,000 to 23,100 (+5.0%).',
              'Start RS Ratio = 20,000 ÷ 22,000 = 0.9091. End RS Ratio = 22,400 ÷ 23,100 = 0.9697 → Relative Strength rose +6.7% cleanly above its rising 50-day RS moving average.',
              'If 72% of Nifty Auto constituents simultaneously trade above their 50-DMA, leadership is broad and confirmed; if only 25% do, one single stock is distorting the entire sector index.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Top-Down Sector Tailwinds + Bottom-Up Quality',
            paragraphs: [
              'Pairing top-down sector relative strength with bottom-up earnings quality prevents two classic mistakes: buying a great business inside a multi-year sector headwind too early, or chasing a fragile, leveraged company simply because its sector is trending temporarily.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Top-Down + Bottom-Up Research Alignment Matrix',
            headers: ['Sector RS vs Nifty 50', 'Company Fundamentals', 'Analytical Posture'],
            rows: [
              ['Rising RS + Strong Breadth', 'Improving ROCE & earnings beats', 'High-conviction research watchlist candidate'],
              ['Rising RS + Strong Breadth', 'Weak cash flow / stretched debt', 'Avoid low-quality beta chasing'],
              ['Falling RS (Lagging)', 'Strong quality & fair valuation', 'Track patiently; wait for RS stabilization'],
              ['Falling RS (Lagging)', 'Deteriorating margins & high debt', 'High risk of value trap; stay away'],
            ],
          },
          {
            kind: 'check',
            question: 'During a broad market pullback, Nifty 50 drops −6% over four weeks while Cauvery Pharma Ltd. declines only −1%. What happens to Cauvery Pharma’s Relative Strength (RS) line versus Nifty 50?',
            options: [
              'The RS line falls sharply because the stock is slightly negative',
              'The RS line freezes until Nifty 50 turns positive',
              'The RS line rises, demonstrating relative outperformance and institutional resilience during market weakness',
              'The RS line automatically equals 50 on a 0–100 scale',
            ],
            correctIndex: 2,
            explanation:
              'Relative Strength is the ratio (Stock Price ÷ Nifty 50). Falling −1% while the benchmark drops −6% increases the ratio by ~+5.3%, pushing the RS line higher.',
          },
          {
            kind: 'practice',
            title: 'Combine Technical Trends with Fundamental Context',
            description: 'See how technical trend metrics and fundamental profiles align across liquid Indian equities on Tradedia.',
            href: '/stock-technical-analysis',
            ctaLabel: 'Compare Technical & Fundamental Views',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'concalls-forensic-checks-and-risk-budgeting',
      chapterTitle: 'Concalls, Forensic Checks & Portfolio Correlation',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compare management guidance across 4 prior concalls to score credibility',
              'Inspect forensic flags: surging receivables/inventory, CWIP stagnation, RPTs',
              'Check contingent liabilities, tax-rate anomalies, and cash-yield consistency',
              'Avoid "false diversification" (holding 6 correlated stocks tied to 1 factor)',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Reading Quarterly Earnings Concalls Critically',
            paragraphs: [
              'Quarterly earnings conference call transcripts—readily available on NSE/BSE filings—give retail learners direct access to management commentary and institutional analyst Q&A. The secret is never reading just the latest call in isolation, where tone is often optimistic.',
              'Pull the last 4 to 6 quarterly transcripts and build a simple Say-vs-Do Audit: compare what management guided for revenue growth, EBITDA margin, plant commissioning dates, and debt reduction a year ago against what was actually delivered. Watch closely for shifting goalposts or evasive answers when analysts probe working capital.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'financial-statements-flow',
            caption: 'Figure 6.1 — Triangulating P&L, Cash Flow & Balance Sheet to Catch Forensic Red Flags Early',
          },
          {
            kind: 'section',
            number: '6.2',
            heading: 'The Six-Point Forensic Accounting Checklist',
            paragraphs: [
              'One severe governance blowup can erase years of careful compounding. Before committing serious conviction to any Indian equity, inspect six forensic checkpoints across the annual report and notes to accounts:',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Six Forensic Accounting Red Flags in Indian Annual Reports',
            headers: ['Forensic Check', 'Warning Pattern', 'Underlying Risk to Investigate'],
            rows: [
              ['1. Receivables / Inventory', 'Growing far faster than Sales; DSO rising', 'Channel stuffing or uncollectible revenue'],
              ['2. CFO vs PAT Ratio', 'Cumulative 3–5Y CFO ÷ PAT well below 0.7×', 'Paper profits not converting into real cash'],
              ['3. Stagnant CWIP', 'Large Capital Work-in-Progress sits uncompleted', 'Cost overruns, stalled plants, or capitalized expenses'],
              ['4. Related-Party (RPT)', 'Large loans/sales to promoter-linked entities', 'Potential value leakage outside listed firm'],
              ['5. Contingent Liabilities', 'Off-balance-sheet disputes > 20% of Net Worth', 'Hidden legal, tax, or guarantee shocks'],
              ['6. Cash Yield & Tax Rate', 'Huge reported cash earning <2% interest; odd tax %', 'Questionable cash existence or accounting distortion'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'Worked Forensic Audit & Avoiding False Diversification',
            paragraphs: [
              'Even after vetting individual companies, portfolio construction can fail through False Diversification. Owning six different stocks—two private banks, two PSU banks, one housing finance firm, and one auto financier—feels diversified across six tickers, yet all six share one dominant risk factor: Indian interest rates and credit cycles. True risk budgeting spreads exposure across independent economic drivers.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Spotting Earnings-Quality Divergence (Malwa Infra Ltd.)',
            body: [
              'Malwa Infra Ltd. reports dazzling headline numbers: Revenue up +25% from ₹800 Cr to ₹1,000 Cr and PAT up +30% to ₹100 Cr. Yet inspecting the Balance Sheet and Cash Flow Statement tells another story:',
              'Trade Receivables jumped +75% from ₹200 Cr to ₹350 Cr (Receivables Days leaped from 91 days to 128 days), Cash Flow from Operations (CFO) was just ₹32 Cr (CFO ÷ PAT = 0.32), and ₹180 Cr sits in stagnant CWIP for a third straight year.',
              'Triangulating all three statements prevents chasing headline profit growth that is not backed by real cash collection.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Portfolio Risk Budgeting Across Independent Drivers',
            paragraphs: [
              'Before adding a new stock to a virtual or real portfolio, ask: "What single macro shock—like a crude spike, RBI rate hike, or US slowdown—would hurt this stock AND my existing holdings at the exact same time?" Cap combined sector/factor exposure (for example, ≤25%–30% in any single macro driver) and pair disciplined position sizing with periodic rebalancing.',
            ],
          },
          {
            kind: 'check',
            question: 'A company reports 25% annual revenue growth and ₹100 crore in Net Profit (PAT), yet Trade Receivables jump 75% and 3-year cumulative CFO ÷ PAT averages 0.30. What is the primary forensic concern?',
            options: [
              'The company is paying too much corporate tax',
              'Reported profits are not converting into cash, raising risk of aggressive revenue recognition or stressed customer collections',
              'The company holds too many CASA deposits',
              'The stock’s Relative Strength line is mathematically invalid',
            ],
            correctIndex: 1,
            explanation:
              'When receivables surge far faster than sales and CFO lags PAT persistently, paper profits are sitting uncollected on the balance sheet rather than generating real cash.',
          },
          {
            kind: 'practice',
            title: 'Construct & Audit a Diversified Virtual Portfolio',
            description: 'Put all 11 workbooks into action by building and monitoring a risk-budgeted simulated NSE portfolio on Tradedia.',
            href: '/paper-trading-india',
            ctaLabel: 'Build a Diversified Virtual Portfolio',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Sector Analysis, Macro Cycles & Institutions',
      formulaTitle: 'Series XI — Macro, Banking, Sector & Forensic Formulas',
      formulaRows: [
        ['Required Equity Return', '10-Year G-Sec Yield (Risk-Free) + Equity Risk Premium'],
        ['Net Interest Margin (NIM)', '((Interest Earned − Interest Expended) ÷ Avg Earning Assets) × 100'],
        ['CASA Ratio (%)', '((Current + Savings Deposits) ÷ Total Deposits) × 100'],
        ['Provision Coverage (PCR)', '(Provisions Held for NPAs ÷ Gross NPAs) × 100'],
        ['Bank ROE Decomposition', 'Return on Assets (ROA) × Leverage Multiplier (Assets ÷ Equity)'],
        ['Relative Strength (RS)', 'Stock or Sector Index Price ÷ Nifty 50 Benchmark Price'],
        ['Receivables Days (DSO)', '(Trade Receivables ÷ Annual Revenue) × 365'],
        ['Cash Conversion Check', 'Cumulative Cash Flow from Operations (CFO) ÷ Cumulative PAT'],
      ],
      nextBookTitle: 'Explore All 11 Workbooks in /study',
      nextBookHref: '/study',
      nextBookNote:
        'Congratulations on completing Series XI and the entire 11-workbook Tradedia Study Library across Foundations, Beginner, and Advanced tracks! Revisit any reference sheet anytime and test your frameworks steadily inside a zero-risk virtual portfolio.',
    }),
  ],
  glossary: [
    {
      term: 'Repo Rate',
      definition: 'Overnight policy interest rate at which commercial banks borrow funds from the RBI against government securities.',
    },
    {
      term: '10-Year G-Sec Yield',
      definition: 'Benchmark yield on 10-year Government of India bonds, widely used as the rupee risk-free rate for equity valuation.',
    },
    {
      term: 'FII / FPI vs DII',
      definition: 'Foreign Portfolio Investors driven by global liquidity and yields versus Domestic Institutional Investors anchored by local mutual fund SIPs and insurers.',
    },
    {
      term: 'Net Interest Margin (NIM)',
      definition: 'Core spread profitability of a bank or NBFC: Net Interest Income expressed as a percentage of average interest-earning assets.',
    },
    {
      term: 'CASA Ratio',
      definition: 'Share of a bank’s total deposits held in low-cost Current and Savings Accounts—a key measure of liability franchise strength.',
    },
    {
      term: 'GNPA & PCR',
      definition: 'Gross Non-Performing Assets measure bad loans as a % of advances; Provision Coverage Ratio shows the % already cushioned via provisions.',
    },
    {
      term: 'Cyclical P/E Trap',
      definition: 'Phenomenon where commodity stocks appear deceptively cheap (low P/E) at peak-cycle margins right before earnings revert.',
    },
    {
      term: 'Relative Strength (RS) Line',
      definition: 'Ratio of a stock or sector index divided by a benchmark (like Nifty 50) showing relative outperformance—distinct from the RSI oscillator.',
    },
    {
      term: 'Capital Work-in-Progress (CWIP)',
      definition: 'Balance-sheet line tracking ongoing capital projects under construction; persistent stagnation can signal delays or accounting red flags.',
    },
    {
      term: 'Contingent Liabilities',
      definition: 'Off-balance-sheet potential obligations (tax disputes, legal claims, guarantees) disclosed in annual report notes that could impact equity if realized.',
    },
  ],
};
