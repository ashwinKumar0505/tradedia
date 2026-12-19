/**
 * Static metadata dataset for Track 02 (Beginner): Series V–VIII workbooks.
 * Retained as a cohesive static catalog dataset; full 28-page bodies are dynamically imported per book.
 */
import type { StudyBookSummary } from '../types';
import { STUDY_LIBRARY_UPDATED_ISO } from './studyConstants';

export const BEGINNER_STUDY_BOOKS: readonly StudyBookSummary[] = [
  {
    slug: 'chart-and-candlestick-patterns',
    seriesCode: 'Series V',
    title: 'Chart & Candlestick Patterns Playbook',
    subtitle: 'Practical Guide to Reversal, Continuation & Breakout Patterns in India',
    seoTitle: 'Chart & Candlestick Patterns Playbook – Stock Market Course | Tradedia',
    seoDescription:
      'Study our 28-page Chart & Candlestick Patterns Playbook covering reversal, continuation, and bilateral setups, fakeout traps, and volume confirmation on NSE.',
    keywords:
      'chart patterns playbook India, candlestick patterns course, reversal and continuation patterns, bull trap fakeout trading, head and shoulders double bottom, Tradedia study',
    level: 'Beginner',
    track: 'beginner',
    requiredTier: 'free',
    accentColor: '#0D9488',
    accentBg: 'from-[#083333] via-[#0F5B56] to-[#0D9488]',
    coverTagline: 'Reversals, Continuations, Triangles & Failure Traps',
    totalPages: 28,
    estimatedHours: '2.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Learners who know basic OHLC candles and want a clear, structured playbook for recognizing multi-candle and classical chart formations with objective invalidation rules.',
    faqs: [
      {
        q: 'Do I need to memorize all 21 chart patterns before reading this playbook?',
        a: 'No. This workbook groups patterns into reversal, continuation, and bilateral families so you learn the buyer-seller logic behind each structure rather than memorizing shapes blindly.',
      },
      {
        q: 'How does this book connect to the Tradedia Chart Pattern Library?',
        a: 'Every chapter pairs directly with our interactive visual library at /learn, the printable Chart Patterns PDF, and Guess the Chart drills so you can test recognition on synthetic charts.',
      },
      {
        q: 'Are the pattern examples live stock recommendations?',
        a: 'No. All examples use illustrative fictional Indian companies and synthetic price levels strictly for education. Tradedia is not SEBI-registered and does not issue buy or sell calls.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'multi-candle-reversal-patterns',
        title: 'Multi-Candle Reversal Patterns in Context',
        shortTitle: 'Multi-Candle Reversals',
        seoTitle: 'Chapter 1: Multi-Candle Reversal Patterns Explained | Tradedia Study',
        seoDescription:
          'Learn how Engulfing, Morning Star, Evening Star, Piercing Line, and Tweezer reversal patterns behave near key support and resistance zones on NSE charts.',
        keywords:
          'multi candle reversal patterns, morning star evening star, bullish bearish engulfing, piercing line dark cloud cover',
        summary:
          'Evaluate two- and three-candle reversal sequences using trend location, candle range, and follow-through confirmation.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 16,
        isFreePreview: true,
        objectives: [
          'Read momentum shifts inside Engulfing, Piercing, and Star formations',
          'Filter reversal candles by prior trend length and key price zones',
          'Wait for close confirmation instead of anticipating unfinished bars',
          'Identify invalidation points when a reversal setup fails',
        ],
        practiceHref: '/learn',
        practiceLabel: 'Open Interactive Pattern Library',
      },
      {
        number: 2,
        slug: 'bullish-and-bearish-continuation-patterns',
        title: 'Flags, Pennants & Continuation Patterns',
        shortTitle: 'Flags & Continuations',
        seoTitle: 'Chapter 2: Bull Flags, Pennants & Continuation Patterns | Tradedia Study',
        seoDescription:
          'Master continuation chart patterns—Bull Flags, Bear Flags, Pennants, and Cup & Handle bases—including volume contraction during pauses and breakout checks.',
        keywords:
          'bull flag chart pattern, pennant continuation pattern, cup and handle NSE, volume contraction pause',
        summary:
          'Spot orderly mid-trend pauses where profit-booking cools off on lighter volume before the prevailing trend attempts to resume.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 16,
        objectives: [
          'Distinguish healthy shallow flags from deep structural trend breaks',
          'Read volume dry-up inside a consolidation versus expansion on exit',
          'Measure classic flagpole and base-depth projections as illustrative guides',
          'Recognize the rounded accumulation anatomy of a Cup and Handle base',
        ],
        practiceHref: '/chart-patterns-pdf',
        practiceLabel: 'Download Chart Patterns PDF',
      },
      {
        number: 3,
        slug: 'classical-reversal-chart-patterns',
        title: 'Double Tops, Bottoms & Head and Shoulders',
        shortTitle: 'Classical Reversals',
        seoTitle: 'Chapter 3: Double Top, Double Bottom & Head and Shoulders | Tradedia Study',
        seoDescription:
          'Understand neckline rules, volume divergence, and retest anatomy for Double Tops, Double Bottoms, Triple Tops, and Head and Shoulders patterns in India.',
        keywords:
          'double top double bottom pattern, head and shoulders neckline, inverse head and shoulders, classical reversal patterns',
        summary:
          'Study multi-week turning-point formations and why a decisive neckline close is mandatory before treating a reversal as confirmed.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 18,
        objectives: [
          'Map swings, necklines, and symmetry in Double Tops and Double Bottoms',
          'Understand Head and Shoulders and Inverse Head and Shoulders structure',
          'Recognize why entering before the neckline break lowers reliability',
          'Evaluate volume contrast between the first peak and the weaker secondary peak',
        ],
        practiceHref: '/learn/double-top',
        practiceLabel: 'Inspect Double Top Lesson',
      },
      {
        number: 4,
        slug: 'triangles-wedges-and-bilateral-setups',
        title: 'Triangles, Wedges & Bilateral Breakouts',
        shortTitle: 'Triangles & Wedges',
        seoTitle: 'Chapter 4: Triangles, Wedges & Bilateral Chart Patterns | Tradedia Study',
        seoDescription:
          'Compare Ascending, Descending, and Symmetrical Triangles plus Rising and Falling Wedges—learn why bilateral compression requires waiting for resolution.',
        keywords:
          'ascending descending triangle pattern, symmetrical triangle breakout, rising falling wedge trading, bilateral chart patterns',
        summary:
          'Read converging price swings to anticipate volatility expansion without guessing breakout direction ahead of the closing bar.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 16,
        objectives: [
          'Compare Ascending, Descending, and Symmetrical Triangle psychology',
          'Identify Rising Wedges and Falling Wedges along with apex timing',
          'Avoid trading late compression inside the final 25% of a triangle apex',
          'Require a closing breakout plus relative volume before acting',
        ],
        practiceHref: '/guess-the-chart',
        practiceLabel: 'Practice in Guess the Chart',
      },
      {
        number: 5,
        slug: 'failed-patterns-and-fakeout-traps',
        title: 'Failed Patterns, Bull Traps & Invalidation',
        shortTitle: 'Failed Patterns & Traps',
        seoTitle: 'Chapter 5: Failed Chart Patterns, Bull Traps & Fakeouts | Tradedia Study',
        seoDescription:
          'Learn why chart patterns fail, how bull traps and bear traps form on low-volume breaks, and how strict invalidation protects simulated and live capital.',
        keywords:
          'failed chart patterns, bull trap bear trap NSE, breakout fakeout trading, pattern invalidation rules',
        summary:
          'Every chart pattern is probabilistic—understand common failure signatures so trapped breakouts become controlled, small lessons.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 16,
        objectives: [
          'Recognize classic warning signs of a low-conviction fakeout candle',
          'Understand why trapped breakout participants accelerate reversals',
          'Define objective invalidation levels before evaluating any chart shape',
          'Track pattern win rate alongside Risk-Reward rather than chasing perfection',
        ],
        practiceHref: '/blog/how-to-read-candlestick-charts',
        practiceLabel: 'Read Candlestick Guide',
      },
      {
        number: 6,
        slug: 'pattern-confluence-and-limit-order-plans',
        title: 'Combining Patterns with Volume & Limit Orders',
        shortTitle: 'Confluence & Execution',
        seoTitle: 'Chapter 6: Pattern Confluence, Volume & Limit Order Plans | Tradedia Study',
        seoDescription:
          'Combine chart patterns with trend alignment, volume, and Limit orders to build disciplined, rule-based simulated study plans on Indian equity charts.',
        keywords:
          'chart pattern confluence, limit order breakout entry, volume confirmation checklist, paper trading chart patterns',
        summary:
          'Assemble pattern structure, trend filters, relative volume, and Limit order mechanics into a repeatable educational execution checklist.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 16,
        objectives: [
          'Layer a 4-point confluence check: trend, zone, pattern, and volume',
          'Compare breakout-close entries against pullback-retest Limit entries',
          'Size every hypothetical position from the pattern invalidation distance',
          'Log pattern outcomes across 25+ simulated samples to spot personal edge',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Practice on Paper Trading',
      },
    ],
  },
  {
    slug: 'swing-trading-playbook',
    seriesCode: 'Series VI',
    title: 'Swing Trading Playbook for Indian Equities',
    subtitle: 'Step-by-Step EOD Workflows, Pullbacks & Breakouts on NSE Stocks',
    seoTitle: 'Swing Trading Playbook India – EOD NSE Course Workbook | Tradedia',
    seoDescription:
      'Learn swing trading for Indian stocks in this 28-page workbook: CNC vs MTF, liquid Nifty 500 selection, EMA pullbacks, breakouts, gap risk, and EOD routines.',
    keywords:
      'swing trading course India, swing trading playbook NSE, CNC vs MTF swing trading, EMA 20 pullback strategy, Nifty 500 EOD screener, Tradedia study',
    level: 'Beginner to Intermediate',
    track: 'beginner',
    requiredTier: 'free',
    accentColor: '#2563EB',
    accentBg: 'from-[#0D1E4A] via-[#1B3C87] to-[#2563EB]',
    coverTagline: 'CNC vs MTF, EOD Screening, Pullbacks & Gap-Risk Control',
    totalPages: 28,
    estimatedHours: '3 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Working professionals, students, and developing traders who want a calm end-of-day (EOD) swing trading workflow lasting a few days to a few weeks without watching ticks all day.',
    faqs: [
      {
        q: 'How much time per day does an EOD swing trading routine take?',
        a: 'A structured EOD swing workflow typically takes 25–40 minutes after the 3:30 PM IST NSE close, plus a 20-minute weekend review to update watchlists and journal logs.',
      },
      {
        q: 'Should beginners use MTF leverage for swing trading?',
        a: 'This workbook recommends starting exclusively with unleveraged Delivery (CNC) in paper trading. MTF adds daily financing interest, margin-call risk, and magnified losses during overnight gaps.',
      },
      {
        q: 'Does this playbook cover Tradedia swing screener setups?',
        a: 'Yes. It explains the textbook mechanics behind EMA 20/50/200 pullbacks, 20-day volume breakouts, retests, and Bollinger squeezes using fictional examples, matching /swing-trading-stock-screener.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'how-swing-trading-works-in-india',
        title: 'How Swing Trading Works on NSE (CNC vs MTF)',
        shortTitle: 'Swing Basics & CNC vs MTF',
        seoTitle: 'Chapter 1: Swing Trading in India – CNC vs MTF Explained | Tradedia Study',
        seoDescription:
          'Understand swing trading holding horizons, compare Delivery (CNC) vs Margin Trading Facility (MTF) costs and risks, and see why EOD charts suit busy learners.',
        keywords:
          'what is swing trading India, CNC vs MTF charges, delivery swing trading NSE, MTF interest risk',
        summary:
          'Define the swing trading horizon, compare unleveraged CNC with MTF financing, and understand the cost structure of multi-day equity positions.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 16,
        isFreePreview: true,
        objectives: [
          'Compare intraday, swing, positional, and long-term investing horizons',
          'Calculate illustrative CNC statutory charges versus MTF daily interest',
          'Understand why daily closing candles filter out intraday noise',
          'Recognize overnight pledge, margin, and gap risks under leveraged MTF',
        ],
        practiceHref: '/help/cnc-vs-mis',
        practiceLabel: 'Read CNC vs MIS Guide',
      },
      {
        number: 2,
        slug: 'selecting-liquid-nifty-500-stocks',
        title: 'Building a Liquid Nifty 500 Swing Watchlist',
        shortTitle: 'Watchlist & Liquidity',
        seoTitle: 'Chapter 2: Building a Liquid Nifty 500 Swing Watchlist | Tradedia Study',
        seoDescription:
          'Filter NSE equities safely for swing study using average daily turnover, bid-ask spreads, ATR volatility, circuit limits, and focused watchlist sizing.',
        keywords:
          'Nifty 500 swing watchlist, average daily turnover NSE, how to select stocks for swing trading, liquidity filter India',
        summary:
          'Narrow 500+ listed stocks down to a clean, liquid 15–25 stock focus list using objective turnover, volatility, and trend filters.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 16,
        objectives: [
          'Measure stock liquidity using average daily rupee turnover, not share count',
          'Avoid illiquid counters prone to wide spreads and 2%–5% circuit locks',
          'Check ATR% to separate sluggish stocks from overly erratic movers',
          'Organize a two-tier watchlist: core universe versus active near-trigger list',
        ],
        practiceHref: '/swing-trading-stock-screener',
        practiceLabel: 'Explore Swing Screener Guide',
      },
      {
        number: 3,
        slug: 'ema-pullback-and-trend-continuation',
        title: 'EMA 20/50/200 Pullback & Retest Frameworks',
        shortTitle: 'EMA Pullbacks & Retests',
        seoTitle: 'Chapter 3: EMA 20/50/200 Pullback Swing Strategy | Tradedia Study',
        seoDescription:
          'Learn how golden EMA 20/50/200 stack alignment, shallow pullbacks to EMA 20, RSI 40–65 resets, and breakout retests work conceptually in swing trading.',
        keywords:
          'EMA 20 50 200 pullback strategy, RSI swing trading range, breakout retest swing, trend continuation NSE',
        summary:
          'Study why entering an established uptrend on a calm pullback offers tighter structural invalidation than chasing extended green candles.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 18,
        objectives: [
          'Verify golden trend alignment (Close > EMA 20 > EMA 50 > EMA 200)',
          'Spot orderly low-volume pullbacks resting near the rising EMA 20 zone',
          'Use RSI recovery inside the bullish 40–65 band and +DI > −DI for context',
          'Compare first-pullback retests after breakouts against late 4th-wave dips',
        ],
        practiceHref: '/stock-technical-analysis',
        practiceLabel: 'Study Technical Analysis Methodology',
      },
      {
        number: 4,
        slug: 'breakouts-and-bollinger-squeeze-setups',
        title: '20-Day Breakouts & Volatility Squeeze Expansion',
        shortTitle: 'Breakouts & Squeezes',
        seoTitle: 'Chapter 4: 20-Day Breakouts & Bollinger Squeeze Swing Setups | Tradedia Study',
        seoDescription:
          'Study 20-day range breakouts, Bollinger Band width squeezes, relative volume thresholds, and ADX trend confirmation for multi-day Indian equity charts.',
        keywords:
          '20 day breakout strategy, Bollinger band squeeze breakout, volatility contraction pattern, relative volume swing trading',
        summary:
          'Learn how periods of tight volatility contraction often precede sharp directional expansion—and how volume separates real breaks from drift.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 18,
        objectives: [
          'Identify clean 20-day consolidation highs with tight closing ranges',
          'Measure volatility compression using Bollinger Band width and %B',
          'Confirm expansion using relative volume (e.g., ≥ 1.25×–1.35× 20-day mean)',
          'Understand why high-close bars (top 30%–35% of range) show stronger demand',
        ],
        practiceHref: '/blog/ai-stock-screener-for-swing-trading',
        practiceLabel: 'Read Swing Screener Guide',
      },
      {
        number: 5,
        slug: 'entries-limit-orders-and-gap-risk',
        title: 'Entry Zones, Limit Orders & Overnight Gap Risk',
        shortTitle: 'Limit Orders & Gap Risk',
        seoTitle: 'Chapter 5: Limit Orders, Entry Zones & Overnight Gap Risk | Tradedia Study',
        seoDescription:
          'Protect your swing execution using disciplined Limit orders, avoiding the noisy 9:15 AM open, and sizing for earnings announcements and overnight NSE gaps.',
        keywords:
          'overnight gap risk swing trading, limit order vs market order NSE, earnings gap risk India, AMO swing order',
        summary:
          'Overnight news and quarterly results can jump right past a stop-loss—learn practical execution and sizing habits to stay resilient.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 18,
        objectives: [
          'Use Limit orders inside predefined entry zones to avoid chasing gaps',
          'Check quarterly result dates, RBI policy days, and ex-dividend dates',
          'Calculate realistic gap-down impact when a stock opens 5% below a stop',
          'Cap total correlated sector exposure across simultaneous open swings',
        ],
        practiceHref: '/help/order-types-explained',
        practiceLabel: 'Review NSE Order Types',
      },
      {
        number: 6,
        slug: 'managing-swings-and-weekend-routine',
        title: 'Managing Open Swings & Weekly EOD Routine',
        shortTitle: 'Managing Swings & Routine',
        seoTitle: 'Chapter 6: Managing Open Swings & Weekly EOD Routine | Tradedia Study',
        seoDescription:
          'Design a calm 30-minute post-market routine covering trailing stops, partial profit booking, time stops, and weekend journaling for Indian swing learners.',
        keywords:
          'swing trading routine India, trailing stop loss EMA 20, time stop swing trading, weekly trading journal',
        summary:
          'Turn scattered after-hours chart scrolling into a repeatable 5-step EOD checklist and structured weekend review.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 16,
        objectives: [
          'Apply time stops when a swing thesis stalls for 10–14 sessions without moving',
          'Compare scaling out at 1.5R–2R versus trailing below swing lows or EMA 20',
          'Follow a 5-step post-market EOD checklist (open trades before new scans)',
          'Audit win rate, average R, and rule adherence each weekend in your journal',
        ],
        practiceHref: '/tools/stock-profit-calculator',
        practiceLabel: 'Calculate Net INR P&L',
      },
    ],
  },
  {
    slug: 'intraday-trading-foundations',
    seriesCode: 'Series VII',
    title: 'Intraday Trading Foundations (NSE)',
    subtitle: 'Session Structure, VWAP, Opening Range & MIS Risk Discipline',
    seoTitle: 'Intraday Trading Foundations India – NSE MIS Workbook | Tradedia Study',
    seoDescription:
      'Study NSE intraday trading mechanics: 9:00–3:30 session phases, stock selection, 15-min ORB, Session VWAP, 5x MIS charges, auto square-off, and loss limits.',
    keywords:
      'intraday trading course India, NSE intraday basics, opening range breakout 15 min, session VWAP strategy, MIS 5x leverage charges, Tradedia study',
    level: 'Beginner to Intermediate',
    track: 'beginner',
    requiredTier: 'free',
    accentColor: '#D97706',
    accentBg: 'from-[#452103] via-[#7C3E06] to-[#D97706]',
    coverTagline: 'Session Anatomy, ORB, VWAP & Strict MIS Risk Controls',
    totalPages: 28,
    estimatedHours: '2.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Learners who already understand spot-equity basics and want a sober, risk-first textbook on how NSE cash-equity intraday sessions work before testing MIS trades virtually.',
    faqs: [
      {
        q: 'Is intraday equity trading recommended for complete beginners?',
        a: 'No. Because intraday compresses decisions into minutes and amplifies friction and emotions, learners should first master Delivery (CNC) swing execution in paper trading and follow strict daily loss caps.',
      },
      {
        q: 'Does this workbook cover the SEBI study on retail intraday traders?',
        a: 'Yes. It highlights why high turnover, unhedged leverage, and frequent small losses hurt retail outcomes, and stresses practicing solely on simulated capital without chasing quick profits.',
      },
      {
        q: 'Why does the workbook focus on 15-minute candles instead of 1-minute charts?',
        a: '15-minute bars filter out erratic tick noise and false whipsaws while aligning directly with Tradedia’s 15-minute Intraday Screener methodology documented at /intraday-stock-screener.',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'nse-intraday-session-anatomy',
        title: 'NSE Intraday Session Anatomy (9:00–3:30 IST)',
        shortTitle: 'NSE Session Anatomy',
        seoTitle: 'Chapter 1: NSE Intraday Session Timings & Phases | Tradedia Study',
        seoDescription:
          'Break down every phase of the NSE trading day—pre-open auction, opening volatility, midday lull, afternoon trend, and the 3:15 PM MIS square-off window.',
        keywords:
          'NSE intraday session timings, pre open market 9:00 to 9:15, intraday volatility windows India, MIS auto square off time',
        summary:
          'Understand how liquidity, spreads, and volatility shift across the four distinct phases of a single NSE cash-equity session.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 15,
        isFreePreview: true,
        objectives: [
          'Explain the 9:00–9:08 order collection and 9:08–9:12 matching pre-open slots',
          'Contrast opening discovery (9:15–10:15) with the quieter midday lull (11:30–13:30)',
          'Understand why 14:45 IST is a prudent cutoff for fresh intraday entries',
          'Plan exits comfortably ahead of broker 3:15–3:20 PM IST auto square-off',
        ],
        practiceHref: '/help/nse-market-timings-and-amo',
        practiceLabel: 'Read NSE Market Timings Guide',
      },
      {
        number: 2,
        slug: 'intraday-stock-selection-and-liquidity',
        title: 'Intraday Stock Selection, Volume & Spreads',
        shortTitle: 'Stock Selection & Volume',
        seoTitle: 'Chapter 2: Intraday Stock Selection & Liquidity (NSE) | Tradedia Study',
        seoDescription:
          'Learn how to narrow the NSE universe to liquid, "in-play" intraday study candidates using relative volume, tight spreads, beta, and intraday range (ATR).',
        keywords:
          'intraday stock selection India, relative volume RVOL intraday, bid ask spread intraday, liquid NSE stocks',
        summary:
          'Without liquidity and a catalyst for movement, even a textbook intraday setup stalls—learn objective pre-market filtering criteria.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 16,
        objectives: [
          'Restrict intraday study to top liquid counters with tight percentage spreads',
          'Compute Relative Volume (RVOL) to verify genuine institutional participation',
          'Check pre-open gap size and daily ATR to confirm enough intraday room',
          'Limit live screen tracking to 2–4 focused tickers to prevent decision fatigue',
        ],
        practiceHref: '/intraday-stock-screener',
        practiceLabel: 'Explore 15-Min Intraday Scanner',
      },
      {
        number: 3,
        slug: 'opening-range-breakout-framework',
        title: 'Opening Range Breakout (ORB) Study Framework',
        shortTitle: 'Opening Range Breakout',
        seoTitle: 'Chapter 3: Opening Range Breakout (ORB) 15-Min Framework | Tradedia Study',
        seoDescription:
          'Study the 30-minute (two 15m bars) Opening Range Breakout framework: defining ORB High/Low, VWAP alignment, volume filters, and avoiding wide-range traps.',
        keywords:
          'opening range breakout strategy NSE, 15 minute ORB trading, ORB with VWAP filter, intraday breakout rules',
        summary:
          'Learn how the initial 9:15–9:45 IST auction frames the day’s first battleground and why range width and volume govern breakout quality.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 16,
        objectives: [
          'Mark the 9:15–9:45 IST Opening Range using two completed 15-minute candles',
          'Filter ORB breaks with Session VWAP, EMA 20 alignment, and relative volume',
          'Skip exhausted openings where the first 30 minutes already exceed 70% of daily ATR',
          'Wait for a completed candle close rather than jumping on an intrabar wick',
        ],
        practiceHref: '/blog/intraday-stock-screener-guide',
        practiceLabel: 'Read Intraday Screener Guide',
      },
      {
        number: 4,
        slug: 'session-vwap-and-ema-pullbacks',
        title: 'Session VWAP & EMA-9 Pullback Concepts',
        shortTitle: 'VWAP & EMA-9 Pullbacks',
        seoTitle: 'Chapter 4: Session VWAP & EMA-9 Intraday Pullbacks | Tradedia Study',
        seoDescription:
          'Understand how Session VWAP resets daily as an institutional average price, and how intraday traders study pullbacks toward EMA 9 and VWAP in trending sessions.',
        keywords:
          'session VWAP intraday strategy, EMA 9 VWAP pullback, VWAP calculation explained, intraday trend vs chop',
        summary:
          'Compare VWAP behavior on clean trend days versus choppy range-bound days where flat VWAP whipsaws impatient entries.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 16,
        objectives: [
          'Compute VWAP conceptually from cumulative (Typical Price × Volume) ÷ Volume',
          'Distinguish a sloping trending VWAP from a flat, sideways chop VWAP',
          'Study structured pullbacks toward EMA 9 / VWAP after an initial impulse move',
          'Understand why short-term RSI 50–68 and rising MACD histogram aid confirmation',
        ],
        practiceHref: '/intraday-stock-screener',
        practiceLabel: 'See VWAP Pullback Methodology',
      },
      {
        number: 5,
        slug: 'mis-leverage-charges-and-square-off',
        title: '5x MIS Leverage, Charges & Auto Square-Off',
        shortTitle: 'MIS Leverage & Charges',
        seoTitle: 'Chapter 5: 5x MIS Leverage, Intraday Charges & Square-Off | Tradedia Study',
        seoDescription:
          'See how SEBI 5x peak-margin MIS leverage multiplies both gains and losses, how intraday brokerage/STT/GST eat small scalps, and how auto square-off works.',
        keywords:
          'MIS 5x leverage India, intraday trading charges calculation, peak margin rule SEBI, auto square off penalty',
        summary:
          'Leverage is a double-edged sword: run exact rupee math showing how a 1% stock dip equals a 5% margin hit before statutory charges.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 16,
        objectives: [
          'Calculate notional exposure versus margin posted under 5x MIS leverage',
          'Size trades from rupee stop-loss risk, never from maximum buying power',
          'Compute breakeven ticks after brokerage, intraday STT (sell side), and GST',
          'Avoid call-and-trade auto square-off fees by closing positions by 3:10 PM IST',
        ],
        practiceHref: '/help/paper-trading-charges',
        practiceLabel: 'Inspect Simulated Charge Breakdown',
      },
      {
        number: 6,
        slug: 'intraday-daily-loss-limits-and-review',
        title: 'Daily Loss Caps, Overtrading & Post-Market Audit',
        shortTitle: 'Loss Caps & Audit',
        seoTitle: 'Chapter 6: Intraday Daily Loss Caps & Overtrading Control | Tradedia Study',
        seoDescription:
          'Build hard intraday guardrails—max 2% daily loss lock, 2–3 trade caps, cooldown timers, and a 10-minute post-market audit—to stay disciplined on NSE sessions.',
        keywords:
          'intraday daily loss limit, how to stop overtrading India, intraday trading journal, post market review',
        summary:
          'Surviving intraday sessions is mostly about knowing when to stop clicking—install mechanical shut-off rules before the 9:15 AM bell.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 15,
        objectives: [
          'Set a non-negotiable daily loss limit (e.g., 2R) and weekly drawdown cap',
          'Cap total trades per session (e.g., 2–3 setups) to prevent boredom clicking',
          'Use a 30-minute mandatory cooldown after any stopped-out intraday trade',
          'Score every session on process adherence alongside net P&L after fees',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Practice in Virtual Simulator',
      },
    ],
  },
  {
    slug: 'paper-trading-to-live-markets-blueprint',
    seriesCode: 'Series VIII',
    title: 'Paper Trading to Live Markets: 90-Day Blueprint',
    subtitle: 'A Structured Roadmap from Virtual Practice to Disciplined Execution',
    seoTitle: 'Paper Trading to Live Markets 90-Day Blueprint India | Tradedia Study',
    seoDescription:
      'Follow our trending 90-day paper trading to live markets blueprint: 30-day habits, 30-sample setup testing, readiness gates, slippage, and micro-sizing safely.',
    keywords:
      'paper trading to live trading, 90 day paper trading plan, how to practice paper trading India, paper trading vs real trading, stock market simulator roadmap, Tradedia study',
    level: 'Beginner',
    track: 'beginner',
    requiredTier: 'free',
    badge: 'Trending',
    accentColor: '#059669',
    accentBg: 'from-[#052E22] via-[#0B5942] to-[#059669]',
    coverTagline: '30-60-90 Day Roadmap, Readiness Gates & Micro-Sizing',
    totalPages: 28,
    estimatedHours: '2.5 hrs',
    updatedAt: STUDY_LIBRARY_UPDATED_ISO,
    whoIsItFor:
      'Paper traders who want a concrete, milestone-driven 90-day plan instead of clicking random virtual trades—knowing honestly when they are ready (and not ready) to start small.',
    faqs: [
      {
        q: 'Why is 90 days recommended before transitioning from paper to live trading?',
        a: 'Ninety calendar days (~60 NSE trading sessions) exposes you to trending, choppy, and pullback regimes and gives you enough time to log at least 30 disciplined sample trades instead of judging from a lucky week.',
      },
      {
        q: 'Does passing the 90-day paper blueprint guarantee profits in live markets?',
        a: 'No. Real-money emotions, live order-book slippage, and changing market regimes differ from simulation. The blueprint verifies process discipline and risk habits—not guaranteed returns.',
      },
      {
        q: 'How much virtual capital should I practice with during the 90 days?',
        a: 'Set your virtual position sizing to match the realistic rupee amount you would actually feel comfortable deploying later (for instance, practicing with ₹50,000–₹1,00,000 rules even if your simulator allows up to ₹50,00,000).',
      },
    ],
    chapters: [
      {
        number: 1,
        slug: 'why-most-learners-misuse-paper-trading',
        title: 'Why Most Learners Misuse Paper Trading',
        shortTitle: 'Paper Trading Mistakes',
        seoTitle: 'Chapter 1: Why Most Learners Misuse Paper Trading | Tradedia Study',
        seoDescription:
          'Avoid the 5 traps that make virtual practice useless—oversized ₹50L bets, wallet-reset hiding, skipping stops, random tickers, and ignoring fees—and fix them.',
        keywords:
          'paper trading mistakes India, how to paper trade properly, virtual trading rules, realistic paper trading capital',
        summary:
          'Treat your simulator like a flight cockpit, not a video game—diagnose the habits that make paper profits vanish in live markets.',
        startPage: 3,
        endPage: 6,
        readingMinutes: 15,
        isFreePreview: true,
        objectives: [
          'Spot the five most common paper-trading bad habits early',
          'Match simulated position size to your realistic future capital tier',
          'Understand why resetting a wallet to erase red trades destroys feedback',
          'Commit to a written 90-day learning contract with measurable rules',
        ],
        practiceHref: '/paper-trading-india',
        practiceLabel: 'Start Structured Paper Trading',
      },
      {
        number: 2,
        slug: 'days-1-to-30-mechanics-and-habits',
        title: 'Days 1–30: Order Mechanics, Costs & Habits',
        shortTitle: 'Days 1–30: Mechanics',
        seoTitle: 'Chapter 2: Days 1–30 Paper Trading Mechanics & Habits | Tradedia Study',
        seoDescription:
          'Phase 1 of the 90-day blueprint: master Market, Limit, and AMO orders, CNC vs MIS tags, statutory fee math, and daily journaling on tiny simulated sizes.',
        keywords:
          'first 30 days paper trading, paper trading checklist India, learn order execution NSE, trading habit building',
        summary:
          'Your first month is about zero operational mistakes—placing accurate orders, verifying charges, and logging every trade without chasing profit.',
        startPage: 7,
        endPage: 10,
        readingMinutes: 15,
        objectives: [
          'Execute Market, Limit, and AMO Delivery (CNC) orders without entry errors',
          'Verify simulated brokerage, STT, stamp duty, and GST on every closed trade',
          'Eliminate fat-finger quantity errors and accidental MIS vs CNC toggles',
          'Complete a 10-minute end-of-day journal entry for 20 straight sessions',
        ],
        practiceHref: '/help/first-paper-trade',
        practiceLabel: 'Read First Paper Trade Guide',
      },
      {
        number: 3,
        slug: 'days-31-to-60-one-setup-thirty-samples',
        title: 'Days 31–60: One Setup & 30-Sample Validation',
        shortTitle: 'Days 31–60: One Setup',
        seoTitle: 'Chapter 3: Days 31–60 One Setup & 30-Sample Validation | Tradedia Study',
        seoDescription:
          'Phase 2 of the 90-day blueprint: stop strategy-hopping, commit to one repeatable NSE setup with fixed 1% virtual risk, and collect 30 clean logged trades.',
        keywords:
          '30 trade sample rule, stop strategy hopping, one trading setup mastery, position sizing 1 percent rule',
        summary:
          'Jumping between five indicators hides whether any single rule works—isolate one setup and gather 30 statistically meaningful samples.',
        startPage: 11,
        endPage: 14,
        readingMinutes: 16,
        objectives: [
          'Write a 1-page specification for a single setup (trigger, filter, invalidation)',
          'Keep risk fixed at 0.5%–1% per trade across the full 30-trade block',
          'Tag every trade as A-grade (in-plan) or impulse (out-of-plan) in your log',
          'Resist tweaking rules mid-batch until at least 20–30 samples finish',
        ],
        practiceHref: '/blog/complete-guide-to-paper-trading-in-india',
        practiceLabel: 'Read Complete Paper Trading Guide',
      },
      {
        number: 4,
        slug: 'days-61-to-90-consistency-and-readiness',
        title: 'Days 61–90: Stress-Testing & Readiness Gates',
        shortTitle: 'Days 61–90: Readiness',
        seoTitle: 'Chapter 4: Days 61–90 Readiness Scorecard & Audit | Tradedia Study',
        seoDescription:
          'Phase 3 of the 90-day blueprint: evaluate drawdown, fee drag, rule-adherence score, and an objective 7-point readiness scorecard before going live.',
        keywords:
          'when to switch from paper to live trading, trading readiness checklist, rule adherence score, fee drag calculation',
        summary:
          'Replace "I feel ready" with a strict, pass/fail 7-point readiness audit covering drawdown, zero impulse streaks, and net post-fee results.',
        startPage: 15,
        endPage: 18,
        readingMinutes: 16,
        objectives: [
          'Audit five metrics: rule adherence %, win rate, avg R, max drawdown, fee drag',
          'Score at least 85%+ rule adherence across 20 consecutive virtual trades',
          'Confirm zero emotional wallet resets during a simulated losing streak',
          'Know exactly how to repeat Phase 2 calmly if a gate fails',
        ],
        practiceHref: '/tools/stock-profit-calculator',
        practiceLabel: 'Audit Net Return & Fee Drag',
      },
      {
        number: 5,
        slug: 'paper-vs-real-psychology-and-slippage',
        title: 'Paper vs Real: Emotions, Slippage & Contract Notes',
        shortTitle: 'Paper vs Real Gap',
        seoTitle: 'Chapter 5: Paper vs Real Trading – Psychology & Slippage | Tradedia Study',
        seoDescription:
          'Understand the real-world friction simulators cannot fully replicate: cortisol spikes, partial fills, bid-ask slippage, DP charges, and reading contract notes.',
        keywords:
          'paper trading vs real trading psychology, slippage partial fills NSE, how to read contract note India, DP charges CDSL',
        summary:
          'Bridge the gap honestly by studying the exact emotional, execution, and billing differences that show up on your very first live order.',
        startPage: 19,
        endPage: 22,
        readingMinutes: 16,
        objectives: [
          'Understand why losing real ₹500 hurts more than losing virtual ₹50,000',
          'Account for real slippage, partial fills, and fast-moving Limit rejections',
          'Verify NSE/BSE contract notes, DP charges on delivery sells, and T+1 credits',
          'Keep an "emotion temperature" column (1–5) beside your first live trades',
        ],
        practiceHref: '/blog/paper-trading-vs-real-trading',
        practiceLabel: 'Read Paper vs Real Article',
      },
      {
        number: 6,
        slug: 'scaling-capital-and-avoiding-relapse',
        title: 'Micro-Sizing, Scaling Capital & Avoiding Relapse',
        shortTitle: 'Micro-Sizing & Scaling',
        seoTitle: 'Chapter 6: Micro-Sizing & Scaling Up Safely in India | Tradedia Study',
        seoDescription:
          'Learn how disciplined traders transition from paper to micro-sized live CNC positions, scale capital in earned steps, and step back to simulation on drawdowns.',
        keywords:
          'how to scale trading capital safely, micro sizing first live trade, risk ladder trading, drawdown step down rule',
        summary:
          'Start with embarrassingly small risk—buy 1–5 shares to train your nervous system—and earn every future step up in size through data.',
        startPage: 23,
        endPage: 26,
        readingMinutes: 15,
        objectives: [
          'Start live with 10%–20% of planned capital using unleveraged CNC only',
          'Define a step-up ladder (scale size only after 20+ disciplined, net-positive trades)',
          'Define a step-down circuit breaker (cut size 50% or return to paper at −8% DD)',
          'Keep separate paper-trading sandboxes whenever testing a brand-new setup',
        ],
        practiceHref: '/help/virtual-capital',
        practiceLabel: 'Learn About Virtual Capital Limits',
      },
    ],
  },
];
