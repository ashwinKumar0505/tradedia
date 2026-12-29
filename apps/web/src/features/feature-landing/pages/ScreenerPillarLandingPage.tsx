import React from 'react';
import { Search, TrendingUp, Zap } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { EducationalDisclaimer, type EducationalDisclaimerVariant } from '../../../components/common/EducationalDisclaimer';
import { ProductVideoSection } from '../../../components/common/ProductVideoSection';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { PRODUCT_VIDEOS } from '../../../data/productVideos';
import { AiConfidenceMethodologySection } from '../components/AiConfidenceMethodologySection';
import { FeatureHero } from '../components/FeatureHero';
import {
  FeatureCardsSection,
  FeatureFaqSection,
  FeatureFinalCta,
  FeatureRelatedSection,
  FeatureStepsSection,
  FeatureWhatIsSection,
} from '../components/FeatureSharedSections';
import {
  ScreenerPillarWalkthrough,
  type ScreenerPillarKind,
} from '../components/ScreenerPillarWalkthrough';
import { INTRADAY_SCREENER_CONTENT } from '../data/intradayScreenerContent';
import { STOCK_ANALYSIS_CONTENT } from '../data/stockAnalysisContent';
import { SWING_SCREENER_CONTENT } from '../data/swingScreenerContent';

const PILLAR_MAP = {
  swing: {
    content: SWING_SCREENER_CONTENT,
    icon: TrendingUp,
    disclaimerVariant: 'swing-screener' as EducationalDisclaimerVariant,
  },
  intraday: {
    content: INTRADAY_SCREENER_CONTENT,
    icon: Zap,
    disclaimerVariant: 'intraday-screener' as EducationalDisclaimerVariant,
  },
  analysis: {
    content: STOCK_ANALYSIS_CONTENT,
    icon: Search,
    disclaimerVariant: 'stock-analysis' as EducationalDisclaimerVariant,
  },
} as const;

interface ScreenerPillarLandingPageProps {
  kind: ScreenerPillarKind;
}

export const ScreenerPillarLandingPage: React.FC<ScreenerPillarLandingPageProps> = ({ kind }) => {
  const { content, icon: Icon, disclaimerVariant } = PILLAR_MAP[kind];

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] dark:bg-[#0B1310] text-[#15241D] dark:text-[#E9F2EE] font-sans">
      <main>
        <div className="max-w-[1880px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <BreadcrumbsNav
            items={[
              { label: 'Home', href: '/' },
              { label: 'Stock Screener', href: '/stock-screener' },
              { label: content.breadcrumbLabel },
            ]}
          />
        </div>
        <FeatureHero
          content={content}
          eyebrowIcon={<Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
        />
        <FeatureWhatIsSection title={content.whatIsTitle} paragraphs={content.whatIsParagraphs} />
        <ProductVideoSection
          video={kind === 'analysis' ? PRODUCT_VIDEOS.stockAnalysis : PRODUCT_VIDEOS.stockScreener}
          headingId={`${kind}-video-heading`}
          surfaceTint={false}
        />
        <FeatureCardsSection
          id={`${kind}-features`}
          title={content.featuresTitle}
          subtitle={content.featuresSubtitle}
          items={content.features}
        />
        {content.aiConfidenceMethodology && (
          <AiConfidenceMethodologySection methodology={content.aiConfidenceMethodology} />
        )}
        <FeatureStepsSection
          title={content.stepsTitle}
          subtitle={content.stepsSubtitle}
          steps={content.steps}
        />
        <ScreenerPillarWalkthrough kind={kind} />
        <div className="max-w-[1880px] mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <EducationalDisclaimer variant={disclaimerVariant} />
        </div>
        <FeatureCardsSection
          id={`${kind}-plans`}
          title={content.audienceTitle}
          subtitle={content.audienceSubtitle}
          items={content.audience}
        />
        {content.insightsSection && (
          <FeatureCardsSection
            id={content.insightsSection.id}
            title={content.insightsSection.title}
            subtitle={content.insightsSection.subtitle}
            items={content.insightsSection.items}
          />
        )}
        <FeatureFaqSection title={content.faqsTitle} faqs={content.faqs} />
        {content.readingSection && (
          <FeatureRelatedSection
            sourceRoute={content.route}
            links={content.readingSection.links}
            heading={content.readingSection.title}
            subtitle={content.readingSection.subtitle}
            headingId={`${kind}-reading-guides-heading`}
            surfaceTint={false}
          />
        )}
        <FeatureRelatedSection sourceRoute={content.route} links={content.relatedLinks} />
        <FeatureFinalCta content={content} showDisclaimer={false} />
      </main>
      <LandingFooter />
    </div>
  );
};

export default ScreenerPillarLandingPage;
