import React from 'react';
import { ArrowRight, Radar, Search, TrendingUp, Zap } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';
import { ProductVideoSection } from '../../../components/common/ProductVideoSection';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { LandingScreenerStrategyCard } from '../../../components/landing/LandingScreenerStrategyCard';
import { PRODUCT_VIDEOS } from '../../../data/productVideos';
import { AppLink } from '../../../lib/navigation';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import { sectionHeading, textMuted } from '../../pricing/pricingStyles';
import { FeatureHero } from '../components/FeatureHero';
import {
  FeatureCardsSection,
  FeatureFaqSection,
  FeatureFinalCta,
  FeatureRelatedSection,
  FeatureStepsSection,
  FeatureWhatIsSection,
} from '../components/FeatureSharedSections';
import { ScreenerIndicatorsPreview } from '../components/ScreenerIndicatorsPreview';
import { SCREENER_LANDING_CONTENT } from '../data/screenerLandingContent';

export const ScreenerLandingPage: React.FC = () => {
  const sebiRegistered = isSebiRegisteredMode();

  return (
  <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] dark:bg-[#0B1310] text-[#15241D] dark:text-[#E9F2EE] font-sans">
    <main>
      <div className="max-w-[1880px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <BreadcrumbsNav
          items={[{ label: 'Home', href: '/' }, { label: SCREENER_LANDING_CONTENT.breadcrumbLabel }]}
        />
      </div>
      <FeatureHero
        content={SCREENER_LANDING_CONTENT}
        eyebrowIcon={<Radar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      />
      <FeatureWhatIsSection
        title={SCREENER_LANDING_CONTENT.whatIsTitle}
        paragraphs={SCREENER_LANDING_CONTENT.whatIsParagraphs}
      />

      <ProductVideoSection video={PRODUCT_VIDEOS.stockScreener} surfaceTint={false} />

      <section aria-labelledby="screener-modules-heading" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1880px] mx-auto space-y-8 text-left">
          <div className="max-w-3xl space-y-2">
            <h2 id="screener-modules-heading" className={sectionHeading}>
              {SCREENER_LANDING_CONTENT.featuresTitle}
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
              {SCREENER_LANDING_CONTENT.featuresSubtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <LandingScreenerStrategyCard
              icon={<TrendingUp className="w-6 h-6" aria-hidden="true" />}
              tag="Daily EOD Candles"
              title="1. Swing Trading Screener"
              description={SCREENER_LANDING_CONTENT.features[0].description}
              features={[
                { title: 'AI Confidence Score (0–100)', desc: 'Ranks aligned trend, breakout, and volume checks.' },
                { title: 'Confirmed vs Watchlist', desc: 'Separates confirmed closes from developing setups.' },
                sebiRegistered
                  ? { title: 'Reference Trade Plan', desc: 'Shows entry zone, target, stop-loss, and risk-reward.' }
                  : { title: 'Pattern & Strategy Context', desc: 'Highlights matched strategies and classical chart patterns.' },
              ]}
              footerNote="Free: Top 3 · Beginner: Nifty 200 · Advanced: Nifty 500"
              ctaText="Open Swing Screener"
              ctaHref="/screener"
            />
            <LandingScreenerStrategyCard
              icon={<Zap className="w-6 h-6" aria-hidden="true" />}
              tag="15-Min Intraday"
              title="2. Intraday Stock Screener"
              description={SCREENER_LANDING_CONTENT.features[1].description}
              features={[
                { title: 'Session VWAP & Volume', desc: 'Focuses on top 100 liquid NSE stocks during market hours.' },
                sebiRegistered
                  ? { title: 'Live Status Tracking', desc: 'Labels active signals, target reached, stopped, or closed.' }
                  : { title: 'AI Confidence & Reasoning', desc: 'Scores 15-minute setups with plain-English technical reasoning.' },
                { title: 'Auto-Refresh on Advanced', desc: 'Periodic automatic refresh while NSE is open.' },
              ]}
              footerNote="Beginner: Top 5 · Advanced: Full list + auto-refresh"
              ctaText="Open Intraday Scanner"
              ctaHref="/screener/intraday"
            />
            <LandingScreenerStrategyCard
              icon={<Search className="w-6 h-6" aria-hidden="true" />}
              tag="Technical + Financials"
              title="3. AI Stock Analysis"
              description={SCREENER_LANDING_CONTENT.features[2].description}
              features={[
                { title: 'Weighted Indicators', desc: 'Plain-English indicator table with individual weights.' },
                { title: 'Company Financials', desc: 'Yearly and quarterly revenue, profit, and valuation ratios.' },
                { title: '2-Year Strategy Backtests', desc: 'Historical rule performance in Advanced Mode.' },
              ]}
              footerNote="Free: 3/day · Beginner: 15/day · Advanced: Unlimited"
              ctaText="Analyse a Stock"
              ctaHref="/screener/analysis"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm font-extrabold">
            <AppLink
              href="/swing-trading-stock-screener"
              className="inline-flex items-center gap-1.5 text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <span>Deep Dive: Swing Trading Stock Screener</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
            <AppLink
              href="/intraday-stock-screener"
              className="inline-flex items-center gap-1.5 text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <span>Deep Dive: 15-Min Intraday Stock Screener</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
            <AppLink
              href="/stock-technical-analysis"
              className="inline-flex items-center gap-1.5 text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <span>Deep Dive: Stock Technical Analysis &amp; Backtests</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      <FeatureStepsSection
        title={SCREENER_LANDING_CONTENT.stepsTitle}
        subtitle={SCREENER_LANDING_CONTENT.stepsSubtitle}
        steps={SCREENER_LANDING_CONTENT.steps}
      />
      <ScreenerIndicatorsPreview />
      <div className="max-w-[1880px] mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <EducationalDisclaimer
          variant="general"
          title="SEBI & Research Disclaimer"
          message={SCREENER_LANDING_CONTENT.finalCta.disclaimer.replace(/^SEBI & Research Disclaimer:\s*/i, '')}
        />
      </div>
      <FeatureCardsSection
        id="screener-learner-benefits"
        title={SCREENER_LANDING_CONTENT.audienceTitle}
        subtitle={SCREENER_LANDING_CONTENT.audienceSubtitle}
        items={SCREENER_LANDING_CONTENT.audience}
      />
      {SCREENER_LANDING_CONTENT.insightsSection && (
        <FeatureCardsSection
          id={SCREENER_LANDING_CONTENT.insightsSection.id}
          title={SCREENER_LANDING_CONTENT.insightsSection.title}
          subtitle={SCREENER_LANDING_CONTENT.insightsSection.subtitle}
          items={SCREENER_LANDING_CONTENT.insightsSection.items}
        />
      )}
      <FeatureFaqSection
        title={SCREENER_LANDING_CONTENT.faqsTitle}
        faqs={SCREENER_LANDING_CONTENT.faqs}
      />
      {SCREENER_LANDING_CONTENT.readingSection && (
        <FeatureRelatedSection
          sourceRoute={SCREENER_LANDING_CONTENT.route}
          links={SCREENER_LANDING_CONTENT.readingSection.links}
          heading={SCREENER_LANDING_CONTENT.readingSection.title}
          subtitle={SCREENER_LANDING_CONTENT.readingSection.subtitle}
          headingId="screener-reading-guides-heading"
          surfaceTint={false}
        />
      )}
      <FeatureRelatedSection
        sourceRoute={SCREENER_LANDING_CONTENT.route}
        links={SCREENER_LANDING_CONTENT.relatedLinks}
      />
      <FeatureFinalCta content={SCREENER_LANDING_CONTENT} showDisclaimer={false} />
    </main>
    <LandingFooter />
  </div>
  );
};

export default ScreenerLandingPage;
