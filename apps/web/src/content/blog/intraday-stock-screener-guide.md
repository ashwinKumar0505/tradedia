---
title: "How to Use an Intraday Stock Screener in India"
slug: "intraday-stock-screener-guide"
description: "A practical educational guide to using an intraday stock screener in India — covering NSE trading sessions, liquidity, VWAP, Opening Range Breakouts, timestamps, and intraday risk."
excerpt: "Learn how intraday stock screeners scan liquid NSE stocks on 15-minute candles using VWAP, ORB, and volume surges, plus why timing, liquidity, and risk control matter."
category: "AI Stock Screener"
tags:
  - "intraday stock screener"
  - "nse intraday scanner"
  - "vwap"
  - "intraday trading basics"
author: "Tradedia Editorial Team"
publishedAt: "2026-11-26"
coverImage: "/images/blog/intraday-stock-screener-guide.webp"
coverImageAlt: "Tradedia intraday stock screener interface displaying NSE 09:15 to 15:30 session candlestick chart, volume filters, and intraday signal list"
coverImageWidth: 1200
coverImageHeight: 630
ogImage: "/images/blog/intraday-stock-screener-guide-og.jpg"
seoTitle: "How to Use an Intraday Stock Screener in India | Tradedia"
seoDescription: "Learn how an intraday stock screener scans liquid NSE stocks on 15-minute candles using VWAP, volume, and ORB setups, plus risk and timing rules."
primaryKeyword: "How to use intraday stock screener"
secondaryKeywords:
  - "Intraday stock screener India"
  - "NSE intraday stock scanner"
  - "AI intraday stock screener"
  - "Intraday stock screening"
  - "How to analyse stocks for intraday trading"
featured: false
published: true
relatedArticles:
  - "ai-stock-screener-for-swing-trading"
  - "practise-stock-trading-without-real-money"
  - "how-to-read-candlestick-charts"
keyTakeaways:
  - "An intraday stock screener filters liquid NSE stocks on short timeframes (such as 15-minute completed candles) during market hours to identify structured same-day price and volume activity."
  - "Liquidity, relative volume, and moderate volatility matter more in intraday study than trying to scan hundreds of thinly traded stocks."
  - "Always inspect signal timestamps, session status badges, and data freshness labels before evaluating any intraday setup."
  - "Intraday trading carries heightened risk of false signals, slippage, rapid losses, and forced auto square-off; beginners should practise mechanics in a paper trading environment first."
primaryCta:
  label: "Explore Intraday Stock Screener"
  href: "/ai-stock-screener"
  ctaType: "intraday_screener_primary"
secondaryCta:
  label: "Start Paper Trading"
  href: "/paper-trading-india"
  ctaType: "paper_trading_secondary"
inlineCta:
  label: "Review Tradedia's 15-Minute Intraday Screener Overview"
  href: "/ai-stock-screener"
  ctaType: "intraday_screener_inline"
faqs:
  - question: "What does an intraday stock screener do?"
    answer: "An intraday stock screener continuously evaluates liquid stocks on short intraday candles (for example, 15-minute bars) during the trading session to surface stocks meeting objective rules such as Opening Range Breakouts, Session VWAP alignment, or relative volume surges."
  - question: "What are the official NSE equity market trading hours in India?"
    answer: "For the standard NSE equity cash segment, the Pre-Open session runs from 9:00 AM to 9:15 AM IST, the Normal Continuous Trading session runs from 9:15 AM to 3:30 PM IST, and the Closing/Post-Close session runs from 3:30 PM to 4:00 PM IST. Most brokers enforce intraday MIS auto square-off between 3:15 PM and 3:25 PM IST."
  - question: "Which stocks are scanned by Tradedia's Intraday Screener?"
    answer: "Tradedia's 15-minute Intraday Stock Screener focuses on the top 100 liquid NSE stocks rather than thinly traded small-caps, helping learners study cleaner price action with better liquidity."
  - question: "Does an intraday stock screener guarantee profitable day trades?"
    answer: "No. Intraday markets are fast and noisy, and even high-confluence signals frequently fail due to sudden news, index reversals, or false breakouts. Screener outputs are strictly educational research tools, not buy or sell calls."
  - question: "Should beginners start intraday screening with real money?"
    answer: "No. Intraday trading involves leverage risk, tighter stop-losses, rapid emotional decisions, and mandatory same-day square-off. Beginners are far better served studying intraday setups and order discipline on a virtual paper trading platform first."
