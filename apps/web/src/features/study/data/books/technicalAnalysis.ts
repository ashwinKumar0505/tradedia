/**
 * Static educational dataset for Series II: Technical Analysis & Price Action (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const TECHNICAL_ANALYSIS_BOOK: StudyBookDocument = {
  slug: 'technical-analysis',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series II',
      bookTitle: 'Technical Analysis & Price Action',
      subtitle: 'Structured Workbook on Trends, Candlesticks, Volume & Indicators',
      whoIsItFor:
        'Designed for Indian swing and intraday learners who want a disciplined, evidence-based process for reading NSE charts instead of chasing random indicator signals.',
      studyTips: [
        'Focus on Chapters 1–4 (Structure, Candles, Zones, Volume) before adding indicators in Chapter 5.',
        'Open Tradedia’s 21-pattern library or Guess the Chart after Chapters 2 and 3 to drill visual recognition.',
        'Treat every technical setup as a probability edge paired with a strict invalidation level.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'dow-theory-and-market-structure',
      chapterTitle: 'Dow Theory, Trends & Market Structure',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Apply Charles Dow’s core market tenets to modern NSE equity charts',
              'Define uptrends, downtrends, and sideways ranges objectively using swing points',
              'Identify the four market cycle phases: Accumulation, Markup, Distribution, Markdown',
              'Recognize Break of Structure (BOS) versus Change of Character (CHoCH)',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Foundations of Dow Theory',
            paragraphs: [
              'Technical analysis is the study of market supply and demand expressed through price and volume. Rather than trying to predict the future with certainty, it identifies asymmetric spots where one side (buyers or sellers) holds clear control.',
              'Dow Theory established three timeless rules: (1) Price discounts all known public information, (2) Markets move in trends—Primary (months/years), Secondary pullbacks (weeks), and Minor daily ripples—and (3) A trend remains intact until a clear structural reversal occurs.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'market-structure',
            caption: 'Figure 1.1 — Bullish Uptrend Structure (HH/HL) vs Structural Shift (CHoCH)',
          },
          {
            kind: 'section',
            number: '1.2',
            heading: 'Mapping Market Structure Objectively',
            paragraphs: [
              'An Uptrend is simply a sequence of Higher Highs (HH) and Higher Lows (HL): buyers step in higher on every pullback. A Downtrend is a sequence of Lower Highs (LH) and Lower Lows (LL): sellers cap every bounce.',
              'When an uptrend finally closes decisively below its most recent Higher Low, that break signals a Change of Character (CHoCH)—warning that buyer dominance has weakened.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'The Four Phases of Every Stock Cycle',
            paragraphs: [
              'Institutional funds cannot buy ₹500 crore of a stock in one minute without spiking the price. Their gradual footprints create four recurring cycle stages:',
            ],
            bullets: [
              'Stage 1 — Accumulation: Price moves sideways after a decline while strong hands absorb supply.',
              'Stage 2 — Markup (Uptrend): Price breaks out of the base with expanding volume and rising moving averages.',
              'Stage 3 — Distribution: Volatility expands near highs as institutions offload to late buyers.',
              'Stage 4 — Markdown (Downtrend): Support breaks and lower lows cascade downward.',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'High-Probability Swing Rule',
            body: [
              'Most consistent swing traders focus 80% of their effort on Stage 2 Markup stocks—buying healthy pullbacks or clean breakouts in the direction of the dominant trend rather than trying to catch falling Stage 4 knives.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Avoiding Subjective Trend Guessing',
            paragraphs: [
              'If you have to squint at a chart for two minutes to decide whether a stock is trending up or down, it is probably in a choppy sideways range. Step back to the Weekly chart: true trends are obvious within 3 seconds.',
            ],
          },
          {
            kind: 'check',
            question: 'Which swing sequence objectively defines a healthy technical uptrend?',
            options: [
              'Lower Highs and Lower Lows',
              'Higher Highs and Higher Lows',
              'Equal Highs and Lower Lows',
              'High RSI regardless of price structure',
            ],
            correctIndex: 1,
            explanation:
              'An uptrend is defined structurally by successive Higher Highs (HH) and Higher Lows (HL), demonstrating persistent buyer demand.',
          },
          {
            kind: 'practice',
            title: 'Inspect Live Trend Structure on NSE Stocks',
            description: 'See how Tradedia evaluates multi-indicator trend scores and structural setups on Nifty 500 stocks.',
            href: '/stock-technical-analysis',
            ctaLabel: 'Explore Technical Analysis',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'reading-candlesticks-and-price-action',
      chapterTitle: 'Candlestick Anatomy & Buyer–Seller Psychology',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Read OHLC candlestick anatomy (Open, High, Low, Close) fluently',
              'Interpret body-to-wick ratios as live auctions between buyers and sellers',
              'Understand why chart location matters more than memorizing pattern names',
              'Combine multi-candle sequences into a clear directional narrative',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Inside Every Candlestick: The Auction Story',
            paragraphs: [
              'A single candlestick compresses an entire session’s tug-of-war into four prices: Open, High, Low, and Close (OHLC). The thick rectangle between Open and Close is the Real Body; the thin vertical lines extending to the High and Low are Wicks (Shadows).',
              'Rather than memorizing 50 Japanese names, ask two questions on every candle: (1) Who controlled the close—buyers near the high or sellers near the low? (2) Was price rejected aggressively from either extreme?',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'candlestick-anatomy',
            caption: 'Figure 2.1 — Bullish & Bearish OHLC Anatomy and Rejection Wick Interpretation',
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Reading Body & Wick Signals in Context',
            headers: ['Visual Signature', 'Buyer/Seller Message', 'Best Context'],
            rows: [
              ['Large Green Body, Tiny Wicks', 'Uncontested buyer dominance (Marubozu)', 'Breakout from base or trend start'],
              ['Long Lower Wick, Small Top Body', 'Sellers pushed down, buyers absorbed all supply', 'At key horizontal support zone'],
              ['Long Upper Wick, Small Bottom Body', 'Buyers failed to hold highs; supply stepped in', 'At major resistance after rally'],
              ['Tiny Body, Balanced Wicks (Doji)', 'Temporary equilibrium / pause in momentum', 'Wait for next candle confirmation'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.2',
            heading: 'Location Over Pattern Name',
            paragraphs: [
              'A textbook Hammer appearing randomly in the middle of a noisy sideways range carries almost zero predictive edge. The exact same Hammer forming at a 6-month support zone with 2× average volume after a 5-day pullback tells a compelling story of institutional demand.',
              'Similarly, always wait for the candle to CLOSE on your chosen timeframe. An intraday candle can look like a strong breakout at 11:30 AM and close as an ugly upper rejection wick at 3:30 PM.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Bullish Engulfing at Support',
            body: [
              'Stock XYZ pulls back for 4 sessions to its prior breakout zone at ₹820. On Day 5, it opens slightly lower at ₹816, sweeps stops at ₹812, and rallies to close at ₹838—completely engulfing Day 4’s red body.',
              'Entry above ₹839 with Stop-Loss below ₹811 gives a clean ₹28 risk anchored directly to the failed seller low.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Reading Multi-Candle Blending',
            paragraphs: [
              'Two consecutive daily candles—a red drop followed immediately by an equal green recovery—blend on a 2-day chart into a single long-lower-wick Hammer. Learning to blend consecutive bars lets you read momentum shifts effortlessly without relying on labels.',
            ],
          },
          {
            kind: 'check',
            question: 'What does a candle with a very long upper wick and a close near the session low at major resistance signify?',
            options: [
              'Strong institutional buying into the close',
              'Buyers attempted a rally, but aggressive sellers rejected higher prices',
              'Guaranteed 20% crash the next morning',
              'Zero trading volume during the session',
            ],
            correctIndex: 1,
            explanation:
              'A long upper shadow at resistance shows supply overwhelmed buyers at higher levels, pushing price back down before the close.',
          },
          {
            kind: 'practice',
            title: 'Drill 21 Candlestick & Chart Patterns',
            description: 'Study entry, stop-loss, and target rules visually inside Tradedia’s interactive pattern library.',
            href: '/learn',
            ctaLabel: 'Open Pattern Library',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'support-resistance-and-trendlines',
      chapterTitle: 'Support, Resistance, Zones & Trendlines',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Draw clean horizontal Support and Resistance zones instead of fragile thin lines',
              'Apply the Polarity Principle (broken resistance becoming new support)',
              'Validate trendlines using touch discipline and realistic angle slope',
              'Blend static horizontal zones with dynamic 20/50 EMA support',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Why Zones Beat Exact Prices',
            paragraphs: [
              'Support is a price region where demand historically outstrips supply, halting declines. Resistance is a region where overhead supply halts rallies. Because thousands of institutional and retail orders cluster around round figures and prior highs, reactions rarely happen to the exact 5-paisa tick.',
              'Drawing a shaded Zone spanning from candle closes to wick extremes (roughly 0.5%–1.5% wide on daily NSE charts) stops you from getting faked out by tiny intraday stop-hunts.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'support-resistance',
            caption: 'Figure 3.1 — Resistance Zone Breakout & Role Reversal (Polarity Retest)',
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'The Polarity Principle (Role Reversal)',
            paragraphs: [
              'One of the highest-probability behaviors in technical analysis is Polarity: once price breaks decisively above a well-tested Resistance zone, that former ceiling frequently acts as a Support floor on subsequent pullbacks.',
              'Why? Traders who missed the initial breakout wait to buy at the breakout price, while trapped short sellers rush to cover at breakeven—creating a double wave of buying orders.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Trendlines & Dynamic Support',
            paragraphs: [
              'A valid rising trendline connects at least two clear Higher Lows without slicing through intervening candle bodies; a third respected touch confirms the line. Beware of ultra-steep 70°+ trendlines—parabolic climbs almost always snap.',
              'In strong trends where price rarely pulls back to horizontal levels, the 20 EMA (fast swing momentum) and 50 EMA (intermediate institutional trend) act as dynamic moving support zones.',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'More Touches Eventually Weaken a Level',
            body: [
              'Every time price hammers against Resistance (e.g., 3rd or 4th test with shallower pullbacks), resting sell orders get absorbed. Instead of shorting the 4th test blindly, watch for an upside breakout!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Keep Your Chart Clean: The 3-Zone Limit',
            paragraphs: [
              'Beginners often draw 15 overlapping lines until the candles disappear. Mark only the 2–3 most obvious structural zones closest to current price on the Weekly and Daily charts.',
            ],
          },
          {
            kind: 'check',
            question: 'According to the Polarity Principle, what frequently happens after price breaks decisively above a multi-month resistance zone?',
            options: [
              'The stock is permanently forbidden from returning to that price',
              'The former resistance zone often acts as a new support zone on a pullback',
              'Trading volume must drop to zero',
              'The 200-day moving average disappears',
            ],
            correctIndex: 1,
            explanation:
              'Broken resistance frequently flips into support as missed buyers enter on the retest and trapped shorts cover near breakeven.',
          },
          {
            kind: 'practice',
            title: 'Test Your Chart Eye Under Pressure',
            description: 'Predict real breakout and reversal outcomes candle-by-candle in Guess the Chart.',
            href: '/guess-the-chart',
            ctaLabel: 'Play Guess the Chart',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'volume-analysis-and-breakouts',
      chapterTitle: 'Volume Confirmation, Breakouts & Retests',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Interpret the four classic Price–Volume confirmation states',
              'Apply a 4-point breakout filter to avoid retail bull traps',
              'Compare aggressive breakout entries against conservative retest entries',
              'Spot volume contraction (VCP-style drying supply) prior to big moves',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Volume: The Institutional Footprint',
            paragraphs: [
              'Price tells you WHAT happened; Volume tells you HOW MUCH conviction stood behind it. A 3% rally on 40% of normal volume is suspect—institutional desks were largely absent. A 3% breakout on 2.5× 20-day average volume signals genuine participation.',
              'Watch for the healthy rhythm inside an uptrend: Volume expands on upward thrust candles and contracts sharply during quiet sideways pullbacks (showing holders are not eager to sell).',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 4.1 — The Four Price–Volume Confirmation States',
            headers: ['Price Move', 'Volume Behavior', 'Market Interpretation'],
            rows: [
              ['Rising Price', 'Expanding Volume', 'Healthy bullish demand; trend confirmed'],
              ['Rising Price', 'Shrinking Volume', 'Weakening buyer enthusiasm; caution on breakouts'],
              ['Falling Price', 'Expanding Volume', 'Aggressive institutional selling / distribution'],
              ['Falling Price', 'Shrinking Volume', 'Normal profit-taking pullback; watch support'],
            ],
          },
          {
            kind: 'section',
            number: '4.2',
            heading: 'The 4-Point Breakout Validation Filter',
            paragraphs: [
              'Many breakouts fail and reverse back into the range (a Bull Trap). Before buying a breakout on daily NSE charts, verify four criteria:',
            ],
            bullets: [
              '1. Decisive Close: Candle closes clearly above resistance (not just an intraday wick).',
              '2. Volume Surge: Breakout day volume is at least 1.5×–2× the 20-day average.',
              '3. Tight Prior Base: Price consolidated calmly near resistance rather than arriving exhausted after a 20% vertical run.',
              '4. Clear Overhead Room: No major higher-timeframe resistance sitting just 1–2% above entry.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Breakout Entry vs Pullback Retest Entry',
            paragraphs: [
              'Traders have two valid ways to enter a confirmed breakout: buying the Breakout Close immediately (never misses fast runners, but requires a wider stop) or waiting for a low-volume Pullback Retest of the broken zone (tighter stop and higher R:R, though strong leaders sometimes run without retesting).',
              'Advanced swing traders often split execution: entering 50% on the confirmed breakout close and adding 50% if a clean low-volume retest holds.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Spotting a Bull Trap',
            body: [
              'A stock trades below ₹600 resistance for 3 months. On Tuesday morning it spikes to ₹612 in the first 30 minutes, then fades all day to close at ₹594 with heavy volume.',
              'That failed breakout traps early chasers above ₹600. Waiting for the daily close above ₹600 (instead of chasing the 9:45 AM spike) completely avoids the trap.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Dry-Up Volume Before Expansion',
            paragraphs: [
              'Right before powerful breakouts, daily candles often shrink in range and volume drops well below its 20-day average. This "volatility contraction" signals that remaining weak sellers have finished exiting—so even modest fresh demand can ignite a clean trend leg.',
            ],
          },
          {
            kind: 'check',
            question: 'During an established uptrend, what does a 3-day pullback accompanied by noticeably shrinking volume typically indicate?',
            options: [
              'Panic institutional liquidation',
              'Healthy profit-taking with limited selling pressure',
              'Immediate delisting risk',
              'Guaranteed gap-down tomorrow',
            ],
            correctIndex: 1,
            explanation:
              'Declining volume on pullbacks suggests strong hands are holding rather than distributing, making support retests higher probability.',
          },
          {
            kind: 'practice',
            title: 'See Daily EOD Breakout Setups',
            description: 'Explore how Tradedia filters Confirmed vs Watchlist NSE breakouts with volume validation.',
            href: '/swing-trading-stock-screener',
            ctaLabel: 'Explore Swing Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'core-technical-indicators',
      chapterTitle: 'Core Indicators: EMA, RSI, MACD, VWAP & ATR',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Group indicators into Trend, Momentum, Fair Value, and Volatility families',
              'Avoid indicator collinearity (stacking 4 oscillators that measure the same thing)',
              'Use EMA alignment, RSI regime shifts, and MACD momentum accurately',
              'Apply Session VWAP for intraday NSE execution and ATR for volatility stops',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'One Indicator Per Job (Avoid Clutter)',
            paragraphs: [
              'Every technical indicator is derived mathematically from past price and/or volume—none is a crystal ball. Stacking RSI, Stochastic, CCI, and Williams %R on one screen creates false confidence because all four are momentum oscillators echoing the exact same signal.',
              'Build a minimal, non-redundant dashboard: pick at most ONE Trend tool (20/50/200 EMA), ONE Momentum gauge (RSI or MACD), ONE Volatility ruler (ATR), and Volume/VWAP.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 5.1 — Core Indicator Toolkit & Specific Purpose',
            headers: ['Indicator', 'Category', 'Primary Question Answered'],
            rows: [
              ['20 / 50 / 200 EMA', 'Trend', 'Is price aligned with short, medium, and long-term trend?'],
              ['RSI (14)', 'Momentum', 'Is buying pressure strengthening, stalling, or diverging?'],
              ['MACD (12,26,9)', 'Trend + Momentum', 'Is momentum accelerating or losing steam?'],
              ['Session VWAP', 'Intraday Fair Value', 'Are intraday buyers paying above or below institutional average?'],
              ['ATR (14)', 'Volatility', 'How many rupees does this stock typically move per bar?'],
            ],
          },
          {
            kind: 'section',
            number: '5.2',
            heading: 'Debunking the "RSI Above 70 = Sell" Myth',
            paragraphs: [
              'In a sideways range, RSI bouncing between 30 and 70 works nicely. However, in a powerful Stage 2 bull trend, RSI frequently stays between 55 and 85 for weeks! Selling strong leaders solely because RSI crosses 70 is one of the costliest beginner mistakes.',
              'Instead, watch RSI support around 40–50 in uptrends and look for Bearish Divergence (higher price high, lower RSI high) at major resistance as an early caution signal.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Session VWAP (Intraday) & ATR (Volatility)',
            paragraphs: [
              'VWAP (Volume Weighted Average Price) resets every morning at 9:15 AM IST and reflects the average rupee price weighted by traded volume. Institutional algorithms benchmark fills against VWAP—holding above rising VWAP favors long intraday bias; staying below declining VWAP favors caution or short setups.',
              'ATR (Average True Range) tells you normal price noise. If a ₹1,000 stock has a Daily ATR of ₹25, placing a ₹5 stop-loss almost guarantees getting stopped out by ordinary noise.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'EMA Stacking & ATR Stop Buffer',
            body: [
              'Bullish Trend Stack: Price > 20 EMA > 50 EMA > 200 EMA (all sloping upward).',
              'Volatility-Aware Stop Buffer: Structural Support Low − (0.5 to 1.0 × ATR) helps survive random wicks.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Price Always Leads Indicators',
            paragraphs: [
              'Moving averages and MACD lag price by design. Use them as filters to confirm trend health and keep you out of low-probability counter-trend trades, while anchoring exact entries and stop-losses to price structure.',
            ],
          },
          {
            kind: 'check',
            question: 'Why should a trader avoid putting RSI, Stochastic, and Williams %R on the same chart simultaneously?',
            options: [
              'Exchanges ban using more than two indicators',
              'They all measure similar price momentum, creating redundant collinear signals',
              'Indicators cannot run on NSE stocks',
              'They conflict with Volume Weighted Average Price',
            ],
            correctIndex: 1,
            explanation:
              'Multiple momentum oscillators react to the same price swings, tricking you into thinking you have three independent confirmations when you really have one.',
          },
          {
            kind: 'practice',
            title: 'See VWAP & Intraday Momentum Live',
            description: 'Explore how 15-minute NSE intraday scanning evaluates Session VWAP and volume surges.',
            href: '/intraday-stock-screener',
            ctaLabel: 'Explore Intraday Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'multi-timeframe-analysis-and-trade-plan',
      chapterTitle: 'Multi-Timeframe Analysis & Rule-Based Trade Plans',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Apply the 3-Timeframe Top-Down Rule (Bias, Setup, Execution)',
              'Match timeframe combinations cleanly to Swing vs Intraday styles',
              'Convert chart observations into a written Entry, Stop-Loss, and Target plan',
              'Evaluate a technical edge over a statistically meaningful sample of trades',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Top-Down Multi-Timeframe (MTF) Alignment',
            paragraphs: [
              'A stock can look bullish on a 5-minute chart while sitting directly beneath massive Weekly resistance. Multi-Timeframe Analysis prevents tunnel vision by zooming out first and stepping down in ~4×–6× timeframe ratios:',
            ],
            bullets: [
              'Higher Timeframe (Bias): Identifies major trend direction and key institutional zones.',
              'Middle Timeframe (Setup): Identifies the pullback, base, or breakout pattern.',
              'Lower Timeframe (Execution): Refines exact entry timing and invalidation level.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 6.1 — Recommended NSE Timeframe Combinations',
            headers: ['Trading Style', 'Trend Bias', 'Primary Setup', 'Execution Trigger'],
            rows: [
              ['Positional (Weeks–Months)', 'Monthly', 'Weekly', 'Daily'],
              ['Swing Trading (Days–Weeks)', 'Weekly', 'Daily', '75-Min / 1-Hour'],
              ['Intraday (Same Day)', 'Daily', '15-Minute', '5-Minute'],
            ],
          },
          {
            kind: 'section',
            number: '6.2',
            heading: 'From Chart Idea to Written Trade Plan',
            paragraphs: [
              'A chart pattern is NOT a trade plan. Before placing any order, write down four unambiguous numbers: (1) Entry Trigger (exact condition), (2) Invalidation / Stop-Loss (where the setup is proven wrong), (3) Target Zone (prior resistance or 2R+ objective), and (4) Position Size (rupee risk capped at 1–2%).',
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'example',
            title: 'Sample Swing Trade Plan (Nifty 500 Stock)',
            body: [
              'Bias (Weekly): Uptrend above rising 50 EMA. Setup (Daily): 6-week tight consolidation under ₹1,250 resistance with drying volume.',
              'Trigger: Daily close above ₹1,250 with volume ≥ 1.6× 20-day avg. Entry: ₹1,258. Stop-Loss: ₹1,208 (below base low; ₹50 risk/share). Target 1: ₹1,358 (2R). Risk Budget: ₹2,000 → Quantity = 40 shares.',
            ],
          },
          {
            kind: 'section',
            number: '6.3',
            heading: 'Sample Size & Backtesting Discipline',
            paragraphs: [
              'Even a genuinely profitable technical strategy with a 55% win rate will routinely experience 4 or 5 losses in a row. Judging a rule-based method after 3 trades leads to endless strategy hopping.',
              'Paper-trade one well-defined setup for at least 30 trades without changing rules mid-stream before tweaking parameters.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Connecting Technicals with Risk & Fundamentals',
            paragraphs: [
              'Technical analysis excels at timing entries, exits, and risk boundaries. Pairing sound chart setups with financially healthy businesses (Series III) and disciplined position sizing (Series IV) creates a complete trading framework.',
            ],
          },
          {
            kind: 'check',
            question: 'In a Swing Trading Multi-Timeframe workflow, what is the primary job of the Weekly chart?',
            options: [
              'Timing exact 1-minute scalp entries',
              'Establishing the dominant trend bias and major institutional zones',
              'Calculating intraday brokerage charges',
              'Replacing the need for a stop-loss',
            ],
            correctIndex: 1,
            explanation:
              'The higher timeframe defines the overarching trend and major support/resistance zones so you avoid trading straight into higher-timeframe walls.',
          },
          {
            kind: 'practice',
            title: 'Execute Your Trade Plan Risk-Free',
            description: 'Put multi-timeframe setups to the test with simulated NSE orders and track every result.',
            href: '/trade',
            ctaLabel: 'Open Paper Trading Desk',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Technical Analysis & Price Action',
      formulaTitle: 'Series II — Technical Analysis Quick Reference',
      formulaRows: [
        ['Uptrend Definition', 'Higher Highs (HH) + Higher Lows (HL)'],
        ['Breakout Volume Filter', 'Breakout Day Volume ≥ 1.5× – 2.0× 20-Day Avg Volume'],
        ['Polarity Principle', 'Broken Resistance → Support; Broken Support → Resistance'],
        ['Swing MTF Trio', 'Weekly (Bias) → Daily (Setup) → Hourly (Execution)'],
        ['Intraday MTF Trio', 'Daily (Bias) → 15-Min (Setup) → 5-Min (Execution)'],
        ['ATR Stop Buffer', 'Structural Invalidation Level ± (0.5 to 1.0 × ATR)'],
      ],
      nextBookTitle: 'Series III: Fundamental Analysis & Valuation',
      nextBookHref: '/study/fundamental-analysis',
      nextBookNote:
        'Next, learn how to read Indian financial statements, spot high-ROCE compounders, avoid accounting red flags, and value businesses with a Margin of Safety.',
    }),
  ],
  glossary: [
    { term: 'Market Structure', definition: 'The sequence of swing highs and swing lows defining uptrend, downtrend, or range.' },
    { term: 'Polarity', definition: 'Tendency of broken resistance to become support and broken support to become resistance.' },
    { term: 'VWAP', definition: 'Volume Weighted Average Price—the intraday institutional fair-value benchmark.' },
    { term: 'ATR (14)', definition: 'Average True Range—measures average price volatility per candle.' },
    { term: 'CHoCH', definition: 'Change of Character—first structural break warning that an existing trend may be shifting.' },
    { term: 'Bull Trap', definition: 'A failed breakout above resistance that reverses sharply back into the prior range.' },
  ],
};
