/**
 * Static educational dataset for Series IV: Risk Management, Psychology & F&O Basics (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const RISK_MANAGEMENT_PSYCHOLOGY_BOOK: StudyBookDocument = {
  slug: 'risk-management-and-psychology',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series IV',
      bookTitle: 'Risk Management, Psychology & F&O Basics',
      subtitle: 'Capital Preservation, Trading Discipline & Derivatives Foundations',
      whoIsItFor:
        'Essential reading for active paper and live traders who want to master survival math, eliminate emotional sabotage, build a trade journal, and understand F&O risks objectively.',
      studyTips: [
        'Calculate your exact rupee risk BEFORE every paper trade using the Chapter 1 formula.',
        'Keep a journal for at least 30 simulated trades to discover your true win rate and R-multiple expectancy.',
        'Treat Chapter 6 (F&O Basics) as conceptual literacy—master spot equity discipline before ever touching derivatives.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'position-sizing-and-capital-preservation',
      chapterTitle: 'Position Sizing & Capital Preservation Math',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Calculate exact share quantity using Capital, Risk %, Entry, and Stop-Loss',
              'Understand the brutal asymmetry of drawdown recovery mathematics',
              'Separate total Position Value from actual Rupee Risk at stake',
              'Enforce portfolio heat caps and daily maximum loss circuit breakers',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Why Survival Comes Before Strategy',
            paragraphs: [
              'Most new traders spend 95% of their time searching for an entry indicator and 5% on sizing. Professional risk managers invert that ratio: even a good setup blows up an account if sized recklessly.',
              'The foundational survival rule is the 1%–2% Risk Rule: never risk more than 1% (or at most 2%) of your total trading capital on any single trade idea. With 1% risk per trade, even 10 consecutive losses still leave ~90% of your capital intact.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'drawdown-recovery',
            caption: 'Figure 1.1 — Asymmetric Drawdown Recovery Math (Why Large Losses Are So Hard to Undo)',
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'The Universal Position Sizing Formula',
            body: [
              'Rupee Risk Budget = Total Trading Capital × Risk % (e.g., ₹2,00,000 × 1% = ₹2,000)',
              'Risk per Share = |Entry Price − Stop-Loss Price|',
              'Exact Share Quantity = floor(Rupee Risk Budget ÷ Risk per Share)',
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Sizing Two Different Trades',
            body: [
              'Account Capital: ₹2,00,000. Max Risk per trade (1%) = ₹2,000.',
              'Trade A: Entry ₹500, Stop-Loss ₹480 → Risk/share = ₹20 → Buy 100 shares (Position = ₹50,000; Risk = ₹2,000).',
              'Trade B: Entry ₹500, Stop-Loss ₹450 → Risk/share = ₹50 → Buy only 40 shares (Position = ₹20,000; Risk = ₹2,000). Notice both trades carry the EXACT same ₹2,000 risk!',
            ],
          },
          {
            kind: 'section',
            number: '1.2',
            heading: 'Portfolio Heat & Correlation Risk',
            paragraphs: [
              'Holding five simultaneous long positions across five IT stocks is NOT five independent 1% bets—if the Nifty IT index drops 4% on US macro news, all five stop-losses hit together for a 5% loss!',
              'Cap total Open Portfolio Heat (sum of all open stop-loss risks) at 4%–6% of capital, and avoid stacking correlated stocks from the same sector.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Hard Daily & Weekly Loss Limits',
            paragraphs: [
              'For active intraday learners, set a non-negotiable Daily Loss Limit (e.g., 2% of capital or 2 consecutive stop-outs). When hit, close the terminal for the day—protecting yourself from emotional spirals.',
            ],
          },
          {
            kind: 'check',
            question: 'If a trading account suffers a 50% drawdown (dropping from ₹1,00,000 to ₹50,000), what percentage gain is required just to get back to breakeven?',
            options: ['50%', '75%', '100%', '200%'],
            correctIndex: 2,
            explanation:
              'Recovering ₹50,000 back to ₹1,00,000 requires earning ₹50,000 on a ₹50,000 base—a +100% return. That asymmetry makes capital preservation paramount.',
          },
          {
            kind: 'practice',
            title: 'Verify Your Position Sizing & Net Risk',
            description: 'Double-check exact rupee P&L and breakeven after charges before entering trades.',
            href: '/tools/stock-profit-calculator',
            ctaLabel: 'Open Profit Calculator',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'risk-reward-ratio-and-expectancy',
      chapterTitle: 'Risk-Reward Ratio, Win Rate & Expectancy',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Calculate Risk-Reward (R:R) ratio and minimum breakeven win rate',
              'Compute Mathematical Expectancy across a series of trades',
              'Measure every trade in standardized R-Multiples instead of raw rupees',
              'Understand why high win rate alone does NOT guarantee profitability',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'The Two-Variable Profit Equation',
            paragraphs: [
              'New traders obsess over Win Rate ("I want to be right 80% of the time"). In reality, profitability depends on the interaction of TWO numbers: how often you win (Win Rate) and how much you make when right versus lose when wrong (Risk-Reward Ratio).',
              'A trader winning 80% of trades who makes ₹500 on winners and loses ₹3,000 on losers loses money over time. A trader winning only 45% of trades who earns 2.5× their risk compounds steadily.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'risk-reward-expectancy',
            caption: 'Figure 2.1 — Breakeven Win Rate Curve Across Risk-Reward Ratios (1:1 to 1:3)',
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Minimum Win Rate Needed to Break Even (Before Charges)',
            headers: ['Risk : Reward', 'Formula: 1 ÷ (1 + R)', 'Breakeven Win Rate', 'Target Edge Win Rate'],
            rows: [
              ['1 : 1', '1 ÷ 2', '50.0%', '58%+' ],
              ['1 : 1.5', '1 ÷ 2.5', '40.0%', '48%+' ],
              ['1 : 2', '1 ÷ 3', '33.3%', '42%+' ],
              ['1 : 3', '1 ÷ 4', '25.0%', '33%+' ],
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'formula',
            title: 'System Expectancy & R-Multiples',
            body: [
              '1R = Your initial defined rupee risk on a trade (e.g., ₹2,000). A ₹4,000 gain is +2R; a stop-out is −1R.',
              'Expectancy (in R) = (Win% × Average Win in R) − (Loss% × Average Loss in R)',
              'Example: 45% Win Rate × (+2.2R) − 55% Loss Rate × (1.0R) = +0.99R − 0.55R = +0.44R per trade!',
            ],
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'Why Cutting Winners Early Destroys Edge',
            paragraphs: [
              'In the example above, suppose anxiety makes you book profits early at +1.1R instead of letting trades reach +2.2R, while still taking full −1R losses. Your expectancy flips instantly from +0.44R (strong edge) to −0.055R (losing system)—even with the exact same entries!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Think in Blocks of 20 to 50 Trades',
            paragraphs: [
              'A weighted coin that lands Heads 55% of the time can easily land Tails 5 times in a row. Stop judging your skill by today’s single outcome; evaluate expectancy across rolling blocks of 30+ disciplined paper trades.',
            ],
          },
          {
            kind: 'check',
            question: 'A swing trader maintains an average Risk-Reward of 1:2 (+2R wins, −1R losses) and wins 40% of trades. What is their Expectancy per trade (before charges)?',
            options: ['−0.20R (losing)', '0.00R (breakeven)', '+0.20R (profitable positive edge)', '+1.20R'],
            correctIndex: 2,
            explanation:
              'Expectancy = (0.40 × 2R) − (0.60 × 1R) = 0.80R − 0.60R = +0.20R per trade. Over 50 trades, that equals +10R net profit.',
          },
          {
            kind: 'practice',
            title: 'Measure Your Own Expectancy Risk-Free',
            description: 'Log 30 simulated NSE trades on Tradedia to calculate your real Win Rate and average R-multiple.',
            href: '/paper-trading-india',
            ctaLabel: 'Start Paper Trading',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'stop-loss-strategies-and-trailing-rules',
      chapterTitle: 'Logical Stop-Loss Placement & Trailing Rules',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Anchor stop-losses to objective price invalidation instead of arbitrary percentages',
              'Use ATR volatility buffers to avoid routine noise stop-outs',
              'Apply structured profit-trailing methods (swing lows, moving averages, partial booking)',
              'Recognize overnight gap risk and why "mental stops" fail under stress',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Structural Invalidation vs Random Percentages',
            paragraphs: [
              'The market does not know or care that you prefer a "2% stop-loss." A logical stop-loss sits at the exact price level where your original trade thesis is proven WRONG—such as below the Higher Low of an uptrend, beneath a breakout consolidation base, or below the signal candle’s support zone.',
              'If that structural stop is 6% away, do NOT tighten the stop arbitrarily into noise—instead, REDUCE your share quantity using Chapter 1’s formula so your rupee risk stays at 1%.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 3.1 — Comparing Three Proven Stop-Loss & Trailing Techniques',
            headers: ['Method', 'How It Works', 'Best Suited For'],
            rows: [
              ['Structure / Swing-Low Stop', 'Place below prior swing low + small buffer', 'Breakouts, pullbacks, price-action swings'],
              ['ATR Volatility Stop', 'Entry − (1.5× to 2.0× Daily ATR)', 'Trend-following on stocks with varying volatility'],
              ['Moving Average Trail (20 EMA)', 'Exit on daily close below rising 20 EMA', 'Capturing multi-week Stage 2 momentum runners'],
            ],
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'Why "Mental Stop-Losses" Fail',
            paragraphs: [
              'A mental stop ("I’ll exit manually if it falls below ₹480") almost always fails during a sudden 3% red candle: hesitation turns ₹480 into ₹472, then "let me wait for a small bounce," turning a planned −1R trade into a devastating −4R bag-hold.',
              'Place actual system Stop-Loss orders immediately after entry (or pre-commit to hard end-of-day closing rules on delivery swings).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Locking Gains Without Choking Winners',
            paragraphs: [
              'Moving your stop to breakeven the second a stock moves +0.5% almost guarantees getting scratched out before the real move starts. Wait until price reaches at least +1R (or forms a fresh Higher Low) before raising your stop to breakeven.',
              'A balanced exit hybrid: book 50% of shares at a crisp +2R target to lock realized profit and calm nerves, then trail the remaining 50% below swing lows or the 20 EMA to capture big trends.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'Respect Overnight & Earnings Gap Risk',
            body: [
              'Stop-loss orders cannot prevent overnight gaps when quarterly results, RBI surprises, or global shocks hit after 3:30 PM. Avoid carrying oversized short-term swing trades right into quarterly earnings announcements.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Never Widen a Stop-Loss After Entry',
            paragraphs: [
              'One golden rule separates disciplined traders from blown accounts: you may trail a stop-loss in the direction of profit, or close a trade early—NEVER push a stop-loss further away to avoid taking a planned loss.',
            ],
          },
          {
            kind: 'check',
            question: 'Your chart shows clear structural invalidation is 5% below entry, which feels wider than usual. What is the professionally correct adjustment?',
            options: [
              'Move the stop-loss to 1% away inside normal noise',
              'Remove the stop-loss completely and hope',
              'Keep the stop at structural invalidation (5%) and reduce share quantity so rupee risk stays at 1%',
              'Double your leverage to recover faster',
            ],
            correctIndex: 2,
            explanation:
              'Structure dictates stop-loss distance; position size adjusts quantity so rupee risk remains strictly constant.',
          },
          {
            kind: 'practice',
            title: 'Practice Entering SL & Trailing Orders',
            description: 'Use Tradedia’s simulated order panel to set stop-loss triggers cleanly on every virtual trade.',
            href: '/trade',
            ctaLabel: 'Open Trading Desk',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'trading-psychology-and-cognitive-biases',
      chapterTitle: 'Trading Psychology & Cognitive Biases',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Identify the five cognitive biases that cost retail traders the most money',
              'Understand why human survival instincts clash with probabilistic markets',
              'Install mechanical circuit breakers against FOMO and revenge trading',
              'Shift identity from short-term P&L mood swings to process excellence',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Wired Wrong for the Stock Market',
            paragraphs: [
              'The human brain evolved for physical survival—avoiding pain immediately and chasing scarce rewards quickly. In financial markets, those exact instincts backfire: they make us sell small winners prematurely (to feel instant pleasure) and cling to large losers (to avoid locking in painful regret).',
              'Behavioral economists Daniel Kahneman and Amos Tversky proved via Prospect Theory that the psychological pain of losing ₹10,000 hurts roughly twice as intensely as the joy of winning ₹10,000.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 4.1 — Five Classic Trading Biases & Practical Antidotes',
            headers: ['Cognitive Bias', 'How It Shows Up', 'Concrete Antidote'],
            rows: [
              ['FOMO (Fear of Missing Out)', 'Chasing stocks already up 8% far from support', 'Pre-define buy zones; never chase >1 ATR above trigger'],
              ['Disposition Effect', 'Cutting winners at +1R, holding losers to −4R', 'Pre-set OCO targets/stops; journal R-multiples'],
              ['Revenge Trading', 'Doubling size right after a stop-out to "win it back"', 'Mandatory 30-min cooldown & hard 2R daily loss lock'],
              ['Confirmation Bias', 'Searching YouTube/X only for bullish views on your stock', 'Write the bear case BEFORE buying'],
              ['Recency / Overconfidence', 'Tripling risk after 4 lucky wins in a bull rally', 'Keep fixed 1% risk rule across wins and losses alike'],
            ],
          },
          {
            kind: 'section',
            number: '4.2',
            heading: 'Breaking the Tilt & Revenge Loop',
            paragraphs: [
              'Revenge trading rarely stems from lack of chart knowledge—it is an acute stress response triggered by bruised ego after an unexpected stop-out. Willpower alone evaporates mid-session.',
              'Build environment-level friction: step physically away from your screen for 15 minutes after any loss, hide live fluctuating rupee P&L (watch chart structure instead), and never place unplanned "boredom trades" between 11:30 AM and 1:30 PM lull hours.',
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'tip',
            title: 'The "Good Loss" vs "Bad Win" Mindset',
            body: [
              'A Good Loss follows your written rules, respects 1% risk, and exits cleanly at the stop—celebrate that discipline!',
              'A Bad Win breaks your rules (e.g., removing a stop-loss and getting lucky on a bounce)—it is dangerous because it secretly trains habits that eventually blow up your capital.',
            ],
          },
          {
            kind: 'section',
            number: '4.3',
            heading: 'Paper Trading vs Real Money Emotional Gap',
            paragraphs: [
              'Virtual paper trading is the best arena to build mechanical muscle memory, order accuracy, and strategy statistics. When you eventually transition to real capital, start with tiny live positions (even 1–5 shares) for the first 3 months so your nervous system adapts calmly to real-money emotions.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Process Score Over Daily P&L',
            paragraphs: [
              'You cannot control whether tomorrow’s market gaps up or down. You have 100% control over whether you followed your checklist, sized properly, and honored your stop-loss. Grade every trading day out of 10 on Process Execution.',
            ],
          },
          {
            kind: 'check',
            question: 'Which behavioral bias describes the habit of booking tiny profits quickly out of fear while holding losing stocks indefinitely hoping they return to breakeven?',
            options: [
              'Survivorship Bias',
              'Disposition Effect (driven by Loss Aversion)',
              'Index Rebalancing Effect',
              'Liquidity Preference',
            ],
            correctIndex: 1,
            explanation:
              'The Disposition Effect causes investors to realize gains too quickly and refuse to realize losses—directly inverting positive expectancy.',
          },
          {
            kind: 'practice',
            title: 'Bridge Paper Trading to Real Discipline',
            description: 'Read our deep comparison of psychology, slippage, and execution between virtual and live markets.',
            href: '/blog/paper-trading-vs-real-trading',
            ctaLabel: 'Read Full Article',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'trading-plan-and-performance-journal',
      chapterTitle: 'Building a Trading Plan & Post-Trade Journal',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Assemble a clear, one-page written Trading Playbook',
              'Record the 8 high-leverage fields in every trade journal entry',
              'Track Profit Factor, Average Win/Loss R, and Rule-Compliance Score',
              'Run a focused 20-minute weekend review routine to compound skill',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Your One-Page Trading Playbook',
            paragraphs: [
              'If your trading rules live only inside your head, they will mutate under pressure. A crisp 1-page Trading Playbook written during calm weekend hours defines six non-negotiables:',
            ],
            bullets: [
              '1. Market & Universe: e.g., Liquid Nifty 200 / Nifty 500 stocks only.',
              '2. Timeframe & Style: e.g., Daily Swing or 15-min Intraday.',
              '3. Allowed Setups: Maximum 1–2 clearly defined setups (e.g., Breakout Retest or 20 EMA Pullback).',
              '4. Risk Rules: 1% max risk/trade, 5% max open heat, 2R daily stop.',
              '5. Exit & Trailing Protocol: Exact invalidation and profit-booking rules.',
              '6. Daily Routine: Pre-market watchlist prep, execution window, post-market logging.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 5.1 — The 8 Essential Columns of an Effective Trade Journal',
            headers: ['Field', 'What to Record & Why'],
            rows: [
              ['1. Date & Symbol', 'NSE ticker, CNC/MIS mode, sector'],
              ['2. Setup Tag', 'Exact playbook name (e.g., "Base Breakout", "Pullback")'],
              ['3. Planned Entry / SL / Target', 'Numbers written BEFORE entering'],
              ['4. Actual Fill & Exit', 'Reveals slippage and premature exits'],
              ['5. Outcome in ₹ and R', 'Standardized R-multiple (+2.1R, −1.0R)'],
              ['6. Rule Compliance (Y/N)', 'Did you follow every playbook rule?'],
              ['7. Emotional State Tag', 'Calm, Rushed, FOMO, Tired, Revenge'],
              ['8. One-Line Lesson', 'Single specific improvement for next time'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Four Metrics That Reveal Your Real Edge',
            paragraphs: [
              'After 30 logged trades, tag and aggregate four core numbers instead of staring at total rupees:',
            ],
            bullets: [
              'Win Rate (%): Percentage of trades closed in profit.',
              'Profit Factor: Gross Profits ÷ Gross Losses (> 1.5 indicates solid edge).',
              'Average R-Multiple (Expectancy): Net total R ÷ Total trades.',
              'Mistake Cost (₹ / R): Total money lost specifically on Rule-Violation trades—often eliminating rule breaks alone turns a breakeven trader profitable!',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'What a 30-Trade Audit Usually Uncovers',
            body: [
              'A learner reviewing 30 journaled paper trades discovers: 22 rule-compliant trades made +11.5R, while just 8 impulsive FOMO trades lost −9.2R.',
              'They did NOT need a new indicator—they only needed to stop taking unplanned mid-day entries!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'The 20-Minute Sunday Review Ritual',
            paragraphs: [
              'Every Sunday evening: (1) Review your 3 best and 3 worst trades from the past week, (2) Check Nifty 50 and sectoral trend health, (3) Build a focused watchlist of 5–10 clean setups for the upcoming week with exact alert prices.',
            ],
          },
          {
            kind: 'check',
            question: 'What does a Profit Factor of 2.0 mean in a trading performance journal?',
            options: [
              'The trader wins 100% of trades',
              'Gross winning rupees are twice as large as gross losing rupees',
              'The trader uses 2× intraday margin',
              'Brokerage fees equal 2% of capital',
            ],
            correctIndex: 1,
            explanation:
              'Profit Factor = Gross Profits ÷ Gross Losses. A ratio above 1.5–2.0 over a large sample signals strong risk-adjusted consistency.',
          },
          {
            kind: 'practice',
            title: 'Audit Your Paper Trade History',
            description: 'Review your virtual order book, executed fills, and portfolio P&L on Tradedia.',
            href: '/trade',
            ctaLabel: 'Open Trading Desk',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'futures-and-options-fundamentals',
      chapterTitle: 'Futures & Options Basics & Leverage Risks',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Understand what Derivatives (Futures & Options) are and how they derive value',
              'Explain Futures lot sizes, leverage, and daily Mark-to-Market (MTM) settlement',
              'Distinguish Call vs Put options, Intrinsic Value, and Time Decay (Theta)',
              'Appreciate SEBI’s empirical warnings on retail F&O trading losses',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'What Are Derivatives? Hedging First, Speculation Second',
            paragraphs: [
              'A Derivative is a financial contract whose price is derived from an underlying asset—such as Nifty 50, Bank Nifty, or an eligible NSE stock. Originally invented for hedging (locking in a future price to reduce risk), derivatives carry fixed Expiry Dates and standardized Lot Sizes.',
              'A Futures contract obligates BOTH buyer and seller to honor the agreed price at expiry. Because futures require only ~15%–25% margin upfront, daily profits and losses are settled in cash every evening via Mark-to-Market (MTM).',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'options-payoff',
            caption: 'Figure 6.1 — Conceptual Expiry Payoff: Long Call Option vs Long Put Option',
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Core Options Terminology (Buyer vs Seller)',
            headers: ['Contract Type', 'Option Buyer (Pays Premium)', 'Option Seller / Writer (Receives Premium)'],
            rows: [
              ['Call Option (CE)', 'Right to BUY at Strike Price (Bullish)', 'Obligation to SELL; profit capped at premium'],
              ['Put Option (PE)', 'Right to SELL at Strike Price (Bearish / Hedge)', 'Obligation to BUY; heavy margin required'],
              ['Max Risk', 'Limited to Premium paid (still can lose 100%!)', 'Potentially very large if unhedged'],
              ['Time Decay (Theta)', 'Works AGAINST the buyer every day', 'Works IN FAVOR of the seller'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.2',
            heading: 'Option Premium = Intrinsic Value + Time Value',
            paragraphs: [
              'Every option’s market price (Premium) has two parts: Intrinsic Value (immediate exercise profit if expired right now—zero for Out-of-the-Money options) plus Time Value (driven by days left to expiry and Implied Volatility).',
              'As expiry approaches, Time Value shrinks faster and faster (Theta decay). That is why an option buyer can be RIGHT about direction—yet STILL lose money if the stock moves too slowly or volatility drops after an event!',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'SEBI Empirical Reality Check on Retail F&O',
            body: [
              'SEBI’s official multi-year studies found that over 9 out of 10 individual retail traders in India’s Equity F&O segment incurred net losses, with transaction costs compounding losses further.',
              'Never treat weekly options as lottery tickets. Master spot equity investing, technical structure, and strict risk management before ever considering hedged derivatives.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'The Right Progression for Indian Learners',
            paragraphs: [
              'Build your skills in sequence: (1) Understand markets & charges (Series I), (2) Read charts & volume objectively (Series II), (3) Verify financial quality & valuation (Series III), (4) Master position sizing, journaling, and emotional discipline on spot equities (Series IV).',
            ],
          },
          {
            kind: 'check',
            question: 'Why can an Out-of-the-Money (OTM) Call Option buyer lose money even if the underlying stock stays flat or rises slightly before expiry?',
            options: [
              'NSE deletes Call options every Friday morning',
              'Time Value erodes steadily toward zero at expiry (Theta decay), reducing the option premium',
              'Option buyers must pay company dividends',
              'SEBI fixes all option prices at ₹100',
            ],
            correctIndex: 1,
            explanation:
              'OTM options consist 100% of Time Value. Unless the underlying moves swiftly beyond Strike + Premium paid, Theta decay erodes the premium to ₹0 at expiry.',
          },
          {
            kind: 'practice',
            title: 'Review SEBI Risk Disclosures & Keep Practicing',
            description: 'Stay grounded in regulatory awareness and build consistent spot-equity discipline first.',
            href: '/disclaimer',
            ctaLabel: 'Read SEBI Risk Notice',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Risk Management, Psychology & F&O Basics',
      formulaTitle: 'Series IV — Survival & Expectancy Reference',
      formulaRows: [
        ['Share Quantity', 'floor((Total Capital × Risk %) ÷ |Entry − Stop-Loss|)'],
        ['Drawdown Recovery %', '(Drawdown % ÷ (1 − Drawdown %)) × 100'],
        ['Breakeven Win Rate', '1 ÷ (1 + Reward-to-Risk Ratio)'],
        ['System Expectancy (R)', '(Win% × Avg Win R) − (Loss% × Avg Loss R)'],
        ['Profit Factor', 'Total Gross Profits ÷ Total Gross Losses'],
        ['Option Premium', 'Intrinsic Value + Time Value (erodes via Theta)'],
      ],
      nextBookTitle: 'Series V: Chart & Candlestick Patterns Playbook',
      nextBookHref: '/study/chart-and-candlestick-patterns',
      nextBookNote:
        'You have completed all four Core Foundations workbooks (Series I–IV)! Continue into Track 02 with Series V: Chart & Candlestick Patterns Playbook, or jump straight to the trending 90-Day Paper Trading to Live Markets Blueprint.',
    }),
  ],
  glossary: [
    { term: 'Position Sizing', definition: 'Choosing exact share count so stop-loss hits never exceed a fixed % of capital.' },
    { term: 'R-Multiple', definition: 'Trade outcome expressed as a multiple of initial planned rupee risk (1R).' },
    { term: 'Expectancy', definition: 'Average expected gain or loss per trade over a large series of trades.' },
    { term: 'Disposition Effect', definition: 'Tendency to sell winning positions too early while holding onto losing trades.' },
    { term: 'Mark-to-Market (MTM)', definition: 'Daily cash settlement of unrealized gains and losses on open Futures contracts.' },
    { term: 'Theta Decay', definition: 'Progressive erosion of an option’s time value as its expiration date approaches.' },
  ],
};
