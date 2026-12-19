/**
 * Static educational dataset for Series VI: Swing Trading Playbook for Indian Equities (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const SWING_TRADING_PLAYBOOK_BOOK: StudyBookDocument = {
  slug: 'swing-trading-playbook',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series VI',
      bookTitle: 'Swing Trading Playbook for Indian Equities',
      subtitle: 'Step-by-Step EOD Workflows, Pullbacks & Breakouts on NSE Stocks',
      whoIsItFor:
        'Working professionals, students, and developing traders who want a calm end-of-day (EOD) swing trading workflow lasting a few days to a few weeks without watching ticks all day.',
      studyTips: [
        'Practice the entire workflow in unleveraged Delivery (CNC) mode inside a paper portfolio before ever evaluating live capital.',
        'Schedule a consistent 30-minute window after the 3:30 PM IST NSE close so every decision is made on finished daily candles.',
        'Every company name, price, charge rate, and rupee calculation here is strictly illustrative for education—never a buy or sell call.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'how-swing-trading-works-in-india',
      chapterTitle: 'How Swing Trading Works on NSE (CNC vs MTF)',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Compare intraday, swing, positional, and long-term investing horizons',
              'Calculate illustrative CNC statutory charges versus MTF daily interest',
              'Understand why daily closing candles filter out intraday noise',
              'Recognize overnight pledge, margin, and gap risks under leveraged MTF',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Where Swing Trading Fits Among Market Horizons',
            paragraphs: [
              'Swing trading sits calmly between high-speed intraday trading and multi-year investing. Its goal is to study and capture a single clean directional "swing" in a liquid NSE stock—typically lasting 3 trading sessions to 4–6 weeks—while stepping aside during prolonged sideways drift or downtrends.',
              'Because decisions rely primarily on Daily and Weekly closing candles rather than 1-minute flashes, swing trading naturally suits people with full-time jobs or college schedules. You analyze the market peacefully after 3:30 PM IST when emotions are cool and orders are planned without rush.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.2',
            heading: 'Comparing Four Equity Horizons',
            paragraphs: [
              'Choosing the wrong timeframe creates constant frustration: watching 5-minute charts while holding a 3-week swing trade makes ordinary 1% intraday ripples feel like disasters. Match your chart timeframe, product code, and review frequency to your actual horizon.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Indian Equity Trading & Investing Horizons',
            headers: ['Style', 'Typical Hold', 'Primary Chart', 'Typical NSE Code'],
            rows: [
              ['Intraday', 'Minutes to hours (same day)', '5m / 15m', 'MIS (must exit by ~3:15 PM)'],
              ['Swing', '3 days to 4–6 weeks', 'Daily (Weekly bias)', 'CNC (100% cash recommended)'],
              ['Positional', '1 to 6+ months', 'Weekly + Daily', 'CNC (Delivery)'],
              ['Long-Term Investing', '3 to 10+ years', 'Quarterly results / Monthly', 'CNC (Delivery)'],
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Why Daily Closes Beat Intraday Noise',
            body: [
              'Between 9:15 AM and 3:00 PM IST, news rumors, algorithmic rebalancing, and opening volatility whip prices around constantly. The 3:30 PM IST closing price represents the final weighted consensus of institutional and retail participants willing to hold overnight risk.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Delivery (CNC) vs Margin Trading Facility (MTF)',
            paragraphs: [
              'In India, carrying an equity position overnight requires either CNC (Cash & Carry—you pay 100% of the trade value upfront) or MTF (Margin Trading Facility—your broker funds part of the purchase, often up to 75% on approved stocks, while charging daily interest on the borrowed amount and pledging your shares with NSDL/CDSL as collateral).',
              'MTF looks tempting because leverage shrinks the cash needed per trade. However, leverage magnifies losses equally, introduces daily financing drag even on flat days, adds pledge/unpledge fees, and can trigger forced margin-call square-offs during sharp overnight gaps. Beginners should stick exclusively to unleveraged CNC.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: CNC vs 4× MTF Over 20 Days (Konkan Chemicals Ltd.)',
            body: [
              'Illustrative setup: Buy 100 shares of Konkan Chemicals Ltd. (fictional) at ₹800 = ₹80,000 total value; hold for 20 calendar days. (Statutory rates below are illustrative—always verify current Union Budget and broker fee schedules.)',
              'CNC (1× — ₹80,000 own cash): If sold at ₹840 (+5%, gross +₹4,000), illustrative charges include ₹0 brokerage, delivery STT ~₹164 (0.1% buy + sell), stamp duty ~₹12 (0.015% buy), exchange/SEBI/GST ~₹6, and DP sell charge ~₹16 → ~₹198 total. Interest = ₹0. Net ≈ +₹3,802. If the stock drops 5% to ₹760, gross loss is −₹4,000 (−5.0% of cash) with zero margin call.',
              '4× MTF (₹20,000 own cash + ₹60,000 funded): At an illustrative 0.04%/day (14.6% p.a.), interest is ₹24/day × 20 = ₹480, plus ~₹80 in pledge/unpledge & MTF brokerage/GST on top of ~₹198 statutory fees (~₹758 total). If the stock drops 5% to ₹760, the −₹4,000 drop equals −20.0% of your own ₹20,000 cash before costs (~−23.8% after ~₹750 total costs), plus potential margin-call pressure.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'BTST, Settlement & Realistic Expectations',
            paragraphs: [
              'Under India’s T+1 rolling settlement, CNC shares bought on Monday (T) arrive in your Demat account by Tuesday evening (T+1). Selling them on Tuesday morning before settlement completes is known as BTST (Buy Today, Sell Tomorrow); it carries rare short-delivery/auction risk if the original seller defaults, so standard multi-day swings wait cleanly without rushing.',
              'Above all, keep cost drag in perspective: because delivery trades incur STT and DP charges (plus brokerage if applicable), swing setups generally need enough breathing room (typically targeting multi-percent structural moves, never 0.3% scalps) so fees do not consume the strategy.',
            ],
          },
          {
            kind: 'check',
            question:
              'A learner uses 4× MTF (₹25,000 own cash + ₹75,000 broker-funded) to buy ₹1,00,000 of a stock. If the stock falls 6% overnight, what is the approximate percentage loss on the learner’s own ₹25,000 cash before interest and charges?',
            options: ['−1.5%', '−24.0%', '−6.0%', '−12.0%'],
            correctIndex: 1,
            explanation:
              'A 6% drop on ₹1,00,000 equals a ₹6,000 loss. Measured against the learner’s ₹25,000 own cash, ₹6,000 ÷ ₹25,000 = 24% (4× the stock’s percentage drop), before adding MTF interest and statutory charges.',
          },
          {
            kind: 'practice',
            title: 'Review NSE Product Codes & Margin Mechanics',
            description: 'Compare Delivery (CNC) and Intraday (MIS) behavior clearly inside Tradedia’s help documentation.',
            href: '/help/cnc-vs-mis',
            ctaLabel: 'Read CNC vs MIS Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'selecting-liquid-nifty-500-stocks',
      chapterTitle: 'Building a Liquid Nifty 500 Swing Watchlist',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Measure stock liquidity using average daily rupee turnover, not share count',
              'Avoid illiquid counters prone to wide spreads and 2%–5% circuit locks',
              'Check ATR% to separate sluggish stocks from overly erratic movers',
              'Organize a two-tier watchlist: core universe versus active near-trigger list',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'Why Stock Selection Comes Before Chart Patterns',
            paragraphs: [
              'Over 2,000 equities trade on NSE, yet scrolling through random penny stocks or obscure micro-caps ruins even the cleanest textbook playbook. In thinly traded counters, one single participant placing a ₹10 lakh order can spike the chart by 4% and paint a "fake" breakout that evaporates the next morning.',
              'Starting from the liquid Nifty 500 universe immediately filters out hundreds of illiquid names while keeping strong institutional participation, narrower bid–ask spreads, cleaner candlestick geometry, and reliable order execution.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.2',
            heading: 'Rupee Turnover, Spreads & Circuit Limits',
            paragraphs: [
              'Beginners often judge liquidity by looking at share volume alone ("5 lakh shares traded!"). That is a trap: 5 lakh shares of a ₹20 stock is only ₹1 crore of value, whereas 2.5 lakh shares of a ₹1,200 stock is ₹30 crore. Always measure liquidity via Average Daily Rupee Turnover.',
              'Also check the stock’s NSE price band (circuit filter) and surveillance status (ASM/GSM). Many liquid swing candidates operate under 10% or 20% bands (or have dynamic F&O bands). Counters restricted to 2% or 5% circuit limits can freeze at lower circuit with zero buyers for days—making it impossible to exit at your stop-loss.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Why Share Count Deceives (Turnover & Spread)',
            body: [
              'Aravalli Micro-Cap Ltd. (fictional): Trades 5,00,000 shares/day at ₹20 → Average Daily Turnover = ₹1 crore. With Bid ₹19.80 and Ask ₹20.20, the ₹0.40 spread equals a steep 2.0% instant friction cost.',
              'Satpura Engineering Ltd. (fictional): Trades 2,50,000 shares/day (half the shares!) at ₹1,200 → Average Daily Turnover = ₹30 crore. With Bid ₹1,199.70 and Ask ₹1,200.30, the ₹0.60 spread is just 0.05%—40× tighter!',
              'Illustrative beginner swing guideline: prefer stocks with ≥ ₹15–₹25 crore 20-day average daily rupee turnover and tight bid–ask spreads (under ~0.15%).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Measuring Movement Potential with ATR%',
            paragraphs: [
              'Average True Range (ATR 14) measures how many rupees a stock moves on an average day, including overnight gaps. Dividing ATR by the closing price yields ATR%—letting you compare volatility fairly across a ₹150 stock and a ₹3,000 stock.',
              'For example, Satpura Engineering Ltd. at ₹1,200 with a 14-day ATR of ₹36 has an ATR% of (₹36 ÷ ₹1,200) × 100 = 3.0%. That sits neatly inside the typical 1.5%–4.5% sweet spot for liquid swing study: lively enough to cover delivery charges and deliver crisp multi-day swings, yet calm enough that stops do not need to be 15% wide.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 2.1 — Illustrative Liquidity & Volatility Screening Filters',
            headers: ['Filter Metric', 'Avoid (Too Weak / Risky)', 'Constructive Study Zone', 'Avoid (Too Erratic)'],
            rows: [
              ['20-Day Avg Turnover', '< ₹5 crore / day', '≥ ₹15–₹25 crore / day', 'No upper cap (more is better)'],
              ['Bid–Ask Spread %', '> 0.30%', '≤ 0.15%', '—'],
              ['ATR(14) % of Price', '< 1.0% (sluggish drift)', '1.5% – 4.5%', '> 6.5% (wild whipsaws)'],
              ['Circuit / Surveillance', '2%–5% band, ASM/GSM', '10%–20% or F&O dynamic', '—'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'The Two-Tier Watchlist System',
            paragraphs: [
              'Staring at 150 charts every evening causes decision fatigue and leads to sloppy impulse entries. Instead, build a clean two-tier funnel each weekend:',
            ],
            bullets: [
              'Tier 1 — Core Universe (40–60 stocks): Liquid Nifty 500 names trading in constructive uptrends (e.g., above rising EMA 50/200) with strong relative strength versus the broader index.',
              'Tier 2 — Active Focus List (15–25 stocks): Only the Tier 1 names currently coiling inside a base, approaching a 20-day high, or pulling back cleanly toward EMA 20. Scan Tier 2 in under 15 minutes each weekday evening.',
            ],
          },
          {
            kind: 'check',
            question:
              'Stock X averages 4,00,000 shares/day at ₹25, while Stock Y averages 1,00,000 shares/day at ₹2,000. Which counter has higher average daily rupee liquidity?',
            options: [
              'Stock X, because 4,00,000 shares is four times larger than 1,00,000 shares',
              'Both have identical liquidity',
              'Stock Y, at ₹20 crore/day versus ₹1 crore/day for Stock X',
              'Neither—liquidity depends only on the stock’s P/E ratio',
            ],
            correctIndex: 2,
            explanation:
              'Stock X turnover = 4,00,000 × ₹25 = ₹1 crore/day. Stock Y turnover = 1,00,000 × ₹2,000 = ₹20 crore/day—20× greater rupee liquidity despite fewer shares traded.',
          },
          {
            kind: 'practice',
            title: 'See Automated Nifty 500 Swing Filters',
            description: 'Explore how Tradedia narrows liquid NSE equities into structured EOD swing setups using objective criteria.',
            href: '/swing-trading-stock-screener',
            ctaLabel: 'Explore Swing Screener Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'ema-pullback-and-trend-continuation',
      chapterTitle: 'EMA 20/50/200 Pullback & Retest Frameworks',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Verify golden trend alignment (Close > EMA 20 > EMA 50 > EMA 200)',
              'Spot orderly low-volume pullbacks resting near the rising EMA 20 zone',
              'Use RSI recovery inside the bullish 40–65 band and +DI > −DI for context',
              'Compare first-pullback retests after breakouts against late 4th-wave dips',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'Why Pullbacks Beat Chasing Extended Candles',
            paragraphs: [
              'The classic beginner mistake is spotting a stock that has already rallied 12% in three straight green sessions, feeling fear of missing out (FOMO), and buying at the very top—only to watch it dip 5% the very next day. Even inside a healthy uptrend, prices breathe in waves: impulse up, pullback to rest, impulse up.',
              'Buying a calm, orderly pullback toward dynamic moving-average support flips the Risk-Reward equation in your favor. Your entry sits close to the structural invalidation point, leaving ample room if the trend resumes.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'swing-ema-pullback',
            caption: 'Figure 3.1 — Golden EMA 20 / 50 / 200 Trend Stack with an Orderly Pullback to EMA 20',
          },
          {
            kind: 'section',
            number: '3.2',
            heading: 'The Golden EMA Stack & Pullback Anatomy',
            paragraphs: [
              'Before studying any pullback, verify that short-, medium-, and long-term participants agree on the trend using the golden stack: Close > EMA 20 > EMA 50 > EMA 200, with the EMAs cleanly fanning upward rather than tangled flat like spaghetti.',
              'Next, look for a gentle 3–7 session dip back into the EMA 20 zone (roughly within 1%–2% of EMA 20) where candles shrink in size and daily volume falls below its 20-day average. Light volume on the dip tells you it is routine profit-booking rather than institutional dumping. Then wait for a confirmation bounce candle closing in the upper portion of its range.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'RSI 40–65 Reset, +DI > −DI & First vs Late Pullbacks',
            paragraphs: [
              'During strong uptrends, RSI(14) rarely drops to 30 ("oversold"). Instead, as Constance Brown famously observed, bullish momentum tends to find a floor between 40 and 50. A pullback where RSI cools from 72 down to 45–55—then curls upward while +DI remains above −DI—confirms a momentum reset inside an intact uptrend.',
              'Also count how many pullbacks have already occurred since the stock broke out of its multi-month base. The first and second pullbacks (especially a first throwback retesting a freshly broken resistance zone converging with EMA 20) generally offer fresher institutional demand than a fourth or fifth late-stage dip.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Pullback vs Chasing (Kaveri Motors Ltd.)',
            body: [
              'Kaveri Motors Ltd. (fictional) displays a golden stack: EMA 20 ₹642 > EMA 50 ₹605 > EMA 200 ₹520. After rallying from ₹590 to ₹690, it dips calmly for 5 days to ₹640–₹644 on 0.6× volume; RSI(14) resets from 72 to 48 with +DI (27) > −DI (14). On Day 6, it bounces off ₹638 and closes strong at ₹654.',
              'Virtual capital = ₹2,00,000; 1% risk = ₹2,000. Structural stop = ₹634 (below ₹638 low).',
              'Disciplined pullback entry at ₹655: risk/share = ₹21 (3.2%). Qty = floor(₹2,000 ÷ ₹21) = 95 shares (₹62,225 value). A move to ₹700 yields ₹45 × 95 = ₹4,275 (+2.14R gross).',
              'Compare chasing earlier at ₹688 with the same ₹634 stop: risk/share = ₹54 (2.57× wider!). Qty = floor(₹2,000 ÷ ₹54) = 37 shares. Reaching ₹700 yields only ₹12 × 37 = ₹444 (+0.22R gross)—illustrative math before charges.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'When NOT to Buy a Pullback',
            paragraphs: [
              'Skip any dip where price slices cleanly through EMA 20 on huge red volume (≥ 2× average), closes below the prior Higher Low, or gaps down sharply on weak earnings. Equally, never place a "blind" catch-the-knife order as a red candle plunges into EMA 20—wait for selling to pause and a green confirmation candle to close.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Healthy Pullback vs Trend-Break Red Flags',
            headers: ['Check', 'Healthy Pullback', 'Red Flag (Skip)'],
            rows: [
              ['Dip Volume', 'Shrinking (< 0.8× 20-day avg)', 'Spiking heavy red bars (≥ 1.8× avg)'],
              ['RSI(14) Range', 'Holds 40–65 and curls up', 'Plunges below 35–40 on steep drop'],
              ['Structure', 'Holds above prior Higher Low & EMA 50', 'Breaks prior Higher Low (CHoCH)'],
              ['Trigger Bar', 'Closes strong in top 35% of range', 'Still making lower lows on red close'],
            ],
          },
          {
            kind: 'check',
            question: 'Which daily moving-average alignment defines a classic bullish "golden stack" for trend-continuation swing study?',
            options: [
              'Close > EMA 20 > EMA 50 > EMA 200, with moving averages sloping upward',
              'EMA 200 > EMA 50 > EMA 20 > Close',
              'Close > EMA 200 only, with EMA 20 and EMA 50 tangled sideways',
              'EMA 20 crossing below EMA 200 while RSI drops under 25',
            ],
            correctIndex: 0,
            explanation:
              'When Close > EMA 20 > EMA 50 > EMA 200 and all three slope upward, short-, medium-, and long-term trend averages are aligned in favor of buyers.',
          },
          {
            kind: 'practice',
            title: 'Inspect Multi-Indicator Trend & Momentum Scoring',
            description: 'See how Tradedia evaluates EMA alignment, RSI zones, ADX/DI, and pullback setups on NSE charts.',
            href: '/stock-technical-analysis',
            ctaLabel: 'Study Technical Analysis Methodology',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'breakouts-and-bollinger-squeeze-setups',
      chapterTitle: '20-Day Breakouts & Volatility Squeeze Expansion',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Identify clean 20-day consolidation highs with tight closing ranges',
              'Measure volatility compression using Bollinger Band width and %B',
              'Confirm expansion using relative volume (e.g., ≥ 1.25×–1.35× 20-day mean)',
              'Understand why high-close bars (top 30%–35% of range) show stronger demand',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'The 20-Day Range Breakout (Donchian Logic)',
            paragraphs: [
              'Pullbacks are ideal in stocks already trending briskly, while breakouts capture leaders emerging from tight bases or launching into fresh swing highs. A 20-day breakout occurs when a stock’s daily closing price surpasses the highest high of the preceding 20 trading sessions (roughly one calendar month of NSE trading).',
              'Not all 20-day highs are equal. The strongest bases feature "tightness": multiple daily closes clustered within a narrow 4%–8% horizontal band, signaling that every modest dip is quietly absorbed and sellers near the ceiling are running out of shares.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'support-resistance',
            caption: 'Figure 4.1 — Breaking Above a Horizontal 20-Day Resistance Zone & Optional Polarity Retest',
          },
          {
            kind: 'section',
            number: '4.2',
            heading: 'Bollinger Band Width Squeeze & %B',
            paragraphs: [
              'To quantify tightness without guessing visually, swing learners use Bollinger Bands (20-period SMA ± 2 standard deviations). When price drifts in a narrow range, standard deviation shrinks and the upper and lower bands pinch closely together—a Bollinger Squeeze (Band Width dropping near a 3- to 6-month low).',
              'Just like a symmetrical triangle, a squeeze signals compressed energy rather than direction. When price breaks out above the upper band, %B rises above 1.0, showing expansion out of the quiet envelope. Pairing a squeeze exit with an uptrending EMA stack and rising ADX (e.g., climbing past 18–20 with +DI > −DI) keeps you aligned with emerging directional strength.',
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Key Breakout & Squeeze Measurements',
            body: [
              'Bollinger Band Width % = ((Upper Band − Lower Band) ÷ Middle SMA 20) × 100',
              'Bollinger %B = (Close − Lower Band) ÷ (Upper Band − Lower Band)  [> 1.0 = above upper band]',
              'Closing Strength (IBS) = ((Close − Low) ÷ (High − Low)) × 100  [≥ 65%–70% = top 30%–35%]',
              'Relative Volume (RVOL) = Today’s Volume ÷ 20-Day Mean Volume  [e.g., ≥ 1.25×–1.35×]',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'Volume Surge & Closing Strength (Top 30%–35%)',
            paragraphs: [
              'Two quantitative filters immediately eliminate most sluggish or rejected breakouts: Relative Volume (RVOL) and Closing Strength. On a genuine breakout, volume should jump meaningfully above its 20-day mean (commonly ≥ 1.25×–1.35× on broad liquid screens, and ≥ 1.5× for higher-conviction breakouts).',
              'Second, check where the candle actually finished inside its own High–Low range. A bar closing in the top 30%–35% of its range (Closing Strength ≥ 65%–70%) proves buyers held control straight into the 3:30 PM IST bell. A bar closing in the bottom half after spiking higher is a warning of overhead supply.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Squeeze & 20-Day Breakout (Deccan Packaging Ltd.)',
            body: [
              'Deccan Packaging Ltd. (fictional) consolidates tightly between ₹436 and ₹460 (5.2% range) for 20 sessions. Prior-bar Bollinger Bands (20, 2) pinch to Upper ₹462, Middle ₹448, Lower ₹434 → BB Width = ((₹462 − ₹434) ÷ ₹448) × 100 = 6.25% (a 6-month low squeeze).',
              'Breakout session: Open ₹454, Low ₹452, High ₹472, Close ₹468 on 16.2 lakh shares (20-day mean = 10.0 lakh).',
              'Check all filters: (1) Close ₹468 > 20-day high ₹460 ✓; (2) Closes above upper band (%B > 1.0) ✓; (3) Closing Strength = (₹468 − ₹452) ÷ (₹472 − ₹452) = ₹16 ÷ ₹20 = 80% (top 20%) ✓; (4) RVOL = 1.62× ✓; (5) ADX(14) turns up from 15 to 22 with +DI (28) > −DI (12) ✓. Illustrative mid-base invalidation at ₹446 gives ₹22/share risk.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.4',
            heading: 'Checking Relative Strength & Market Regime',
            paragraphs: [
              'Breakouts thrive in healthy, risk-on markets and fail repeatedly during choppy downtrends when Nifty 50 is slipping below its declining 50-day moving average. Before dedicating full simulated risk to breakout setups, glance at the broader Nifty 50 and the stock’s sector index.',
              'Also avoid breakouts that happen on the very same candle as an already-huge 12%–15% jump—waiting for a tight 2–3 day pause or a calm retest prevents entering with an unmanageably wide stop.',
            ],
          },
          {
            kind: 'check',
            question:
              'A stock attempts a 20-day breakout with Low ₹500, High ₹540, and Close ₹510. Where did it finish inside its daily range, and what does that suggest?',
            options: [
              'At 75% (top 25%) — strong buyer demand into the close',
              'At 50% (exact midpoint) — confirmed breakout momentum',
              'At 90% (top 10%) — Marubozu dominance',
              'At 25% (bottom 25%) — weak close showing sellers pushed price back down from the high',
            ],
            correctIndex: 3,
            explanation:
              'Closing Strength = (₹510 − ₹500) ÷ (₹540 − ₹500) = ₹10 ÷ ₹40 = 25%. Closing in the bottom 25% leaves a long ₹30 upper rejection wick and fails the top 30%–35% strength filter.',
          },
          {
            kind: 'practice',
            title: 'Explore Quantitative Swing Screener Logic',
            description: 'Read how 20-day breakouts, Bollinger squeezes, and relative volume combine in an EOD scanner workflow.',
            href: '/blog/ai-stock-screener-for-swing-trading',
            ctaLabel: 'Read Swing Screener Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'entries-limit-orders-and-gap-risk',
      chapterTitle: 'Entry Zones, Limit Orders & Overnight Gap Risk',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Use Limit orders inside predefined entry zones to avoid chasing gaps',
              'Check quarterly result dates, RBI policy days, and ex-dividend dates',
              'Calculate realistic gap-down impact when a stock opens 5% below a stop',
              'Cap total correlated sector exposure across simultaneous open swings',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'Why Entry Zones & Limit Orders Matter',
            paragraphs: [
              'Because EOD swing traders analyze charts after 3:30 PM IST, there are nearly 18 hours between your analysis and the next 9:15 AM NSE open. Placing a blind After-Market Order (AMO) with a Market tag tells the exchange: "Fill me at whatever price is available at 9:15 AM—even if overnight news pushes the stock up 6%!"',
              'Instead, define a tight Entry Zone (for example, ₹498–₹505 around a ₹500 EOD close—typically within ~0.5%–1.5% above close) and use a Limit order capped at the top of that zone. If the stock gaps straight to ₹522 (+4.4%), your Limit order stays peacefully unfilled. Missing a trade costs ₹0; chasing an exhausted gap can wreck your Risk-Reward.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'order-lifecycle',
            caption: 'Figure 5.1 — NSE Pre-Open, Continuous Session & T+1 Settlement Window (Avoiding the 9:15 AM Rush)',
          },
          {
            kind: 'section',
            number: '5.2',
            heading: 'The Event Calendar Check (Earnings, RBI & Ex-Dates)',
            paragraphs: [
              'A stop-loss only executes during continuous market hours when buyers exist near your price—it cannot stop a stock from gapping down overnight when earnings disappoint after 3:30 PM. Make a 30-second event check mandatory before queuing any new swing entry:',
            ],
            bullets: [
              'Quarterly Results (Q1–Q4): Many disciplined swing learners skip initiating fresh entries within 3–5 trading days of a company’s announced earnings date, since post-result gaps of ±8%–15% are common.',
              'Macro Events: RBI Monetary Policy announcements, Union Budget day, and major global central-bank/CPI releases can widen overnight index gaps across sectors.',
              'Corporate Actions: Check ex-dividend, bonus, split, and rights dates so an expected ex-date price adjustment does not look like a sudden chart crash.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Overnight Gap Math & Max Position-Size Caps',
            paragraphs: [
              'Standard position sizing assumes you can exit cleanly at your stop-loss. On overnight gaps, you cannot. Notice also the difference between SL-Market (executes at the next available price once triggered, guaranteeing an exit even with slippage) and SL-Limit (will NOT fill if price gaps past your limit price, leaving you exposed if the stock keeps dropping).',
              'To protect your account from gap slippage, combine TWO rules: (1) risk ≤ 1% at the planned stop-loss, AND (2) cap total capital in any single stock at 15%–25% of your portfolio (in unleveraged CNC).',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: When a Stock Gaps 5% Below Your Stop (Malabar Pharma Ltd.)',
            body: [
              'Virtual capital = ₹2,00,000; planned risk = 1% (₹2,000). You buy 100 shares of Malabar Pharma Ltd. (fictional) at ₹500 (₹50,000, or 25% of capital) with a planned stop-loss at ₹480 (₹20/share × 100 = ₹2,000 = 1R).',
              'An unexpected after-hours headline hits. At 9:15 AM, the stock opens 5% below your ₹480 stop—at ₹456 (down 8.8% from ₹500). Exiting at ₹456 yields a loss of (₹500 − ₹456) × 100 = ₹4,400 (2.2R, or 2.2% of capital)—unpleasant, yet completely survivable.',
              'Now imagine you had ignored the 25% capital cap and used a razor-thin ₹492 stop to buy 250 shares (₹1,25,000 = 62.5% of capital) for the "same" ₹2,000 planned risk. The identical gap to ₹456 would cause a (₹500 − ₹456) × 250 = ₹11,000 loss (5.5R)!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Correlated Sector Exposure & Total Portfolio Heat',
            paragraphs: [
              'Holding four open swing trades at 1% risk each looks like 4% diversified risk—unless three of those four are public-sector banks and a surprise RBI decision drops all three simultaneously. In stress events, stocks in the same sector move together like one single bet.',
              'As a practical educational guardrail, cap simultaneous exposure at 1–2 positions per sector and keep total open portfolio heat (the sum of initial 1R risks across all open trades) around 4%–6% of capital.',
            ],
          },
          {
            kind: 'check',
            question:
              'You hold 80 shares bought at ₹600 with a planned stop-loss at ₹580 (1R = ₹1,600). Negative news hits overnight and the stock gaps open at ₹550. What is your actual loss if exited at ₹550 (before charges)?',
            options: [
              '₹1,600 (1.0R), because the stop-loss locks in ₹580',
              '₹4,000 (2.5R), because no trades occurred between ₹580 and ₹550',
              '₹2,400 (1.5R), only the gap below the stop',
              '₹800 (0.5R), split between buyer and exchange',
            ],
            correctIndex: 1,
            explanation:
              'When price jumps straight past ₹580 to open at ₹550, the actual loss is (₹600 − ₹550) × 80 = ₹4,000, which equals 2.5R (₹4,000 ÷ ₹1,600). Sizing conservatively and checking event dates prevents gaps from turning fatal.',
          },
          {
            kind: 'practice',
            title: 'Master Market, Limit & AMO Order Mechanics',
            description: 'Review how each NSE order type behaves during pre-open, live sessions, and after-market queuing.',
            href: '/help/order-types-explained',
            ctaLabel: 'Review NSE Order Types',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'managing-swings-and-weekend-routine',
      chapterTitle: 'Managing Open Swings & Weekly EOD Routine',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Apply time stops when a swing thesis stalls for 10–14 sessions without moving',
              'Compare scaling out at 1.5R–2R versus trailing below swing lows or EMA 20',
              'Follow a 5-step post-market EOD checklist (open trades before new scans)',
              'Audit win rate, average R, and rule adherence each weekend in your journal',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Exits: Where Swing Outcomes Are Actually Decided',
            paragraphs: [
              'Most learners pour 90% of their study into entries and improvise exits emotionally—selling winners too early out of fear of giving back profit, or freezing when a winner turns into a loser. Decide your exit rule BEFORE you click Buy, using one of two clean methods (or a blend of both):',
              'Scaling out sells a slice (often 50%) at an objective milestone like 1.5R–2R and trails the remaining 50% beneath higher swing lows or EMA 20. It smooths your equity curve and calms nerves. A full-position trail holds 100% of shares until the trend breaks (e.g., a daily close below EMA 20), capturing larger outlier winners at the cost of more break-even givebacks.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'risk-reward-expectancy',
            caption: 'Figure 6.1 — Balancing Win Rate and Reward-to-Risk Across Exit Styles (Illustrative)',
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 50% Scale-Out vs Full EMA-20 Trail (Godavari Logistics Ltd.)',
            body: [
              'Bought 100 shares of Godavari Logistics Ltd. (fictional) at ₹400 with initial stop ₹380 → 1R = ₹20/share (₹2,000 total risk). Price rallies to ₹440 (+2R), pauses at ₹426 above rising EMA 20, climbs to ₹470 (+3.5R), and finally closes below EMA 20 at ₹452.',
              'Plan A — 50% Scale-Out at 2R + EMA-20 Trail: Sell 50 shares at ₹440 (+₹2,000, +1.0R locked) and raise stop to ₹400 (breakeven). Exit remaining 50 shares at ₹452 (+₹2,600, +1.3R). Total gross = +₹4,600 (+2.3R). Bonus: had price reversed right from ₹440 back to ₹400, Plan A still kept +₹2,000 (+1.0R).',
              'Plan B — Full-Position EMA-20 Trail: Hold all 100 shares and exit at ₹452 → total gross = +₹5,200 (+2.6R). Neither plan is universally superior; pick the one you can follow consistently without panic.',
            ],
          },
          {
            kind: 'section',
            number: '6.2',
            heading: 'The Time Stop & Moving Stops Correctly',
            paragraphs: [
              'In swing trading, a stock that sits flat between −0.5R and +0.5R for 10–14 trading sessions has failed to deliver the expected momentum—while still exposing you to overnight gap risk every single night. An optional Time Stop exits stagnant trades politely to recycle capital into fresher setups. Also remember one golden rule: trailing stops move ONLY in the direction of the trade (upward on long CNC positions)—never downward to "give it a little more room."',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'The 30-Minute Daily EOD Routine (Open Trades First)',
            paragraphs: [
              'Discipline thrives on a repeatable schedule. Spend 25–30 calm minutes any evening after 4:00 PM IST (once final NSE closing data and bhavcopy have settled), always managing existing positions before hunting for shiny new setups:',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 6.1 — Five-Step Post-Market Swing Checklist (~30 Minutes)',
            headers: ['Step', 'Time', 'Exact Action'],
            rows: [
              ['1. Market Pulse', '3 min', 'Check Nifty 50 & major sector indices vs EMA 20/50 (risk-on vs chop)'],
              ['2. Open Positions', '7 min', 'Update trailing stops, check time stops (10–14 days), log any closed fills'],
              ['3. Tier 2 Focus Scan', '10 min', 'Review your 15–25 active watchlist charts for completed pullbacks/breakouts'],
              ['4. Event & Risk Check', '5 min', 'Verify earnings/ex-dates, sector cap, portfolio heat, and exact share qty'],
              ['5. Plan Limit Orders', '5 min', 'Write entry zone, stop, and exit rule; queue Limit alert for next morning'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.4',
            heading: 'The 20-Minute Weekend Audit & Journal',
            paragraphs: [
              'Every Saturday or Sunday, step back from individual candles and audit two scorecards: (1) Performance metrics—win rate, average R-multiple, profit factor, max drawdown, and net P&L after all statutory charges; and (2) Process score—the percentage of trades where you followed every single written rule without chasing, skipping stops, or oversizing.',
              'Short-term market outcomes carry luck; your process score is 100% under your control. Refresh your Tier 1 and Tier 2 watchlists, archive one clear lesson from the week, and close the laptop.',
            ],
          },
          {
            kind: 'check',
            question: 'What is the primary purpose of using an optional "time stop" (e.g., 10–14 trading sessions) in a swing trading playbook?',
            options: [
              'To force a broker auto square-off penalty at 3:15 PM',
              'To automatically double your position size on losing trades',
              'To exit a stagnant trade whose expected momentum failed to arrive, freeing capital and reducing lingering overnight gap exposure',
              'To convert a CNC holding into an intraday MIS position',
            ],
            correctIndex: 2,
            explanation:
              'When a swing setup drifts sideways for 10–14 sessions without hitting its stop or moving in your favor, a time stop cleanly releases tied-up capital and removes unnecessary overnight risk.',
          },
          {
            kind: 'practice',
            title: 'Audit Net Swing P&L After Real INR Charges',
            description: 'Verify delivery brokerage, STT, stamp duty, GST, DP fees, and net R-multiple using Tradedia’s free calculator.',
            href: '/tools/stock-profit-calculator',
            ctaLabel: 'Calculate Net INR P&L',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Swing Trading Playbook for Indian Equities',
      formulaTitle: 'Series VI — Swing Screening, Sizing & Gap-Risk Formulas',
      formulaRows: [
        ['Avg Daily Rupee Turnover', '20-Day Avg Volume × Share Price (prefer ≥ ₹15–₹25 crore/day)'],
        ['ATR % (Volatility)', '(ATR 14 ÷ Current Close) × 100 (typical swing band: 1.5%–4.5%)'],
        ['Golden EMA Stack', 'Close > EMA 20 > EMA 50 > EMA 200 (all sloping upward)'],
        ['Bollinger Band Width %', '((Upper Band − Lower Band) ÷ Middle SMA 20) × 100'],
        ['Closing Strength (IBS)', '((Close − Low) ÷ (High − Low)) × 100 (ideal ≥ 65%–70% on breaks)'],
        ['Relative Volume (RVOL)', 'Session Volume ÷ 20-Day Mean Volume (e.g., ≥ 1.25×–1.35×+)'],
        ['Dual Position-Size Guard', 'Risk ≤ 1% at stop AND single-stock value ≤ 15%–25% of capital'],
        ['MTF Daily Interest Cost', 'Funded Principal × (Annual Rate % ÷ 365) × Calendar Days Held'],
      ],
      nextBookTitle: 'Series VII: Intraday Trading Foundations (NSE)',
      nextBookHref: '/study/intraday-trading-foundations',
      nextBookNote:
        'You now have a complete, calm EOD swing trading playbook for Indian equities. When you are ready to study single-session mechanics, Opening Range Breakouts, VWAP, and 5× MIS risk discipline, continue to Series VII.',
    }),
  ],
  glossary: [
    { term: 'Swing Trading', definition: 'A multi-day trading approach aiming to study single directional price swings lasting roughly 3 days to a few weeks.' },
    { term: 'EOD (End-of-Day)', definition: 'Analysis conducted after the 3:30 PM IST NSE close using completed daily candles to avoid intraday noise.' },
    { term: 'MTF (Margin Trading Facility)', definition: 'A SEBI-regulated broker facility that funds part of a delivery stock purchase against pledged shares and daily interest.' },
    { term: 'Rupee Turnover', definition: 'Traded share volume multiplied by share price—the true measure of a stock’s daily cash liquidity.' },
    { term: 'ATR% (Average True Range %)', definition: '14-day Average True Range divided by closing price, expressing typical daily volatility (including gaps) as a percentage.' },
    { term: 'Golden EMA Stack', definition: 'Bullish alignment where Close > EMA 20 > EMA 50 > EMA 200, with all three averages trending upward.' },
    { term: 'Bollinger Squeeze', definition: 'A tight contraction in Bollinger Band width reflecting low volatility that frequently precedes directional expansion.' },
    { term: 'Overnight Gap Risk', definition: 'The risk that a stock opens significantly above or below the prior close due to after-hours news, jumping past planned stop-losses.' },
    { term: 'Trailing Stop-Loss', definition: 'A stop-loss moved strictly in the direction of a favorable trend (e.g., beneath higher swing lows or EMA 20) to protect gains.' },
    { term: 'Time Stop', definition: 'A rule-based exit triggered when a trade fails to make meaningful progress within a set number of sessions (e.g., 10–14 days).' },
  ],
};
