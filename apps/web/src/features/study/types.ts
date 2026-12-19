import type { SubscriptionTier } from '../../lib/subscription';

export type StudyBookSlug =
  | 'stock-market-fundamentals'
  | 'technical-analysis'
  | 'fundamental-analysis'
  | 'risk-management-and-psychology'
  | 'chart-and-candlestick-patterns'
  | 'swing-trading-playbook'
  | 'intraday-trading-foundations'
  | 'paper-trading-to-live-markets-blueprint'
  | 'systematic-strategy-design-and-backtesting'
  | 'advanced-price-action-and-order-flow'
  | 'sector-analysis-and-macro-cycles';

export type StudyLevel = 'Beginner' | 'Beginner to Intermediate' | 'Intermediate' | 'Advanced';

export type StudyTrack = 'foundations' | 'beginner' | 'advanced';

export type StudyBookBadge = 'Trending' | 'New';

export interface StudyFaq {
  readonly q: string;
  readonly a: string;
}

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
  | 'options-payoff'
  | 'chart-patterns-taxonomy'
  | 'swing-ema-pullback'
  | 'intraday-session-orb'
  | 'ninety-day-roadmap'
  | 'walk-forward-splits'
  | 'order-book-depth'
  | 'sector-rotation-cycle';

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
  /** When a book is gated in the future, chapters marked true remain publicly readable previews. */
  readonly isFreePreview?: boolean;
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
  /** Learning-path track used for grouping on /study (independent of access tier). */
  readonly track: StudyTrack;
  /** Future-ready subscription gate. Currently 'free' on all workbooks. */
  readonly requiredTier: SubscriptionTier;
  readonly badge?: StudyBookBadge;
  readonly accentColor: string;
  readonly accentBg: string;
  readonly coverTagline: string;
  readonly totalPages: number;
  readonly estimatedHours: string;
  readonly updatedAt: string;
  readonly whoIsItFor: string;
  readonly chapters: readonly StudyChapterMeta[];
  readonly faqs: readonly StudyFaq[];
}

export interface StudyBookDocument {
  readonly slug: StudyBookSlug;
  readonly pages: readonly StudyBookPage[];
  readonly glossary: ReadonlyArray<{ readonly term: string; readonly definition: string }>;
}
