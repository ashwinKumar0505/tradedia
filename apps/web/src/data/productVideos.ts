export interface ProductVideoChapter {
  time: string;
  label: string;
}

export interface ProductVideoItem {
  id:
    | 'paper-trading'
    | 'stock-screener'
    | 'stock-analysis'
    | 'chart-patterns'
    | 'study-workbooks';
  youtubeId: string;
  youtubeUrl: string;
  durationLabel: string;
  eyebrow: string;
  title: string;
  shortLabel: string;
  description: string;
  posterSrc: string;
  posterAlt: string;
  chapters: readonly ProductVideoChapter[];
}

export const PRODUCT_VIDEOS: Record<
  'paperTrading' | 'stockScreener' | 'stockAnalysis' | 'chartPatterns' | 'studyWorkbooks',
  ProductVideoItem
> = {
  paperTrading: {
    id: 'paper-trading',
    youtubeId: '9bkf67jZbSY',
    youtubeUrl: 'https://youtu.be/9bkf67jZbSY',
    durationLabel: '2:15',
    eyebrow: '2-Minute Live Walkthrough · English Subtitles',
    title: 'Watch How Paper Trading Works on Tradedia',
    shortLabel: 'Watch 2-Min Demo',
    description:
      'See live NSE market quotes, ₹10,00,000 virtual margin, Delivery and 5x Intraday order placement, statutory charges breakdown, and real-time P&L tracking before you sign up.',
    posterSrc: '/images/videos/paper-trading-guide-thumb.webp',
    posterAlt:
      'Tradedia Paper Trading complete guide video thumbnail showing live NSE virtual margin, Delivery and 5x Intraday order pad, and brokerage breakdown',
    chapters: [
      { time: '0:00', label: 'What is Paper Trading & why practice risk-free' },
      { time: '0:27', label: 'Live NSE Explore desk & virtual margin wallet' },
      { time: '0:49', label: 'Placing a Delivery buy with statutory charges breakdown' },
      { time: '1:24', label: 'Live 5x Intraday order & real-time Holdings P&L' },
    ],
  },
  stockScreener: {
    id: 'stock-screener',
    youtubeId: '9KhbqvdVNto',
    youtubeUrl: 'https://youtu.be/9KhbqvdVNto',
    durationLabel: '2:28',
    eyebrow: '2-Minute Live Walkthrough · English Subtitles',
    title: 'Watch the AI Stock Screener & Stock Analysis Guide',
    shortLabel: 'Watch 2-Min Demo',
    description:
      'Discover how to scan Nifty 500 swing and live intraday setups, interpret the AI Confidence Score, inspect 2-year backtests and financials, and jump straight into Paper Trading in one click.',
    posterSrc: '/images/videos/stock-screener-guide-thumb.webp',
    posterAlt:
      'Tradedia AI Stock Screener and Stock Analysis guide video thumbnail showing Nifty 500 AI Confidence Scores, 2-year backtest, and 1-click Paper Trading',
    chapters: [
      { time: '0:00', label: 'What a stock screener solves for Nifty 500 traders' },
      { time: '0:30', label: 'Swing Screener & understanding AI Confidence Score' },
      { time: '1:01', label: 'Live 15-minute Intraday Scanner during NSE hours' },
      { time: '1:17', label: 'Complete Stock Analysis: MAs, 2-year backtest & financials' },
      { time: '2:02', label: 'One-click transition from Analysis to Paper Trading' },
    ],
  },
  stockAnalysis: {
    id: 'stock-analysis',
    youtubeId: 'ZYngtB3gCIQ',
    youtubeUrl: 'https://youtu.be/ZYngtB3gCIQ',
    durationLabel: '2:09',
    eyebrow: '2-Minute Deep Dive · English Subtitles',
    title: 'How to Analyse Any Nifty 500 Stock on Tradedia',
    shortLabel: 'Watch 2-Min Guide',
    description:
      'Learn how the 0–100 AI Confidence Score is calculated, switch to Advanced mode for weighted Indicator Readings, Chart Patterns, 2-year Historical Strategy Simulation, Strategy Checklist, and financials, then place a Paper Trade in one click.',
    posterSrc: '/images/videos/stock-analysis-guide-thumb.webp',
    posterAlt:
      'Tradedia Stock Analysis complete guide thumbnail showing ICICIBANK AI Confidence Score 88/100, 20/50/200 DMA chart, quarterly financials, and Trade in Paper Desk CTA',
    chapters: [
      { time: '0:00', label: 'Welcome to Tradedia — Stock Analysis deep dive' },
      { time: '0:24', label: 'Trend Outlook & how the AI Confidence Score is calculated' },
      { time: '0:54', label: 'Advanced Mode: 20/50/200 DMA, weighted indicators, 2Y backtest & checklist' },
      { time: '1:25', label: 'Comparing multiple Nifty 500 stocks side by side' },
      { time: '1:40', label: 'Stock Screener → Full Stock Analysis → 1-Click Paper Trade' },
    ],
  },
  chartPatterns: {
    id: 'chart-patterns',
    youtubeId: 'eLkp3I1JBLc',
    youtubeUrl: 'https://youtu.be/eLkp3I1JBLc',
    durationLabel: '1:40',
    eyebrow: 'Quick Walkthrough · 21 Patterns & Live Quiz',
    title: 'Watch Learn Chart Patterns & Guess the Chart in Action',
    shortLabel: 'Watch 2-Min Demo',
    description:
      'Tour all 21 interactive chart & candlestick patterns, preview the free downloadable Chart Patterns PDF cheat sheet, and see live animated candle replays across Practice, Survival, and Cash Challenge modes.',
    posterSrc: '/images/videos/chart-patterns-guide-thumb.webp',
    posterAlt:
      'Tradedia Learn 21 Chart Patterns and Guess the Chart video thumbnail showing candlestick breakout setup, UP and DOWN buttons, and free PDF guide',
    chapters: [
      { time: '0:00', label: '21 interactive chart & candlestick patterns library' },
      { time: '0:25', label: 'Free downloadable Chart Patterns PDF cheat sheet' },
      { time: '0:38', label: 'Practice, 3-Lives Survival & 10-Round Cash Challenge modes' },
      { time: '0:56', label: 'Live indicators, candle replay & post-trade breakdown' },
    ],
  },
  studyWorkbooks: {
    id: 'study-workbooks',
    youtubeId: 'VEk681tfw4c',
    youtubeUrl: 'https://youtu.be/VEk681tfw4c',
    durationLabel: '1:45',
    eyebrow: 'Interactive Flip-Books · English Subtitles',
    title: 'Tour Tradedia Interactive Trading Workbooks & 90-Day Blueprint',
    shortLabel: 'Watch 2-Min Tour',
    description:
      'Flip through textbook-style Indian stock market workbooks, explore the Paper Trading to Live Markets: 90-Day Blueprint, test yourself with interactive Chapter Self-Check Q&A, and jump straight into Paper Trading.',
    posterSrc: '/images/videos/study-workbooks-guide-thumb.webp',
    posterAlt:
      'Tradedia 90-Day Trading Study Workbook video thumbnail showing open interactive flip-book and Chapter Self-Check quiz with instant Correct feedback',
    chapters: [
      { time: '0:00', label: 'Welcome to Tradedia — Interactive Trading Workbooks' },
      { time: '0:25', label: 'Study Hub — structured tracks from Foundations to Advanced' },
      { time: '0:42', label: 'Inside Paper Trading to Live Markets: 90-Day Blueprint' },
      { time: '1:03', label: 'Page 6 — interactive Chapter Self-Check Q&A with instant feedback' },
      { time: '1:27', label: 'From workbook lesson straight to simulated Paper Trading' },
    ],
  },
};

export function buildYoutubeEmbedUrl(youtubeId: string, autoplay = true): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    ...(autoplay ? { autoplay: '1' } : {}),
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}
