import type { AiConfidenceMethodologyContent } from '../types';

export const AI_CONFIDENCE_METHODOLOGY: AiConfidenceMethodologyContent = {
  id: 'ai-confidence-score',
  eyebrow: 'Transparent Scoring Formula',
  title: 'How the AI Confidence Score (0–100) Is Measured',
  subtitle:
    'Tradedia’s AI Confidence Score is a deterministic, rule-based Technical Setup Score computed on completed NSE daily candles. It aggregates four weighted technical pillars, subtracts bearish pattern penalties, and caps the final score at 95/100.',
  formulaLabel: 'Deterministic Formula (Capped at 95/100)',
  formulaExpression:
    'AI Confidence Score = clamp(Trend [0–25] + Momentum & Volume [0–25] + Strategies [0–32] + Bullish Patterns [0–18] − Bearish Penalties [8.5 each], 0, 95)',
  formulaNote:
    'Bollinger %B and ATR(14) are displayed alongside the score for volatility and range context, carrying 0 direct points.',
  pillars: [
    {
      id: 'trend-structure',
      title: '1. Trend Structure (EMA Stack)',
      maxPoints: 25,
      weightLabel: 'Up to 25 pts',
      summary:
        'Measures whether price is aligned above key short-, medium-, and long-term exponential moving averages.',
      criteria: [
        '25 pts — Golden EMA stack: Close > EMA 20 > EMA 50 > EMA 200',
        '18 pts — Uptrend structure: Close > EMA 50 > EMA 200',
        '11 pts — Above long-term trend only (Close > EMA 200)',
        '3 pts — Bearish primary trend (Close below EMA 200)',
      ],
    },
    {
      id: 'momentum-volume',
      title: '2. Momentum, ADX & Volume / VWAP',
      maxPoints: 25,
      weightLabel: 'Up to 25 pts',
      summary:
        'Combines four independent momentum, directional trend strength, and volume participation checks.',
      criteria: [
        'RSI (14) · up to 7.0 pts — peaks in constructive 52–69 zone; reduced if overbought (>74) or weak (<45)',
        'MACD (12, 26, 9) · up to 6.5 pts — full weight when MACD > Signal with a rising positive histogram',
        'ADX (14) & DI Spread · up to 6.0 pts — ADX ≥ 22 with +DI leading −DI by more than 5 points',
        '20D Rolling VWAP & Volume · up to 5.5 pts — price above 20-day VWAP with ≥ 1.3× average volume',
      ],
    },
    {
      id: 'strategy-alignment',
      title: '3. Rule-Based Strategy Alignment',
      maxPoints: 32,
      weightLabel: 'Up to 32 pts',
      summary:
        'Evaluates 9 deterministic swing strategies on the latest completed bar to measure multi-rule confluence.',
      criteria: [
        'Checks EMA Golden Pullback, MACD Surge, RSI Pullback Recovery, 20-Day Breakout, and Bollinger Squeeze',
        'Also evaluates Support Retest, 20D-VWAP Accumulation, Confirmed Bullish Candle, and Multi-Factor Ensemble',
        'Each triggered strategy contributes 7.2 × its fixed strategy weight, capped at 32 pts total',
      ],
    },
    {
      id: 'chart-patterns',
      title: '4. Candlestick & Chart Patterns',
      maxPoints: 18,
      weightLabel: 'Up to 18 pts',
      summary:
        'Scores bullish reversal, continuation, and breakout price structures detected on completed candles.',
      criteria: [
        'Detects patterns such as Double Bottom, Ascending Triangle, Bullish Engulfing, Morning Star, and 20D/55D breakouts',
        'Confirmed breakout patterns contribute 100% of their pattern strength weight',
        'Forming / watchlist patterns contribute at 65% weight until confirmed, capped at 18 pts total',
      ],
    },
  ],
  penaltyTitle: 'Bearish Pattern Deductions & 95/100 Ceiling',
  penaltyBadge: '−8.5 pts per bearish pattern · Max 95/100',
  penaltyPoints: [
    'Every detected bearish candlestick or chart pattern deducts 8.5 points from the raw score and is listed under Risk Factors.',
    'The final AI Confidence Score is strictly clipped to 0–95 (never 100) because no technical indicator combination offers certainty.',
    'Overhead 20-day resistance within 1.2%, low ADX (<18), stretched RSI (>74), or thin volume (<0.85×) are surfaced explicitly as risk notes.',
  ],
  bandsTitle: 'How to Read AI Confidence Score Bands',
  bands: [
    {
      range: '80 – 95',
      label: 'High Alignment',
      tone: 'high',
      meaning:
        'Strong multi-factor agreement across EMA trend, momentum/volume, strategies, and bullish pattern confirmation with minimal conflicting signals.',
    },
    {
      range: '65 – 79',
      label: 'Good Alignment',
      tone: 'good',
      meaning:
        'Constructive trend and momentum alignment where several rules confirm, though fewer strategies or patterns may be active simultaneously.',
    },
    {
      range: '50 – 64',
      label: 'Fair / Neutral',
      tone: 'fair',
      meaning:
        'Mixed or transitional chart structure — check whether price is consolidating below resistance or awaiting volume confirmation.',
    },
    {
      range: '0 – 49',
      label: 'Low Alignment',
      tone: 'low',
      meaning:
        'Price below key moving averages, weak momentum, or active bearish pattern penalties outweighing bullish checks.',
    },
  ],
  boundaryTitle: 'What the AI Confidence Score Is NOT',
  boundaryText:
    'The AI Confidence Score is an analytical alignment score — not a calibrated probability of profit, not an AI price forecast, and not a buy/sell recommendation. An 85/100 score means 85 points of rule-based technical conditions aligned on completed candles, NOT an 85% chance that the stock will rise. All scores, indicator weights, and breakdowns are provided strictly for educational purposes only.',
};
