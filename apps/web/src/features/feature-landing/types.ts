import type { GlowVariant } from '../../components/FloatingIllustration';

export type FeatureLandingRoute =
  | '/paper-trading-india'
  | '/stock-screener'
  | '/swing-trading-stock-screener'
  | '/intraday-stock-screener'
  | '/stock-technical-analysis'
  | '/guess-the-chart';

export interface FeatureCardItem {
  title: string;
  description: string;
  badge?: string;
}

export interface FeatureStepItem {
  step: string;
  title: string;
  description: string;
}

export interface FeatureFaqItem {
  q: string;
  a: string;
}

export interface RelatedLinkItem {
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface ScoringPillarItem {
  id: string;
  title: string;
  maxPoints: number;
  weightLabel: string;
  summary: string;
  criteria: readonly string[];
}

export interface ScoreBandItem {
  range: string;
  label: string;
  tone: 'high' | 'good' | 'fair' | 'low';
  meaning: string;
}

export interface AiConfidenceMethodologyContent {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  formulaLabel: string;
  formulaExpression: string;
  formulaNote: string;
  pillars: readonly ScoringPillarItem[];
  penaltyTitle: string;
  penaltyBadge: string;
  penaltyPoints: readonly string[];
  bandsTitle: string;
  bands: readonly ScoreBandItem[];
  boundaryTitle: string;
  boundaryText: string;
}

export interface FeatureLandingContent {
  route: FeatureLandingRoute;
  breadcrumbLabel: string;
  eyebrow: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroDescription: string;
  heroBullets: readonly string[];
  illustration: {
    src: string;
    alt: string;
    glowVariant: GlowVariant;
  };
  primaryCta: {
    label: string;
    href: string;
    ctaId: string;
  };
  secondaryCta: {
    label: string;
    href: string;
    ctaId: string;
  };
  whatIsTitle: string;
  whatIsParagraphs: readonly string[];
  featuresTitle: string;
  featuresSubtitle: string;
  features: readonly FeatureCardItem[];
  aiConfidenceMethodology?: AiConfidenceMethodologyContent;
  stepsTitle: string;
  stepsSubtitle: string;
  steps: readonly FeatureStepItem[];
  audienceTitle: string;
  audienceSubtitle: string;
  audience: readonly FeatureCardItem[];
  insightsSection?: {
    id: string;
    title: string;
    subtitle: string;
    items: readonly FeatureCardItem[];
  };
  readingSection?: {
    title: string;
    subtitle: string;
    links: readonly RelatedLinkItem[];
  };
  faqsTitle: string;
  faqs: readonly FeatureFaqItem[];
  relatedLinks: readonly RelatedLinkItem[];
  finalCta: {
    title: string;
    description: string;
    disclaimer: string;
  };
}