references:
  - label: "National Stock Exchange of India (NSE)"
    url: "https://www.nseindia.com/"
    note: "Official NSE equity cash segment session schedules (Pre-Open, Continuous, and Post-Close timings)."
  - label: "SEBI Investor Education Portal"
    url: "https://investor.sebi.gov.in/"
    note: "Official investor awareness guidance on equity trading risks and informed participation."
  - label: "BSE India"
    url: "https://www.bseindia.com/"
    note: "Market timing and equity trading education resources for Indian investors."
---

An **intraday stock screener** scans liquid Indian stocks on short session timeframes — such as completed 15-minute candlesticks — during NSE market hours to flag stocks showing measurable volume expansion, Session VWAP alignment, or range breakouts for same-day technical study.

## What Intraday Trading and Intraday Screeners Do

**Intraday trading** means buying and selling shares within the **same session** on the same exchange (typically using **MIS — Margin Intraday Square-off**) so no position carries overnight. Unclosed MIS positions are automatically squared off before market close (commonly 3:15–3:20 PM IST), often with an auto square-off fee.

An intraday stock screener applies objective technical rules to incoming intraday bars so learners can spot active setups — such as Opening Range Breakouts, VWAP pullbacks, or volume surges — without manually cycling through 100 charts every 15 minutes.

## Intraday Screener vs Swing Trading Screener

Understanding timeframe differences prevents mixing strategies (see our [AI Stock Screener for Swing Trading guide](/blog/ai-stock-screener-for-swing-trading) for multi-day scanning):

| Feature | Intraday Stock Screener | Swing Trading Stock Screener |
| --- | --- | --- |
| **Candle Timeframe** | Short intraday bars (e.g., 15-minute completed candles) | Daily end-of-day (EOD) candles |
| **Holding Horizon** | Minutes to a few hours (closed same day) | Several days to a few weeks |
| **Stock Universe** | High-liquidity stocks (e.g., Top 100 liquid NSE equities) | Broader universe (e.g., Nifty 200 or Nifty 500) |
| **Key Indicators** | Session VWAP, ORB (09:15–09:45), EMA 9/20, bar volume | EMA 20/50/200, RSI 14, MACD, ADX, Bollinger Bands, 20D/55D highs |
| **Overnight Risk** | None (mandatory same-day square-off) | Exposed to overnight news and next-day gaps |

## Indian Stock Market Trading Sessions (NSE Equity Cash)

According to NSE equity cash schedules, the trading day comprises three phases (all **IST**):

1. **Pre-Open Session (9:00 AM – 9:15 AM IST):** Order entry/modification from 9:00–9:08 AM (random close between 9:06–9:08 AM), equilibrium price discovery from 9:08–9:12 AM, and buffer transition from 9:12–9:15 AM.
2. **Normal Continuous Session (9:15 AM – 3:30 PM IST):** Regular order matching. The opening 15–30 minutes (9:15–9:45 AM) typically see elevated volatility; systematic intraday scanners generally enforce an afternoon entry cutoff (such as **2:45 PM IST**) so setups are not chased right before square-off.
3. **Closing & Post-Close Session (3:30 PM – 4:00 PM IST):** Closing price calculated from the last 30 minutes' weighted average (3:30–3:40 PM), followed by post-close order matching at that closing price (3:40–4:00 PM).

## Liquidity, Volume, Volatility & Key Intraday Indicators

- **Liquidity & Relative Volume:** Tight bid-ask spreads and high daily turnover reduce live slippage; relative bar volume (≥ 1.25×–1.40× the 20-bar mean) separates genuine participation from thin spikes.
- **Balanced Volatility (ATR):** Stocks that barely move rarely clear round-trip costs, while erratic movers trigger routine noise stops.
- **Session VWAP:** Resets daily at 9:15 AM and tracks volume-weighted average price; holding above VWAP reflects intraday buyer willingness, while falling below signals weakening demand.
- **Opening Range Breakout (ORB):** Marks the high/low of the opening window (e.g., first two completed 15m candles, 9:15–9:45 AM IST); a confirmed close above ORB High on strong volume signals directional expansion.
- **EMA 9 / EMA 20, RSI (14) & ADX (14):** Fast EMAs define intraday pullback zones, while RSI and ADX filter out choppy sideways sessions.

