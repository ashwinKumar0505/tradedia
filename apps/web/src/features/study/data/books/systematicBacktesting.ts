/**
 * Static educational dataset for Series IX: Systematic Strategy Design & Backtesting (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const SYSTEMATIC_BACKTESTING_BOOK: StudyBookDocument = {
  slug: 'systematic-strategy-design-and-backtesting',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series IX',
      bookTitle: 'Systematic Strategy Design & Backtesting',
      subtitle: 'Rule-Based Validation, Walk-Forward Testing & Honest Performance Metrics',
      whoIsItFor:
        'Analytical learners and active traders who want to turn vague chart ideas into testable, deterministic rules and read historical backtest reports without falling for curve-fitting.',
      studyTips: [
        'Write down one complete 6-part deterministic strategy spec before checking a single historical chart.',
        'Evaluate every backtest first by out-of-sample stability, realistic NSE costs, and sample size—never by headline win rate alone.',
        'Cross-check the validation principles here with Tradedia’s methodology guides and cost calculators at the end of each chapter.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'discretionary-ideas-to-deterministic-rules',
      chapterTitle: 'From Chart Ideas to Deterministic Rules',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Replace vague phrases ("looks strong") with measurable inequalities',
              'Specify all six components: universe, warmup, entry, stop, target, time stop',
              'Separate signal-bar evaluation (close) from execution-bar fill (next open)',
              'Keep parameter counts minimal to preserve robustness across market regimes',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Why Subjective Ideas Cannot Be Backtested',
            paragraphs: [
              'Most retail chart notes sound sensible in prose—"buy strong uptrends after a healthy pullback on decent volume"—yet collapse the moment you attempt an objective historical test. If two disciplined analysts read the same rulebook on the same NSE daily chart and select different entry candles, the rule is discretionary, not systematic.',
              'A deterministic rule replaces adjectives with exact numerical inequalities evaluated on closed bar data. Instead of "strong uptrend," you specify Close > EMA(50) and EMA(50) > EMA(200). Instead of "decent volume," you specify Volume ≥ 1.5 × 20-day Simple Moving Average of Volume.',
            ],
            bullets: [
              'Subjective: "Enter when price bounces off support with momentum."',
              'Deterministic: "Signal when Close > Open, Low ≤ EMA(20), Close > EMA(20), and RSI(14) between 45 and 65."',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.2',
            heading: 'The Six-Part Deterministic Strategy Specification',
            paragraphs: [
              'A complete rulebook leaves zero ambiguity from stock selection through final exit. Leaving even one element undefined—such as how long to hold a flat position or how many bars an indicator requires to stabilize—creates silent discrepancies between backtest and live execution.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Six Mandatory Components of a Testable Equity Rulebook',
            headers: ['Component', 'Question Answered', 'Illustrative NSE Rule Specification'],
            rows: [
              ['1. Universe', 'Which stocks are eligible?', 'Liquid Nifty 500 stocks; 20D avg turnover ≥ ₹10 Cr'],
              ['2. Warmup Bars', 'When can signals begin?', 'First 200 trading days reserved for EMA(200) warmup'],
              ['3. Entry Trigger', 'Exact signal & fill timing?', 'Condition met at Day T close → Buy at Day T+1 Open'],
              ['4. Stop-Loss', 'Where is the thesis invalid?', 'Initial stop at Entry − 1.5 × ATR(14) on signal bar'],
              ['5. Profit Exit', 'When are gains harvested?', 'Fixed target at Entry + 2.5 × ATR(14) or trailing EMA(20)'],
              ['6. Time Stop', 'What if price goes sideways?', 'Exit at close of Bar 15 if neither stop nor target hits'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Signal-Bar Close vs Next-Bar Open Execution',
            paragraphs: [
              'A classic modeling mistake is checking an indicator that depends on the daily Close—like EMA(20), RSI(14), or a breakout close—and assuming you also bought at that exact same closing price. In NSE cash markets, the final closing price is only established after 3:30 PM IST (via the weighted average of the final 30 minutes).',
              'Honest end-of-day backtests separate observation from execution: evaluate all conditions strictly on Day T’s completed OHLCV bar, then simulate the fill at Day T+1’s opening price (plus slippage). This also naturally incorporates overnight gap risk.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Signal Close vs Next-Open Fill (Satpura Infotech Ltd.)',
            body: [
              'On Tuesday at 3:30 PM, Satpura Infotech Ltd. closes at ₹842, clearing its 20-day high of ₹835 on 1.8× average volume with ATR(14) = ₹16. Your deterministic rule triggers a long signal.',
              'Realistic execution fills on Wednesday at the 9:15 AM Open of ₹846 (a ₹4 overnight gap). Using a 1.5× ATR stop (₹24) and 2.5× ATR target (₹40) from the actual fill shifts your stop to ₹822 and target to ₹886—changing both rupee P&L and risk-reward compared with an unrealistic ₹842 fill.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Parameter Parsimony & Degrees of Freedom',
            paragraphs: [
              'Every extra threshold you add—an RSI ceiling, a day-of-week filter, a custom MACD slope, and an exact candle-body ratio—cuts your historical sample size while raising the risk of memorizing past noise. Robust strategies typically rely on 3 to 5 conceptually justified parameters rooted in market behavior rather than 15 fine-tuned knobs.',
              'Before running a historical scan, write down your hypothesis in one sentence: why should this price behavior exist? If you cannot explain the economic or behavioral mechanism behind a filter, leave it out.',
            ],
          },
          {
            kind: 'check',
            question: 'Why does a realistic daily-bar backtest evaluate indicator conditions on Day T’s Close and execute the trade at Day T+1’s Open?',
            options: [
              'Because NSE prohibits placing orders on Tuesday afternoons',
              'Because the exact closing price and closing-bar indicators are only known once Day T finishes, preventing impossible same-bar fills',
              'Because opening prices are always lower than closing prices',
              'Because warmup bars do not apply to opening prices',
            ],
            correctIndex: 1,
            explanation:
              'Evaluating on the completed signal bar and filling on the next bar’s open mirrors real-world information timing and avoids sneaking future closing knowledge into the fill price.',
          },
          {
            kind: 'practice',
            title: 'Inspect Deterministic Signal Rules in Practice',
            description: 'Review how Tradedia’s technical analysis engine defines rule-based indicators, warmup periods, and historical validation.',
            href: '/stock-technical-analysis',
            ctaLabel: 'Explore Backtest Methodology',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'in-sample-out-of-sample-and-walk-forward',
      chapterTitle: 'In-Sample, Out-of-Sample & Walk-Forward Splits',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish in-sample (IS) study windows from unseen out-of-sample (OOS) folds',
              'Understand why random k-fold shuffling leaks future market data',
              'Read rolling walk-forward folds across bull, sideways, and correction phases',
              'Recognize why heuristic score weights must never be fitted on OOS results',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Never Grade a Rule Using the Answer Sheet',
            paragraphs: [
              'When you test a strategy idea across five years of NSE history and adjust its stop-loss and indicator periods until the equity curve looks smooth, you have only proven that those settings fit the past. That historical exploration window is your In-Sample (IS) data.',
              'To measure whether the rule generalizes to unseen market conditions, you must hold back chronologically later bars as an Out-of-Sample (OOS) test window. Only metrics computed strictly on untouched OOS trades reflect honest validation.',
            ],
            bullets: [
              'In-Sample (IS): Used to formulate hypotheses, check trade frequency, and verify logic.',
              'Out-of-Sample (OOS): Sealed chronological future window used strictly to evaluate performance.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'walk-forward-splits',
            caption: 'Figure 2.1 — Chronological Rolling Walk-Forward Splits (In-Sample Study vs Unseen Out-of-Sample Folds)',
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'Why Random Shuffling Fails on Stock Prices',
            paragraphs: [
              'In standard machine learning on independent photos or customer rows, random k-fold cross-validation shuffles observations freely. Financial prices violate independence completely: returns cluster in volatility regimes, macro cycles span quarters, and overlapping multi-day swing trades share the same market shock.',
              'If you randomly shuffle daily bars from 2021–2025, an IS model effectively "sees" Tuesday and Thursday while being tested on Wednesday—leaking regime and trend direction from the future. Financial validation must always preserve strict calendar chronology.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Reading Rolling Walk-Forward Folds Across Regimes',
            paragraphs: [
              'A single train/test split can still be lucky if the single OOS window happens to be a smooth bull run. Rolling Walk-Forward analysis advances the IS and OOS windows step by step across time—testing how the rule behaves across trending rallies, choppy consolidations, and sharp corrections.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Illustrative 3-Fold Walk-Forward Audit (50-Stock NSE Swing Study)',
            headers: ['Walk-Forward Fold', 'Market Regime in OOS', 'IS Profit Factor', 'OOS Profit Factor', 'OOS Trades'],
            rows: [
              ['Fold 1 (12M IS → 6M OOS)', 'Broad Bull Advance', '1.68', '1.44', '46'],
              ['Fold 2 (12M IS → 6M OOS)', 'Sideways Low-ADX Chop', '1.61', '0.96', '38'],
              ['Fold 3 (12M IS → 6M OOS)', 'Correction & Rebound', '1.55', '1.31', '42'],
              ['Pooled OOS Aggregate', 'Full Multi-Regime Span', '—', '1.25 (Net)', '126'],
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Expect Modest OOS Decay—Watch for Collapse',
            body: [
              'Healthy rules commonly show 15%–30% lower Profit Factor out-of-sample than in-sample (e.g., 1.68 IS → 1.44 OOS). If a strategy jumps from 2.40 IS down to 0.72 OOS across multiple folds, the original edge was almost certainly noise.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Protecting OOS Integrity from Iterative Tinkering',
            paragraphs: [
              'Once you inspect OOS results, tweak your EMA lengths or heuristic composite weights to make Fold 2 look better, and re-run the test on the exact same period, that OOS window is permanently contaminated—it has quietly turned into a second In-Sample window.',
              'Disciplined researchers lock heuristic weights (such as fixed equal weights across trend, momentum, and volume pillars) beforehand and keep a final untouched holdout window—or forward paper-trading log—to judge real-world durability.',
            ],
          },
          {
            kind: 'check',
            question: 'Why is random k-fold cross-validation inappropriate for backtesting stock market strategies?',
            options: [
              'Because NSE only publishes monthly closing prices',
              'Because random folds cannot compute Profit Factor',
              'Because financial time series are chronologically ordered and regime-dependent, so random shuffling leaks future market information into training folds',
              'Because walk-forward splits always guarantee positive OOS returns',
            ],
            correctIndex: 2,
            explanation:
              'Stock prices exhibit serial dependence, multi-day trade overlap, and persistent volatility regimes. Preserving chronological order via walk-forward folds prevents future leakage.',
          },
          {
            kind: 'practice',
            title: 'Observe Multi-Regime Stock Behavior on NSE',
            description: 'Inspect how liquid Indian stocks filter across trend and momentum conditions in Tradedia’s screener.',
            href: '/stock-screener',
            ctaLabel: 'Inspect Screener Overview',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'backtesting-biases-and-overfitting',
      chapterTitle: 'Overfitting, Look-Ahead & Survivorship Bias',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Detect look-ahead bias (e.g., using a bar’s future close or unadjusted intraday high)',
              'Understand survivorship bias in index universes like Nifty 500 over long spans',
              'Spot curve-fitting / p-hacking from testing hundreds of RSI/EMA permutations',
              'Check parameter sensitivity plateaus instead of razor-sharp optimal peaks',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Look-Ahead Bias: The Silent Backtest Killer',
            paragraphs: [
              'Look-ahead bias occurs whenever a historical simulation accidentally uses information that would not yet exist at the exact moment a trade decision was made. Even a tiny, unintentional peek one bar forward can turn a losing concept into a smooth, fictional equity curve.',
              'Common real-world sources include entering at Day T’s Open using a signal that requires Day T’s Close, computing a centered moving average or repainting swing pivot (which only confirms 3 bars later), or failing to use split- and bonus-adjusted OHLC data consistently.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.2',
            heading: 'Survivorship & Selection Bias in Indian Equities',
            paragraphs: [
              'Suppose you download today’s Nifty 500 constituent list and test a "buy 20% pullbacks" rule from 2015 to 2025. Every company on today’s list survived the past decade—the distressed lenders, delisted builders, and bankrupt telecom firms that fell 90% and exited the index are missing from your file!',
              'Testing only today’s winners creates Survivorship Bias, artificially inflating win rates and hiding catastrophic tail losses. Always note whether a backtest uses a current constituent snapshot (shorter 1–2 year windows limit distortion) or point-in-time historical membership.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — The Five Hidden Biases That Inflate Historical Backtests',
            headers: ['Bias Type', 'How It Creeps In', 'Practical Audit Check'],
            rows: [
              ['Look-Ahead', 'Using Day T Close for Day T Open fill, or repainting pivots', 'Verify strict T → T+1 signal-to-fill lag'],
              ['Survivorship', 'Testing 10 years on today’s Nifty 500 list only', 'Use point-in-time lists or shorter recent horizons + caveat'],
              ['Overfitting', 'Tuning 8 parameters to match historical noise', 'Check neighboring parameters for a broad plateau'],
              ['Data-Snooping', 'Testing 500 indicator combos and showing only #1', 'Track total trials; require fresh OOS confirmation'],
              ['Selection Bias', 'Cherry-picking 10 famous multi-baggers to demo a rule', 'Run across the full pre-defined liquid universe'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Data-Snooping (p-Hacking) & Parameter Plateaus',
            paragraphs: [
              'If you run a computer grid search over 400 combinations of RSI periods, EMA lengths, and stop multiples on historical data, pure chance alone will manufacture a few combinations with dazzling stats. Presenting the single luckiest row without accounting for the 399 failed tests is data-snooping.',
              'A genuine market behavior appears as a broad parameter plateau, not an isolated spike. If an EMA(50) trend filter works sensibly, EMA(40), EMA(45), EMA(55), and EMA(60) should all produce broadly comparable—even if not identical—results.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Spike vs Plateau on Vindhya Motors Ltd.',
            body: [
              'Grid search A tests a pullback rule on Vindhya Motors Ltd. and 49 peers: RSI(11) < 29 with EMA(37) shows a 1.95 Profit Factor, while RSI(10) < 30 drops to 0.88 and EMA(40) drops to 0.91. That razor-sharp spike is classic curve-fitting.',
              'Grid search B uses EMA(50) with RSI(14) < 40: Profit Factor stays in a tight 1.30–1.42 plateau across EMA(40–60) and RSI(12–16). A plateau indicates structural behavior rather than calendar luck.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Five Audit Questions Before Trusting Any Backtest',
            paragraphs: [
              'Whenever you inspect a strategy report—whether your own or published online—run five fast skepticism checks before committing paper or real attention:',
            ],
            bullets: [
              '1. Were signal evaluation and execution strictly separated across bars?',
              '2. Are results reported on unseen out-of-sample data rather than optimized in-sample data?',
              '3. Did the test include full NSE transaction costs, slippage, and gap fills?',
              '4. How many parameter variations were discarded before showing this final table?',
              '5. Does performance hold across a neighboring plateau of settings and across multiple sectors?',
            ],
          },
          {
            kind: 'check',
            question: 'You test a dip-buying strategy over 2014–2024 using only the 50 companies currently in the Nifty 50 today. Which bias most directly inflates the reported historical results?',
            options: [
              'Survivorship bias, because companies removed from the index after severe declines are excluded',
              'Warmup-bar truncation bias',
              'Bid-ask spread compression bias',
              'Corporate dividend reinvestment bias',
            ],
            correctIndex: 0,
            explanation:
              'Today’s index members already survived the decade; omitting weaker companies that fell out of the index removes major historical losers from a dip-buying test.',
          },
          {
            kind: 'practice',
            title: 'Review Honest Backtest Validation Standards',
            description: 'See how Tradedia documents out-of-sample methodology, sample-size flags, and limitations transparently.',
            href: '/stock-technical-analysis',
            ctaLabel: 'Review Validation Standards',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'modeling-nse-friction-and-gap-execution',
      chapterTitle: 'Modeling Slippage, Taxes, Gaps & Intrabar Exits',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compute round-trip friction drag for NSE delivery (CNC) vs intraday (MIS)',
              'Model overnight gap-through stops (filling at the open, not the stop price)',
              'Resolve ambiguous intrabar exits (both stop & target touched) stop-first',
              'Understand why shared-capital portfolio simulation differs from infinite cash',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Why Gross Backtests Mislead Indian Traders',
            paragraphs: [
              'Many spreadsheet backtests subtract zero charges and assume every trade executes at the exact midpoint price. In live NSE equities, every round-trip incurs brokerage, Securities Transaction Tax (STT), exchange transaction fees, SEBI turnover charges, stamp duty, 18% GST on services, DP charges on delivery sells, plus bid-ask slippage.',
              'A high-turnover swing system averaging +0.32% gross per trade looks exciting across 200 trades—until realistic 0.30%–0.40% CNC round-trip friction wipes out the entire edge and turns expectancy negative.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 4.1 — Illustrative NSE Round-Trip Friction Budget (₹1,00,000 Trade Value)',
            headers: ['Cost Element', 'Delivery Swing (CNC)', 'Intraday (MIS)'],
            rows: [
              ['Brokerage (2 legs)', '₹0 – ₹40 (0.00% – 0.04%)', 'Up to ₹40 (0.04%)'],
              ['STT (Statutory)', '0.10% Buy + 0.10% Sell = ₹200', '0.025% Sell only = ₹25'],
              ['Stamp + Exchange + SEBI + GST', '~₹28 – ₹35 (~0.03%)', '~₹18 – ₹24 (~0.02%)'],
              ['DP Charge (Sell Delivery)', '~₹15 fixed (~0.015%)', '₹0 (same-day square-off)'],
              ['Modeled Bid–Ask Slippage (2 legs)', '~0.10% (₹100 liquid stock)', '~0.08% (₹80 liquid stock)'],
              ['Realistic Total Round-Trip Drag', '~0.34% – 0.39% (34–39 bps)', '~0.15% – 0.17% (15–17 bps)'],
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Net Trade Return After Friction',
            body: [
              'Gross Return (%) = ((Exit Price − Entry Price) ÷ Entry Price) × 100',
              'Net Return (%) = Gross Return (%) − Round-Trip Statutory & Brokerage % − Round-Trip Slippage %',
              'Rule of thumb: Stress-test your backtest by multiplying assumed slippage by 1.5×–2.0× before trusting thin edges.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'Gap-Through Stops & Conservative Stop-First Resolution',
            paragraphs: [
              'A stop-loss is a trigger, not an insurance guarantee. If you hold an overnight delivery swing position and adverse news causes the stock to open 5% below your stop price, a realistic simulator fills the exit at the gap Open—never at your untouched stop level.',
              'Similarly, on daily OHLC bars, a volatile session can occasionally touch BOTH your stop-loss and your target within the same candle. Because daily OHLC data does not record whether the Low or High occurred first, an honest backtester enforces conservative Stop-First Resolution: assume the stop-loss triggered first unless intraday tick data proves otherwise.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Gap-Down Stop & Ambiguous Bar (Konkan Metals Ltd.)',
            body: [
              'You enter Konkan Metals Ltd. at ₹600 with Stop-Loss ₹576 (−4.0%) and Target ₹648 (+8.0%). After market close, an export-duty headline hits; next morning the stock opens at ₹562.',
              'Naive simulator records −4.00% (₹576). Honest simulator records the actual ₹562 open fill (−6.33%) plus ~0.35% friction = −6.68% net loss. Likewise, if a wild session spans High ₹650 and Low ₹572 without gap, Stop-First resolution books the −4.00% loss rather than optimistically crediting +8.00%.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Shared-Capital Simulation vs Infinite Cash',
            paragraphs: [
              'Independent signal-level tests assume infinite cash: if 40 Nifty 500 stocks trigger on the same morning, every single one is bought. Real traders operate with finite capital and maximum open-slot limits (for instance, ₹5,00,000 capital split into at most 5 concurrent ₹1,00,000 slots).',
              'Under shared-capital portfolio rules, you must also define deterministic tie-breaking (e.g., rank concurrent signals by relative volume or distance above EMA) so skipped signals are handled identically every run.',
            ],
          },
          {
            kind: 'section',
            number: '4.4',
            heading: 'Turnover Awareness',
            paragraphs: [
              'Always multiply average trades per year by round-trip friction to see your annual fee drag. A system taking 150 CNC trades per year at 0.35% round-trip cost must overcome a massive 52.5% cumulative turnover hurdle on single-slot capital just to break even!',
            ],
          },
          {
            kind: 'check',
            question: 'In a daily-bar backtest without intraday tick data, a single candle’s Low falls below your stop-loss AND its High exceeds your target. What should a conservative backtester record?',
            options: [
              'Target hit, because daily uptrends usually rally first',
              'Average of the stop-loss and target prices',
              'Stop-loss hit first (conservative tie-breaking to avoid overstating performance)',
              'Ignore the candle and carry the trade to the next day',
            ],
            correctIndex: 2,
            explanation:
              'When OHLC bars leave intrabar sequencing ambiguous, assuming stop-first resolution prevents optimistic illusion and gives a trustworthy lower bound on historical outcomes.',
          },
          {
            kind: 'practice',
            title: 'Verify Exact Indian Equity Friction Costs',
            description: 'Model exact NSE delivery (CNC) and intraday (MIS) brokerage, STT, GST, and breakeven math interactively.',
            href: '/tools/stock-profit-calculator',
            ctaLabel: 'Check Friction Cost Math',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'reading-real-backtest-metrics',
      chapterTitle: 'Profit Factor, Sharpe, Sortino & Confidence Intervals',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compute and interpret Profit Factor, Mean Net Return, and Max Drawdown',
              'Contrast Sharpe Ratio (total volatility) with Sortino Ratio (downside only)',
              'Read a Wilson 95% confidence interval to gauge finite-sample win-rate noise',
              'Classify sample sizes (Insufficient <10, Low <30, Moderate <100, Adequate 100+)',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Why Win Rate Alone Is Meaningless',
            paragraphs: [
              'A 75% win rate sounds impressive until you inspect payoff asymmetry: winning ₹1,000 three times (+₹3,000) and losing ₹4,000 once (−₹4,000) leaves you down −₹1,000 net. Conversely, a trend-following system with a 42% win rate can compound steadily if average winners are 2.4× larger than average losers.',
              'Profit Factor combines win rate and payoff ratio into one intuitive number: Gross Profits from winning trades divided by the absolute value of Gross Losses from losing trades. Below 1.00 loses money; 1.30–1.80 on clean out-of-sample data after costs is typically constructive; above 3.00 on small samples warrants immediate bias scrutiny.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'drawdown-recovery',
            caption: 'Figure 5.1 — Why Max Drawdown & Downside Volatility Dominate Real-World Compounding',
          },
          {
            kind: 'section',
            number: '5.2',
            heading: 'Sharpe Ratio vs Sortino Ratio',
            paragraphs: [
              'Two strategies can both deliver +14% annualized net return, yet one rides a calm path with an 8% Maximum Drawdown while the other plunges −38% along the way. Risk-adjusted ratios quantify return earned per unit of pain.',
              'The Sharpe Ratio divides excess return (above a risk-free benchmark such as India T-Bills) by total standard deviation of returns. Because Sharpe treats big upside gains as "volatility," systematic analysts also inspect the Sortino Ratio, which divides excess return strictly by Downside Deviation (only periods below the target return).',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Core Quantitative Backtest Formulas',
            body: [
              'Profit Factor = Σ(Net Winning Trades) ÷ |Σ(Net Losing Trades)|',
              'Sharpe Ratio = (Portfolio Return − Risk-Free Rate) ÷ Total Return Std Dev',
              'Sortino Ratio = (Portfolio Return − Target Rate) ÷ Downside Deviation',
              'Max Drawdown (%) = ((Trough Equity − Prior Peak Equity) ÷ Prior Peak Equity) × 100',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Wilson 95% Confidence Intervals & Sample-Size Tiers',
            paragraphs: [
              'Suppose a rulebook wins 7 out of 10 historical trades (70% win rate). Is the true long-run probability 70%, or did a 45% coin flip just get lucky? A Wilson 95% binomial confidence interval brackets the plausible range of the true underlying win rate—far more accurately than naive normal approximations on small trade counts.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Sample-Size Sufficiency & Wilson 95% CI (At ~70% Observed Win Rate)',
            headers: ['Trade Count (n)', 'Reliability Band', 'Observed Win %', 'Wilson 95% CI Range', 'Practical Reading'],
            rows: [
              ['n = 7 (5W / 2L)', 'Insufficient (<10)', '71.4%', '35.9% – 91.8%', 'Too noisy—could easily be <40%'],
              ['n = 20 (14W / 6L)', 'Low (10–29)', '70.0%', '48.1% – 85.5%', 'Early clue only; widen testing'],
              ['n = 50 (35W / 15L)', 'Moderate (30–99)', '70.0%', '56.2% – 80.9%', 'Meaningful signal; track OOS'],
              ['n = 100 (70W / 30L)', 'Adequate (100+)', '70.0%', '60.4% – 78.1%', 'Tighter statistical confidence'],
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Profit Factor & Statistical Humility',
            body: [
              'Consider an illustrative 40-trade OOS backtest on Deccan Textiles Ltd. and peers: 22 winners average +₹4,200 net (+₹92,400 total) and 18 losers average −₹3,100 net (−₹55,800 total).',
              'Win Rate = 55.0%, Net Profit = +₹36,600, Mean Net Return = +₹915/trade, and Profit Factor = ₹92,400 ÷ ₹55,800 = 1.66. At n = 40 (Moderate band), the Wilson 95% CI spans roughly 39.8%–69.3%—reminding you to keep position sizing disciplined even with a solid 1.66 Profit Factor.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Reading Metrics Like a Risk Committee',
            paragraphs: [
              'Never isolate one flattering statistic. Inspect four numbers together: (1) Sample Size and Wilson CI lower bound, (2) Net Profit Factor after NSE charges, (3) Maximum Drawdown and recovery duration, and (4) Sortino consistency across walk-forward folds. If any single pillar flashes red, pause and diagnose before deploying capital.',
            ],
          },
          {
            kind: 'check',
            question: 'How does the Sortino Ratio differ from the Sharpe Ratio when evaluating a strategy’s equity curve?',
            options: [
              'Sortino ignores transaction costs while Sharpe includes them',
              'Sortino measures only winning trade counts',
              'Sortino is used exclusively for intraday MIS orders',
              'Sortino penalizes only downside volatility below the target return, whereas Sharpe penalizes both upside and downside volatility equally',
            ],
            correctIndex: 3,
            explanation:
              'Upside breakout bursts raise total standard deviation and can unfairly lower Sharpe; Sortino isolates harmful downside deviation, aligning better with investor drawdown pain.',
          },
          {
            kind: 'practice',
            title: 'Explore Live Backtest Metric Definitions',
            description: 'Inspect how Profit Factor, Wilson 95% confidence intervals, and sample-size tiers are presented across Tradedia.',
            href: '/stock-technical-analysis',
            ctaLabel: 'See Metric Definitions',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'multi-factor-ensembles-and-atr-exits',
      chapterTitle: 'Multi-Factor Ensembles, ATR & Time-Stop Exits',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Avoid collinear stacking (e.g., RSI + Stochastic + CCI all measuring momentum)',
              'Design a non-redundant ensemble: trend + structure + volume + volatility',
              'Normalize stops and targets via ATR multiples (e.g., 1.25× stop, 2.2× target)',
              'Separate TARGET_HIT, STOP_LOSS_HIT, TRAILING_STOP, and TIME_STOP rates',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'The Collinear Indicator Trap',
            paragraphs: [
              'Beginners often attempt to build a "bulletproof" checklist by combining RSI(14), Stochastic(14,3), CCI(20), and Williams %R on the same chart. When all four turn up together, it feels like four independent confirmations.',
              'Mathematically, all four indicators are transformations of the exact same input—recent price momentum relative to a lookback range. That is collinearity: you gave one noisy factor four votes while ignoring trend structure, volume participation, and volatility regime entirely.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'risk-reward-expectancy',
            caption: 'Figure 6.1 — Breakeven Win Rate vs ATR-Scaled Reward-to-Risk Geometry',
          },
          {
            kind: 'section',
            number: '6.2',
            heading: 'Building an Orthogonal Four-Pillar Ensemble',
            paragraphs: [
              'A cleaner multi-factor ensemble assigns one distinct job to each pillar so signals confirm genuinely different dimensions of market behavior:',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Non-Redundant Four-Pillar Systematic Ensemble Blueprint',
            headers: ['Factor Pillar', 'Distinct Information Captured', 'Example Deterministic Rule'],
            rows: [
              ['1. Trend Direction', 'Multi-week institutional bias', 'Close > EMA(50) and EMA(50) rising over 10 bars'],
              ['2. Structure / Timing', 'Controlled entry location', 'Pullback within 1× ATR of EMA(20) + bullish close'],
              ['3. Volume Confirmation', 'Broad participation vs thin bounce', 'Signal bar Volume ≥ 1.3× 20-day average volume'],
              ['4. Volatility Regime', 'Avoid dead chop or panic spikes', 'ADX(14) ≥ 20 and ATR(14)% between 1.2% and 4.5%'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'Volatility-Normalized ATR Exits & Breakeven Trails',
            paragraphs: [
              'Using a fixed percentage stop—say 3% on every NSE stock—treats a calm ₹1,500 consumer staple (1% daily range) identically to a lively ₹200 midcap (3.5% daily range). The midcap stops out on routine daily noise while the staple carries an overly wide stop.',
              'Scaling stops and targets by Average True Range (ATR) normalizes exits automatically across price levels and volatility classes. For example, a 1.25× ATR(14) initial stop paired with a 2.20× ATR(14) target produces a consistent 1 : 1.76 reward-to-risk ratio (requiring ~36.2% gross breakeven win rate before costs), optionally paired with a breakeven trail once price advances +1.0× ATR.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Same ATR Geometry on an ₹180 vs ₹2,400 Stock',
            body: [
              'Rule: Initial Stop = 1.25 × ATR(14), Target = 2.20 × ATR(14), Max Hold = 15 trading days (TIME_STOP).',
              'Deccan Textiles Ltd. at ₹180 (ATR = ₹5.40): Stop = ₹173.25 (−₹6.75), Target = ₹191.88 (+₹11.88). Reward-to-Risk = 1.76×.',
              'Satpura Infotech Ltd. at ₹2,400 (ATR = ₹60.00): Stop = ₹2,325 (−₹75), Target = ₹2,532 (+₹132). Reward-to-Risk = 1.76×. Position sizing (₹2,000 risk ÷ stop distance) yields 296 shares of Deccan or 26 shares of Satpura—identical rupee risk and identical geometry.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Auditing Exit-Reason Attribution',
            paragraphs: [
              'Always break down backtest closures into four explicit buckets: TARGET_HIT, STOP_LOSS_HIT, TRAILING_STOP, and TIME_STOP. This diagnostic immediately tells you where to refine execution without overfitting entries:',
            ],
            bullets: [
              'Excessive STOP_LOSS_HIT (>65%): Stop is likely tighter than normal stock noise or entry chases extended candles.',
              'High TIME_STOP (>40%): Capital is sitting dead in stagnant ranges—add a trend-strength filter like ADX.',
              'Balanced TARGET_HIT + TRAILING_STOP: Confirms exits capture genuine trend expansion while capping stagnant holds.',
            ],
          },
          {
            kind: 'check',
            question: 'Why is combining RSI(14), Stochastic(14,3), and CCI(20) in a 3-indicator checklist considered weak diversification of signals?',
            options: [
              'Because those indicators cannot be calculated on NSE daily bars',
              'Because all three are collinear momentum oscillators measuring essentially the same price behavior rather than independent factors',
              'Because RSI only works on large-cap banks',
              'Because combining indicators eliminates the need for a stop-loss',
            ],
            correctIndex: 1,
            explanation:
              'Collinear oscillators echo each other rather than adding independent information. Pairing orthogonal pillars (trend + structure + volume + volatility) creates far cleaner filtering.',
          },
          {
            kind: 'practice',
            title: 'See Multi-Factor Swing Filtering in Action',
            description: 'Explore how trend, momentum, volume, and volatility criteria work together in Tradedia’s swing trading guide.',
            href: '/swing-trading-stock-screener',
            ctaLabel: 'Explore Multi-Factor Swing Guide',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Systematic Strategy Design & Backtesting',
      formulaTitle: 'Series IX — Backtesting, Validation & Statistical Formulas',
      formulaRows: [
        ['Net Trade Return (%)', '((Exit − Entry) ÷ Entry) × 100 − Statutory/Brokerage % − Slippage %'],
        ['Profit Factor', 'Total Net Winning Rupees ÷ |Total Net Losing Rupees|'],
        ['Expectancy (R-Multiple)', '(Win Rate × Avg Win R) − (Loss Rate × Avg Loss R)'],
        ['Sharpe Ratio', '(Strategy Return − Risk-Free Rate) ÷ Total Return Std Dev'],
        ['Sortino Ratio', '(Strategy Return − Target Rate) ÷ Downside Deviation'],
        ['Maximum Drawdown (%)', '((Trough Equity − Prior Peak Equity) ÷ Prior Peak Equity) × 100'],
        ['ATR Stop & Target', 'Stop = Entry − (k₁ × ATR); Target = Entry + (k₂ × ATR)'],
        ['Sample Sufficiency Tiers', '<10 Insufficient · 10–29 Low · 30–99 Moderate · 100+ Adequate'],
      ],
      nextBookTitle: 'Series X: Advanced Price Action & Order Flow',
      nextBookHref: '/study/advanced-price-action-and-order-flow',
      nextBookNote:
        'Now that you can design deterministic rules, validate them out-of-sample, and read real risk-adjusted metrics, move on to Series X to explore Level 2 market depth, Wyckoff phases, liquidity sweeps, and execution quality.',
    }),
  ],
  glossary: [
    {
      term: 'Deterministic Rule',
      definition: 'An unambiguous numerical trading condition that produces identical buy/sell signals for any observer reading the same OHLCV data.',
    },
    {
      term: 'Warmup Period',
      definition: 'Initial historical bars (e.g., 200 sessions for EMA-200) reserved so indicators stabilize before signals are evaluated.',
    },
    {
      term: 'Walk-Forward Analysis',
      definition: 'Chronological rolling validation that advances In-Sample study windows and unseen Out-of-Sample test folds across time.',
    },
    {
      term: 'Out-of-Sample (OOS)',
      definition: 'Chronologically later market data sealed away from strategy tuning and used strictly to evaluate real generalization.',
    },
    {
      term: 'Look-Ahead Bias',
      definition: 'A fatal backtest flaw where decisions accidentally use future information not yet known at trade execution time.',
    },
    {
      term: 'Survivorship Bias',
      definition: 'Distortion created by testing historical rules only on stocks that survived into today’s index, omitting delisted losers.',
    },
    {
      term: 'Profit Factor',
      definition: 'Ratio of gross winning rupees to absolute gross losing rupees across all closed trades; above 1.00 indicates net profit.',
    },
    {
      term: 'Sortino Ratio',
      definition: 'Risk-adjusted return metric dividing excess return exclusively by downside deviation, ignoring upside volatility.',
    },
    {
      term: 'Wilson 95% Confidence Interval',
      definition: 'Statistically sound binomial range estimating where a strategy’s true win rate likely sits given a finite trade count.',
    },
    {
      term: 'Time Stop (TIME_STOP)',
      definition: 'A deterministic rule exiting a stagnant trade after a fixed number of bars when neither stop-loss nor target is reached.',
    },
  ],
};
