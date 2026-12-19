/**
 * Static educational dataset for Series VIII: Paper Trading to Live Markets: 90-Day Blueprint (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const PAPER_TRADING_BLUEPRINT_BOOK: StudyBookDocument = {
  slug: 'paper-trading-to-live-markets-blueprint',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series VIII',
      bookTitle: 'Paper Trading to Live Markets: 90-Day Blueprint',
      subtitle: 'A Structured Roadmap from Virtual Practice to Disciplined Execution',
      whoIsItFor:
        'Paper traders who want a concrete, milestone-driven 90-day plan instead of clicking random virtual trades—knowing honestly when they are ready (and not ready) to start small.',
      studyTips: [
        'Treat this workbook as a 90-day operating manual: read Chapters 1–2 before Day 1, Chapter 3 before Day 31, and Chapters 4–6 before Day 61.',
        'Anchor your virtual position sizing to the realistic rupee capital you would actually deploy later—not the largest virtual balance available.',
        'Use the 7-Point Readiness Scorecard (Chapter 4) and Micro-Sizing Ladder (Chapter 6) strictly as pass/fail gates—never rush live execution.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'why-most-learners-misuse-paper-trading',
      chapterTitle: 'Why Most Learners Misuse Paper Trading',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Spot the five most common paper-trading bad habits early',
              'Match simulated position size to your realistic future capital tier',
              'Understand why resetting a wallet to erase red trades destroys feedback',
              'Commit to a written 90-day learning contract with measurable rules',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Flight Simulator vs Video Game Mentality',
            paragraphs: [
              'Commercial pilots log hundreds of hours in a flight simulator before touching a real cockpit—not because simulators are identical to turbulence at 35,000 feet, but because checklists, instrument scanning, and emergency habits must become automatic before real lives are at stake.',
              'Yet most retail learners treat stock market simulators like an arcade game. They deploy unrealistically huge virtual bets on random buzzing stocks, hold losers indefinitely hoping they rebound, and hit "Reset Wallet" whenever their ledger turns red. That style of practice builds toxic habits that fail immediately in live NSE markets.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'ninety-day-roadmap',
            caption: 'Figure 1.1 — The Structured 30–60–90 Day Transition Roadmap from Virtual Practice to Micro-Live',
          },
          {
            kind: 'section',
            number: '1.2',
            heading: 'The Five Fatal Paper-Trading Mistakes (& Their Fixes)',
            paragraphs: [
              'Before placing your first virtual trade on Day 1, audit yourself honestly against these five traps that turn months of paper trading into wasted effort.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Five Common Paper-Trading Traps vs Professional Simulator Discipline',
            headers: ['Common Trap', 'Why It Hurts You Live', '90-Day Blueprint Fix'],
            rows: [
              ['Oversized ₹50L Bets', 'Creates dopamine addiction to huge ₹ flashes', 'Size every order to realistic future capital (e.g., ₹1,00,000 rules)'],
              ['Wallet-Reset Hiding', 'Erases drawdown truth and hides bad habits', 'Zero resets allowed during the 90-day audit block'],
              ['Skipping Stop-Losses', 'Holding −15% virtual bags until recovery', 'Define & honor exact stop-loss before clicking Buy'],
              ['Random Ticker Clicking', 'Zero repeatability across setups or regimes', 'Commit to one liquid watchlist and one written setup'],
              ['Ignoring Charges', 'Scalps look green gross but lose money net', 'Track realistic brokerage, STT, stamp duty, GST & DP fees'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Matching Virtual Capital to Realistic Future Sizing',
            paragraphs: [
              'Tradedia offers tiered virtual capital pools—₹1,00,000 on Free, ₹10,00,000 on Beginner, and ₹50,00,000 on Advanced—so learners at different wealth stages can model portfolio allocations accurately. However, having access to a larger virtual pool does not mean you should trade oversized lots if you plan to start live with ₹50,000–₹1,00,000.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Realistic Sizing vs Fantasy Clicking',
            body: [
              'Suppose a student plans to start live investing/trading later with ₹1,00,000 of personal savings, yet tests ₹10,00,000 single-stock clicks inside a ₹50,00,000 Advanced virtual pool. A routine 2% bounce flashes +₹20,000 on screen—making real-world micro-gains of +₹300 later feel boring and tempting excessive leverage.',
              'Fix: Anchor your 90-day Blueprint strictly to a ₹1,00,000 working-capital rulebook (max 1% risk = ₹1,000 per trade; max 20% single-stock allocation = ₹20,000) so every rupee figure mirrors real life.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Your Written 90-Day Learning Contract',
            paragraphs: [
              'Why 90 calendar days? Ninety calendar days equals roughly 60 NSE trading sessions—long enough to experience a strong rally, a dull sideways fortnight, and at least one sharp pullback, while giving you time to log 30+ clean trades instead of overreacting to one lucky week.',
            ],
            bullets: [
              '1. I will trade unleveraged Delivery (CNC) exclusively during Days 1–60 unless explicitly auditing MIS mechanics later.',
              '2. I will never reset my virtual wallet to hide a losing streak.',
              '3. I will judge my readiness solely by my Day-90 Scorecard—not by excitement or social-media noise.',
            ],
          },
          {
            kind: 'check',
            question: 'Why does hitting "Reset Wallet" after a simulated −12% losing streak sabotage a learner’s preparation for live markets?',
            options: [
              'It permanently locks your NSE Demat account',
              'It destroys honest drawdown feedback and trains you to hide mistakes instead of fixing rule breaches',
              'Virtual resets incur real SEBI statutory penalties',
              'It lowers the liquidity of Nifty 500 stocks',
            ],
            correctIndex: 1,
            explanation:
              'In live markets, you cannot click Reset to restore lost savings. Keeping your full simulated equity curve intact forces you to diagnose why the drawdown occurred and practice recovering calmly.',
          },
          {
            kind: 'practice',
            title: 'Launch Day 1 Inside a Structured Virtual Desk',
            description: 'Configure your realistic virtual working capital and begin your 90-day log on Tradedia.',
            href: '/paper-trading-india',
            ctaLabel: 'Start Structured Paper Trading',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'days-1-to-30-mechanics-and-habits',
      chapterTitle: 'Days 1–30: Order Mechanics, Costs & Habits',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Execute Market, Limit, and AMO Delivery (CNC) orders without entry errors',
              'Verify simulated brokerage, STT, stamp duty, and GST on every closed trade',
              'Eliminate fat-finger quantity errors and accidental MIS vs CNC toggles',
              'Complete a 10-minute end-of-day journal entry for 20 straight sessions',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Phase 1 Mission: Zero Operational Errors (Not Virtual Profits)',
            paragraphs: [
              'In Days 1–30, your profit-and-loss column is intentionally secondary. Your real goal is mechanical precision: placing the right order type, picking the right product tag (CNC vs MIS), calculating exact share quantity before clicking Buy, and recording every closed trade after market hours.',
              'Surprising numbers of live retail losses come from plain operational blunders—accidentally buying 10× too many shares, leaving a CNC swing order tagged as MIS so it squares off at 3:15 PM, or firing a Market order into an illiquid spread at 9:15 AM.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.2',
            heading: 'Concrete Days 1–30 Weekly Milestone Plan',
            paragraphs: [
              'Follow this week-by-week syllabus across your first ~20 NSE trading sessions so every basic platform habit locks into muscle memory before Phase 2 begins.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Phase 1 (Days 1–30) Weekly Execution Milestones',
            headers: ['Week', 'Core Focus', 'Pass Deliverable'],
            rows: [
              ['Week 1 (Days 1–7)', 'Order Types & Product Tags', 'Place 5 tiny CNC Limit buys, 2 Market orders & 2 AMOs; verify exact fill prices'],
              ['Week 2 (Days 8–14)', 'Charges & Breakeven Audit', 'Manually reconcile simulated STT, stamp duty, exchange fees & GST on 5 closed trades'],
              ['Week 3 (Days 15–21)', 'Pre-Trade 5-Point Checklist', 'Zero fat-finger quantity errors & zero accidental CNC/MIS tag swaps all week'],
              ['Week 4 (Days 22–30)', 'Daily EOD Journal Habit', 'Complete a 10-minute post-market journal entry for 20 cumulative NSE sessions'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Catching Fat-Finger Risks & Auditing Real Indian Charges',
            paragraphs: [
              'Before confirming any order—virtual or live—read three fields aloud in order: Ticker, Product Tag (CNC vs MIS), and Total Rupee Value (Price × Quantity). That 3-second pause prevents catastrophic zero-key typos.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Order Check & Fee Audit on Cauvery Infotech Ltd.',
            body: [
              'Planned Trade: CNC Delivery Limit Buy of 20 shares of Cauvery Infotech Ltd. (fictional example) at ₹480.00 = ₹9,600.00. Notice how typing 200 instead of 20 jumps exposure to ₹96,000 (96% of a ₹1,00,000 account!), and leaving the tag on MIS would auto-exit at 3:15 PM.',
              'Six sessions later, you sell 20 shares via Limit Sell at ₹505.00 = ₹10,100.00 (Gross P&L = +₹500.00).',
              'Illustrative Delivery Cost Audit: ₹0 discount CNC brokerage + Delivery STT (0.1% on both legs ≈ ₹20.00) + NSE Txn (₹0.59) + SEBI (₹0.02) + Buy Stamp Duty (0.015% = ₹1.44) + 18% GST (₹0.11) + typical live CDSL DP sell charge (~₹15.93 incl. GST) ≈ ₹38.09 total. Net P&L = +₹461.91 (7.6% fee drag).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Building the 10-Minute End-of-Day Journal Routine',
            paragraphs: [
              'A spreadsheet or notebook takes 10 minutes after the 3:30 PM NSE close and becomes the single highest-return habit in your trading education. Without written records, memory edits out mistakes and exaggerates winners.',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Six Mandatory Columns for Your Phase 1 Journal',
            body: [
              'Log every trade with: (1) Date & Stock, (2) Product & Order Type (e.g., CNC Limit), (3) Planned Entry / Stop / Target, (4) Actual Fill & Total Charges, (5) Net P&L in ₹ and R-Multiple, and (6) One-Line Operational Grade (Clean vs Error).',
            ],
          },
          {
            kind: 'check',
            question: 'You intend to hold 25 shares of a liquid stock for 10 days on a ₹1,00,000 account, but accidentally select MIS instead of CNC on the order ticket. What operational consequence follows?',
            options: [
              'The shares automatically convert to tax-free LTCG',
              'The position is treated as intraday and faces auto square-off around 3:15–3:20 PM IST the same day',
              'You receive double dividend payout',
              'Nothing changes—MIS and CNC settle identically',
            ],
            correctIndex: 1,
            explanation:
              'MIS orders are strictly intraday and squared off by the broker before market close; overnight delivery swings require selecting CNC explicitly.',
          },
          {
            kind: 'practice',
            title: 'Walk Through Your First Structured Paper Order',
            description: 'Follow Tradedia’s step-by-step guide to placing clean Limit and CNC Delivery orders without mistakes.',
            href: '/help/first-paper-trade',
            ctaLabel: 'Read First Paper Trade Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'days-31-to-60-one-setup-thirty-samples',
      chapterTitle: 'Days 31–60: One Setup & 30-Sample Validation',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Write a 1-page specification for a single setup (trigger, filter, invalidation)',
              'Keep risk fixed at 0.5%–1% per trade across the full 30-trade block',
              'Tag every trade as A-grade (in-plan) or impulse (out-of-plan) in your log',
              'Resist tweaking rules mid-batch until at least 20–30 samples finish',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Stop Strategy-Hopping: Why One Setup Beats Five',
            paragraphs: [
              'Most learners spend an entire year losing slowly because they trade an EMA pullback on Monday, an intraday ORB on Wednesday, an earnings gap on Thursday, and a random social-media breakout on Friday. When losses appear, they have zero clue which rule actually failed.',
              'Phase 2 (Days 31–60) solves strategy-hopping permanently. You pick ONE clear, liquid setup—for example, daily CNC EMA-20 pullbacks inside golden uptrends or 20-day volume breakouts—and execute ONLY that setup for a full 30-trade sample.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'risk-reward-expectancy',
            caption: 'Figure 3.1 — Breakeven Win Rate vs Risk-Reward Ratio: Why Positive Expectancy Does Not Require 70% Win Rates',
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'Drafting Your 1-Page Setup Specification',
            paragraphs: [
              'If your setup rules cannot fit cleanly onto one sheet of paper, they are too vague to test objectively. Define every component before Day 31 begins.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — 1-Page Setup Specification Template (Illustrative CNC Swing Setup)',
            headers: ['Rule Block', 'Written Objective Standard'],
            rows: [
              ['1. Universe Filter', 'Liquid Nifty 500 equities; avg daily turnover ≥ ₹50 Cr; no earnings within 3 days'],
              ['2. Trend Filter', 'Daily Close > EMA 20 > EMA 50 > EMA 200 (uptrend alignment)'],
              ['3. Entry Trigger', 'Orderly low-volume dip near EMA 20 followed by bullish close; enter via Limit order'],
              ['4. Hard Invalidation', 'Structural stop below pullback swing low (never widened after entry)'],
              ['5. Position Sizing', 'Fixed 1% risk (1R = ₹1,000 on ₹1,00,000 working equity); max 20% notional/stock'],
              ['6. Exit & Time Stop', 'Scale or trail below EMA 20 / 2R zone; exit flat if stalled > 12 trading sessions'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Executing 30 Clean Samples & Tagging Discipline',
            paragraphs: [
              'As Figure 3.1 illustrates, a strategy with a 1:2 average reward-to-risk ratio only needs a 33.3% win rate to break even before fees. Judging a setup after 3 consecutive losses is statistically meaningless—even a healthy 45% win-rate system routinely prints 5 losses in a row by pure chance.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 30-Trade Validation Block on ₹1,00,000 Virtual Capital',
            body: [
              'Single Trade Sizing (Konkan Chemicals Ltd., fictional): Entry ₹320, Stop ₹304 → Risk/share = ₹16. Fixed 1R = ₹1,000 → Quantity = floor(₹1,000 ÷ ₹16) = 62 shares (₹19,840 notional, 19.8% of account).',
              'Full 30-Trade Illustrative Block (CNC, 1R = ₹1,000): Suppose 14 wins average +1.8R (+25.2R = +₹25,200) and 16 losses average −1.0R (−16.0R = −₹16,000). Despite winning only 46.7% of trades, Gross Result = +9.2R (+₹9,200), or +0.31R gross expectancy per trade.',
              'After ~₹2,100 in illustrative simulated CNC charges (~₹70 avg/round-trip across 30 trades), Net Result = +₹7,100 (+7.1R, or +0.24R net per trade; fee drag = 22.8%).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Tag Every Trade (A-Grade vs Impulse) & Freeze Rules Mid-Block',
            paragraphs: [
              'Add one extra tag column during Days 31–60: mark every trade either "A-Grade" (100% matched your 1-page spec) or "Impulse" (chased, skipped filter, moved stop, or bored click). When you filter out impulse trades at Day 60, many learners discover their rules were fine—their off-plan clicks caused 80% of their losses.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'Do Not Change Indicators After Trade #6',
            body: [
              'Tweaking your moving average period or stop rule after three losses resets your sample count to zero. Freeze your 1-page spec for the entire 20–30 trade batch, review the full dataset objectively afterward, and only then refine one variable at a time.',
            ],
          },
          {
            kind: 'check',
            question: 'Over 30 disciplined virtual trades risking ₹1,000 (1R) each, a setup produces 12 wins averaging +2.0R and 18 losses averaging −1.0R. What is its gross expectancy per trade (before fees)?',
            options: [
              '−0.20R (negative because win rate is 40%)',
              '+0.00R (exact breakeven)',
              '+0.20R (+₹200 gross average per trade)',
              '+1.00R (+₹1,000 gross average per trade)',
            ],
            correctIndex: 2,
            explanation:
              'Total Gross R = (12 × +2.0R) + (18 × −1.0R) = +24R − 18R = +6R. Divided across 30 trades, +6R ÷ 30 = +0.20R (+₹200 gross per trade), proving a 40% win rate can still hold positive expectancy with 1:2 payoff.',
          },
          {
            kind: 'practice',
            title: 'Deepen Your Structured Virtual Practice Routine',
            description: 'Review end-to-end paper trading workflows and journaling practices tailored for Indian NSE learners.',
            href: '/blog/complete-guide-to-paper-trading-in-india',
            ctaLabel: 'Read Complete Paper Trading Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'days-61-to-90-consistency-and-readiness',
      chapterTitle: 'Days 61–90: Stress-Testing & Readiness Gates',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Audit five metrics: rule adherence %, win rate, avg R, max drawdown, fee drag',
              'Score at least 85%+ rule adherence across 20 consecutive virtual trades',
              'Confirm zero emotional wallet resets during a simulated losing streak',
              'Know exactly how to repeat Phase 2 calmly if a gate fails',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Replace "I Feel Ready" with Objective Pass/Fail Gates',
            paragraphs: [
              'Confidence in financial markets is notoriously unreliable: three lucky green trades make beginners feel invincible, while three normal stop-outs make disciplined learners doubt a solid process.',
              'Days 61–90 strip emotion out of the go-live decision. You keep executing your single setup calmly through changing market moods, and on Day 90 you grade your entire ledger against a strict 7-Point Readiness Scorecard.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'The 7-Point Paper-to-Live Readiness Scorecard',
            paragraphs: [
              'To unlock Stage 1 Micro-Live (Chapter 6), you must pass all seven gates below—not five out of seven. Passing every gate proves process stability, not guaranteed live profits.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — The Official 90-Day Paper-to-Live Readiness Scorecard (Pass / Fail)',
            headers: ['#', 'Readiness Metric', 'Pass Gate', 'Why This Gate Exists'],
            rows: [
              ['1', 'Sample Size & Duration', '≥ 30 logged trades across ≥ 60 NSE sessions', 'Prevents mistaking a lucky 1-week streak for skill'],
              ['2', 'Rule Adherence Score', '≥ 85% A-grade over last 20 consecutive trades', 'Proves you execute your written plan under boredom & stress'],
              ['3', 'Wallet Integrity', 'Zero virtual wallet resets during 90 days', 'Confirms you face drawdowns honestly instead of hiding them'],
              ['4', 'Max Peak-to-Trough DD', '≤ 8% – 10% maximum virtual drawdown', 'Verifies position sizing & stop-loss discipline hold in slumps'],
              ['5', 'Net Post-Fee Expectancy', 'Positive net R after realistic Indian charges', 'Confirms your edge survives brokerage, STT, stamp & DP fees'],
              ['6', 'Fee Drag Ratio', 'Total Fees ≤ 25% of Gross Profits', 'Catches hidden overtrading & tiny scalp friction'],
              ['7', 'Emotional Control', 'Zero revenge-trade days in final 30 days', 'Ensures loss-limit locks hold without impulsive overrides'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Auditing Rule Adherence, Expectancy & Fee Drag in ₹',
            paragraphs: [
              'Many virtual traders glance only at their top-line green percentage and miss silent leaks like excessive turnover fees or erratic sizing. Compute these four audit formulas directly from your Day-90 spreadsheet.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Day-90 Scorecard Audit Formulas',
            body: [
              'Rule Adherence (%) = (A-Grade In-Plan Trades ÷ Total Trades in Window) × 100',
              'Net Expectancy (R) = (Total Net P&L in ₹ ÷ 1R Risk in ₹) ÷ Total Trades',
              'Fee Drag (%) = (Total Brokerage & Statutory Charges ÷ Gross Profit) × 100',
              'Max Drawdown (%) = [(Equity Peak − Subsequent Lowest Trough) ÷ Equity Peak] × 100',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Day-90 Audit — Learner A (Pass) vs Learner B (Fail)',
            body: [
              'Learner A logs 34 CNC trades over 64 sessions: 18 of last 20 are A-grade (90% adherence), 0 resets, Max DD −5.4%, Gross Profit +₹9,200, Simulated Charges ₹1,950 (Fee Drag 21.2%), Net +₹7,250, 0 revenge days → 7/7 PASS.',
              'Learner B logs 68 rapid scalps over 60 sessions: 13 of last 20 are A-grade (65% — FAIL), 1 wallet reset after a −11% slump (FAIL), Gross Profit +₹6,000, Simulated Charges ₹4,800 (Fee Drag 80.0% — FAIL!), Net +₹1,200. Learner B would likely bleed real cash live due to overtrading and slippage.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'How to Respond Calmly When a Gate Fails',
            paragraphs: [
              'Failing a scorecard gate on Day 90 is NOT failure—it is the simulator saving you real rupees! Identify the exact failed row (for instance, 70% Rule Adherence or 45% Fee Drag), fix that single leak, and run one focused 30-day Phase 2 repeat block before re-auditing.',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Diagnose by Single Root Cause',
            body: [
              'Failed Rule Adherence? Cut screen time and switch to calm EOD CNC orders. Failed Fee Drag? Increase average holding horizon or raise minimum R:R filter. Failed Max DD? Cut per-trade risk from 1% down to 0.5%.',
            ],
          },
          {
            kind: 'check',
            question: 'Over Days 1–90, a paper trader earns +₹8,000 in gross profit across 80 short trades, while total simulated brokerage and statutory fees equal ₹3,600. What is their Fee Drag Ratio, and does it pass Gate #6 (≤ 25%)?',
            options: [
              '22.2% — Pass',
              '45.0% — Fail (nearly half of gross profit went to transaction friction)',
              '12.5% — Pass',
              '80.0% — Fail',
            ],
            correctIndex: 1,
            explanation:
              'Fee Drag = (₹3,600 ÷ ₹8,000) × 100 = 45.0%, well above the 25% pass gate. This signals overtrading small targets that could easily turn net-negative once live slippage is added.',
          },
          {
            kind: 'practice',
            title: 'Audit Your Net Return & Fee Drag Precisely',
            description: 'Model exact Indian brokerage, STT, stamp duty, GST, and DP fees on your trade batch using Tradedia’s calculator.',
            href: '/tools/stock-profit-calculator',
            ctaLabel: 'Audit Net Return & Fee Drag',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'paper-vs-real-psychology-and-slippage',
      chapterTitle: 'Paper vs Real: Emotions, Slippage & Contract Notes',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Understand why losing real ₹500 hurts more than losing virtual ₹50,000',
              'Account for real slippage, partial fills, and fast-moving Limit rejections',
              'Verify NSE/BSE contract notes, DP charges on delivery sells, and T+1 credits',
              'Keep an "emotion temperature" column (1–5) beside your first live trades',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Why Real ₹500 Hurts More Than Virtual ₹50,000',
            paragraphs: [
              'Even after passing all seven Day-90 scorecard gates, your first live trade will feel strangely intense. Behavioral finance calls this loss aversion: humans feel the sting of losing real earned money roughly twice as intensely as the pleasure of an equal gain.',
              'When your own hard-earned bank balance ticks down by ₹500 on your phone screen, cortisol spikes. Learners who executed flawlessly on paper suddenly cut winners early at +0.6R out of fear of giving back profits, or freeze when a stop-loss triggers. Anticipating this biological shift—rather than pretending it will not happen to you—is half the battle.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Real Exchange Friction Simulators Cannot Fully Replicate',
            paragraphs: [
              'A simulator matches your order against live market feeds cleanly without shifting the real NSE order book. In live markets, your order competes in a live price–time queue against thousands of other participants.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Simulator Execution vs Live NSE Brokerage Reality',
            headers: ['Execution Factor', 'Paper Simulator Behavior', 'Live NSE Market Reality'],
            rows: [
              ['Limit Order Queue', 'Often fills immediately when LTP touches limit', 'Requires sufficient volume at your price & queue priority'],
              ['Partial Fills', 'Usually fills 100% of requested quantity at once', 'Order may fill 60% now and leave 40% open if price jumps'],
              ['Stop-Loss Slippage', 'Typically executes right at stop trigger price', 'Gap-downs or sudden bursts can fill below your stop level'],
              ['DP Charges (Sell)', 'Estimated conceptually in fee breakdowns', 'Billed separately in broker ledger per ISIN (~₹13–₹16 + GST)'],
              ['T+1 Settlement', 'Virtual cash updates immediately for practice', '80% sell proceeds available intraday; full payout settles T+1'],
              ['Emotional Pressure', 'Low heart rate; zero rent or savings impact', 'Real adrenaline spikes tempt early exits & rule breaks'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Auditing Your First Contract Note & Tracking Emotion Temperature',
            paragraphs: [
              'Every evening after you execute a live NSE/BSE trade, your SEBI-registered broker emails a legally binding Digital Contract Note listing exact order IDs, timestamps, trade prices, brokerage, STT, exchange fees, stamp duty, and GST. Verify it line by line during your first month.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Partial Fill, Slippage & Contract Note on Satpura Auto Components Ltd.',
            body: [
              'Live Micro-Order: Limit Buy 10 CNC shares of Satpura Auto Components Ltd. (fictional) at ₹310.00. Six shares fill at ₹310.00 (₹1,860), while the remaining 4 miss as bids step up; you calmly revise the limit to ₹310.50 and fill 4 shares (₹1,242). Avg Buy = ₹310.20 (₹0.20/share slippage).',
              'Five sessions later, you sell all 10 shares at ₹332.00 = ₹3,320.00 (Gross Profit = +₹218.00).',
              'Evening Contract Note Check: Delivery STT (₹6.00) + NSE Txn (₹0.19) + SEBI (₹0.01) + Stamp Duty (₹0.47) + GST (₹0.04) = ₹6.71 on the contract note, PLUS CDSL DP sell charge (~₹15.93 incl. GST) in broker ledger = ₹22.64 total cost. Net Profit = +₹195.36, settled on T+1. Think of fixed ~₹16 DP charges on micro-orders as inexpensive real-money tuition.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'The 1–5 Emotion Temperature Column',
            paragraphs: [
              'Beside your first 20 live trades, add an Emotion Temperature score from 1 (calm, robotic) to 5 (racing pulse, checking phone every 2 minutes). If your score ever reaches 4 or 5, your live position size is too large for your current nervous system—cut share quantity in half immediately.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'Never Judge Strategy Edge From Tiny Live Friction Alone',
            body: [
              'On a 1–5 share micro-trade, fixed per-ISIN DP charges (~₹16) distort percentage returns. During Stage 1 Micro-Live, focus primarily on executing with Emotion Temperature ≤ 2 and ≥ 85% Rule Adherence.',
            ],
          },
          {
            kind: 'check',
            question: 'You place a live CNC Limit Buy for 100 shares at ₹250.00. Only 60 shares execute before price rallies to ₹251.50, leaving 40 shares open. What is this real-market event called?',
            options: [
              'An upper circuit lock',
              'A partial fill caused by limited resting liquidity at ₹250.00 ahead of price movement',
              'An auto square-off penalty',
              'A T+1 dividend adjustment',
            ],
            correctIndex: 1,
            explanation:
              'When resting sell quantity at your limit price is smaller than your order size (or others stood ahead in time priority), the exchange fills part of your order immediately and leaves the remainder resting in the book.',
          },
          {
            kind: 'practice',
            title: 'Compare Virtual Simulation vs Live Market Mechanics',
            description: 'Read our detailed breakdown of psychological, slippage, and execution gaps between paper and live trading.',
            href: '/blog/paper-trading-vs-real-trading',
            ctaLabel: 'Read Paper vs Real Article',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'scaling-capital-and-avoiding-relapse',
      chapterTitle: 'Micro-Sizing, Scaling Capital & Avoiding Relapse',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Start live with 10%–20% of planned capital using unleveraged CNC only',
              'Define a step-up ladder (scale size only after 20+ disciplined, net-positive trades)',
              'Define a step-down circuit breaker (cut size 50% or return to paper at −8% DD)',
              'Keep separate paper-trading sandboxes whenever testing a brand-new setup',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Start Embarrassingly Small: 1–5 Shares, CNC Only',
            paragraphs: [
              'The smartest transition from Day 90 paper trading to live markets is anticlimactic by design. Instead of wiring 100% of your savings on Day 91, start with 10%–20% of your planned trading allocation—buying literally 1 to 10 unleveraged CNC shares per trade.',
              'Starting embarrassingly small lets your nervous system adapt to real rupees, live bid–ask queues, contract notes, and T+1 settlement while keeping any beginner execution slip financially harmless.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.2',
            heading: 'The Four-Stage Micro-Sizing & Capital Scaling Ladder',
            paragraphs: [
              'Never increase position size because you "feel confident" after two winning trades. Every step up on the ladder must be earned through logged trade count and rule adherence—and paired with an automatic step-down circuit breaker.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Earned Micro-Sizing & Scaling Ladder (Illustrative ₹1,00,000 Planned Capital)',
            headers: ['Stage', 'Active Capital', 'Max Risk / Trade', 'Earn-Up Gate', 'Step-Down Trigger'],
            rows: [
              ['Stage 0: Paper Sandbox', '₹1,00,000 Virtual', '1.0% virtual (₹1,000)', 'Pass 7/7 Day-90 Scorecard', 'Repeat 30-day Phase 2 block'],
              ['Stage 1: Micro-Live (CNC)', '10%–20% (₹15,000)', '1.0% of slice (~₹150)', '20+ live trades, ≥85% adherence, flat/net +ve', 'Drop to Paper at −8% DD or 3 rule breaks'],
              ['Stage 2: Half-Size (CNC)', '40%–50% (₹50,000)', '0.5%–0.75% (₹250–₹375)', 'Next 25+ trades, ≥85% adherence, net +ve', 'Cut back to Stage 1 at −8% DD'],
              ['Stage 3: Full Planned', '100% (₹1,00,000)', 'Max 1.0% (₹1,000)', 'Sustained quarterly discipline & review', 'Halve risk to 0.5% at −8% DD'],
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'drawdown-recovery',
            caption: 'Figure 6.1 — Drawdown Recovery Math: Stepping Down at −8% Keeps Recovery Easy (+8.7%) Instead of Ruinous',
          },
          {
            kind: 'section',
            number: '6.3',
            heading: 'Automatic Step-Down Breakers & Worked Scaling Path',
            paragraphs: [
              'Look at Figure 6.1: recovering from an −8% drawdown takes just +8.7%, whereas letting a bad month spiral to −50% requires +100% just to get back to zero. Stepping down size early is how surviving traders outlast rough market regimes.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Micro-Live Start & Step-Down on Malwa Textiles Ltd.',
            body: [
              'Planned Live Trading Capital: ₹1,00,000 (strictly separate from emergency savings and long-term investments).',
              'Stage 1 Deployment (15% = ₹15,000, CNC only): Risk per trade capped at ₹150. On Malwa Textiles Ltd. (fictional) at ₹600 with a structural stop at ₹570 (₹30 risk/share), Quantity = ₹150 ÷ ₹30 = 5 shares (₹3,000 position). Even a surprise overnight gap past the stop causes minimal financial stress.',
              'Circuit Breaker: Later in Stage 2 (₹50,000 active), if a choppy market drags equity −8% to ₹46,000, the learner immediately cuts risk per trade by 50% (or steps back to Tradedia’s paper sandbox for 15 clean sessions) until equity and focus stabilize.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Lifelong Deliberate Practice: Keep Your Paper Sandbox Open',
            paragraphs: [
              'Even experienced traders never truly "graduate" away from simulation. Whenever you want to explore a brand-new setup—such as testing a volatility squeeze, a new timeframe, or intraday MIS mechanics—always run 30 fresh samples inside a separate Tradedia virtual sandbox before risking a single live rupee on an unproven idea.',
              'Markets evolve across bull runs, sideways consolidations, and bear corrections. Your calm checklist, written journal, and willingness to size down when out of sync are the true lifelong edge.',
            ],
          },
          {
            kind: 'check',
            question: 'You have graduated to Stage 2 (₹50,000 active capital) and hit a choppy month that drops your trading account by −8% to ₹46,000. Under the Micro-Sizing Ladder, what is the disciplined response?',
            options: [
              'Add ₹50,000 more from your emergency fund to average down losses faster',
              'Switch immediately to 5× MIS leverage to win back ₹4,000 in one morning',
              'Trigger the step-down circuit breaker—cut risk size by 50% or pause in paper mode to audit your last 10 trades',
              'Stop journaling until the account turns green again',
            ],
            correctIndex: 2,
            explanation:
              'A −8% drawdown circuit breaker cuts size immediately to protect capital from compounding losses while you review whether the market regime shifted or execution slipped.',
          },
          {
            kind: 'practice',
            title: 'Understand Virtual Capital Tiers & Sandbox Reset Rules',
            description: 'See how Tradedia’s ₹1,00,000 Free, ₹10,00,000 Beginner, and ₹50,00,000 Advanced virtual tiers support ongoing strategy sandboxing.',
            href: '/help/virtual-capital',
            ctaLabel: 'Learn About Virtual Capital Limits',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Paper Trading to Live Markets: 90-Day Blueprint',
      formulaTitle: 'Series VIII — 90-Day Readiness, Audit & Micro-Scaling Formulas',
      formulaRows: [
        ['Fixed-R Position Size', 'floor((Working Capital × Risk %) ÷ |Entry − Stop-Loss|)'],
        ['Rule Adherence Score (%)', '(A-Grade In-Plan Trades ÷ Total Trades in Window) × 100 (Gate: ≥ 85%)'],
        ['Expectancy per Trade (R)', '(Win % × Avg Win R) − (Loss % × Avg Loss R) [audit net of charges]'],
        ['Fee Drag Ratio (%)', '(Total Brokerage & Statutory Charges ÷ Gross Profit) × 100 (Gate: ≤ 25%)'],
        ['Max Drawdown (%)', '[(Peak Equity − Subsequent Lowest Trough) ÷ Peak Equity] × 100'],
        ['Recovery Gain Needed (%)', '[Drawdown ÷ (1 − Drawdown)] × 100 (e.g., −8% needs +8.7%)'],
        ['Stage 1 Micro-Live Start', '10%–20% of planned live capital, unleveraged CNC only (1–10 shares)'],
        ['Drawdown Step-Down Rule', 'At −8% live drawdown, cut risk 50% or return to paper for 15 clean sessions'],
      ],
      nextBookTitle: 'Series IX: Systematic Strategy Design & Backtesting',
      nextBookHref: '/study/systematic-strategy-design-and-backtesting',
      nextBookNote:
        'Once your 90-day execution habits and readiness scorecard are rock solid, step into Series IX to design quantitative rules, run honest out-of-sample walk-forward tests, and avoid overfitting traps.',
    }),
  ],
  glossary: [
    {
      term: '30-Sample Rule',
      definition: 'Minimum statistically meaningful block of 30 logged trades using frozen rules before judging a setup’s expectancy or tweaking parameters.',
    },
    {
      term: 'Rule Adherence Score',
      definition: 'Percentage of trades in a review block that strictly obeyed every written entry, sizing, and exit rule (target ≥ 85% across 20 consecutive trades).',
    },
    {
      term: 'Expectancy (R-Multiple)',
      definition: 'Average profit or loss earned per trade measured in units of initial risk (1R), evaluated net of brokerage and statutory costs.',
    },
    {
      term: 'Fee Drag',
      definition: 'Percentage of gross trading profits consumed by brokerage, STT, stamp duty, exchange fees, GST, and DP charges (target ≤ 25%).',
    },
    {
      term: 'Wallet Reset Bias',
      definition: 'Psychological distortion caused by resetting a virtual simulator balance after losses, erasing honest drawdown history and masking risk flaws.',
    },
    {
      term: 'Slippage & Partial Fill',
      definition: 'Real-market execution friction where fast price moves cause orders to fill at a worse price than planned or only execute part of the requested share quantity.',
    },
    {
      term: 'Contract Note',
      definition: 'Legally binding end-of-day statement issued by a SEBI-registered broker detailing exact NSE/BSE order fills, timestamps, brokerage, and taxes.',
    },
    {
      term: 'DP Charge',
      definition: 'Fixed per-ISIN depository participant fee (typically ~₹13–₹16 + GST) charged when selling Delivery (CNC) shares out of a Demat account.',
    },
    {
      term: 'Micro-Sizing Ladder',
      definition: 'Structured live capital progression beginning at 10%–20% CNC allocation and unlocking larger stages only after logged, disciplined trade blocks.',
    },
  ],
};
