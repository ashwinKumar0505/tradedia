/**
 * Static metadata dataset for Track 03 (Advanced): Series IX–XI workbooks.
 * Retained as a cohesive static catalog dataset; full 28-page bodies are dynamically imported per book.
 */
import type { StudyBookSummary } from '../types';
import { STUDY_LIBRARY_UPDATED_ISO } from './studyConstants';

export const ADVANCED_STUDY_BOOKS: readonly StudyBookSummary[] = [
  {
    slug: 'systematic-strategy-design-and-backtesting',
    seriesCode: 'Series IX',
    title: 'Systematic Strategy Design & Backtesting',
    subtitle: 'Rule-Based Validation, Walk-Forward Testing & Honest Performance Metrics',
    seoTitle: 'Systematic Strategy Design & Backtesting Course India | Tradedia Study',
    seoDescription:
      'Master stock backtesting without self-deception: deterministic rules, walk-forward splits, overfitting biases, NSE friction, Sharpe, Sortino, and Wilson CI.',
    keywords:
      'stock backtesting guide India, walk forward testing, overfitting survivorship bias, profit factor sharpe sortino, Wilson confidence interval trading, Tradedia study',
    level: 'Advanced',
    track: 'advanced',
    requiredTier: 'free',
    accentColor: '#4F46E5',
    accentBg: 'from-[#1B174D] via-[#322B8A] to-[#4F46E5]',
    coverTagline: 'Deterministic Rules, Walk-Forward Splits & Honest Metrics',
    totalPages: 28,
    estimatedHours: '3.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Analytical learners and active traders who want to turn vague chart ideas into testable, deterministic rules and read historical backtest reports without falling for curve-fitting.',
    faqs: [
      {
        q: 'Do I need to know Python to understand this backtesting workbook?',
        a: 'No. Every concept—walk-forward folds, look-ahead bias, friction modeling, Profit Factor, Sharpe, Sortino, and Wilson 95% confidence intervals—is taught using plain English and worked ₹ tables.',
      },
      {
        q: 'How does this relate to Tradedia’s 2-year historical strategy backtests?',
        a: 'This workbook directly explains the validation principles and honest out-of-sample metric definitions powering Tradedia’s analytics engine described at /stock-technical-analysis.',
      },
      {
        q: 'Does a strong historical backtest guarantee future performance?',
        a: 'Never. Markets evolve across volatility and macro regimes. Backtesting exists to reject flawed or overfitted ideas cheaply and bound uncertainty—not to predict guaranteed returns.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'discretionary-ideas-to-deterministic-rules',
        title: 'From Chart Ideas to Deterministic Rules',
        shortTitle: 'Deterministic Rules',
        seoTitle: 'Chapter 1: Chart Ideas to Deterministic Trading Rules | Tradedia Study',
        seoDescription:
          'Convert subjective chart intuition into unambiguous, testable rules covering universe, warmup bars, entry trigger, stop, target, and maximum holding bars.',
        keywords:
          'deterministic trading rules, systematic trading India, rule based strategy design, indicator warmup bars',
        summary:
          'If two people reading your rulebook pick different candles, it cannot be backtested—learn how to write crisp, deterministic specifications.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 18,
        isFreePreview: true,
        objectives: [
          'Replace vague phrases ("looks strong") with measurable inequalities',
          'Specify all six components: universe, warmup, entry, stop, target, time stop',
          'Separate signal-bar evaluation (close) from execution-bar fill (next open)',
          'Keep parameter counts minimal to preserve robustness across market regimes',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'Explore Backtest Methodology',
      },
      {
        number: 2,
        slug: 'in-sample-out-of-sample-and-walk-forward',
        title: 'In-Sample, Out-of-Sample & Walk-Forward Splits',
        shortTitle: 'Walk-Forward Testing',
        seoTitle: 'Chapter 2: In-Sample, Out-of-Sample & Walk-Forward Splits | Tradedia Study',
        seoDescription:
          'Learn why random shuffling fails on stock prices and how chronological in-sample, out-of-sample, and rolling walk-forward folds test strategies honestly.',
        keywords:
          'walk forward analysis backtesting, in sample vs out of sample trading, chronological split time series, OOS metrics',
        summary:
          'Never grade a student using the exact answer sheet they memorized—use chronological walk-forward folds to measure unseen behavior.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 18,
        objectives: [
          'Distinguish in-sample (IS) study windows from unseen out-of-sample (OOS) folds',
          'Understand why random k-fold shuffling leaks future market data',
          'Read rolling walk-forward folds across bull, sideways, and correction phases',
          'Recognize why heuristic score weights must never be fitted on OOS results',
        ],
        practiceHref: '/stock-screener',
        practiceLabel: 'Inspect Screener Overview',
      },
      {
        number: 3,
        slug: 'backtesting-biases-and-overfitting',
        title: 'Overfitting, Look-Ahead & Survivorship Bias',
        shortTitle: 'Biases & Overfitting',
        seoTitle: 'Chapter 3: Overfitting, Look-Ahead & Survivorship Bias | Tradedia Study',
        seoDescription:
          'Spot the five hidden biases that turn mediocre ideas into dazzling fake backtests: overfitting, look-ahead, survivorship, data-snooping, and selection bias.',
        keywords:
          'overfitting in backtesting, look ahead bias stock market, survivorship bias Nifty 500, data snooping bias',
        summary:
          'Most "80% win-rate" backtests online are accidental illusions—learn the exact audit questions that uncover hidden bias immediately.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 20,
        objectives: [
          'Detect look-ahead bias (e.g., using a bar’s future close or unadjusted intraday high)',
          'Understand survivorship bias in index universes like Nifty 500 over long spans',
          'Spot curve-fitting / p-hacking from testing hundreds of RSI/EMA permutations',
          'Check parameter sensitivity plateaus instead of razor-sharp optimal peaks',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'Review Validation Standards',
      },
      {
        number: 4,
        slug: 'modeling-nse-friction-and-gap-execution',
        title: 'Modeling Slippage, Taxes, Gaps & Intrabar Exits',
        shortTitle: 'Friction & Gap Modeling',
        seoTitle: 'Chapter 4: Slippage, NSE Taxes & Intrabar Exit Modeling | Tradedia Study',
        seoDescription:
          'Understand why gross backtests mislead: incorporate brokerage, STT, GST, slippage, gap-open stops, and conservative stop-first resolution for ambiguous bars.',
        keywords:
          'backtest slippage modeling NSE, ambiguous intrabar exit stop first, gap stop loss backtesting, net return after charges',
        summary:
          'A strategy with a +0.25% average gross edge dies instantly once real NSE friction and gap-down opens enter the ledger.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 18,
        objectives: [
          'Compute round-trip friction drag for NSE delivery (CNC) vs intraday (MIS)',
          'Model overnight gap-through stops (filling at the open, not the stop price)',
          'Resolve ambiguous intrabar exits (both stop & target touched) stop-first',
          'Understand why shared-capital portfolio simulation differs from infinite cash',
        ],
        practiceHref: '/tools/stock-profit-calculator',
        practiceLabel: 'Check Friction Cost Math',
      },
      {
        number: 5,
        slug: 'reading-real-backtest-metrics',
        title: 'Profit Factor, Sharpe, Sortino & Confidence Intervals',
        shortTitle: 'Backtest Metrics & CI',
        seoTitle: 'Chapter 5: Profit Factor, Sharpe, Sortino & Wilson CI | Tradedia Study',
        seoDescription:
          'Interpret backtest stats like a quant: Profit Factor, Sharpe vs Sortino, Max Drawdown, Wilson 95% binomial confidence intervals, and sample-size sufficiency.',
        keywords:
          'profit factor formula, sharpe ratio vs sortino ratio, Wilson 95 confidence interval win rate, sample size backtesting',
        summary:
          'A 70% win rate on 10 trades carries massive statistical uncertainty—learn the uncertainty intervals and risk-adjusted ratios that actually matter.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 20,
        objectives: [
          'Compute and interpret Profit Factor, Mean Net Return, and Max Drawdown',
          'Contrast Sharpe Ratio (total volatility) with Sortino Ratio (downside only)',
          'Read a Wilson 95% confidence interval to gauge finite-sample win-rate noise',
          'Classify sample sizes (Insufficient <10, Low <30, Moderate <100, Adequate 100+)',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'See Metric Definitions',
      },
      {
        number: 6,
        slug: 'multi-factor-ensembles-and-atr-exits',
        title: 'Multi-Factor Ensembles, ATR & Time-Stop Exits',
        shortTitle: 'Ensembles & ATR Exits',
        seoTitle: 'Chapter 6: Multi-Factor Ensembles & ATR Exit Rules | Tradedia Study',
        seoDescription:
          'Combine independent trend, momentum, and volume factors into rule-based ensembles, and standardize exits with ATR multiples, breakeven trails, and time stops.',
        keywords:
          'multi factor ensemble trading, ATR stop loss target multiplier, time stop backtest, collinear indicator trap',
        summary:
          'Learn why three orthogonal signals beat five redundant oscillators, and how volatility-scaled exits keep tests comparable across ₹80 and ₹4,000 stocks.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 18,
        objectives: [
          'Avoid collinear stacking (e.g., RSI + Stochastic + CCI all measuring momentum)',
          'Design a non-redundant ensemble: trend + structure + volume + volatility',
          'Normalize stops and targets via ATR multiples (e.g., 1.25× stop, 2.2× target)',
          'Separate TARGET_HIT, STOP_LOSS_HIT, TRAILING_STOP, and TIME_STOP rates',
        ],
        practiceHref: '/swing-trading-stock-screener',
        practiceLabel: 'Explore Multi-Factor Swing Guide',
      },
    ],
  },
  {
    slug: 'advanced-price-action-and-order-flow',
    seriesCode: 'Series X',
    title: 'Advanced Price Action & Order Flow',
    subtitle: 'Market Depth, Liquidity Sweeps, Volatility Regimes & Execution Quality',
    seoTitle: 'Advanced Price Action & Order Flow Workbook India | Tradedia Study',
    seoDescription:
      'Explore Level 2 market depth, Wyckoff phases, liquidity sweeps, gap taxonomy, ADX/DI & rolling VWAP, and SL vs SL-M impact cost on Indian NSE equities.',
    keywords:
      'advanced price action course India, market depth order book NSE, Wyckoff accumulation distribution, liquidity sweep stop hunt, SL vs SL-M execution, Tradedia study',
    level: 'Advanced',
    track: 'advanced',
    requiredTier: 'free',
    accentColor: '#0284C7',
    accentBg: 'from-[#082B42] via-[#0B4F78] to-[#0284C7]',
    coverTagline: 'Market Depth, Wyckoff, Liquidity Sweeps & Execution',
    totalPages: 28,
    estimatedHours: '3 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Experienced learners ready to look beneath candlestick surfaces into the live order book, liquidity pockets, gap mechanics, and execution-cost realities of Indian equities.',
    faqs: [
      {
        q: 'Can retail traders rely solely on bid-ask quantity totals in Level 2 depth?',
        a: 'No. Resting Limit orders can be modified or cancelled in milliseconds (and large orders can be split via iceberg/disclosed quantity). Depth is best used to judge spread and impact cost alongside executed volume.',
      },
      {
        q: 'What is the practical difference between SL (Limit) and SL-M orders on NSE?',
        a: 'SL-M triggers a Market order once the trigger hits (prioritizing exit certainty, risking slippage). SL (Limit) sets both trigger and limit price (controlling fill price, risking an unfilled skip during fast gaps). Note exchange rules vary by segment.',
      },
      {
        q: 'Is Wyckoff analysis an exact predictive tool?',
        a: 'No. Like all structural frameworks, Wyckoff is a descriptive lens for reading accumulation and distribution behavior; phases are confirmed only in hindsight or on clear structural breaks.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'market-depth-and-order-book-mechanics',
        title: 'Reading Level 2 Market Depth & Order Queues',
        shortTitle: 'Market Depth & Queues',
        seoTitle: 'Chapter 1: Level 2 Market Depth & Order Book (NSE) | Tradedia Study',
        seoDescription:
          'Decode NSE Level 2 bid-ask queues, price-time priority, disclosed quantity, bid-ask spread, and how passive Limit vs aggressive Market orders move price.',
        keywords:
          'how to read market depth NSE, level 2 order book India, price time priority, bid ask spread liquidity',
        summary:
          'Price moves only when aggressive orders consume every resting share at the best quote—learn how the limit order book actually works.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 18,
        isFreePreview: true,
        objectives: [
          'Distinguish liquidity makers (resting Limit orders) from takers (Market orders)',
          'Explain NSE’s price-time priority matching algorithm clearly',
          'Interpret 5-level / 20-level depth to measure spread and instantaneous liquidity',
          'Avoid misreading total bid/ask ratios distorted by distant or cancelled quotes',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Explore Paper Trading Workspace',
      },
      {
        number: 2,
        slug: 'wyckoff-phases-and-institutional-footprints',
        title: 'Wyckoff Phases & Accumulation–Distribution',
        shortTitle: 'Wyckoff Phases',
        seoTitle: 'Chapter 2: Wyckoff Accumulation & Distribution Phases | Tradedia Study',
        seoDescription:
          'Study Wyckoff’s three laws—supply & demand, cause & effect, effort vs result—plus Springs, Upthrusts, and institutional accumulation–distribution ranges.',
        keywords:
          'Wyckoff accumulation distribution, effort vs result volume, Wyckoff spring upthrust, composite operator concept',
        summary:
          'Learn why large institutional funds build positions quietly across multi-week ranges rather than firing a single huge Market order.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 18,
        objectives: [
          'Apply Wyckoff’s Law of Effort (volume) versus Result (price progress)',
          'Trace the four cycle stages: Accumulation, Markup, Distribution, Markdown',
          'Recognize Stopping Volume, Secondary Tests, Springs, and Upthrusts (UTAD)',
          'Spot absorption when heavy volume produces unusually narrow candle bodies',
        ],
        practiceHref: '/learn',
        practiceLabel: 'Browse Structural Patterns',
      },
      {
        number: 3,
        slug: 'liquidity-sweeps-and-stop-run-anatomy',
        title: 'Liquidity Sweeps, Stop Runs & Failed Breaks',
        shortTitle: 'Liquidity Sweeps',
        seoTitle: 'Chapter 3: Liquidity Sweeps & Failed Breakout Anatomy | Tradedia Study',
        seoDescription:
          'Understand why stops cluster at obvious equal highs, equal lows, and round numbers—and how liquidity sweeps create fast reversal bars on NSE charts.',
        keywords:
          'liquidity sweep trading, equal highs equal lows liquidity, stop run anatomy, swing failure pattern',
        summary:
          'Learn the mechanics behind Swing Failure Patterns (SFPs): when price briefly pierces a widely watched level, absorbs resting orders, and snaps back.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 18,
        objectives: [
          'Identify obvious resting-stop clusters (equal highs/lows, prior day high/low)',
          'Trace a Swing Failure Pattern (wick sweep + close back inside range)',
          'Protect your own stops using ATR buffers instead of exact round numbers',
          'Differentiate a healthy sweep from a genuine high-volume breakout',
        ],
        practiceHref: '/guess-the-chart',
        practiceLabel: 'Test Reading in Guess the Chart',
      },
      {
        number: 4,
        slug: 'gap-analysis-and-opening-auction-behavior',
        title: 'Gap Taxonomy & Opening Auction Behavior',
        shortTitle: 'Gap Taxonomy',
        seoTitle: 'Chapter 4: Stock Market Gap Analysis & Auction Behavior | Tradedia Study',
        seoDescription:
          'Classify Common, Breakaway, Runaway, and Exhaustion gaps on NSE charts, understand pre-open equilibrium pricing, and see why not every gap fills quickly.',
        keywords:
          'gap analysis technical analysis, breakaway vs exhaustion gap, do all gaps fill myth, NSE pre open equilibrium price',
        summary:
          'Replace the myth that "every gap must fill" with a practical four-type classification tied to trend stage, volume, and catalysts.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 16,
        objectives: [
          'Distinguish Common, Breakaway, Runaway (Continuation), and Exhaustion gaps',
          'Connect NSE’s 9:00–9:15 pre-open auction equilibrium price to opening gaps',
          'Use gap-and-go versus gap-fade clues during the first 30 minutes of trade',
          'Understand why earnings Breakaway gaps frequently remain unfilled for months',
        ],
        practiceHref: '/help/nse-market-timings-and-amo',
        practiceLabel: 'Review Pre-Open Session Rules',
      },
      {
        number: 5,
        slug: 'volatility-regimes-adx-and-rolling-vwap',
        title: 'Volatility Regimes, ADX/DI & Rolling VWAP',
        shortTitle: 'ADX, Regimes & VWAP',
        seoTitle: 'Chapter 5: Volatility Regimes, ADX/DI & 20D Rolling VWAP | Tradedia Study',
        seoDescription:
          'Match your study framework to the active regime: read ADX(14) trend strength, +DI/−DI spread, Bollinger squeeze cycles, and 20-day rolling VWAP benchmarks.',
        keywords:
          'ADX indicator trend strength, DI plus DI minus spread, rolling 20 day VWAP, volatility regime trading',
        summary:
          'Breakout rules thrive in trending expansion regimes and suffer in low-ADX chop—learn how to measure the regime before looking for setups.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 18,
        objectives: [
          'Read ADX(14) strictly as trend strength (not direction) alongside +DI / −DI',
          'Understand the (+DI − −DI) spread threshold (e.g., ≥ 6) for directional clarity',
          'Use 20-day rolling (and anchored) VWAP to gauge multi-week institutional cost',
          'Scale position size down when India VIX or stock ATR% jumps sharply',
        ],
        practiceHref: '/swing-trading-stock-screener',
        practiceLabel: 'See ADX & VWAP Swing Filters',
      },
      {
        number: 6,
        slug: 'precision-execution-sl-slm-and-impact-cost',
        title: 'SL vs SL-M Execution & Midcap Impact Cost',
        shortTitle: 'SL/SL-M & Impact Cost',
        seoTitle: 'Chapter 6: SL vs SL-M Orders & Midcap Impact Cost | Tradedia Study',
        seoDescription:
          'Calculate real impact cost from walking an order book, set practical SL trigger-to-limit buffers, compare SL vs SL-M, and avoid hidden midcap slippage.',
        keywords:
          'SL vs SL-M order NSE, impact cost calculation stock market, trigger price limit price gap, midcap slippage',
        summary:
          'Even a tiny 0.20% avoidable execution slippage per side erodes 40% of a 1% net swing edge—master exact order-routing math.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 16,
        objectives: [
          'Compute exact weighted-average fill price when an order walks 4 depth levels',
          'Compare SL (Limit) versus SL-M tradeoffs: price control vs fill certainty',
          'Choose sensible trigger-to-limit buffers (e.g., 0.15%–0.40%) based on spread',
          'Split larger simulated tickets into tranches or Limit orders on thinner stocks',
        ],
        practiceHref: '/help/order-types-explained',
        practiceLabel: 'Review SL & SL-M Order Mechanics',
      },
    ],
  },
  {
    slug: 'sector-analysis-and-macro-cycles',
    seriesCode: 'Series XI',
    title: 'Sector Analysis, Macro Cycles & Institutions',
    subtitle: 'RBI Policy, FII/DII Flows, Sector Metrics & Forensic Equity Checks',
    seoTitle: 'Sector Analysis & Macro Cycles Course India | Tradedia Study',
    seoDescription:
      'Analyze Indian equities like an institution: RBI repo rate, bond yields, FII/DII flows, Banks/NBFC metrics, sector rotation, concalls, and forensic checks.',
    keywords:
      'sector analysis course India, RBI repo rate stock market, FII DII flows USD INR, bank analysis NIM CASA GNPA, sector rotation India, Tradedia study',
    level: 'Advanced',
    track: 'advanced',
    requiredTier: 'free',
    accentColor: '#9333EA',
    accentBg: 'from-[#2E0E4F] via-[#5B1D94] to-[#9333EA]',
    coverTagline: 'Macro Policy, FII/DII Flows, Sector Metrics & Forensics',
    totalPages: 28,
    estimatedHours: '3.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Intermediate-to-advanced investors who already read financial statements and want to connect Indian macro cycles, institutional flows, and sector-specific KPIs into a cohesive thesis.',
    faqs: [
      {
        q: 'Why can’t you apply the same P/E and Debt-to-Equity rules to every Indian sector?',
        a: 'Because business economics differ sharply: for Banks, deposits are raw material so Debt-to-Equity is meaningless and P/B + NIM + GNPA matter; for Metals, low P/E near peak earnings can actually signal a cycle top.',
      },
      {
        q: 'Should retail investors trade solely on daily FII/DII buy-sell numbers?',
        a: 'No. Single-day FII/DII prints are noisy and often skewed by block deals or index rebalancing. Multi-month flow trends paired with earnings growth and valuations are far more informative.',
      },
      {
        q: 'Are any real Indian companies recommended inside this workbook?',
        a: 'No. All sector tables and numeric examples use fictional illustrative entities (such as Narmada Bank Ltd.) strictly to teach analytical concepts. Tradedia is not SEBI-registered.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'rbi-policy-inflation-and-bond-yields',
        title: 'RBI Policy, Inflation, Repo Rate & Bond Yields',
        shortTitle: 'RBI Policy & Yields',
        seoTitle: 'Chapter 1: RBI Repo Rate, Inflation & Bond Yields | Tradedia Study',
        seoDescription:
          'Understand how CPI inflation, RBI MPC repo rate decisions, CRR/liquidity stance, and India 10-year G-Sec yields affect equity discount rates and sectors.',
        keywords:
          'RBI repo rate impact stock market, India 10 year bond yield, CPI inflation equity valuation, MPC policy stance',
        summary:
          'Interest rates act like gravity on asset valuations—learn how inflation and RBI policy transmit into borrowing costs and stock multiples.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 18,
        isFreePreview: true,
        objectives: [
          'Explain the link between CPI inflation, RBI MPC decisions, and the repo rate',
          'Understand why rising 10-year G-Sec yields compress high-P/E growth multiples',
          'Distinguish rate-sensitive sectors (Banks, Auto, Realty) from defensives',
          'Read policy stance language (neutral, accommodative, withdrawal) neutrally',
        ],
        practiceHref: '/study/fundamental-analysis',
        practiceLabel: 'Review Fundamental Valuation Book',
      },
      {
        number: 2,
        slug: 'fii-dii-flows-and-currency-cycles',
        title: 'FII/DII Flows, Global Liquidity & USD/INR',
        shortTitle: 'FII/DII & USD/INR',
        seoTitle: 'Chapter 2: FII/DII Flows & USD/INR Impact on NSE | Tradedia Study',
        seoDescription:
          'Decode how FII vs DII institutional flows, US Treasury yields, crude oil prices, and USD/INR currency swings influence Indian equity sectors and indices.',
        keywords:
          'FII DII data explained India, USD INR impact IT pharma, crude oil impact Indian stocks, US treasury yields Nifty',
        summary:
          'Connect India’s domestic SIP-driven DII cushion with global FII allocation shifts, Brent crude, and the rupee exchange rate.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 18,
        objectives: [
          'Compare FII sensitivity to US yields/dollar index with steady domestic DII SIP flows',
          'Trace USD/INR depreciation tailwinds (exporters) vs headwinds (importers)',
          'Understand how Brent crude spikes affect inflation, CAD, paints, and aviation',
          'Filter noisy single-day flow figures from sustained multi-week capital shifts',
        ],
        practiceHref: '/stock-screener',
        practiceLabel: 'Explore Nifty 500 Screener',
      },
      {
        number: 3,
        slug: 'evaluating-banks-and-nbfcs-in-india',
        title: 'Analyzing Banks & NBFCs: NIM, CASA & Asset Quality',
        shortTitle: 'Banks & NBFCs',
        seoTitle: 'Chapter 3: How to Analyze Banks & NBFCs in India | Tradedia Study',
        seoDescription:
          'Learn the specialized metrics for Indian lenders: NIM, CASA ratio, GNPA/NNPA, PCR, slippage ratio, Cost-to-Income, ROA, CRAR, and P/B versus ROE.',
        keywords:
          'how to analyze bank stocks India, NIM CASA ratio explained, GNPA NNPA PCR banking, ROA ROE NBFC analysis',
        summary:
          'Financials carry the largest weight in Indian benchmarks—learn why deposit quality and credit underwriting beat raw loan growth every time.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 20,
        objectives: [
          'Compute Net Interest Income (NII) and Net Interest Margin (NIM)',
          'Evaluate liability strength via CASA ratio and credit-deposit (CD) ratio',
          'Read asset quality: GNPA, NNPA, Provision Coverage Ratio (PCR), and credit cost',
          'Link ROA, leverage, ROE, and CRAR to fair Price-to-Book (P/B) ranges',
        ],
        practiceHref: '/study/fundamental-analysis/key-financial-ratios-and-valuation',
        practiceLabel: 'Review Valuation Multiples Chapter',
      },
      {
        number: 4,
        slug: 'sector-frameworks-it-pharma-and-cyclicals',
        title: 'IT, Pharma, Auto & Capital-Cycle Sectors',
        shortTitle: 'Sector KPIs & Cyclicals',
        seoTitle: 'Chapter 4: IT, Pharma, Auto & Cyclical Sector KPIs | Tradedia Study',
        seoDescription:
          'Compare key operating KPIs across major Indian sectors: IT (TCV, attrition, utilization), Pharma (USFDA, ANDA, API), Auto (mix, EBITDA/unit), and Metals.',
        keywords:
          'IT sector KPIs TCV attrition, pharma USFDA ANDA analysis, cyclical stocks PE trap, capital cycle investing India',
        summary:
          'Every industry speaks its own operational language—learn the 3–4 leading KPIs that move before revenue shows up in the P&L.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 18,
        objectives: [
          'Track IT services KPIs: constant-currency growth, deal TCV, utilization, attrition',
          'Assess Pharma risks: USFDA inspections, R&D %, ANDA pipeline, domestic vs export',
          'Evaluate Auto & FMCG via volume growth, ASP/product mix, and input costs',
          'Understand the cyclical P/E trap (low P/E at peak margins, high P/E at troughs)',
        ],
        practiceHref: '/blog',
        practiceLabel: 'Read Market Research Blog',
      },
      {
        number: 5,
        slug: 'sector-rotation-and-relative-strength',
        title: 'Sector Rotation & Relative Strength vs Nifty 50',
        shortTitle: 'Sector Rotation & RS',
        seoTitle: 'Chapter 5: Sector Rotation & Relative Strength vs Nifty 50 | Tradedia Study',
        seoDescription:
          'Map illustrative economic-cycle sector rotation across NSE sectoral indices and calculate Relative Strength (RS) ratio lines versus the Nifty 50 benchmark.',
        keywords:
          'sector rotation India, relative strength line Nifty 50, RS vs RSI difference, NSE sectoral indices analysis',
        summary:
          'Even great individual stocks struggle inside a lagging sector—use relative strength ratios to spot where leadership is quietly broadening.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 16,
        objectives: [
          'Distinguish Relative Strength (price ÷ benchmark) from the RSI oscillator',
          'Map the illustrative 4-stage sector rotation cycle (early, mid, late, slowdown)',
          'Monitor market breadth (% of stocks above 50/200 DMA) alongside index levels',
          'Combine top-down sector strength with bottom-up company fundamentals',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'Compare Technical & Fundamental Views',
      },
      {
        number: 6,
        slug: 'concalls-forensic-checks-and-risk-budgeting',
        title: 'Concalls, Forensic Checks & Portfolio Correlation',
        shortTitle: 'Forensics & Correlation',
        seoTitle: 'Chapter 6: Concalls, Forensic Accounting & Risk Budgeting | Tradedia Study',
        seoDescription:
          'Read quarterly earnings concalls critically, run a 6-point forensic accounting checklist (receivables, contingent liabilities, CWIP), and budget correlation risk.',
        keywords:
          'how to read earnings concall, forensic accounting checklist India, CWIP contingent liabilities red flag, portfolio correlation risk',
        summary:
          'Avoid wealth-destroying blowups with systematic forensic checks—and build portfolios diversified across true risk drivers, not just ticker count.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 18,
        objectives: [
          'Compare management guidance across 4 prior concalls to score credibility',
          'Inspect forensic flags: surging receivables/inventory, CWIP stagnation, RPTs',
          'Check contingent liabilities, tax-rate anomalies, and cash-yield consistency',
          'Avoid "false diversification" (holding 6 correlated stocks tied to 1 factor)',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Build a Diversified Virtual Portfolio',
      },
    ],
  },
];
