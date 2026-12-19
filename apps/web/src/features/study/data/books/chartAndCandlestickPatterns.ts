/**
 * Static educational dataset for Series V: Chart & Candlestick Patterns Playbook (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const CHART_AND_CANDLESTICK_PATTERNS_BOOK: StudyBookDocument = {
  slug: 'chart-and-candlestick-patterns',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series V',
      bookTitle: 'Chart & Candlestick Patterns Playbook',
      subtitle: 'Practical Guide to Reversal, Continuation & Breakout Patterns in India',
      whoIsItFor:
        'Learners who know basic OHLC candles and want a clear, structured playbook for recognizing multi-candle and classical chart formations with objective invalidation rules.',
      studyTips: [
        'Focus on the buyer–seller auction story behind every shape rather than memorizing pattern names in isolation.',
        'Pair each chapter with the linked Tradedia drill (/learn, printable PDF, or Guess the Chart) while the structure is fresh.',
        'Treat every measured-move projection and rupee example as an illustrative educational reference—never a guaranteed outcome.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'multi-candle-reversal-patterns',
      chapterTitle: 'Multi-Candle Reversal Patterns in Context',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Read momentum shifts inside Engulfing, Piercing, and Star formations',
              'Filter reversal candles by prior trend length and key price zones',
              'Wait for close confirmation instead of anticipating unfinished bars',
              'Identify invalidation points when a reversal setup fails',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Why Multi-Candle Sequences Beat Single Bars',
            paragraphs: [
              'A single Hammer or Shooting Star records a shift inside one NSE session, yet one isolated day can easily reflect a temporary news spike or expiry-day adjustment. Multi-candle reversal patterns reveal something stronger: a sustained handoff of control across two or three consecutive auctions.',
              'Every reliable reversal sequence tells a three-part story—(1) the prevailing side pushes confidently, (2) momentum stalls or gets absorbed at a contested zone, and (3) the opposing side steps in and closes with conviction. When you blend those consecutive bars mentally onto a higher timeframe, they compress into a classic rejection candle.',
            ],
            bullets: [
              'Two-candle reversals: Bullish/Bearish Engulfing, Piercing Line, Dark Cloud Cover, and Tweezer Tops/Bottoms.',
              'Three-candle reversals: Morning Star, Evening Star, and Three Inside Up/Down.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'candlestick-anatomy',
            caption: 'Figure 1.1 — OHLC Real Body & Wick Reference Used to Measure Engulfing and Star Sequences',
          },
          {
            kind: 'section',
            number: '1.2',
            heading: 'Core Two- and Three-Candle Reversal Anatomy',
            paragraphs: [
              'Compare real-body overlap and the 50% midpoint of the first candle’s body rather than obsessing over tiny overnight gaps. On liquid NSE daily charts, stocks frequently open near the prior close, so clean closing takeover matters more than textbook gap spacing.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — High-Utility Multi-Candle Reversal Patterns (Educational Summary)',
            headers: ['Pattern', 'Bars & Bias', 'Key Structural Signature'],
            rows: [
              ['Bullish / Bearish Engulfing', '2 bars · Turn', 'Bar 2 real body fully wraps Bar 1 real body in the opposite direction'],
              ['Piercing Line / Dark Cloud', '2 bars · Turn', 'Bar 2 opens beyond Bar 1 close and closes past 50% of Bar 1’s body'],
              ['Tweezer Bottom / Top', '2 bars · Turn', 'Matching lows (or highs) on back-to-back bars rejecting the same level'],
              ['Morning Star / Evening Star', '3 bars · Turn', 'Trend bar → tiny indecision star → strong bar closing past Bar 1 midpoint'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Context, Prior Trend & Close Confirmation',
            paragraphs: [
              'A reversal pattern cannot reverse a trend that does not exist. Before marking a Bullish Engulfing or Morning Star, verify that price has already pulled back or declined for several sessions (typically 4–10 daily bars) straight into a meaningful zone—such as prior breakout support, a multi-month swing low, or a rising moving average.',
              'Equally crucial is waiting for the 3:30 PM IST close on daily charts (or bar completion on intraday timeframes). A candle that looks like a commanding Engulfing bar at 11:00 AM can fade into a weak upper wick by afternoon if institutional supply arrives.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Morning Star at Support (Kaveri Components Ltd.)',
            body: [
              'Illustrative scenario: Kaveri Components Ltd. (fictional) declines from ₹680 into a prior support zone of ₹600–₹608 over 7 sessions.',
              'Day 1 opens at ₹628 and closes at ₹606 (midpoint = (₹628 + ₹606) ÷ 2 = ₹617). Day 2 dips to ₹598 and closes as a tiny star (Open ₹604, Close ₹606). Day 3 rallies from ₹608 to close at ₹624—cleanly above ₹617 on higher volume.',
              'Using a hypothetical trigger at ₹625 and invalidation at ₹596 (below the ₹598 star low), risk per share is ₹29. On a ₹2,00,000 virtual account risking 1% (₹2,000), illustrative quantity = floor(₹2,000 ÷ ₹29) = 68 shares (₹42,500 value). Nearest prior reference high at ₹680 gives ₹55 distance (approx. 1 : 1.9 illustrative R:R before charges).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Defining Objective Invalidation Levels',
            paragraphs: [
              'Every multi-candle reversal gives you a built-in "I am wrong" line: the extreme wick of the formation (plus a small buffer so ordinary 5-paisa ticks do not trigger exits prematurely). If a stock closes decisively below a Morning Star’s lowest wick, the demand thesis is invalidated—buyers who stepped in there have been overwhelmed.',
              'Never widen an invalidation level out of hope after a reversal fails. Small, clean exits preserve the capital and clarity required to evaluate the next textbook setup.',
            ],
          },
          {
            kind: 'check',
            question:
              'In a potential Morning Star on a daily chart, Day 1 is a bearish candle opening at ₹440 and closing at ₹400, and Day 2 is a tiny-bodied Doji near ₹400. What minimum close confirms Day 3 cleanly?',
            options: [
              'Any green candle, even if it closes at ₹402',
              'A close at ₹400 equal to Day 1’s low',
              'A close above ₹420 (the midpoint of Day 1’s real body), ideally with stronger volume',
              'An intraday spike to ₹425 at 10:30 AM, even if it closes at ₹405',
            ],
            correctIndex: 2,
            explanation:
              'Day 1’s real-body midpoint is (₹440 + ₹400) ÷ 2 = ₹420. A textbook Morning Star requires Day 3 to close decisively above that midpoint—confirming buyers reclaimed over half of Day 1’s selling pressure.',
          },
          {
            kind: 'practice',
            title: 'Inspect Reversal Patterns Visually',
            description: 'Explore annotated candlestick anatomy, context notes, and invalidation zones inside Tradedia’s free visual library.',
            href: '/learn',
            ctaLabel: 'Open Interactive Pattern Library',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'bullish-and-bearish-continuation-patterns',
      chapterTitle: 'Flags, Pennants & Continuation Patterns',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish healthy shallow flags from deep structural trend breaks',
              'Read volume dry-up inside a consolidation versus expansion on exit',
              'Measure classic flagpole and base-depth projections as illustrative guides',
              'Recognize the rounded accumulation anatomy of a Cup and Handle base',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'The Three-Family Chart Pattern Taxonomy',
            paragraphs: [
              'Students often feel overwhelmed by lists of 20+ chart patterns. In reality, virtually every classical formation belongs to one of three logical families: Reversal (trend may turn), Continuation (trend pauses to digest gains or losses), and Bilateral (price coils tightly and could resolve either way).',
              'In strong NSE trends, continuation patterns act like pit stops on a highway. Early buyers lock in partial gains and late buyers step in cautiously—producing an orderly sideways or gently counter-trend pause without erasing the prior impulse wave.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'chart-patterns-taxonomy',
            caption: 'Figure 2.1 — Grouping Classical Formations into Reversal, Continuation & Bilateral Families',
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'Bull Flags, Bear Flags & Pennants',
            paragraphs: [
              'A Flag begins with a sharp, high-volume impulse called the Flagpole, followed by a tight, parallel channel sloping gently against the prior move (downward for a Bull Flag, upward for a Bear Flag). A Pennant shares the same impulse flagpole, but its pause narrows into a tiny converging symmetrical triangle lasting roughly 1–3 weeks on daily charts.',
              'The clearest quality filter is retracement depth: a healthy flag typically gives back 20%–38% (rarely over 50%) of the flagpole. If a stock surrenders 70%–80% of its rally on heavy red volume, that is no longer a calm flag—it is heavy distribution.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Flag Retracement & Measured-Move Reference',
            body: [
              'Flagpole Height = Impulse High − Impulse Base',
              'Retracement % = ((Impulse High − Pullback Low) ÷ Flagpole Height) × 100',
              'Illustrative Measured Projection = Breakout Level + Flagpole Height (textbook guide only)',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Volume Dry-Up & The Cup and Handle Base',
            paragraphs: [
              'Volume is the heartbeat of every continuation pattern. During the pause inside a Flag, Pennant, or Handle, daily traded volume should noticeably shrink (often 40%–70% of the 20-day average), showing that large holders are not rushing for the exit. When price breaks out past the upper boundary, volume should expand briskly (typically ≥ 1.5× average).',
              'On multi-week charts, the Cup and Handle forms a smooth U-shaped recovery (typically 7–30+ weeks) rather than a jagged V-shape. A rounded floor gives weak holders time to sell gradually to patient buyers. The Handle is a brief, shallow drift (1–4 weeks) in the upper third of the cup on shrinking volume before the breakout attempt.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Bull Flag vs Cup & Handle (Illustrative ₹)',
            body: [
              'Deccan Textiles Ltd. (fictional) rallies from ₹320 to ₹400 in 5 sessions (flagpole = ₹80). Over the next 7 sessions, it drifts in a neat channel down to ₹376—giving back ₹24, or 30% of the flagpole (₹24 ÷ ₹80)—while volume drops from 12 lakh to 6.5 lakh shares/day. It then closes at ₹392 above the ₹389 upper flag line on 19.2 lakh shares (1.6× average). Textbook measured guide = ₹389 + ₹80 = ₹469; illustrative invalidation below flag low = ₹374 (₹18/share risk from ₹392).',
              'Separately, Malabar Foods Ltd. (fictional) builds a 10-week rounded cup from a ₹540 rim down to ₹450 (depth = ₹90, or 16.7%). Its 2-week handle drifts only to ₹513 (30% of cup depth) on quiet volume. Illustrative breakout projection = ₹540 + ₹90 = ₹630 (educational reference only, never a target call).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Comparing Healthy Pauses vs Failed Drift',
            paragraphs: [
              'Time also matters for flags and pennants. If a "flag" drags sideways for 8–10 weeks, it has transitioned into a broader rectangle consolidation rather than a tight momentum continuation, and you should re-evaluate it using horizontal range boundaries.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Continuation Pattern Quality Checklist',
            headers: ['Pattern', 'Typical Duration (Daily)', 'Healthy Pullback Depth'],
            rows: [
              ['Bull / Bear Flag', '5–20 sessions (1–4 weeks)', '20%–38% of flagpole on falling volume'],
              ['Pennant', '5–15 sessions (1–3 weeks)', 'Tight converging range in upper half of pole'],
              ['Cup & Handle', 'Cup: 7+ wks · Handle: 1–4 wks', 'Handle stays in upper third of cup depth'],
            ],
          },
          {
            kind: 'check',
            question:
              'A stock rallies from ₹200 to ₹260, drifts back to ₹242 on light volume inside a tight channel, and breaks above its upper flag line at ₹250 on heavy volume. What is the retracement % and textbook measured-move reference?',
            options: [
              '30% retracement; ₹310 measured-move reference (₹250 + ₹60)',
              '50% retracement; ₹290 measured-move reference',
              '18% retracement; ₹302 measured-move reference',
              '70% retracement; ₹268 measured-move reference',
            ],
            correctIndex: 0,
            explanation:
              'Flagpole height is ₹260 − ₹200 = ₹60. Pullback is ₹260 − ₹242 = ₹18, which is ₹18 ÷ ₹60 = 30%. Adding the ₹60 pole to the ₹250 breakout gives an illustrative textbook reference of ₹310.',
          },
          {
            kind: 'practice',
            title: 'Keep a Visual Reference Sheet at Your Desk',
            description: 'Review Flags, Pennants, and Cup & Handle anatomy side by side with our printable chart pattern cheat sheet.',
            href: '/chart-patterns-pdf',
            ctaLabel: 'Download Chart Patterns PDF',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'classical-reversal-chart-patterns',
      chapterTitle: 'Double Tops, Bottoms & Head and Shoulders',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Map swings, necklines, and symmetry in Double Tops and Double Bottoms',
              'Understand Head and Shoulders and Inverse Head and Shoulders structure',
              'Recognize why entering before the neckline break lowers reliability',
              'Evaluate volume contrast between the first peak and the weaker secondary peak',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'How Multi-Week Reversals Actually Unfold',
            paragraphs: [
              'Just as a cargo ship cannot make a hairpin turn in seconds, large NSE trends rarely reverse in a single session. Institutional funds managing hundreds of crores require weeks to distribute stock near a peak or accumulate shares near a trough.',
              'Those multi-week battles carve classical reversal structures: Double Tops ("M"), Double Bottoms ("W"), Triple Tops/Bottoms, and Head and Shoulders (plus its bullish twin, Inverse Head and Shoulders). Every single one pivots around a crucial boundary called the Neckline.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'support-resistance',
            caption: 'Figure 3.1 — Neckline Breakout & Role Reversal (Polarity Retest of a Broken Zone)',
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'Double Tops, Double Bottoms & Volume Divergence',
            paragraphs: [
              'A Double Top occurs after an uptrend: buyers drive price to Peak 1 on strong volume, pull back to an intervening trough (the Neckline), and attempt a second rally to Peak 2—roughly near Peak 1 (within ~1%–3% tolerance, rarely identical to the exact rupee). If Peak 2 fails on noticeably lighter volume, it warns that buying enthusiasm is drying up.',
              'A Double Bottom mirrors this after a decline: Trough 1 marks heavy selling climax, price bounces to an intervening peak (Neckline), and Trough 2 retests the floor on lighter selling volume (or briefly undercuts Trough 1 and snaps right back, sweeping weak stops). Note: until the Neckline breaks on a closing basis, an "M" is just a healthy sideways range!',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Classical Multi-Week Reversal Comparison',
            headers: ['Formation', 'Prior Trend', 'Confirmation Line', 'Ideal Volume Clue'],
            rows: [
              ['Double Top (M)', 'Uptrend', 'Close below trough neckline', 'Peak 2 volume < Peak 1; surge on break'],
              ['Double Bottom (W)', 'Downtrend', 'Close above peak neckline', 'Trough 2 quieter; strong surge on break'],
              ['Head & Shoulders', 'Uptrend', 'Close below shoulder-trough line', 'Head < Left Shoulder; Right Shoulder weakest'],
              ['Inverse H&S', 'Downtrend', 'Close above shoulder-peak line', 'Clear volume expansion breaking neckline'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Head and Shoulders & Neckline Slope',
            paragraphs: [
              'A Head and Shoulders (H&S) marks the gradual shift from Higher Highs to a Lower High: the Left Shoulder sets a peak, the Head pushes to a final new high (often on fading volume or momentum divergence), and the Right Shoulder fails to reach the Head—revealing that sellers have moved lower.',
              'Draw the Neckline by connecting the two reaction lows flanking the Head (or the two reaction highs for an Inverse H&S). Horizontal necklines are easiest to read. In a classic H&S, a downward-sloping neckline reflects sharper weakness; in an Inverse H&S, a slightly upward-sloping neckline reflects eager buying—though always wait for a decisive close across the line.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Examples: Double Top & Inverse H&S (Illustrative ₹)',
            body: [
              'Double Top — Sahyadri Polymers Ltd. (fictional): Rallies to Peak 1 at ₹920 on 22 lakh shares, dips to neckline trough ₹840 (height = ₹80), and reaches Peak 2 at ₹914 four weeks later on just 11 lakh shares (50% lower volume). A decisive daily close at ₹832 below ₹840 on 20 lakh shares confirms the pattern. Illustrative measured reference = ₹840 − ₹80 = ₹760.',
              'Inverse H&S — Godavari Bearings Ltd. (fictional): Prints Left Shoulder ₹470, Head ₹435, and Right Shoulder ₹474 below a flat ₹510 neckline (height = ₹510 − ₹435 = ₹75). Closing at ₹516 on 1.7× average volume completes the structure; illustrative measured guide = ₹510 + ₹75 = ₹585. Note that a wider structural invalidation sits below the Right Shoulder (₹472; ₹44 risk from ₹516), while a patient neckline-retest entry near ₹511 with a swing stop at ₹486 trims distance to ₹25 (illustrative trade-off).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'The Retest (Throwback / Pullback) & Patience',
            paragraphs: [
              'Roughly half of clean classical breakouts revisit the broken neckline within a few sessions before continuing—a bullish "throwback" (old resistance acting as new support) or bearish "pullback" (old support acting as new resistance). A low-volume retest followed by rejection confirms the polarity flip.',
              'Equally important: in Indian cash-equity markets (CNC), beginners only buy shares long—you cannot carry an unhedged short equity position overnight in Delivery. Recognizing bearish Double Tops and H&S formations is still priceless because it helps you protect existing simulated holdings or avoid buying into late-stage distribution.',
            ],
          },
          {
            kind: 'check',
            question: 'When is a textbook Double Top reversal pattern officially confirmed on a daily NSE chart?',
            options: [
              'The instant Peak 2 reaches within 1% of Peak 1 intraday',
              'As soon as the stock drops 2% from Peak 2',
              'When RSI touches 70 during Peak 1',
              'Only after a decisive daily candle closes below the intervening trough (neckline), ideally with rising volume',
            ],
            correctIndex: 3,
            explanation:
              'Before a closing break below the neckline, price is merely oscillating inside a range and can easily break upward into a continuation. Waiting for the neckline close avoids guessing premature tops.',
          },
          {
            kind: 'practice',
            title: 'Walk Through a Full Double Top Breakdown',
            description: 'Inspect Peak 1, Peak 2, neckline polarity, and volume clues on an interactive chart lesson.',
            href: '/learn/double-top',
            ctaLabel: 'Inspect Double Top Lesson',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'triangles-wedges-and-bilateral-setups',
      chapterTitle: 'Triangles, Wedges & Bilateral Breakouts',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compare Ascending, Descending, and Symmetrical Triangle psychology',
              'Identify Rising Wedges and Falling Wedges along with apex timing',
              'Avoid trading late compression inside the final 25% of a triangle apex',
              'Require a closing breakout plus relative volume before acting',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Volatility Compression: The Coiled Spring',
            paragraphs: [
              'Markets alternate endlessly between expansion (wide trending bars) and contraction (tight, overlapping bars). Triangles and Wedges are visual maps of contraction: buyers and sellers agree on an increasingly narrow price range as both sides wait for a catalyst or fresh liquidity.',
              'Like a compressed spring, the tighter the consolidation becomes (with shrinking candle ranges and quieter volume), the sharper the eventual expansion tends to be. Crucially, compression tells you movement may be coming soon—it does not guarantee the direction ahead of time.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'The Three Triangles Compared',
            paragraphs: [
              'A valid triangle requires at least four alternating touch points (two on the upper boundary, two on the lower boundary)—and ideally five to six—so you are tracing genuine market structure rather than forcing diagonal lines onto random noise.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — Ascending, Descending & Symmetrical Triangle Psychology',
            headers: ['Triangle Type', 'Boundaries', 'Buyer–Seller Story', 'Statistical Tendency'],
            rows: [
              ['Ascending', 'Flat top + Rising bottom', 'Buyers pay higher on each dip against fixed supply', 'Often breaks up, yet can still break down'],
              ['Descending', 'Falling top + Flat bottom', 'Sellers accept lower prices against fixed demand', 'Often breaks down, yet can still break up'],
              ['Symmetrical', 'Falling top + Rising bottom', 'Balanced standoff; lower highs and higher lows', 'Bilateral—follow the confirmed breakout side'],
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Treat Every Triangle as Bilateral Until Proven',
            body: [
              'Even an Ascending Triangle can break downward if broad Nifty sentiment turns or earnings disappoint. Never pre-buy inside the middle of a triangle assuming the "textbook" side must win—let price close outside the boundary first.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Rising Wedges, Falling Wedges & The Apex Rule',
            paragraphs: [
              'Unlike triangles where boundaries slope toward each other symmetrically or against a flat wall, a Wedge tilts BOTH converging lines in the same direction. A Rising Wedge (both lines sloping upward and narrowing) shows buyers making smaller, struggling gains—frequently breaking downward. A Falling Wedge (both lines sloping downward and narrowing) shows selling pressure exhausting itself—frequently breaking upward.',
              'Always measure the distance from the triangle’s widest base to its projected Apex (where the two lines intersect). Historically, cleaner breakouts happen between 50% and 75% of the way to the apex. When price creeps into the final 25% of the triangle, volatility has often drained away completely, leading to dull sideways drift or sloppy two-way whipsaws.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Ascending Triangle & Apex Timing (Vindhya Logistics Ltd.)',
            body: [
              'Vindhya Logistics Ltd. (fictional) tests a flat resistance ceiling at ₹750 three times while forming higher lows at ₹690, ₹710, and ₹728. Base height = ₹750 − ₹690 = ₹60.',
              'Projecting the two lines forward gives an apex at roughly Day 40. The ideal 50%–75% breakout window spans Days 20–30. On Day 28 (70% to apex), the stock closes decisively at ₹756 on 1.65× its 20-day average volume.',
              'Illustrative measured-move guide = ₹750 + ₹60 = ₹810. Anchoring hypothetical invalidation below the most recent higher low (₹728) at ₹724 gives a ₹32/share risk (educational example only).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Volume & Closing Confirmation Checklist',
            paragraphs: [
              'When price exits a triangle or wedge, check three quick signals before classifying it as a valid breakout: (1) a full candle close cleanly beyond the trendline, not just a wick poke; (2) relative volume noticeably above its 20-day average (especially for upside breaks, since pushing through overhead supply requires active demand); and (3) a close near the strong end of the breakout bar’s range.',
              'Downside breaks occasionally occur on moderate volume when bids simply vanish, though heavy-volume breaks carry stronger conviction.',
            ],
          },
          {
            kind: 'check',
            question:
              'A Symmetrical Triangle spans an estimated 40 trading sessions from its base (Day 0) to its projected apex (Day 40). Which breakout window generally represents the healthier 50%–75% zone rather than late apex drift?',
            options: [
              'Sessions 2 to 8',
              'Sessions 20 to 30',
              'Sessions 35 to 40',
              'Sessions 45 to 55',
            ],
            correctIndex: 1,
            explanation:
              '50% of 40 is 20 and 75% of 40 is 30. Breakouts in sessions 20–30 usually retain coiled expansion energy, whereas moves inside the final 25% (sessions 31–40) frequently fizzle or whipsaw.',
          },
          {
            kind: 'practice',
            title: 'Train Your Eye on Real-Style Pattern Drills',
            description: 'Test whether you can identify triangles, wedges, and breakout resolutions without hindsight bias.',
            href: '/guess-the-chart',
            ctaLabel: 'Practice in Guess the Chart',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'failed-patterns-and-fakeout-traps',
      chapterTitle: 'Failed Patterns, Bull Traps & Invalidation',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Recognize classic warning signs of a low-conviction fakeout candle',
              'Understand why trapped breakout participants accelerate reversals',
              'Define objective invalidation levels before evaluating any chart shape',
              'Track pattern win rate alongside Risk-Reward rather than chasing perfection',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Why Even Textbook Patterns Fail',
            paragraphs: [
              'No chart pattern works 100% of the time—and anyone selling a "95% accuracy pattern" is ignoring basic market reality. A pattern only reflects a visible cluster of prior decisions; fresh earnings surprises, RBI policy shifts, global overnight futures, or a single large institutional rebalance can overturn that balance in minutes.',
              'Accepting that 35%–55% of clean breakout attempts may stall or fail is liberating. Once you stop expecting perfection, you design strict invalidation rules and asymmetric Risk-Reward ratios so failed patterns remain tiny, routine tuition costs.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Anatomy of a Bull Trap & Bear Trap',
            paragraphs: [
              'Because thousands of traders watch the exact same horizontal high, obvious resistance levels attract two pools of orders: breakout buy orders just above the ceiling, and short-seller stop-losses. When price pokes above resistance on thin liquidity and suddenly reverses back inside the range, every late buyer is now sitting underwater—a Bull Trap (false breakout).',
              'As price drops back inside the consolidation, those trapped buyers rush to sell to limit losses. That wave of forced selling adds fuel to the downside, often producing a sharper move in the opposite direction than the original breakout ever achieved. A Bear Trap is the mirror image below obvious support.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Five Classic Warning Signs of a Low-Conviction Fakeout',
            headers: ['Warning Clue', 'What It Looks Like', 'Why It Raises Caution'],
            rows: [
              ['Anemic Volume', 'Breakout runs below 20-day avg volume', 'Lack of institutional participation behind the move'],
              ['Long Rejection Wick', 'Closes back below the broken level', 'Supply overpowered breakout buyers before 3:30 PM'],
              ['Extended Run-Up', 'Rallied 10%+ right into resistance', 'Buyers are already exhausted at the breakout line'],
              ['Overhead Barrier', 'Major 52-week or round-number zone 1% away', 'Little room to travel before fresh supply hits'],
              ['Weak Broad Index', 'Nifty 50 / sector index breaking down', 'Strong headwind drags most individual stocks lower'],
            ],
          },
        ],
        [
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: The Cost of Chasing a Bull Trap (Coromandel Paints Ltd.)',
            body: [
              'Coromandel Paints Ltd. (fictional) stalls three times at ₹1,000 over 6 weeks. At 10:20 AM IST, price spikes to ₹1,018 on light pace (0.7× average volume). An impatient learner places a Market Buy for 100 shares at ₹1,016 (₹1,01,600) without waiting for the daily close.',
              'Sellers absorb the spike all afternoon, and the candle closes back inside the range at ₹988—leaving a ₹30 upper wick. The next session, trapped buyers unwind and price falls to ₹955, where the learner exits for a ₹6,100 loss ((₹1,016 − ₹955) × 100) before charges.',
              'By contrast, a disciplined learner requiring a 3:30 PM close above ₹1,000 with ≥ 1.5× volume took zero entry and ₹0 loss.',
            ],
          },
          {
            kind: 'diagram',
            diagramId: 'risk-reward-expectancy',
            caption: 'Figure 5.1 — Breakeven Win Rate Drops as Reward-to-Risk Improves (Illustrative Math)',
          },
          {
            kind: 'section',
            number: '5.3',
            heading: 'Why Win Rate Alone Misleads You',
            paragraphs: [
              'A pattern does not need a 70% win rate to show positive expectancy in a sample. Suppose over 20 simulated trades (1R = ₹1,000 risk each), 9 trades win at an average +2.0R (+₹18,000) and 11 fail at −1.0R (−₹11,000). Even with a 45% win rate—meaning more losers than winners—the illustrative net result is +₹7,000 (+0.35R/trade) before brokerage, STT, and slippage. Always judge a pattern by both win rate and average R-multiple.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Re-Entry Discipline & Avoiding Revenge Trades',
            paragraphs: [
              'If a pattern triggers your stop-loss and then genuinely reclaims the breakout zone a week later on strong volume, that is a brand-new setup—not a personal insult. Many strong trends shake out early participants once before climbing.',
              'However, never jump back in five minutes after getting stopped out to "win back" the lost rupees. Log the failed trade first, require a fresh completed candle setup, and respect your cooldown and risk caps.',
            ],
          },
          {
            kind: 'check',
            question:
              'Across 20 simulated pattern trades, a learner records 8 wins (40%) averaging +2.0R and 12 losses (60%) averaging −1.0R. What is the illustrative expectancy per trade in R before charges?',
            options: ['−0.20R', '+0.00R (breakeven)', '+0.20R', '+0.60R'],
            correctIndex: 2,
            explanation:
              'Expectancy = (Win% × Avg Win R) − (Loss% × Avg Loss R) = (0.40 × 2.0) − (0.60 × 1.0) = 0.80 − 0.60 = +0.20R per trade (illustrative gross figure before fees and slippage).',
          },
          {
            kind: 'practice',
            title: 'Strengthen Your Candlestick Context Reading',
            description: 'Review how wicks, closes, and rejection bars expose false breakouts before you act.',
            href: '/blog/how-to-read-candlestick-charts',
            ctaLabel: 'Read Candlestick Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'pattern-confluence-and-limit-order-plans',
      chapterTitle: 'Combining Patterns with Volume & Limit Orders',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Layer a 4-point confluence check: trend, zone, pattern, and volume',
              'Compare breakout-close entries against pullback-retest Limit entries',
              'Size every hypothetical position from the pattern invalidation distance',
              'Log pattern outcomes across 25+ simulated samples to spot personal edge',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'The 4-Point Confluence Filter',
            paragraphs: [
              'A single chart shape spotted in isolation is fragile. Confluence means stacking three or four independent, non-redundant pieces of evidence pointing in the same direction—while keeping your chart clean and readable (avoid piling five momentum oscillators that all say the same thing).',
              'Before entering any simulated pattern study, score it objectively from 0 to 4 using the rubric below. Skipping 1/4 and 2/4 setups immediately removes most noisy, low-quality trades.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — The 4-Point Pattern Confluence Scorecard',
            headers: ['Pillar', 'Key Question to Verify', 'Pass Criterion (1 Point)'],
            rows: [
              ['1. Trend', 'Which way is the broader daily/weekly wave?', 'Stage 2 uptrend (e.g., Close > EMA 50 > EMA 200)'],
              ['2. Zone', 'Is the pattern forming at a meaningful level?', 'Clear horizontal support, base rim, or rising EMA'],
              ['3. Pattern', 'Is the geometry clean without squinting?', 'Completed breakout or reversal close; ≥ 2 touches/side'],
              ['4. Volume', 'Did participation confirm the exit?', 'Quiet pause followed by ≥ 1.5× avg volume on break'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.2',
            heading: 'Breakout-Close vs Pullback-Retest Limit Entries',
            paragraphs: [
              'Once a 4/4 pattern closes above resistance, learners typically study two disciplined entry styles—both executed with Limit orders (never blind Market orders into an illiquid spike):',
              'A Breakout-Close entry enters right near the confirmed closing level so you never miss fast-moving leaders that run away without looking back. Its trade-off is a wider stop-loss distance and higher sensitivity to brief fakeouts. A Pullback-Retest entry places a Limit Buy just above the broken resistance zone, waiting for price to dip back and prove support. Its trade-off is the opposite: tighter stop distance and better R:R, at the cost of missing breakouts that never retest.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Sizing Both Entry Styles (Nilgiri Agro Ltd.)',
            body: [
              'Virtual capital = ₹1,50,000; fixed risk = 1% (₹1,500). Nilgiri Agro Ltd. (fictional) trends above rising EMA 50 (₹468) and EMA 200 (₹425), then breaks a flat ₹500 ceiling, closing at ₹508 on 1.8× volume. Invalidation sits at ₹478 (below last higher low ₹480). Reference zone above = ₹560.',
              'Option A — Breakout-Close Limit at ₹508: risk/share = ₹508 − ₹478 = ₹30. Quantity = floor(₹1,500 ÷ ₹30) = 50 shares (₹25,400 value). Reference reward = ₹52 → approx. 1 : 1.73 illustrative R:R.',
              'Option B — Retest Limit at ₹501: risk/share = ₹501 − ₹478 = ₹23. Quantity = floor(₹1,500 ÷ ₹23) = 65 shares (₹1,495 risk; ₹32,565 value). Reference reward = ₹59 → approx. 1 : 2.57 illustrative R:R—if the retest actually fills.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'Protecting Orders from Slippage & Gaps',
            paragraphs: [
              'Suppose Nilgiri Agro Ltd. closed at ₹508, and you queue a Limit Buy at ₹509 for the next morning. If positive news pushes the stock to open at ₹528 (+3.9%), your Limit order stays unfilled—protecting you from suddenly taking a ₹50/share stop distance (₹528 − ₹478) instead of ₹30.',
              'Never forget total position size alongside stop distance. Even if a very tight pattern stop technically lets you put 80% of your account into one stock for 1% risk, an overnight gap could jump straight past that stop. Cap single-stock allocation sensibly (typically 15%–25% of portfolio in unleveraged CNC).',
            ],
          },
          {
            kind: 'callout',
            tone: 'caution',
            title: 'Avoid the "Half-Pattern, Double-Size" Trap',
            body: [
              'Keep risk uniform (for example, 0.5%–1%) across all 25+ simulated sample trades. Doubling size on a "favorite" chart shape skews your journal statistics and turns one routine fakeout into an outsized emotional setback.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'Your 25-Sample Pattern Mastery Protocol',
            paragraphs: [
              'Do not try to trade all 21 patterns at once. Pick just two setups from this playbook—for instance, Bull Flags and Ascending Triangles—and log 25 consecutive paper trades in a simple sheet recording: date, pattern name, confluence score (out of 4), entry style, stop distance, R-multiple outcome, and a chart screenshot.',
              'After 25 samples, your own data will show objectively which pattern fits your eye, whether you perform better on breakout closes or retests, and where rule breaks sneak in.',
            ],
          },
          {
            kind: 'check',
            question:
              'Holding rupee risk (₹1,500) and the stop-loss level (₹478) constant, why does a Pullback-Retest Limit entry (₹501) permit more shares than a Breakout-Close entry (₹508)?',
            options: [
              'The per-share stop distance shrinks from ₹30 to ₹23, so floor(₹1,500 ÷ Stop Distance) yields a larger share count for the same planned rupee risk',
              'NSE automatically grants 2× margin on retest Limit orders',
              'Retest entries are exempt from stop-loss risk',
              'Lower-priced Limit orders reduce STT to zero',
            ],
            correctIndex: 0,
            explanation:
              'Because position size equals floor(Rupee Risk ÷ |Entry − Stop-Loss|), a tighter entry-to-stop distance (₹23 vs ₹30) lets you hold more shares (65 vs 50) while keeping the exact same ~₹1,500 planned risk—though you must also verify total capital allocation against gap risk.',
          },
          {
            kind: 'practice',
            title: 'Log Your First 25 Pattern Trades Safely',
            description: 'Apply the 4-point confluence checklist and Limit order plans with virtual INR capital in Tradedia’s simulator.',
            href: '/paper-trading-india',
            ctaLabel: 'Practice on Paper Trading',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Chart & Candlestick Patterns Playbook',
      formulaTitle: 'Series V — Pattern Measurements, Confirmation & Risk Rules',
      formulaRows: [
        ['Candle Body Midpoint', '(Bar 1 Open + Bar 1 Close) ÷ 2 — key threshold for Piercing/Star patterns'],
        ['Flagpole Height', 'Impulse High − Impulse Base (for Bull Flags & Pennants)'],
        ['Flag Retracement %', '((Impulse High − Pullback Low) ÷ Flagpole Height) × 100 (ideal ≤ 38%–50%)'],
        ['Measured-Move Guide', 'Breakout Level + Pattern Height (illustrative textbook reference only)'],
        ['Triangle Apex Window', '50%–75% of base-to-apex span (avoid late final 25% drift)'],
        ['Relative Volume (RVOL)', 'Current Session Volume ÷ 20-Day Average Volume (ideal ≥ 1.5× on breaks)'],
        ['Position Size (Shares)', 'floor((Capital × Risk %) ÷ |Entry − Invalidation Stop|)'],
        ['System Expectancy (R)', '(Win% × Avg Win R) − (Loss% × Avg Loss R) — evaluated before fees'],
      ],
      nextBookTitle: 'Series VI: Swing Trading Playbook for Indian Equities',
      nextBookHref: '/study/swing-trading-playbook',
      nextBookNote:
        'Now that you can classify reversal, continuation, and bilateral patterns—and spot fakeout traps—put them inside a complete end-of-day (EOD) Indian swing workflow in Series VI.',
    }),
  ],
  glossary: [
    { term: 'Real Body', definition: 'The rectangular portion of a candlestick between its Open and Close prices, showing net session control.' },
    { term: 'Engulfing Pattern', definition: 'A two-candle reversal where the second candle’s real body completely covers the first candle’s real body in the opposite direction.' },
    { term: 'Morning Star', definition: 'A three-candle bullish reversal: a long bearish bar, a small indecision bar, and a bullish bar closing past Bar 1’s midpoint.' },
    { term: 'Flagpole', definition: 'The sharp, high-volume initial trend impulse that precedes a tight Flag or Pennant consolidation.' },
    { term: 'Neckline', definition: 'The horizontal or slightly sloped support/resistance line connecting reaction swings in Double Tops, Bottoms, or H&S patterns.' },
    { term: 'Polarity (Throwback)', definition: 'A post-breakout dip back to test a former resistance zone acting as new support (mirror: bearish pullback to old support).' },
    { term: 'Apex', definition: 'The projected point where the upper and lower converging trendlines of a Triangle or Wedge intersect.' },
    { term: 'Bull Trap (Fakeout)', definition: 'A false upside breakout above resistance that swiftly reverses back inside the range, trapping late buyers.' },
    { term: 'Confluence', definition: 'The alignment of multiple independent technical factors—such as trend, zone, pattern, and volume—at one price area.' },
    { term: 'Invalidation Level', definition: 'The predefined price beyond which a pattern’s buyer–seller thesis is proven wrong and must be exited.' },
  ],
};
