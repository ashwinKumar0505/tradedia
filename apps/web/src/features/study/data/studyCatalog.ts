import type { StudyBookSlug, StudyBookSummary, StudyChapterMeta, StudyTrack } from '../types';
import { ADVANCED_STUDY_BOOKS } from './studyCatalogAdvanced';
import { BEGINNER_STUDY_BOOKS } from './studyCatalogBeginner';
import { FOUNDATIONS_STUDY_BOOKS } from './studyCatalogFoundations';
import {
  STUDY_LIBRARY_UPDATED_ISO,
  STUDY_TRACK_META,
  STUDY_TRACK_ORDER,
  type StudyTrackMeta,
} from './studyConstants';

export { STUDY_LIBRARY_UPDATED_ISO, STUDY_TRACK_META, STUDY_TRACK_ORDER, type StudyTrackMeta };

export const STUDY_BOOKS_CATALOG: readonly StudyBookSummary[] = [
  ...FOUNDATIONS_STUDY_BOOKS,
  ...BEGINNER_STUDY_BOOKS,
  ...ADVANCED_STUDY_BOOKS,
];

const BOOK_BY_SLUG = new Map<string, StudyBookSummary>(
  STUDY_BOOKS_CATALOG.map((book) => [book.slug, book])
);

export const STUDY_LIBRARY_TOTALS = {
  books: STUDY_BOOKS_CATALOG.length,
  chapters: STUDY_BOOKS_CATALOG.reduce((sum, book) => sum + book.chapters.length, 0),
  pages: STUDY_BOOKS_CATALOG.reduce((sum, book) => sum + book.totalPages, 0),
} as const;

export const FEATURED_STUDY_SLUGS: readonly StudyBookSlug[] = [
  'paper-trading-to-live-markets-blueprint',
  'stock-market-fundamentals',
  'chart-and-candlestick-patterns',
  'systematic-strategy-design-and-backtesting',
];

export function getStudyBooksByTrack(track: StudyTrack): StudyBookSummary[] {
  const books = STUDY_BOOKS_CATALOG.filter((book) => book.track === track);
  return books.sort((a, b) => Number(b.badge === 'Trending') - Number(a.badge === 'Trending'));
}

export function getStudyBookSummary(
  bookSlug: string | null | undefined
): StudyBookSummary | undefined {
  if (!bookSlug) return undefined;
  return BOOK_BY_SLUG.get(bookSlug.trim().toLowerCase());
}

export function getStudyChapterMeta(
  bookSlug: string | null | undefined,
  chapterSlug: string | null | undefined
): { book: StudyBookSummary; chapter: StudyChapterMeta } | undefined {
  const book = getStudyBookSummary(bookSlug);
  if (!book || !chapterSlug) return undefined;
  const normalized = chapterSlug.trim().toLowerCase();
  const chapter = book.chapters.find((item) => item.slug === normalized);
  if (!chapter) return undefined;
  return { book, chapter };
}

export function isStudyBookPublicFree(book: Pick<StudyBookSummary, 'requiredTier'>): boolean {
  return book.requiredTier === 'free';
}

export function isStudyChapterPublicFree(
  book: Pick<StudyBookSummary, 'requiredTier'>,
  chapter: Pick<StudyChapterMeta, 'isFreePreview'>
): boolean {
  return book.requiredTier === 'free' || chapter.isFreePreview === true;
}

export function getAllStudyRoutes(): string[] {
  const routes: string[] = ['/study'];
  for (const book of STUDY_BOOKS_CATALOG) {
    routes.push(`/study/${book.slug}`);
    for (const chapter of book.chapters) {
      routes.push(`/study/${book.slug}/${chapter.slug}`);
    }
  }
  return routes;
}

export function getIndexableStudyRoutes(): string[] {
  const routes: string[] = ['/study'];
  for (const book of STUDY_BOOKS_CATALOG) {
    routes.push(`/study/${book.slug}`);
    for (const chapter of book.chapters) {
      if (isStudyChapterPublicFree(book, chapter)) {
        routes.push(`/study/${book.slug}/${chapter.slug}`);
      }
    }
  }
  return routes;
}

export function isStudyBookSlug(value: string): value is StudyBookSlug {
  return BOOK_BY_SLUG.has(value);
}