## How Tradedia's Intraday Stock Screener Works

On the [Tradedia AI-Powered Stock Screener](/ai-stock-screener), the **15-Minute Intraday Screener** scans the **top 100 liquid NSE stocks** strictly on **completed 15-minute candles** with a **2:45 PM IST entry cutoff** across three deterministic strategies:

1. **15m Opening Range & Session VWAP Breakout:** Confirmed 15m close above the 09:15–09:45 IST ORB High, Session VWAP, and EMA 20 with ≥ 1.25× relative volume and RSI (14) in 53–75.
2. **Session VWAP & EMA-9 Pullback Bounce:** Uptrend above Session VWAP and EMA 9 ≥ EMA 20 retesting EMA 9/VWAP and closing green above the prior bar with rising MACD histogram and RSI (14) in 50–68.
3. **15m Range Breakout & Volume Ignition:** 15m close above the prior 20-bar high, Session VWAP, and EMA 20 > EMA 50 with ≥ 1.40× volume surge, ADX ≥ 21, and close in the top 30% of the bar.

Beginner unlocks Top 5 session picks, while Advanced unlocks full top-100 results with **5-minute periodic refresh** and one-click paper desk handoff. Tradedia transparently labels data freshness (`LIVE`, `DELAYED`, or `STALE` based on feed state and session hours) alongside signal timestamps and status badges (active bar, open pending exit, completed target hit, stop-loss hit, or session-end square-off).

<!-- contextual-cta -->

## Step-by-Step Intraday Screening Workflow

1. **Let opening volatility settle (9:15–9:45 AM IST):** Check Nifty 50 direction and sector breadth before evaluating breakouts.
2. **Verify timestamps and freshness badges:** Confirm when the latest 15m candle closed and whether data reflects current session bars or a delayed/closed snapshot.
3. **Skip stale signals:** Ignore alerts from 45+ minutes earlier whose price has already moved well past the reference entry zone.
4. **Cross-check daily levels:** Avoid chasing a 15m breakout running straight into major daily resistance.
5. **Respect invalidation and square-off timing:** Define stop-loss, position size, and exit deadline well before 3:15–3:20 PM IST.

## Hypothetical Intraday Example (Illustrative Data)

Consider a **purely hypothetical NSE stock**, **Apex FinCorp Ltd.** (not a trade recommendation):

- **09:15–09:45 AM IST Opening Range:** High = ₹1,210.00, Low = ₹1,196.00
- **10:00 AM IST Completed 15m Candle:** Closes at **₹1,214.50** (above ORB High ₹1,210.00 and Session VWAP ₹1,205.20)
- **Confirmation:** Relative volume = 1.48× 20-bar average; RSI (14) = 61.5; 15m ATR (14) = ₹6.50
- **Illustrative Risk Framing:** Next-bar reference entry near ₹1,215.00; stop-loss (~1.1× ATR) near ₹1,207.85 (risk ≈ ₹7.15/share); target (~1.9× ATR) near ₹1,227.35 (reward ≈ ₹12.35/share); squared off before 3:15–3:20 PM IST.

If Nifty 50 reverses sharply lower at 10:20 AM and price breaks below VWAP to ₹1,207.85, the setup is invalidated — illustrating why predefined stop-losses matter.

## Practising Intraday Rules Safely & Managing Risk

Before deploying real money on fast 15-minute charts, practise MIS position sizing and the 3:20 PM IST auto square-off rule using virtual funds (see our [paper trading beginner guide](/blog/practise-stock-trading-without-real-money) and [Tradedia Paper Trading overview](/paper-trading-india)).

Keep four intraday risks in mind:

- **False breakouts:** 15m breakouts frequently reverse on the next bar when profit-booking hits.
- **Latency and refresh gaps:** Periodic 5-minute refreshes or delayed educational feeds can lag live exchange order books.
- **Leverage & cost drag:** 5× MIS leverage magnifies a 2% adverse move into a 10% margin hit, and frequent low-conviction trades compound brokerage and 0.025% sell-side STT quickly.
- **Common beginner traps:** Acting on every alert, ignoring stale timestamps, trading against broad Nifty 50 weakness, or converting losing MIS trades into unplanned overnight delivery holds.

Consult a SEBI-registered adviser before committing real capital to intraday trading.
