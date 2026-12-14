export type StudyBookSlug =
  | 'stock-market-fundamentals'
  | 'technical-analysis'
  | 'fundamental-analysis'
  | 'risk-management-and-psychology';

export type StudyLevel = 'Beginner' | 'Beginner to Intermediate' | 'Intermediate';

export type StudyDiagramId =
  | 'market-ecosystem'
  | 'order-lifecycle'
  | 'market-structure'
  | 'candlestick-anatomy'
  | 'support-resistance'
  | 'financial-statements-flow'
  | 'valuation-ratios-grid'
  | 'drawdown-recovery'
  | 'risk-reward-expectancy'
  | 'options-payoff';

export type StudyPageBlock =
  | {
      readonly kind: 'objectives';
      readonly heading?: string;
      readonly items: readonly string[];
    }
  | {
      readonly kind: 'section';
      readonly number?: string;
      readonly heading: string;
      readonly paragraphs: readonly string[];
      readonly bullets?: readonly string[];
    }
  | {
      readonly kind: 'callout';
      readonly tone: 'example' | 'formula' | 'tip' | 'caution';
      readonly title: string;
      readonly body: readonly string[];
    }
  | {
      readonly kind: 'table';
      readonly caption?: string;
      readonly headers: readonly string[];
      readonly rows: readonly (readonly string[])[];
    }
  | {
      readonly kind: 'diagram';
      readonly diagramId: StudyDiagramId;
      readonly caption: string;
    }
  | {
      readonly kind: 'check';
      readonly question: string;
      readonly options: readonly string[];
      readonly correctIndex: number;
      readonly explanation: string;
    }
  | {
      readonly kind: 'practice';
      readonly title: string;
      readonly description: string;
      readonly href: string;
      readonly ctaLabel: string;
    };

export interface StudyBookPage {
  readonly pageNumber: number;
  readonly chapterSlug: string | null;
  readonly chapterNumber?: number;
  readonly chapterTitle?: string;
  readonly runningHeader: string;
  readonly pageType: 'cover' | 'toc' | 'chapter' | 'summary' | 'back-cover';
  readonly blocks: readonly StudyPageBlock[];
}

export interface StudyChapterMeta {
  readonly number: number;
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly keywords: string;
  readonly summary: string;
  readonly startPage: number;
  readonly endPage: number;
  readonly readingMinutes: number;
  readonly objectives: readonly string[];
  readonly practiceHref: string;
  readonly practiceLabel: string;
}

export interface StudyBookSummary {
  readonly slug: StudyBookSlug;
  readonly seriesCode: string;
  readonly title: string;
  readonly subtitle: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly keywords: string;
  readonly level: StudyLevel;
  readonly accentColor: string;
  readonly accentBg: string;
  readonly coverTagline: string;
  readonly totalPages: number;
  readonly estimatedHours: string;
  readonly updatedAt: string;
  readonly whoIsItFor: string;
  readonly chapters: readonly StudyChapterMeta[];
}

export interface StudyBookDocument {
  readonly slug: StudyBookSlug;
  readonly pages: readonly StudyBookPage[];
  readonly glossary: ReadonlyArray<{ readonly term: string; readonly definition: string }>;
}
