/**
 * Static educational dataset for Series VII: Intraday Trading Foundations (NSE) (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const INTRADAY_TRADING_FOUNDATIONS_BOOK: StudyBookDocument = {
  slug: 'intraday-trading-foundations',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series VII',
      bookTitle: 'Intraday Trading Foundations (NSE)',
      subtitle: 'Session Structure, VWAP, Opening Range & MIS Risk Discipline',
      whoIsItFor:
        'Learners who already understand spot-equity basics and want a sober, risk-first textbook on how NSE cash-equity intraday sessions work before testing MIS trades virtually.',
      studyTips: [
        'Treat intraday equity trading as an advanced discipline—build Delivery (CNC) consistency first before experimenting with MIS.',
        'Read one chapter per sitting (15–16 minutes), verify every rupee calculation by hand, and answer the end-of-chapter self-check.',
        'Use 15-minute candles and strict virtual daily loss caps inside Tradedia’s simulator instead of chasing 1-minute tick noise.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'nse-intraday-session-anatomy',
      chapterTitle: 'NSE Intraday Session Anatomy (9:00–3:30 IST)',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Explain the 9:00–9:08 order collection and 9:08–9:12 matching pre-open slots',
              'Contrast opening discovery (9:15–10:15) with the quieter midday lull (11:30–13:30)',
              'Understand why 14:45 IST is a prudent cutoff for fresh intraday entries',
              'Plan exits comfortably ahead of broker 3:15–3:20 PM IST auto square-off',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'The Pre-Open Auction (9:00–9:15 AM IST)',
            paragraphs: [
              'Before continuous trading begins at 9:15 AM IST, NSE runs a 15-minute Pre-Open Session to absorb overnight global cues, corporate results, and RBI or macro announcements without causing erratic opening spikes.',
              'The pre-open auction uses a call-auction equilibrium mechanism rather than continuous matching. Understanding its three mini-windows explains why opening prices frequently gap above or below the previous session’s close.',
            ],
            bullets: [
              '9:00 – 9:08 AM (Order Entry): Limit and Market orders are collected; random closure occurs between 9:07 and 9:08 to curb manipulation.',
              '9:08 – 9:12 AM (Order Matching): NSE calculates a single equilibrium opening price maximizing traded volume.',
              '9:12 – 9:15 AM (Buffer Window): Transition period before continuous live trading starts at 9:15:00 AM.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'order-lifecycle',
            caption: 'Figure 1.1 — NSE Daily Session Timeline from Pre-Open Auction to MIS Auto Square-Off',
          },
          {
            kind: 'section',
            number: '1.2',
            heading: 'Four Distinct Phases of the NSE Cash Session',
            paragraphs: [
              'All six hours and fifteen minutes of the NSE session do not behave equally. Volume, bid–ask spreads, and directional follow-through follow a predictable U-shaped intraday rhythm.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Intraday Volatility & Liquidity Map (NSE IST)',
            headers: ['Time Window (IST)', 'Market Character', 'Practical Study Focus'],
            rows: [
              ['9:15 – 10:15 AM', 'Highest volume, wide ranges, overnight order clearing', 'Observe 9:15–9:45 range; avoid impulsive 9:15 market clicks'],
              ['10:15 – 11:30 AM', 'Initial trend continuation or failed-gap reversal', 'Primary window for structured ORB & VWAP setups'],
              ['11:30 – 13:30 PM', 'Midday lull, lower volume, frequent fake breakouts', 'Reduce activity; avoid forcing trades in flat chop'],
              ['13:30 – 14:45 PM', 'European market overlap; fresh institutional flows', 'Secondary trend or afternoon continuation window'],
              ['14:45 – 15:30 PM', 'Intraday squaring off; broker MIS cutoff ~15:15–15:20', 'No fresh entries after 14:45; close positions by 15:10'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Why Opening Chaos & Midday Chop Hurt Beginners',
            paragraphs: [
              'In the first 5–10 minutes after 9:15 AM, institutional orders, overnight After-Market Orders (AMOs), and retail stop-losses collide simultaneously. Candles stretch rapidly in both directions, triggering stops placed too tightly.',
              'During the 11:30 AM–1:30 PM lull, participation thins out. Price drifts sideways across moving averages, creating repeated false breakouts that quietly drain virtual or live accounts through small stops and transaction costs.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Chasing the 9:16 AM Spike in Vindhya Motors Ltd.',
            body: [
              'Suppose Vindhya Motors Ltd. (illustrative fictional stock) closed yesterday at ₹800 and discovers a pre-open equilibrium price of ₹816 (+2.0% gap) at 9:08 AM.',
              'An impatient learner places a Market Buy at 9:16 AM during an initial burst and fills near the upper wick at ₹828 for 100 shares. By 9:32 AM, early profit-booking pulls price back to ₹812—an immediate ₹1,600 (−1.93%) drawdown in 16 minutes. Waiting until 9:45 AM lets the opening auction settle before assessing structure.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'SEBI Study Reality Check on Retail Intraday Trading',
            body: [
              'SEBI empirical studies on Indian individual intraday equity traders show that a large majority incur net losses over time, driven by high turnover, leverage, and transaction costs. Treat intraday study purely as an educational skill-building discipline in simulated markets first—never as a shortcut to quick income.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Respecting the 14:45 Entry Cutoff & 15:10 Exit Rule',
            paragraphs: [
              'Every intraday trade needs enough remaining time to move meaningfully past breakeven charges. Entering a brand-new MIS trade after 2:45 PM IST leaves under 30 minutes before broker square-off windows begin around 3:15–3:20 PM.',
              'Professional workflows treat 14:45 IST as a hard cutoff for new intraday entries and 15:10 IST as a personal exit deadline—preventing forced market-order liquidation during closing volatility.',
            ],
          },
          {
            kind: 'check',
            question: 'During which exact pre-open sub-window does NSE calculate the equilibrium opening price and match eligible orders?',
            options: [
              '9:00 AM – 9:08 AM IST',
              '9:08 AM – 9:12 AM IST',
              '9:12 AM – 9:15 AM IST',
              '9:15 AM – 9:30 AM IST',
            ],
            correctIndex: 1,
            explanation:
              'Orders are collected from 9:00 to 9:08 AM (with random closure), matched at a single equilibrium price between 9:08 and 9:12 AM, and transitioned into continuous trading during the 9:12–9:15 AM buffer.',
          },
          {
            kind: 'practice',
            title: 'Review NSE Timings & AMO Windows',
            description: 'Double-check pre-open, continuous trading, and After-Market Order scheduling on Tradedia.',
            href: '/help/nse-market-timings-and-amo',
            ctaLabel: 'Read NSE Market Timings Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'intraday-stock-selection-and-liquidity',
      chapterTitle: 'Intraday Stock Selection, Volume & Spreads',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Restrict intraday study to top liquid counters with tight percentage spreads',
              'Compute Relative Volume (RVOL) to verify genuine institutional participation',
              'Check pre-open gap size and daily ATR to confirm enough intraday room',
              'Limit live screen tracking to 2–4 focused tickers to prevent decision fatigue',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Why Stock Selection Matters More Than Indicators',
            paragraphs: [
              'A textbook intraday chart pattern on a sleepy, low-volume stock rarely travels far enough to cover bid–ask spreads and statutory charges. Intraday study requires stocks that are actively "in play"—meaning institutional volume, tight order books, and enough daily range to produce clean directional swings.',
              'Rather than scanning all 2,000+ NSE stocks randomly during live hours, disciplined learners start from a curated liquid universe (such as Nifty 100 or top Nifty 500 counters) and filter down before 9:45 AM.',
            ],
            bullets: [
              'Liquidity protects execution: deep Level 2 queues minimize slippage on entries and stop-losses.',
              'Range enables reward: a stock with 0.6% average daily range leaves almost no net room after costs.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'order-book-depth',
            caption: 'Figure 2.1 — Level 2 Bid–Ask Order Book Depth & Why Tight Spreads Matter Intraday',
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'Measuring Liquidity, Turnover & Bid–Ask Spreads',
            paragraphs: [
              'Always measure liquidity in daily rupee turnover (Price × Volume), never raw share count. A ₹15 penny stock trading 20 lakh shares turns over only ₹3 crore, whereas a ₹1,200 large-cap trading 15 lakh shares turns over ₹180 crore with razor-thin spreads.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Illustrative Intraday Stock Selection Filter',
            headers: ['Filter Criterion', 'Healthy Intraday Candidate', 'Avoid for Intraday Study'],
            rows: [
              ['Avg Daily Turnover', '≥ ₹100–₹200 crore (high-liquidity NSE)', '< ₹25 crore thinly traded counters'],
              ['Bid–Ask Spread (%)', '≤ 0.05% (1–3 ticks on liquid stocks)', '> 0.20% wide gaps between quotes'],
              ['Relative Volume (RVOL)', '≥ 1.5× normal volume for same time slot', '< 0.8× sluggish, drifting sessions'],
              ['14-Day Daily ATR %', '1.8% – 4.5% (clean intraday movement)', '< 1.0% sluggish or > 8% erratic whipsaws'],
              ['Circuit / ASM Status', 'Standard series, no 2%–5% circuit lock', 'Tight 2%–5% price-band or ESM/ASM stocks'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Relative Volume (RVOL), Catalysts & ATR Room',
            paragraphs: [
              'Relative Volume (RVOL) compares today’s volume at a given time of day against the stock’s 20-day average volume for that same time window. Elevated RVOL signals that institutions—mutual funds, FPIs, or prop desks—are actively repricing the stock following earnings, sector news, or a multi-day technical break.',
              'Equally important is checking how much of the stock’s 14-day Average True Range (ATR) has already been spent in the opening 30 minutes. If a stock gaps 4% and already burns 85% of its normal daily range by 9:45 AM, late buyers face exhaustion risk.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Core Intraday Screening Formulas',
            body: [
              'Bid–Ask Spread (%) = [(Best Ask − Best Bid) ÷ Mid Price] × 100',
              'Relative Volume (RVOL) = Today’s Volume (at time T) ÷ 20-Day Avg Volume (at time T)',
              'ATR Consumed (%) = (Intraday High − Intraday Low) ÷ 14-Day Daily ATR × 100',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Pre-Session Audit of Godavari Logistics Ltd.',
            body: [
              'At 9:45 AM, Godavari Logistics Ltd. (fictional example) trades at ₹500 with Best Bid ₹499.90 and Best Ask ₹500.05—a tight ₹0.15 (0.03%) spread.',
              'Its first-30-minute volume is 9,60,000 shares versus a 20-day 9:45 AM average of 4,00,000 shares (RVOL = 2.4×). With a 14-day Daily ATR of ₹18 (3.6%) and an opening range of ₹7 (38.9% of ATR), roughly ₹11 of typical daily room remains available for structured study.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'The 2–4 Ticker Rule to Prevent Decision Fatigue',
            paragraphs: [
              'Watching 20 flashing charts on multiple monitors does not produce better decisions—it fractures attention and encourages chasing random green candles. Experienced intraday desks narrow their pre-market list down to just 2–4 liquid tickers with clear key levels marked before 9:45 AM.',
              'If none of your 2–4 focus stocks trigger a valid setup with clean volume, sitting on your hands is a disciplined win—not a missed opportunity.',
            ],
          },
          {
            kind: 'check',
            question: 'A stock’s 20-day average volume by 10:00 AM is 5,00,000 shares, and today it has already traded 11,50,000 shares by 10:00 AM. What is its RVOL?',
            options: [
              '0.43× (below-average participation)',
              '1.15× (mild activity)',
              '2.30× (strong above-average participation)',
              '5.00× (extreme spike)',
            ],
            correctIndex: 2,
            explanation:
              'RVOL = 11,50,000 ÷ 5,00,000 = 2.30×, showing more than double the typical participation for that exact morning window.',
          },
          {
            kind: 'practice',
            title: 'Inspect Structured 15-Min Intraday Filters',
            description: 'Explore how Tradedia filters liquid NSE candidates using 15-minute candles, RVOL, and VWAP context.',
            href: '/intraday-stock-screener',
            ctaLabel: 'Explore 15-Min Intraday Scanner',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'opening-range-breakout-framework',
      chapterTitle: 'Opening Range Breakout (ORB) Study Framework',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Mark the 9:15–9:45 IST Opening Range using two completed 15-minute candles',
              'Filter ORB breaks with Session VWAP, EMA 20 alignment, and relative volume',
              'Skip exhausted openings where the first 30 minutes already exceed 70% of daily ATR',
              'Wait for a completed candle close rather than jumping on an intrabar wick',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Why Two 15-Minute Candles Frame the Opening Range',
            paragraphs: [
              'The Opening Range Breakout (ORB) is one of the oldest rule-based intraday frameworks because it converts opening volatility into two objective reference lines: the Opening Range High (ORH) and Opening Range Low (ORL).',
              'While some traders watch 5-minute ranges that whipsaw frequently, this workbook standardizes on a 30-minute Opening Range (9:15–9:45 AM IST)—two completed 15-minute candles. This aligns directly with 15-minute institutional scan intervals and filters out noisy 1-minute fakeouts.',
            ],
            bullets: [
              'ORH = Highest price printed between 9:15 AM and 9:45 AM IST.',
              'ORL = Lowest price printed between 9:15 AM and 9:45 AM IST.',
              'Opening Range Width = ORH − ORL (must stay compact relative to Daily ATR).',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'intraday-session-orb',
            caption: 'Figure 3.1 — 30-Minute Opening Range (9:15–9:45), VWAP Trend Alignment & 14:45 IST Cutoff',
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'Filtering High-Quality ORBs vs Exhausted Opens',
            paragraphs: [
              'Not every break above ORH deserves attention. The single biggest reason ORB learners suffer repeated stop-outs is trading wide, exhausted opening ranges where the day’s move already finished before 9:45 AM.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Objective ORB Quality Checklist (15-Minute Study Rules)',
            headers: ['Parameter', 'Clean ORB Study Setup', 'Skip / Stand Aside'],
            rows: [
              ['ORB Width vs 14-Day ATR', '25% – 65% of Daily ATR (compact spring)', '> 70% of Daily ATR (already exhausted)'],
              ['Breakout Confirmation', 'Full 15m candle closes outside ORH/ORL', 'Brief intrabar wick that pulls back inside'],
              ['Session VWAP & EMA 20', 'Long close above VWAP & EMA 20 (reverse for short)', 'Breakout fighting against sloping VWAP'],
              ['Breakout Candle Volume', '≥ 1.5× 20-bar 15m mean volume', 'Dry, low-volume drift across ORH'],
              ['Time of Breakout', '9:45 AM – 11:30 AM IST (high participation)', 'Late midday chop or after 14:45 IST'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Worked ORB Position-Sizing & Risk Calculation',
            paragraphs: [
              'Every ORB study plan must define its exact invalidation level before entering. A common structural invalidation sits below the Opening Range midpoint or Session VWAP (for a bullish breakout), ensuring that if the breakout turns into a trap, loss stays strictly capped.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 15-Min ORB Study on Sahyadri Pharma Ltd.',
            body: [
              'Sahyadri Pharma Ltd. (illustrative fictional company) has a 14-day Daily ATR of ₹22. Between 9:15 and 9:45 AM, two 15m bars establish ORH ₹612.00 and ORL ₹602.00—an ORB width of ₹10.00 (45.5% of ATR, safely below the 70% exhaustion ceiling of ₹15.40).',
              'At 10:00 AM, the third 15m candle closes firmly at ₹614.50 above ORH and above Session VWAP (₹608.20) on 1.8× relative volume. Structural invalidation is defined at ₹606.50 (below VWAP & midpoint), making risk per share ₹8.00.',
              'On a ₹1,00,000 Tradedia Free-tier virtual account risking 1% (₹1,000): Quantity = floor(₹1,000 ÷ ₹8.00) = 125 shares (₹76,812.50 notional—requiring zero leverage!). An illustrative 2R target sits at ₹630.50 (+₹16/share), while any open position is still reviewed and closed before 3:10 PM IST.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Avoiding Intrabar Wicks & Trapped Breakout Reversals',
            paragraphs: [
              'Many beginners place automated buy-stop triggers 1 tick above ORH. In noisy Indian cash equities, price frequently pokes ₹1 above ORH for 90 seconds, triggers breakout orders, and immediately slams back below VWAP before the 15-minute bar even closes.',
              'Waiting for the 15-minute candle close costs a slightly higher entry on strong days, but eliminates dozens of costly wick fakeouts over a 50-trade sample. If a breakout candle closes with a huge upper wick (closing in the bottom half of its bar), treat it as supply rejection rather than confirmation.',
            ],
          },
          {
            kind: 'check',
            question: 'A stock has a 14-day Daily ATR of ₹30. Between 9:15 AM and 9:45 AM, it swings from ₹480 to ₹504 (a ₹24 range). Under the ORB exhaustion rule, what should a disciplined learner do?',
            options: [
              'Double position size because momentum is strong',
              'Skip the ORB breakout because 80% of daily ATR is already consumed',
              'Switch to a 1-minute chart and scalp every tick',
              'Remove the stop-loss to give the stock room to breathe',
            ],
            correctIndex: 1,
            explanation:
              '₹24 ÷ ₹30 = 80% of typical daily ATR is already spent in the opening 30 minutes, exceeding the 70% exhaustion filter and leaving poor risk-reward for fresh breakout entries.',
          },
          {
            kind: 'practice',
            title: 'Read the 15-Min Intraday Scanner Walkthrough',
            description: 'See how ORB levels, relative volume, and VWAP alignment work together inside Tradedia’s scanner guide.',
            href: '/blog/intraday-stock-screener-guide',
            ctaLabel: 'Read Intraday Screener Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'session-vwap-and-ema-pullbacks',
      chapterTitle: 'Session VWAP & EMA-9 Pullback Concepts',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compute VWAP conceptually from cumulative (Typical Price × Volume) ÷ Volume',
              'Distinguish a sloping trending VWAP from a flat, sideways chop VWAP',
              'Study structured pullbacks toward EMA 9 / VWAP after an initial impulse move',
              'Understand why short-term RSI 50–68 and rising MACD histogram aid confirmation',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'What Session VWAP Measures & Why Institutions Watch It',
            paragraphs: [
              'Unlike Simple or Exponential Moving Averages that treat every candle equally regardless of volume, Volume Weighted Average Price (VWAP) weights every price level by the number of shares traded there. It resets cleanly to zero at 9:15 AM IST every morning.',
              'Large institutional execution desks benchmark fills against Session VWAP—buying below or near VWAP on accumulation days and selling near or above VWAP during distribution. As a result, VWAP acts as an intraday equilibrium line separating net-profitable buyers (above VWAP) from trapped buyers (below VWAP).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'VWAP Calculation & Sloping vs Flat Regime Filter',
            paragraphs: [
              'Because VWAP accumulates volume from 9:15 AM onward, it reacts swiftly in the first hour and becomes progressively smoother in the afternoon. Its slope gives an instant visual readout of session regime.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Session VWAP Formula (Resets Daily at 9:15 AM IST)',
            body: [
              'Typical Price (TP) of each candle = (High + Low + Close) ÷ 3',
              'Session VWAP = Σ (Typical Price × Candle Volume) ÷ Σ (Candle Volume)',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — Reading VWAP Slope: Trend Day vs Choppy Range Day',
            headers: ['Observation', 'Trending Session (Actionable Study)', 'Choppy Session (Avoid / Stand Aside)'],
            rows: [
              ['VWAP Slope', 'Steady upward or downward angle', 'Horizontal / flat across midday'],
              ['Price Location', 'Stays consistently on one side of VWAP', 'Crosses back and forth 4+ times'],
              ['Pullback Character', 'Orderly dips toward EMA 9 / VWAP hold', 'Deep spikes slice right through VWAP'],
              ['Candle Structure', 'Higher highs & higher lows (bullish trend)', 'Overlapping bodies with long wicks'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'EMA-9 & VWAP Pullback Anatomy with Momentum Context',
            paragraphs: [
              'Chasing a stock that has already rallied 3% above VWAP puts you far from any logical stop-loss. On genuine trend days, intraday learners instead study the first or second orderly pullback toward rising EMA 9 and Session VWAP.',
              'Supporting indicators keep pullback evaluation objective: a healthy bullish pullback typically cools 15-minute RSI into the 50–68 band (rather than collapsing below 45) before curling back up as the MACD histogram begins ticking higher.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 3-Candle VWAP Math & Pullback on Deccan Precision Ltd.',
            body: [
              'Suppose Deccan Precision Ltd. (fictional example) prints three morning 15m candles: (1) TP ₹403 × 1,00,000 vol = ₹4.03 Cr; (2) TP ₹408 × 1,50,000 vol = ₹6.12 Cr; (3) TP ₹411 × 50,000 vol = ₹2.055 Cr.',
              'Cumulative TP×Vol = ₹12.205 Cr ÷ 3,00,000 cumulative shares → Session VWAP = ₹406.83.',
              'At 10:30 AM, price gently retraces on declining volume toward rising EMA 9 (₹408.50) and VWAP (₹406.83) while RSI resets from 69 to 57 and MACD histogram stabilizes. A bullish 15m reversal close defines tight invalidation just below VWAP (₹405.50).',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Never Trade VWAP Crosses in Isolation',
            body: [
              'On a flat, range-bound day, buying every candle that pokes ₹0.50 above VWAP creates a string of whipsaw losses. Require a clear opening impulse and sloping VWAP before studying pullback continuations.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Recognizing Structural Failure When VWAP Breaks',
            paragraphs: [
              'Just as holding above a rising VWAP confirms buyer control, a decisive high-volume 15-minute close below VWAP signals that morning buyers are now underwater. Hoping for a bounce while trapped below VWAP turns disciplined intraday trades into oversized losses.',
              'Keep one simple rule: if your long thesis relied on VWAP support and a full 15-minute bar closes cleanly beneath VWAP on expanding red volume, honor your stop immediately without shifting it lower.',
            ],
          },
          {
            kind: 'check',
            question: 'Why does Session VWAP react faster between 9:15–10:00 AM and move much more smoothly after 1:30 PM?',
            options: [
              'NSE stops reporting volume after 1:30 PM IST',
              'VWAP uses cumulative session volume in its denominator, so afternoon bars carry smaller weight relative to total day volume',
              'VWAP automatically switches into a 200-day moving average at noon',
              'Brokers freeze VWAP updates after midday',
            ],
            correctIndex: 1,
            explanation:
              'Because VWAP divides cumulative (Typical Price × Volume) by cumulative session volume since 9:15 AM, early candles shift the average sharply while afternoon candles adjust a much larger cumulative base smoothly.',
          },
          {
            kind: 'practice',
            title: 'Examine VWAP & EMA-9 Pullback Criteria',
            description: 'Review how Tradedia’s intraday methodology combines Session VWAP, EMA 9, RSI, and volume filters.',
            href: '/intraday-stock-screener',
            ctaLabel: 'See VWAP Pullback Methodology',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'mis-leverage-charges-and-square-off',
      chapterTitle: '5x MIS Leverage, Charges & Auto Square-Off',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Calculate notional exposure versus margin posted under 5x MIS leverage',
              'Size trades from rupee stop-loss risk, never from maximum buying power',
              'Compute breakeven ticks after brokerage, intraday STT (sell side), and GST',
              'Avoid call-and-trade auto square-off fees by closing positions by 3:10 PM IST',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'SEBI Peak Margin Rules & 5x MIS Leverage',
            paragraphs: [
              'Under SEBI’s upfront and peak-margin framework, Indian stock brokers require at least ~20% VAR+ELM upfront margin for cash-equity intraday (MIS) trades on liquid stocks—effectively capping intraday equity leverage at up to 5×.',
              'While 5× leverage lets ₹20,000 of cash control ₹1,00,000 worth of shares intraday, leverage magnifies losses identically to gains—and multiplies statutory charges because taxes are levied on full notional turnover, not on your posted margin.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Size From Stop-Loss Risk, Never Maximum Buying Power',
            paragraphs: [
              'The most destructive mistake new intraday traders make is asking "How many shares can my 5× margin buy?" instead of "How many shares keep my stop-loss within 0.5%–1% of account capital?"',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Risk-First MIS Sizing & Margin Impact Formulas',
            body: [
              'Position Quantity = floor(Max Rupee Risk ÷ |Entry Price − Stop-Loss Price|)',
              'Margin Impact (%) = Stock Price Move (%) × Leverage Multiple',
              'Intraday Breakeven Move per Share = Total Round-Trip Charges ÷ Quantity',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Illustrative NSE Equity Intraday (MIS) Charge Structure',
            headers: ['Charge Component', 'Typical Illustrative Basis', 'Applied On'],
            rows: [
              ['Brokerage (Discount Broker)', 'Flat ₹20/order or 0.03% (whichever lower)', 'Both Buy & Sell orders'],
              ['STT (Intraday Equity)', '0.025% (verify current Budget schedule)', 'Sell leg notional value only'],
              ['NSE Exchange Txn Charge', '~0.00297% (subject to NSE revisions)', 'Both Buy & Sell turnover'],
              ['SEBI Turnover Fee', '₹10 per ₹1 crore (0.0001%)', 'Both Buy & Sell turnover'],
              ['Stamp Duty', '0.003% (Indian Stamp Act schedule)', 'Buy leg notional value only'],
              ['GST', '18% on (Brokerage + Exchange + SEBI fees)', 'Service charges only'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Exact Rupee Math: How 5× Leverage & Friction Compound',
            paragraphs: [
              'Before running virtual MIS simulations—and long before ever risking real cash—walk through a single ₹1,00,000 notional trade to see how fast leverage and friction bite small scalps.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 5× MIS Exposure on Narmada Auto Components Ltd.',
            body: [
              'Suppose a trader posts ₹20,000 margin at 5× MIS leverage to buy 200 shares of Narmada Auto Components Ltd. (fictional example) at ₹500 (₹1,00,000 notional exposure).',
              'Leverage Risk: If price slips just 1.0% to ₹495, loss is ₹1,000—a 5.0% hit on the ₹20,000 margin before charges. A 3% adverse spike wipes out 15% of margin in minutes.',
              'Fee Drag on ₹2,00,000 Round-Trip: Flat brokerage ₹40.00 + Sell-side STT (0.025% of ₹1,00,000) ₹25.00 + NSE Txn ₹5.94 + SEBI ₹0.20 + Buy-side Stamp Duty ₹3.00 + 18% GST ₹8.31 = ₹82.45 total charges. Breakeven requires +₹0.41/share (+0.08%) before earning ₹1 of net profit.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Auto Square-Off Cutoffs & Penalty Prevention',
            paragraphs: [
              'Every open MIS position must be closed before market close. To protect against settlement defaults, brokers initiate automated RMS square-off typically between 3:15 PM and 3:20 PM IST using market orders—often charging an extra call-and-trade / auto square-off fee (~₹50 + GST per order).',
              'Worse, if a stock hits an upper or lower circuit near 3:15 PM and your MIS position cannot be squared off, it can go into exchange auction or short-delivery penalty settlement. Close all intraday positions manually by 3:10 PM IST without exception.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'Never Convert a Losing MIS Trade Into Delivery (CNC)',
            body: [
              'When an intraday stop-loss is missed, beginners are tempted to convert the red MIS trade into CNC delivery ("I will hold it as an investor"). Turning a failed short-term trade into an unplanned investment destroys risk discipline and ties up capital.',
            ],
          },
          {
            kind: 'check',
            question: 'You post ₹20,000 cash margin and buy ₹1,00,000 notional value of an equity intraday (5× MIS). If the stock falls 1.5% before you exit, what is your gross percentage loss on your posted ₹20,000 margin (before charges)?',
            options: [
              '1.5% (₹300)',
              '3.0% (₹600)',
              '7.5% (₹1,500)',
              '15.0% (₹3,000)',
            ],
            correctIndex: 2,
            explanation:
              '1.5% of ₹1,00,000 notional equals ₹1,500 gross loss. Divided by your ₹20,000 posted margin, ₹1,500 ÷ ₹20,000 = 7.5% (1.5% × 5× leverage), before statutory fees.',
          },
          {
            kind: 'practice',
            title: 'Inspect Realistic Simulated Intraday Charges',
            description: 'See how Tradedia models Indian brokerage, STT, stamp duty, exchange fees, and GST on virtual orders.',
            href: '/help/paper-trading-charges',
            ctaLabel: 'Inspect Simulated Charge Breakdown',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'intraday-daily-loss-limits-and-review',
      chapterTitle: 'Daily Loss Caps, Overtrading & Post-Market Audit',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Set a non-negotiable daily loss limit (e.g., 2R) and weekly drawdown cap',
              'Cap total trades per session (e.g., 2–3 setups) to prevent boredom clicking',
              'Use a 30-minute mandatory cooldown after any stopped-out intraday trade',
              'Score every session on process adherence alongside net P&L after fees',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Surviving Intraday Means Knowing When to Stop Clicking',
            paragraphs: [
              'In Delivery swing trading, daily candles enforce natural patience—you check prices once after 3:30 PM. In intraday markets, live ticking prices invite emotional reactions every few seconds. One frustrating stop-loss can quickly spiral into six impulsive revenge trades before lunch.',
              'Because willpower weakens under stress, disciplined intraday practitioners write hard, mechanical shut-off rules before the 9:15 AM bell—treating a breached daily loss cap as an automatic system lock.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'drawdown-recovery',
            caption: 'Figure 6.1 — Drawdown Recovery Asymmetry: Why Capping Single-Day Losses Preserves Future Survival',
          },
          {
            kind: 'section',
            number: '6.2',
            heading: 'Non-Negotiable Intraday Guardrails & Cooldown Rules',
            paragraphs: [
              'Look at Figure 6.1: losing 50% of an account requires a +100% gain just to get back to zero. Hard daily and weekly circuit breakers stop a single bad Tuesday from creating a hole that takes months to climb out of.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Sample Intraday Guardrail Architecture (Virtual Practice)',
            headers: ['Guardrail', 'Illustrative Rule', 'Purpose'],
            rows: [
              ['Risk per Trade (1R)', '0.5% of active capital', 'Keeps individual stops emotionally calm'],
              ['Daily Loss Lock', 'Max 2R (1.0% of capital)', 'Shuts terminal immediately on choppy days'],
              ['Weekly Loss Lock', 'Max 5R (2.5% of capital)', 'Halts trading until weekend review finishes'],
              ['Max Trades / Session', '2 – 3 setups maximum', 'Eliminates boredom clicking & excess fee drag'],
              ['Post-Loss Cooldown', '30-minute timer off charts', 'Breaks adrenaline & revenge-trading impulse'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'Breaking the Revenge-Trading & Fee-Drag Spiral',
            paragraphs: [
              'Revenge trading happens when your brain stops measuring setup quality and starts chasing the exact rupee figure needed to turn today’s P&L green. Ironically, the market owes you nothing on the day you took a loss.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Disciplined Stop vs Revenge Spiral on ₹1,00,000 Virtual Capital',
            body: [
              'Setup: Tradedia Free-tier virtual account (₹1,00,000). Risk per trade (1R) = 0.5% = ₹500. Daily loss lock = 2R = ₹1,000.',
              'Disciplined Session: Trade 1 stops out (−₹500 + ₹55 fees). After a mandatory 30-minute cooldown, Trade 2 also stops out (−₹500 + ₹55 fees). Total net loss = −₹1,110 (−1.11%). The learner closes the simulator for the day with ₹98,890 intact.',
              'Revenge Session: Refusing to accept a red morning, another learner overrides the 2R lock and clicks 5 impulsive trades during the 12:00 PM midday chop. Gross losses balloon to −₹4,600 plus ~₹420 in round-trip charges = −₹5,020 (−5.02%)—destroying 10R of disciplined work in two hours.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'The 10-Minute Post-Market Process Audit',
            paragraphs: [
              'After 3:30 PM IST, spend 10 calm minutes auditing process—not just P&L. A winning trade taken with no stop-loss is a dangerous habit, while a losing trade that followed every rule cleanly is an A-grade execution.',
            ],
            bullets: [
              '1. Did every entry occur inside my planned window (9:45–14:45 IST) on a pre-screened liquid stock?',
              '2. Did I wait for a 15-minute candle close and verify RVOL + Session VWAP alignment?',
              '3. Did I honor my exact stop-loss, cooldown timer, and 2R daily loss lock without hesitation?',
              '4. What was my net P&L after simulated statutory charges, and what single adjustment improves tomorrow?',
            ],
          },
          {
            kind: 'check',
            question: 'On a ₹1,00,000 virtual account with 1R = ₹500 (0.5%) and a strict 2R daily loss lock, your first two disciplined intraday trades stop out at −₹500 each by 10:45 AM. What is the correct next step?',
            options: [
              'Double position size to 2R on Trade 3 so one winner recovers the whole day',
              'Switch to a random small-cap stock moving 8% during the midday lull',
              'Stop trading for the session, lock the terminal, and complete the post-market review',
              'Reset the virtual wallet back to ₹1,00,000 to erase the red day',
            ],
            correctIndex: 2,
            explanation:
              'Hitting your predefined 2R daily loss lock triggers an immediate shut-off for the day, protecting both capital and emotional clarity from revenge spirals.',
          },
          {
            kind: 'practice',
            title: 'Test Intraday Rules Risk-Free in Virtual Mode',
            description: 'Practice 15-minute ORB, VWAP pullbacks, and hard 2R daily loss caps with Tradedia’s zero-risk virtual simulator.',
            href: '/paper-trading-india',
            ctaLabel: 'Practice in Virtual Simulator',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Intraday Trading Foundations (NSE)',
      formulaTitle: 'Series VII — Intraday Execution, VWAP & MIS Risk Formulas',
      formulaRows: [
        ['Relative Volume (RVOL)', 'Today’s Volume at Time T ÷ 20-Day Avg Volume at Time T (target ≥ 1.5×)'],
        ['Bid–Ask Spread (%)', '[(Best Ask − Best Bid) ÷ Mid Price] × 100 (target ≤ 0.05% liquid)'],
        ['ORB Exhaustion Filter', '(ORH − ORL) ÷ 14-Day Daily ATR (skip breakouts if > 70% consumed)'],
        ['Session VWAP', 'Σ(Typical Price × Volume) ÷ Σ(Volume), where TP = (H + L + C) ÷ 3'],
        ['Risk-First Quantity', 'floor(Max Rupee Risk ÷ |Entry Price − Stop-Loss Price|)'],
        ['MIS Margin Impact (%)', 'Stock % Price Move × Leverage Multiple (e.g., 1% dip at 5× = −5% margin)'],
        ['Breakeven Move / Share', 'Total Round-Trip Charges (Brokerage + STT + Txn + Stamp + GST) ÷ Qty'],
        ['Session Cutoff Guardrails', 'No fresh entries after 14:45 IST; manual exit by 15:10 IST; 2R daily lock'],
      ],
      nextBookTitle: 'Series VIII: Paper Trading to Live Markets: 90-Day Blueprint',
      nextBookHref: '/study/paper-trading-to-live-markets-blueprint',
      nextBookNote:
        'Now that you understand NSE intraday session mechanics, VWAP, ORB, and MIS risk caps, follow our flagship 90-Day Blueprint to turn virtual practice into measured, scorecard-verified discipline.',
    }),
  ],
  glossary: [
    {
      term: 'Pre-Open Auction',
      definition: 'NSE 9:00–9:15 AM IST call-auction session that collects orders (9:00–9:08) and discovers a single equilibrium opening price (9:08–9:12).',
    },
    {
      term: 'Relative Volume (RVOL)',
      definition: 'Ratio of a stock’s current intraday volume to its 20-day average volume for the same time of day; ≥1.5× indicates active institutional participation.',
    },
    {
      term: 'Opening Range Breakout (ORB)',
      definition: 'Intraday framework marking the initial 9:15–9:45 AM High and Low (two 15-minute bars) and studying confirmed closing breaks aligned with VWAP and volume.',
    },
    {
      term: 'Session VWAP',
      definition: 'Volume Weighted Average Price computed cumulatively from 9:15 AM IST each day; widely watched as an institutional fair-value benchmark.',
    },
    {
      term: 'MIS (Margin Intraday Square-Off)',
      definition: 'Same-day equity product offering up to 5× peak-margin leverage that must be closed before exchange close.',
    },
    {
      term: 'Peak Margin Rule',
      definition: 'SEBI regulation requiring brokers to collect upfront intraday margin (typically ≥20% on liquid equities) measured across intraday snapshots.',
    },
    {
      term: 'Auto Square-Off',
      definition: 'Automated closing of open MIS positions by a broker’s risk desk around 3:15–3:20 PM IST, often at market price with an extra call-and-trade fee.',
    },
    {
      term: 'Daily Loss Lock (2R Cap)',
      definition: 'Hard predefined rupee loss limit (e.g., two 0.5% stops) that immediately halts further intraday trades for the remainder of the session.',
    },
    {
      term: 'Slippage & Impact Cost',
      definition: 'Difference between expected order price and actual fill price caused by bid–ask spreads, thin order-book depth, or rapid volatility.',
    },
  ],
};
