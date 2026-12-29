import {
  ArrowRight,
  BarChart2,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { PRODUCT_VIDEOS } from '../../data/productVideos';
import { trackProductNavigation } from '../../lib/analytics';
import { AppLink } from '../../lib/navigation';
import { isSebiRegisteredMode } from '../../lib/sebiCompliance';
import { EducationalDisclaimer } from '../common/EducationalDisclaimer';
import { ProductVideoModalButton } from '../common/ProductVideoModalButton';
import { FloatingIllustration } from '../FloatingIllustration';
import type { LandingModel } from './useLandingPage';
import { LandingScreenerStrategyCard } from './LandingScreenerStrategyCard';

type Props = Pick<LandingModel, 'stocks' | 'handleLaunchTradeStock'>;

export function LandingScreener({}: Props) {
  const sebiRegistered = isSebiRegisteredMode();

  return (
    <section id="screener-suite" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-[1880px] mx-auto space-y-14">
        {/* Main Two-Column Feature Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00D09C]/15 text-[#008F6B] dark:text-[#00D09C] border border-[#00D09C]/30 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Powered · Quantitative Insights, Chart Analysis &amp; Backtested Strategies</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#15241D] dark:text-white tracking-tight leading-tight">
              Discover High-Potential Stocks with{' '}
              <span className="text-[#00B386] dark:text-[#00D09C]">Technical &amp; AI-Powered Insights.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
              Find promising Indian stocks using <strong>advanced chart analysis</strong>,{' '}
              <strong>multiple backtested trading strategies</strong>, and{' '}
              <strong>rule-based &amp; AI-powered insights</strong>. Identify intraday and swing trading
              opportunities, evaluate historical performance, and make more informed trading
              decisions.
            </p>

            {/* 4 Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-2xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#15241D] dark:text-white">
                  <BarChart2 className="w-4 h-4 text-[#00D09C] shrink-0" />
                  <span>Advanced Chart Analysis</span>
                </div>
                <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
                  Identify technical patterns, support, resistance, momentum, and trend changes.
                </p>
              </div>

              <div className="rounded-2xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#15241D] dark:text-white">
                  <TrendingUp className="w-4 h-4 text-[#00D09C] shrink-0" />
                  <span>Multiple Backtested Strategies</span>
                </div>
                <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
                  Explore trading opportunities identified using strategies evaluated against historical market data.
                </p>
              </div>

              <div className="rounded-2xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#15241D] dark:text-white">
                  <Sparkles className="w-4 h-4 text-[#00D09C] shrink-0" />
                  <span>Rule-Based Technical Insights</span>
                </div>
                <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
                  Get clear technical analysis and contextual indicator commentary to support trading decisions.
                </p>
              </div>

              <div className="rounded-2xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] p-4 space-y-1.5 shadow-2xs">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#15241D] dark:text-white">
                  <Target className="w-4 h-4 text-[#00D09C] shrink-0" />
                  <span>{sebiRegistered ? 'Confidence-Based Signals' : 'AI Confidence Score (0–100)'}</span>
                </div>
                <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5] leading-relaxed">
                  {sebiRegistered
                    ? 'Evaluate BUY, WAIT, and AVOID signals alongside technical scores and historical statistics.'
                    : 'Evaluate rule-based trend alignment, AI Confidence Scores, and historical statistics.'}
                </p>
              </div>
            </div>

            {/* Screener CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <AppLink
                href="/screener"
                className="px-5 py-3.5 rounded-xl bg-[#00B386] hover:bg-[#009A73] dark:bg-[#00D09C] dark:hover:bg-[#00B386] text-white dark:text-[#04261C] text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-sm"
              >
                <span>Open Swing Screener</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
              <AppLink
                href="/screener/intraday"
                className="px-5 py-3.5 rounded-xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] hover:border-[#00D09C] text-xs sm:text-sm font-bold flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" />
                <span>{sebiRegistered ? 'Intraday 15m Picks' : 'Intraday 15m Setups'}</span>
              </AppLink>
              <AppLink
                href="/screener/analysis"
                className="px-5 py-3.5 rounded-xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] hover:border-[#00D09C] text-xs sm:text-sm font-bold flex items-center gap-2"
              >
                <Search className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" />
                <span>Analyse Any Stock</span>
              </AppLink>
              <ProductVideoModalButton
                video={PRODUCT_VIDEOS.stockScreener}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] hover:border-[#00D09C] text-xs sm:text-sm font-bold text-[#15241D] dark:text-white transition-colors cursor-pointer"
              />
              <AppLink
                href="/stock-screener"
                onClick={() =>
                  trackProductNavigation({
                    sourcePage: '/',
                    targetPage: '/stock-screener',
                    navLocation: 'homepage_section',
                  })
                }
                className="inline-flex items-center gap-1.5 px-2 py-2 text-xs sm:text-sm font-extrabold text-[#00B386] dark:text-[#00D09C] hover:underline"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>

          {/* Right on Desktop: Floating 3D Stock Screener Illustration */}
          <div className="lg:col-span-6">
            <FloatingIllustration
              src="/images/landing/stock-screener.webp"
              alt="Tradedia AI Stock Screener 3D illustration displaying Swing Trading, Intraday Trading, and Stock Analyser panels with technical indicators, breakout chart analysis, confidence score, and backtesting results"
              loading="lazy"
              glowVariant="blue-cyan"
              delayMs={200}
              align="right"
              width={1254}
              height={1254}
              maxWidthClass="max-w-[520px] sm:max-w-[600px] lg:max-w-[660px]"
            />
          </div>
        </div>

        {/* 3 Detailed Screener Strategy Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LandingScreenerStrategyCard
            icon={<TrendingUp className="w-6 h-6" />}
            tag="Hold 3 Days – 2 Weeks"
            title="1. Swing Trading Screener (Nifty 500)"
            description="Scans all 500 NSE stocks using backtested breakout, trend-following, and momentum strategies — ranking high-potential swing setups by technical confidence."
            features={[
              { title: 'AI Confidence Score (0–100)', desc: 'See how strongly multiple indicators and backtested rules align.' },
              { title: 'Confirmed vs Watchlist', desc: 'Know whether a breakout is confirmed or still developing.' },
              sebiRegistered
                ? { title: 'Reference Plan', desc: 'Entry zone, target price, stop-loss & reward:risk ratio.' }
                : { title: 'Pattern & Indicator Context', desc: 'Inspect trend alignment, relative volume, and classical chart patterns.' },
            ]}
            footerNote="Scans 500 stocks in seconds"
            ctaText="Run Swing Scan"
            ctaHref="/screener"
          />

          <LandingScreenerStrategyCard
            icon={<Zap className="w-6 h-6" />}
            tag="Same-Day 15-Min Setups"
            title="2. Intraday Screener (Top 100 Liquid)"
            description="Monitors the 100 most liquid Nifty stocks on 15-minute candles during market hours (9:15 AM – 3:30 PM IST) for VWAP and volume-backed momentum bursts."
            features={[
              { title: 'Auto-Refresh During Market Hours', desc: 'Live countdown timer while NSE is open.' },
              sebiRegistered
                ? { title: 'Live Signal Tracking', desc: 'Tracks whether each intraday setup is Open, Hit Target, or Stopped Out.' }
                : { title: 'Session VWAP & AI Confidence', desc: 'Ranks matching 15-minute VWAP and volume breakout setups across the session.' },
              { title: 'Last Session Review', desc: 'Review the full day’s intraday technical setups after market close.' },
            ]}
            footerNote="15-minute liquid NSE scan"
            ctaText={sebiRegistered ? 'View Intraday Picks' : 'View Intraday Setups'}
            ctaHref="/screener/intraday"
          />

          <LandingScreenerStrategyCard
            icon={<Search className="w-6 h-6" />}
            tag="Technical + Fundamental + Backtest"
            title="3. Stock Analysis (Any Stock)"
            description="Search any Nifty 500 company for an instant health check combining rule-based technical commentary, chart structure, financials, and historical strategy backtests."
            features={[
              sebiRegistered
                ? { title: 'Confidence-Based Verdict', desc: 'Clear BUY, WAIT, or AVOID signal with reference levels.' }
                : { title: 'AI Confidence & Trend Outlook', desc: 'Rule-based technical trend, indicator weights & support/resistance levels.' },
              { title: 'Revenue, Profit & Balance Sheet', desc: 'Yearly/Quarterly financials & valuation ratios.' },
              { title: '2-Year Historical Strategy Backtests', desc: 'Evaluate how historical strategies performed on that stock.' },
            ]}
            footerNote="Check any NSE 500 symbol"
            footerAction={
              <ProductVideoModalButton
                video={PRODUCT_VIDEOS.stockAnalysis}
                label="Watch Guide"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#3A5247] dark:text-[#C5D8CE] hover:text-[#008F6B] dark:hover:text-[#00D09C] transition-colors cursor-pointer"
              />
            }
            ctaText="Search a Stock"
            ctaHref="/screener/analysis"
          />
        </div>

        <EducationalDisclaimer variant="general" compact />
      </div>
    </section>
  );
}
