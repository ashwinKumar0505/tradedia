/**
 * Static educational dataset for Series X: Advanced Price Action & Order Flow (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const ADVANCED_PRICE_ACTION_ORDER_FLOW_BOOK: StudyBookDocument = {
  slug: 'advanced-price-action-and-order-flow',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series X',
      bookTitle: 'Advanced Price Action & Order Flow',
      subtitle: 'Market Depth, Liquidity Sweeps, Volatility Regimes & Execution Quality',
      whoIsItFor:
        'Experienced learners ready to look beneath candlestick surfaces into the live order book, liquidity pockets, gap mechanics, and execution-cost realities of Indian equities.',
      studyTips: [
        'Observe live Level 2 bid–ask ladders on both a liquid Nifty 50 stock and a thinner midcap during NSE market hours.',
        'Treat Wyckoff stages, liquidity sweeps, and gap types as descriptive structural lenses—never standalone signals without risk rules.',
        'Practice calculating weighted-average fill prices and SL trigger-to-limit buffers inside Tradedia’s virtual desk before risking real capital.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'market-depth-and-order-book-mechanics',
      chapterTitle: 'Reading Level 2 Market Depth & Order Queues',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish liquidity makers (resting Limit orders) from takers (Market orders)',
              'Explain NSE’s price-time priority matching algorithm clearly',
              'Interpret 5-level / 20-level depth to measure spread and instantaneous liquidity',
              'Avoid misreading total bid/ask ratios distorted by distant or cancelled quotes',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Makers vs Takers: How Price Actually Moves One Tick',
            paragraphs: [
              'A common misconception is that prices rise because "there are more buyers than sellers." Every executed trade on NSE involves an exact buyer and seller matching the exact same number of shares. What actually moves price upward or downward is urgency—the balance between passive and aggressive orders.',
              'Liquidity Makers place resting Limit orders into the order book and wait for someone to cross the spread (e.g., Buy Limit below LTP or Sell Limit above LTP). Liquidity Takers place aggressive Market orders (or marketable Limit orders) that immediately consume the best resting queue. Price moves up one tick only when aggressive buyers buy every single resting share at the Best Ask.',
            ],
            bullets: [
              'Best Bid: Highest price any resting buyer is currently willing to pay.',
              'Best Ask (Offer): Lowest price any resting seller is currently willing to accept.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'order-book-depth',
            caption: 'Figure 1.1 — Level 2 Bid–Ask Order Book Depth & Instantaneous Spread (₹499.90 / ₹500.05)',
          },
          {
            kind: 'section',
            number: '1.2',
            heading: 'Price–Time Priority & Disclosed Quantity on NSE',
            paragraphs: [
              'NSE’s continuous matching engine matches incoming orders strictly by Price–Time Priority (FIFO). First, the most aggressive price goes to the front of the queue (highest bid for buyers, lowest ask for sellers). Second, when multiple traders place Limit orders at the exact same price—say ₹499.90—the order timestamped earliest fills first.',
              'Large institutional desks rarely display a 2,00,000-share Limit order at once because rivals would front-run it. Instead, they use NSE’s Disclosed Quantity (iceberg-style) feature—showing only a small visible slice (typically at least 10% of total order size in cash equities) that automatically refreshes each time the visible slice fills.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Why Total Bid–Ask Quantity Ratios Mislead Traders',
            paragraphs: [
              'Many retail terminals highlight a colorful bar at the bottom of the 5-level depth window: "Total Buy Qty: 4,20,000 vs Total Sell Qty: 1,80,000." Treating that ratio as an automatic buy signal is a classic order-book trap. Unlike executed volume, resting Limit orders cost nothing to place, modify, or cancel in milliseconds.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Typical Level 2 Depth Profile: Liquid Large-Cap vs Thin Midcap',
            headers: ['Depth Characteristic', 'Liquid Nifty 50 Stock', 'Thinly Traded Mid/Small-Cap'],
            rows: [
              ['Bid–Ask Spread', '₹0.05 – ₹0.25 (0.01% – 0.04%)', '₹0.80 – ₹4.00+ (0.25% – 1.00%+)'],
              ['Top-5 Level Value', 'Often ₹50 lakh – ₹5 crore+', 'Often ₹3 lakh – ₹15 lakh'],
              ['Price Gap Between Levels', 'Continuous tick-by-tick', 'Hollow gaps (e.g., ₹320.20 → ₹320.60)'],
              ['Best Order Approach', 'Limit or marketable Limit', 'Strict Limit orders; avoid Market'],
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: The Phantom Bid Wall (Deccan Textiles Ltd.)',
            body: [
              'Deccan Textiles Ltd. trades at ₹250.00. Total Buy Qty reads 6,00,000 vs Total Sell Qty 2,10,000—a nearly 3:1 ratio. Inspecting deeper 20-level depth shows 4,50,000 of those bids sit far below at ₹238–₹240 (bargain hunters or passive quotes), while aggressive sellers keep hitting the ₹249.95 bid.',
              'If a trader buys blindly on the 3:1 total bid ratio, price can still slide straight from ₹250 to ₹244 before those distant bids ever engage—or get pulled. Use depth to gauge spread and nearby fill capacity, not as a directional crystal ball.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Pairing Depth with Executed Tape & Volume',
            paragraphs: [
              'Resting depth represents "intent" (which can vanish instantly); executed volume represents "commitment" (actual capital changing hands). The most trustworthy microstructure clue is watching whether a heavy visible ask wall at a key resistance price actually gets chewed through by steady, repeated trades—or whether price bounces away on rising volume.',
            ],
          },
          {
            kind: 'check',
            question: 'Under NSE’s price–time priority matching rules, what happens when Trader A enters a Buy Limit at ₹500.00 at 10:01:02 and Trader B enters a Buy Limit at ₹500.05 at 10:01:10?',
            options: [
              'Trader A fills first because Trader A arrived earlier',
              'Trader B fills first because price priority beats time priority (₹500.05 is a higher bid than ₹500.00)',
              'Both orders split the incoming sell quantity 50/50',
              'NSE cancels the smaller order automatically',
            ],
            correctIndex: 1,
            explanation:
              'Price priority always supersedes time priority. Time priority (FIFO) breaks ties only among orders sitting at the exact same price level.',
          },
          {
            kind: 'practice',
            title: 'Inspect Live Quotes & Practice Limit Placement',
            description: 'Observe real-time NSE spreads and rehearse disciplined Limit vs Market order placement in Tradedia’s simulator.',
            href: '/paper-trading-india',
            ctaLabel: 'Explore Paper Trading Workspace',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'wyckoff-phases-and-institutional-footprints',
      chapterTitle: 'Wyckoff Phases & Accumulation–Distribution',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Apply Wyckoff’s Law of Effort (volume) versus Result (price progress)',
              'Trace the four cycle stages: Accumulation, Markup, Distribution, Markdown',
              'Recognize Stopping Volume, Secondary Tests, Springs, and Upthrusts (UTAD)',
              'Spot absorption when heavy volume produces unusually narrow candle bodies',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Wyckoff’s Three Laws & Institutional Constraints',
            paragraphs: [
              'An individual learner buying ₹50,000 of shares enters in a single click without disturbing the chart. By contrast, a domestic mutual fund deploying ₹300 crore into a midcap trading ₹60 crore per day cannot fire a single Market order—doing so would push the stock sharply higher against itself.',
              'To accumulate without excessive impact cost, large institutions build positions patiently inside sideways trading ranges over weeks or months. Richard Wyckoff summarized these recurring footprints through three foundational laws: Supply & Demand (imbalance drives price), Cause & Effect (longer sideways ranges generally build fuel for larger subsequent trends), and Effort vs Result (volume should harmonize with price movement).',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'market-structure',
            caption: 'Figure 2.1 — Structural Transition from Markup (HH/HL) to Distribution Breakdown (CHoCH → LH/LL)',
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'The Four-Stage Market Cycle & Key Structural Events',
            paragraphs: [
              'Wyckoff viewed broad stock swings as rotating through four descriptive stages: Accumulation (quiet buying after a decline), Markup (sustained higher-high/higher-low uptrend), Distribution (quiet selling into retail enthusiasm after a rally), and Markdown (sustained lower-high/lower-low decline).',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Signature Wyckoff Events & Volume-Spread Clues',
            headers: ['Wyckoff Event', 'Cycle Stage', 'Observable Price & Volume Footprint'],
            rows: [
              ['Stopping Volume', 'End of Markdown', 'Tall down-bar closing well off lows on 2.5×–4× volume'],
              ['Secondary Test (ST)', 'Accumulation', 'Gentle revisit of prior low on markedly shrinking volume'],
              ['Spring (Shakeout)', 'Late Accumulation', 'Brief dip below range support that snaps back inside fast'],
              ['Sign of Strength (SOS)', 'Markup Start', 'Wide bullish breakout close above range ceiling on heavy volume'],
              ['Upthrust (UTAD)', 'Late Distribution', 'Brief poke above range highs that stalls and closes back below'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Effort vs Result: Spotting Passive Absorption',
            paragraphs: [
              'When heavy volume (big effort) produces a tall, decisive candle closing near its extreme (big result), effort and result are in harmony—momentum is genuine. When massive volume occurs yet the candle closes with an unusually tight body or long opposing wick (tiny result), effort and result diverge.',
              'That divergence signals Absorption: aggressive market participants are dumping shares furiously, yet a quiet institutional buyer sitting passively with Limit orders is absorbing every share without letting price break down.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Reading Absorption on Konkan Metals Ltd.',
            body: [
              'After falling from ₹520 to ₹415 over six weeks, Konkan Metals Ltd. sells off intraday to ₹404 on 3.4× its 20-day average volume (massive selling effort), yet rebounds to close at ₹417 with a tiny ₹3 body (almost no net downward result).',
              'Five sessions later, price drifts back to ₹410 on just 0.55× average volume (a quiet Secondary Test), showing aggressive sellers are largely exhausted. A subsequent decisive close above the ₹445 range ceiling on 2.1× volume confirms the transition out of accumulation.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Descriptive Lens, Not a Predictive Guarantee',
            paragraphs: [
              'Remember that sideways ranges are notoriously ambiguous in real time: a consolidation after a downtrend can turn into Accumulation—or simply pause before another leg of Markdown (Re-distribution). Wait for clear structural confirmation (such as a close reclaiming the range after a Spring or breaking range resistance) and always respect your stop-loss.',
            ],
          },
          {
            kind: 'check',
            question: 'During a sustained downtrend, a stock hits a key support zone on 3.5× average volume yet finishes the day with a very narrow body closing near the top of its range. Under Wyckoff’s Law of Effort vs Result, what does this most likely indicate?',
            options: [
              'Complete absence of institutional interest',
              'A guaranteed 50% rally the very next morning',
              'Absorption—heavy aggressive selling effort was absorbed by strong passive buying demand',
              'An automatic upper circuit freeze',
            ],
            correctIndex: 2,
            explanation:
              'High volume with minimal downward progress indicates divergence between effort and result: passive buyers absorbed the wave of selling supply without letting price collapse.',
          },
          {
            kind: 'practice',
            title: 'Study Structural & Volume Patterns Further',
            description: 'Explore interactive guides on accumulation ranges, breakouts, and volume interpretation on Tradedia.',
            href: '/learn',
            ctaLabel: 'Browse Structural Patterns',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'liquidity-sweeps-and-stop-run-anatomy',
      chapterTitle: 'Liquidity Sweeps, Stop Runs & Failed Breaks',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Identify obvious resting-stop clusters (equal highs/lows, prior day high/low)',
              'Trace a Swing Failure Pattern (wick sweep + close back inside range)',
              'Protect your own stops using ATR buffers instead of exact round numbers',
              'Differentiate a healthy sweep from a genuine high-volume breakout',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Why Resting Stops Cluster in Predictable Pockets',
            paragraphs: [
              'Thousands of retail traders read the same textbook levels on every NSE chart: horizontal equal lows, horizontal equal highs, the prior day’s high and low, 52-week highs, and psychological round numbers like ₹500, ₹1,000, or ₹2,000.',
              'Long traders park protective Sell-Stop orders just pennies below equal lows, while breakout traders park aggressive Sell-Stop entries in the exact same pocket. That creates a dense pool of resting liquidity—when triggered, it generates a sudden burst of Market sell orders that large buyers can match directly into with minimal slippage.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'support-resistance',
            caption: 'Figure 3.1 — Genuine Breakout & Polarity Retest (Contrast Against Failed Wick Sweeps)',
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'Anatomy of a Swing Failure Pattern (SFP)',
            paragraphs: [
              'A Swing Failure Pattern (SFP)—also called a liquidity sweep or failed break—unfolds in three crisp steps on the same candle (or tight 2-candle pair). First, price pushes slightly beyond a widely watched prior swing high or low, triggering resting stops. Second, institutional counterparties absorb that burst of liquidity, so follow-through stalls. Third, the candle closes decisively BACK inside the prior range, leaving a prominent rejection wick.',
              'Notice that you do not need to assume "evil manipulation" to understand sweeps: it is simply the natural mechanics of large orders seeking concentrated pools of matching liquidity.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Protecting Your Own Stops with ATR Buffers',
            paragraphs: [
              'The simplest way to stop getting tagged out right before a move works in your favor is to stop placing orders at obvious exact ticks (like ₹999.90 below ₹1,000 support). Instead, give your invalidation level a volatility-calibrated cushion—typically 0.4× to 0.6× ATR(14) beyond the structural swing—and adjust your share quantity downward so your rupee risk stays unchanged.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: ATR Buffer Sizing on Vindhya Motors Ltd.',
            body: [
              'Vindhya Motors Ltd. forms crisp equal lows at ₹1,200 with ATR(14) = ₹24. Your fixed rupee risk budget is ₹2,000, and you enter on a bounce at ₹1,226.',
              'Crowded stop at ₹1,199 (₹27 risk → 74 shares): An intraday liquidity sweep dips to ₹1,194, stops you out for −₹1,998, and immediately closes the day at ₹1,238.',
              'Buffered stop at ₹1,200 − (0.5 × ₹24) = ₹1,188 (₹38 risk → floor(2,000 ÷ 38) = 52 shares): You risk the EXACT same ~₹1,976, yet remain safely outside routine stop-sweep noise.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Sweep Reversal vs Genuine High-Volume Breakout',
            paragraphs: [
              'Never blindly fade every breakout assuming it is a trap. Use the closing print and volume profile to separate a failed sweep from a genuine structural break:',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Distinguishing a Liquidity Sweep (SFP) from a Genuine Breakout',
            headers: ['Diagnostic Clue', 'Liquidity Sweep (Failed Break)', 'Genuine Structural Breakout'],
            rows: [
              ['Candle Close', 'Reclaims back inside prior range', 'Closes firmly outside level (strong body)'],
              ['Wick / Body Ratio', 'Long rejection wick probing beyond level', 'Short wick; body ≥ 60% of candle range'],
              ['Next-Bar Follow-Through', 'Fails to re-test the extreme; reverses', 'Holds outside level or retests cleanly'],
              ['Catalyst / Context', 'No fresh news; extended into range edge', 'Fresh earnings/sector tailwind; tight base'],
            ],
          },
          {
            kind: 'check',
            question: 'Which candle behavior best defines a bullish Swing Failure Pattern (liquidity sweep) at a prior ₹500 swing low?',
            options: [
              'Price briefly trades to ₹496 below ₹500, triggers resting sell stops, and closes back above ₹500 at ₹507 with a long lower wick',
              'Price gaps down to ₹485 and closes at ₹480 on 3× average volume',
              'Price drifts sideways between ₹502 and ₹504 on tiny volume',
              'Price hits ₹500 and never trades below ₹500.05',
            ],
            correctIndex: 0,
            explanation:
              'A bullish SFP requires an actual wick pierce beyond the prior swing low (sweeping resting liquidity) followed by a decisive close back inside the range above the breached level.',
          },
          {
            kind: 'practice',
            title: 'Sharpen Your Candle-Close & Sweep Recognition',
            description: 'Test your chart reading on real historical NSE price patterns inside Tradedia’s interactive drill.',
            href: '/guess-the-chart',
            ctaLabel: 'Test Reading in Guess the Chart',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'gap-analysis-and-opening-auction-behavior',
      chapterTitle: 'Gap Taxonomy & Opening Auction Behavior',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish Common, Breakaway, Runaway (Continuation), and Exhaustion gaps',
              'Connect NSE’s 9:00–9:15 pre-open auction equilibrium price to opening gaps',
              'Use gap-and-go versus gap-fade clues during the first 30 minutes of trade',
              'Understand why earnings Breakaway gaps frequently remain unfilled for months',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Inside NSE’s 9:00–9:15 AM Pre-Open Call Auction',
            paragraphs: [
              'When quarterly results, RBI announcements, or overnight global macro moves break after 3:30 PM, thousands of buy and sell orders pile up before morning. Rather than letting chaotic instant trades whip price wildly, NSE runs a 15-minute Pre-Open Call Auction every trading day to absorb overnight shocks cleanly.',
              'From 9:00 to 9:08 AM (with random closure during the final minute to deter manipulation), participants submit, modify, or cancel orders. From 9:08 to 9:12 AM, NSE calculates a single Equilibrium Opening Price that maximizes executable volume—that equilibrium price is what creates the opening gap relative to yesterday’s close. From 9:12 to 9:15 AM serves as a transition buffer before continuous trading opens at 9:15 AM.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'The Four-Type Gap Taxonomy',
            paragraphs: [
              'Two 4% upward gaps on an NSE chart can carry completely opposite implications depending on where they occur in the trend cycle, whether a real catalyst exists, and how much volume accompanies them.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — Four Classic Gap Types & Typical Post-Gap Behavior',
            headers: ['Gap Type', 'Trend Location & Catalyst', 'Volume Profile', 'Typical Fill Tendency'],
            rows: [
              ['Common Gap', 'Inside quiet sideways range; minor/no news', 'Low to average (<1.2×)', 'Frequently fills within 1–5 sessions'],
              ['Breakaway Gap', 'Launches out of multi-week base; strong catalyst', 'Very high (2.5×–5×+)', 'Often stays unfilled for weeks or months'],
              ['Runaway (Mid)', 'Mid-way through healthy established trend', 'Moderately high (1.5×–2.5×)', 'Rarely fills soon; acts as trend support'],
              ['Exhaustion Gap', 'After steep, extended rally; euphoric headlines', 'Climax spike then fades', 'Reverses & fills rapidly (warning sign)'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Gap-and-Go vs Gap-Fade in the First 30 Minutes',
            paragraphs: [
              'The first 15 to 30 minutes (9:15–9:45 AM IST) reveal whether institutions are adding to the overnight gap or selling into retail morning excitement. In a healthy Gap-and-Go, price holds firmly above the opening candle’s low and above session VWAP, pulling back shallowly on lighter volume. In a Gap-Fade, price immediately breaks below the first 15-minute low and session VWAP on heavy volume, trapping late morning chasers.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Breakaway vs Exhaustion (Satpura Infotech Ltd.)',
            body: [
              'Scenario A (Breakaway): Satpura Infotech Ltd. trades tightly between ₹1,450 and ₹1,500 for 7 weeks. After strong deal-win disclosures, the 9:08 AM equilibrium auction sets the open at ₹1,605 (+7.0%) on 4.4× volume. It dips briefly to ₹1,588 in the first 15 minutes, holds VWAP all day, and closes at ₹1,642—classic institutional re-rating.',
              'Scenario B (Exhaustion): Suppose the stock had already surged +42% in 4 weeks to ₹2,100, then gaps to ₹2,205 on headline hype, immediately slices below its first 15-minute low of ₹2,170 on massive volume, and closes at ₹2,065 (filling the gap same day). That reversal signals climax supply, not a fresh base breakout.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Debunking the "Every Gap Must Fill" Myth',
            paragraphs: [
              'One of the costliest trading myths is assuming that every gap must eventually retrace to close empty chart space. While Common gaps inside choppy ranges do fill frequently, shorting a high-volume earnings Breakaway gap purely because "gaps always fill" pits you directly against fundamental repricing and institutional accumulation.',
            ],
          },
          {
            kind: 'check',
            question: 'How does NSE determine a stock’s official opening price during the 9:00–9:15 AM pre-open call auction?',
            options: [
              'It uses the single earliest order submitted at 9:00:00 AM',
              'It finds the single equilibrium price (9:08–9:12 AM) that maximizes total executable volume from queued pre-open orders',
              'It averages the previous five closing prices',
              'It fixes the opening price exactly equal to yesterday’s close',
            ],
            correctIndex: 1,
            explanation:
              'NSE’s call auction aggregates overnight supply and demand into a single volume-maximizing equilibrium price, ensuring fair price discovery even after major news.',
          },
          {
            kind: 'practice',
            title: 'Master NSE Session Timings & AMO Handling',
            description: 'Review exact Pre-Open, Continuous Market, Closing Session, and After-Market Order rules on Tradedia.',
            href: '/help/nse-market-timings-and-amo',
            ctaLabel: 'Review Pre-Open Session Rules',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'volatility-regimes-adx-and-rolling-vwap',
      chapterTitle: 'Volatility Regimes, ADX/DI & Rolling VWAP',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Read ADX(14) strictly as trend strength (not direction) alongside +DI / −DI',
              'Understand the (+DI − −DI) spread threshold (e.g., ≥ 6) for directional clarity',
              'Use 20-day rolling (and anchored) VWAP to gauge multi-week institutional cost',
              'Scale position size down when India VIX or stock ATR% jumps sharply',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Why Regime Detection Comes Before Setup Selection',
            paragraphs: [
              'No single chart setup works equally well in every market environment. Breakout and trend-pullback strategies earn their keep during directional expansion regimes, yet bleed slowly from repeated whipsaws during tight, directionless sideways chop.',
              'Before scanning for entries, classify the active regime of both the broader market (via Nifty 50 structure and India VIX) and the individual stock (via ADX, Bollinger Band width, and ATR%). Identifying a squeeze or low-ADX chop saves capital simply by keeping you patient or switching to appropriate range-study rules.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Reading ADX(14) & the (+DI − −DI) Directional Spread',
            paragraphs: [
              'The most frequent error with the Average Directional Index (ADX) is thinking a rising ADX means an uptrend. ADX(14) is strictly non-directional—it measures "trend strength" alone on a 0–100 scale. A stock crashing −25% in a straight line will display a very high ADX(14) above 40!',
              'To read direction, pair ADX(14) with +DI (positive directional indicator) and −DI (negative directional indicator). Requiring a meaningful directional spread—such as (+DI − −DI) ≥ 6 for bullish trends—filters out noisy whipsaws where both lines intertwine.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Illustrative ADX(14) & Volatility Regime Classification',
            headers: ['ADX(14) Reading', 'Volatility / Trend Regime', 'Directional Clue', 'Preferred Analytical Focus'],
            rows: [
              ['Below 18', 'Compression / Chop', '+DI & −DI tangled closely', 'Watch for Bollinger Squeeze; avoid breakouts'],
              ['18 – 25', 'Emerging Transition', '(+DI − −DI) widening ≥ 6', 'Early trend inflection; verify volume'],
              ['25 – 45', 'Healthy Active Trend', 'Clear +DI > −DI (or vice versa)', 'Pullback & trend-continuation studies'],
              ['Above 45', 'Mature / Extended', 'Very wide stretch from EMAs', 'Tighten trails; avoid chasing late entries'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: '20-Day Rolling VWAP, Anchored VWAP & Volatility Scaling',
            paragraphs: [
              'Intraday traders rely on session VWAP (which resets every morning at 9:15 AM) to track the day’s volume-weighted average price. For multi-day swing and positional analysis, a 20-day Rolling VWAP—or an Anchored VWAP pinned to a major earnings gap or swing low—estimates the average volume-weighted entry cost of institutional buyers over the past trading month.',
              'When price holds comfortably above a rising 20-day Rolling VWAP, the average recent buyer is sitting on unrealized profit and tends to view dips toward VWAP constructively. Equally crucial: when volatility doubles, cut position size in half so rupee risk stays constant.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: '20-Day Rolling VWAP & ATR% Formulas',
            body: [
              'Typical Price (TP) = (High + Low + Close) ÷ 3',
              '20D Rolling VWAP = Σ(TPᵢ × Volumeᵢ) ÷ Σ(Volumeᵢ)  [over last 20 sessions]',
              'ATR% = (ATR(14) ÷ Current Close) × 100  [normalizes volatility across stocks]',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Volatility Scaling on Narmada Bank Ltd.',
            body: [
              'In a calm regime, Narmada Bank Ltd. trades at ₹960 with 20D Rolling VWAP at ₹934, ADX(14) = 29, +DI = 31, −DI = 18 (spread = +13), and ATR(14) = ₹17.28 (ATR% = 1.8%). With a 1.5× ATR stop (₹25.92) and ₹2,600 risk budget, size = 100 shares (₹96,000 exposure).',
              'Ahead of a macro shock, India VIX spikes and Narmada Bank’s ATR% doubles to 3.6% (ATR = ₹34.56; stop distance = ₹51.84). Scaling down to 50 shares (₹48,000 exposure) keeps the exact same ₹2,592 maximum rupee risk.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Avoiding Late-Stage Stretch',
            paragraphs: [
              'Even in the strongest ADX = 40 uptrend, buying when a stock is stretched 4× ATR above its 20-day Rolling VWAP leaves poor reward-to-risk and invites sharp mean-reversion pullbacks. Patience to let price consolidate back toward its moving average or rolling VWAP improves structural stop placement dramatically.',
            ],
          },
          {
            kind: 'check',
            question: 'A stock displays ADX(14) = 38, +DI = 12, and −DI = 36. What is the correct interpretation of this reading?',
            options: [
              'A strong bullish uptrend because ADX is above 25',
              'A dead sideways range with zero directional bias',
              'An automatic reversal signal to buy immediately',
              'A strong bearish downtrend—ADX confirms high trend strength while −DI far above +DI confirms downward direction',
            ],
            correctIndex: 3,
            explanation:
              'ADX measures strength without direction. Reading ADX = 38 alongside −DI (36) dominating +DI (12) clearly indicates a strong downward trend.',
          },
          {
            kind: 'practice',
            title: 'Explore ADX & Rolling VWAP Swing Filters',
            description: 'See how trend strength, directional spread, and VWAP context work in Tradedia’s swing trading screener guide.',
            href: '/swing-trading-stock-screener',
            ctaLabel: 'See ADX & VWAP Swing Filters',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'precision-execution-sl-slm-and-impact-cost',
      chapterTitle: 'SL vs SL-M Execution & Midcap Impact Cost',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compute exact weighted-average fill price when an order walks 4 depth levels',
              'Compare SL (Limit) versus SL-M tradeoffs: price control vs fill certainty',
              'Choose sensible trigger-to-limit buffers (e.g., 0.15%–0.40%) based on spread',
              'Split larger simulated tickets into tranches or Limit orders on thinner stocks',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Impact Cost: The Hidden Execution Tax',
            paragraphs: [
              'Many active traders obsess over saving ₹10 in brokerage while casually losing ₹2,000 in Impact Cost by firing oversized Market orders into a thin midcap order book. Impact Cost measures how much worse your actual weighted-average fill price is compared with the ideal midpoint price (average of Best Bid and Best Ask) for a given order size.',
              'If your systematic swing strategy averages +1.00% net profit per trade, losing just 0.20% in avoidable slippage on entry and 0.20% on exit consumes 40% of your entire statistical edge!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.2',
            heading: 'Walking Four Depth Levels: Exact Fill Math',
            paragraphs: [
              'Suppose you want to buy 3,000 shares (~₹9.6 lakh) of Malwa Infra Ltd., a midcap with Best Bid ₹320.00 and Best Ask ₹320.20 (Ideal Midpoint = ₹320.10). Instead of using a Limit order, you submit a single 3,000-share Market Buy that sweeps upward through four ask levels:',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Sample Midcap Ask Ladder (Malwa Infra Ltd.) & 3,000-Share Market Sweep',
            headers: ['Ask Level', 'Ask Price', 'Available Qty', 'Your Filled Qty', 'Execution Value (₹)'],
            rows: [
              ['Level 1 (Best Ask)', '₹320.20', '600', '600', '₹1,92,120'],
              ['Level 2', '₹320.60', '800', '800', '₹2,56,480'],
              ['Level 3', '₹321.10', '1,000', '1,000', '₹3,21,100'],
              ['Level 4', '₹321.90', '1,200', '600 (remainder)', '₹1,93,140'],
              ['Total / Average', '₹320.95 (avg)', '3,600', '3,000', '₹9,62,840'],
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Impact Cost & Rupee Slippage',
            body: [
              'Weighted-Average Fill = ₹9,62,840 ÷ 3,000 shares = ₹320.9467 (≈ ₹320.95).',
              'Impact Cost vs Ideal Midpoint (₹320.10) = (₹320.9467 − ₹320.10) ÷ ₹320.10 = 0.26% on one side alone!',
              'Even compared to the visible Best Ask (₹320.20), walking the book cost an extra ₹2,240 in hidden slippage on entry—roughly 112× a standard ₹20 flat brokerage ticket.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'SL (Limit) vs SL-M & Trigger-to-Limit Buffers',
            paragraphs: [
              'Choosing the right stop-loss order balances two competing risks: Fill Uncertainty (price skips past your order unfilled) and Price Slippage (filling far below your planned exit). Note that exchange availability of SL-M differs by segment in India (e.g., restricted on certain equity options, available on cash equities/futures subject to broker and NSE rules).',
              'For a Sell SL (Limit) on a long position, always leave a sensible Trigger-to-Limit buffer matched to the stock’s normal spread and volatility—typically 0.15%–0.25% on liquid Nifty 50 stocks and 0.25%–0.40% on livelier midcaps. Example: Trigger ₹500.00, Limit ₹498.50 (0.30% buffer).',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.2 — Practical Tradeoff: SL (Stop-Loss Limit) vs SL-M (Stop-Loss Market)',
            headers: ['Feature', 'SL (Stop-Loss Limit)', 'SL-M (Stop-Loss Market)'],
            rows: [
              ['Inputs Required', 'Trigger Price + Limit Price', 'Trigger Price only'],
              ['Order Sent on Trigger', 'Resting/Marketable Limit order', 'Immediate Market order'],
              ['Primary Strength', 'Caps worst-case fill price (freak-spike protection)', 'Maximizes exit certainty in fast drops'],
              ['Primary Risk', 'May stay unfilled if price gaps below Limit', 'Can suffer heavy slippage in thin books'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Tranching Larger Orders & Limit Discipline',
            paragraphs: [
              'Whenever your order size exceeds 25%–30% of the visible top-level quantity on a midcap, split the ticket into 3 to 5 smaller Limit tranches spaced across time or near the bid/VWAP rather than sweeping the book at once. In live and paper trading alike, good execution quality compounds quietly across hundreds of trades.',
            ],
          },
          {
            kind: 'check',
            question: 'You hold a long position in a stock trading at ₹520 and place a Sell SL (Limit) order with Trigger ₹500.00 and Limit ₹499.00. During a sudden news drop, price gaps instantly from ₹502 to ₹493 and stays near ₹492. What happens to your order?',
            options: [
              'It automatically converts to a Market order and sells at ₹492',
              'The exchange guarantees a fill at ₹499.50',
              'It triggers at ₹500, sends a Sell Limit at ₹499.00, and remains open/unfilled until price rebounds to ₹499.00 or you modify it',
              'It automatically buys additional shares at ₹493',
            ],
            correctIndex: 2,
            explanation:
              'A Sell SL (Limit) protects you from selling below ₹499.00, but if price jumps straight below your Limit price to ₹493, the order rests unfilled on the ask side unless modified.',
          },
          {
            kind: 'practice',
            title: 'Practice SL, SL-M & Limit Execution Mechanics',
            description: 'Review exact NSE stop-loss order behavior and practice placing buffered SL orders on Tradedia.',
            href: '/help/order-types-explained',
            ctaLabel: 'Review SL & SL-M Order Mechanics',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Advanced Price Action & Order Flow',
      formulaTitle: 'Series X — Microstructure, Volatility & Execution Formulas',
      formulaRows: [
        ['Bid–Ask Spread (%)', '((Best Ask − Best Bid) ÷ Ideal Midpoint) × 100'],
        ['Ideal Midpoint Price', '(Best Bid + Best Ask) ÷ 2'],
        ['Weighted-Average Fill', 'Σ(Filled Qtyᵢ × Fill Priceᵢ) ÷ Total Filled Qty'],
        ['Impact Cost (%)', '((Weighted-Avg Fill − Ideal Midpoint) ÷ Ideal Midpoint) × 100'],
        ['20-Day Rolling VWAP', 'Σ(Typical Priceᵢ × Volumeᵢ) ÷ Σ(Volumeᵢ) over 20 sessions'],
        ['ATR Stop Buffer (Long)', 'Structural Swing Low − (0.4 to 0.6 × ATR(14))'],
        ['Sell SL Limit Buffer', 'Trigger Price × (1 − Buffer %), typically 0.15% – 0.40%'],
      ],
      nextBookTitle: 'Series XI: Sector Analysis, Macro Cycles & Institutions',
      nextBookHref: '/study/sector-analysis-and-macro-cycles',
      nextBookNote:
        'You have now explored microstructure beneath the candles—from Level 2 depth and Wyckoff phases to volatility regimes and execution impact cost. Complete the 11-book library in Series XI by connecting RBI macro policy, FII/DII flows, sector KPIs, and forensic equity checks.',
    }),
  ],
  glossary: [
    {
      term: 'Level 2 Market Depth',
      definition: 'Live exchange display showing multiple tiers of resting Bid (buy) and Ask (sell) prices and quantities waiting in the order book.',
    },
    {
      term: 'Price–Time Priority (FIFO)',
      definition: 'NSE matching algorithm ranking orders first by most aggressive price, then by earliest timestamp within the same price level.',
    },
    {
      term: 'Disclosed Quantity',
      definition: 'Order feature allowing a trader to display only a visible fraction of a large Limit order while keeping the remainder hidden in queue.',
    },
    {
      term: 'Effort vs Result',
      definition: 'Wyckoff law comparing volume (effort) with price progress (result) to detect institutional absorption or exhaustion.',
    },
    {
      term: 'Wyckoff Spring',
      definition: 'Brief downward shakeout below an accumulation range floor that sweeps resting stops before snapping back inside.',
    },
    {
      term: 'Swing Failure Pattern (SFP)',
      definition: 'Liquidity-sweep reversal where a candle pierces a prior swing extreme intrabar and closes decisively back inside the range.',
    },
    {
      term: 'Breakaway Gap',
      definition: 'High-volume opening gap launching price cleanly out of a multi-week consolidation base, typically driven by a major catalyst.',
    },
    {
      term: 'ADX(14)',
      definition: 'Average Directional Index measuring trend strength (not direction) from 0–100; read alongside +DI and −DI lines.',
    },
    {
      term: 'Rolling VWAP',
      definition: 'Volume-weighted average price computed over a trailing window (e.g., 20 sessions) to estimate multi-week institutional cost.',
    },
    {
      term: 'Impact Cost',
      definition: 'Percentage slippage paid relative to the ideal bid–ask midpoint when executing a large order across multiple depth levels.',
    },
  ],
};
