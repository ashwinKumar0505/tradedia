export type HelpArticleSlug =
  | 'first-paper-trade'
  | 'cnc-vs-mis'
  | 'virtual-capital'
  | 'paper-trading-charges'
  | 'is-paper-trading-legal-in-india'
  | 'is-tradedia-free'
  | 'order-types-explained'
  | 'nse-market-timings-and-amo'
  | 'paper-trading-on-mobile';

export interface HelpArticleSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface HelpArticleComparisonRow {
  feature: string;
  left: string;
  right: string;
}

export interface HelpArticleFaq {
  q: string;
  a: string;
}

export interface HelpArticle {
  slug: HelpArticleSlug;
  category: 'Getting Started' | 'Orders & Margins' | 'Wallet & Plans' | 'Charges & Math';
  shortLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  summary: string;
  readingMinutes: number;
  updatedAt: string;
  updatedDisplay: string;
  planSummary: string;
  primaryAction: {
    label: string;
    href: string;
    ctaId: string;
  };
  secondaryAction: {
    label: string;
    href: string;
    ctaId: string;
  };
  sections: readonly HelpArticleSection[];
  comparison?: {
    heading: string;
    leftHeader: string;
    rightHeader: string;
    rows: readonly HelpArticleComparisonRow[];
  };
  faqs: readonly HelpArticleFaq[];
  relatedSlugs: readonly HelpArticleSlug[];
}
