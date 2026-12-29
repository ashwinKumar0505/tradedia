import { ArrowRight, BookOpen, Flame, GraduationCap, Layers } from 'lucide-react';
import { PRODUCT_VIDEOS } from '../../data/productVideos';
import {
  FEATURED_STUDY_SLUGS,
  getStudyBookSummary,
  STUDY_LIBRARY_TOTALS,
  STUDY_TRACK_META,
  STUDY_TRACK_ORDER,
} from '../../features/study/data/studyCatalog';
import { trackProductNavigation } from '../../lib/analytics';
import { AppLink } from '../../lib/navigation';
import { ProductVideoModalButton } from '../common/ProductVideoModalButton';

export function HomepageStudySection() {
  const featuredBooks = FEATURED_STUDY_SLUGS.map((slug) => getStudyBookSummary(slug)).filter(
    (book): book is NonNullable<typeof book> => Boolean(book)
  );
  if (featuredBooks.length === 0) return null;

  return (
    <section
      id="study-library"
      aria-labelledby="homepage-study-heading"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1880px] space-y-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2.5 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:text-[#00D09C]">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Free Indian Stock Market Course · Study Library</span>
            </div>
            <h2
              id="homepage-study-heading"
              className="text-2xl font-extrabold tracking-tight text-[#15241D] sm:text-4xl dark:text-white"
            >
              Learn Stock Trading Step by Step with Interactive Workbooks
            </h2>
            <p className="text-sm leading-relaxed text-[#5B7066] sm:text-base dark:text-[#9AB0A5]">
              Study {STUDY_LIBRARY_TOTALS.books} textbook-grade Indian equity workbooks across{' '}
              {STUDY_LIBRARY_TOTALS.chapters} chapters and {STUDY_LIBRARY_TOTALS.pages} pages—from
              Core Basics and our trending 90-Day Paper-to-Live Blueprint to Advanced backtesting
              and order flow. Open access, zero login required.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-[#3A5247] dark:text-[#B9CEC3]">
              {STUDY_TRACK_ORDER.map((trackId) => (
                <span
                  key={trackId}
                  className="inline-flex items-center gap-1 rounded-full border border-[#CFDCD5] bg-white px-3 py-1 dark:border-[#20332A] dark:bg-[#111C17]"
                >
                  <Layers className="h-3 w-3 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
                  <span>{STUDY_TRACK_META[trackId].label} Track</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <ProductVideoModalButton
              video={PRODUCT_VIDEOS.studyWorkbooks}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CFDCD5] dark:border-[#20332A] bg-white dark:bg-[#111C17] px-4 py-3 text-xs font-bold text-[#15241D] dark:text-white hover:border-[#00B386] dark:hover:border-[#00D09C] transition-colors cursor-pointer"
            />
            <AppLink
              href="/study"
              onClick={() =>
                trackProductNavigation({
                  sourcePage: '/',
                  targetPage: '/study',
                  navLocation: 'homepage_section',
                })
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#00B386] px-5 py-3 text-xs font-extrabold text-white transition-all hover:bg-[#009973] dark:bg-[#00D09C] dark:text-[#04261C] dark:hover:bg-[#1BE3B0]"
            >
              <span>Explore All {STUDY_LIBRARY_TOTALS.books} Workbooks</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book) => {
            const isTrending = book.badge === 'Trending';
            return (
              <AppLink
                key={book.slug}
                href={`/study/${book.slug}`}
                onClick={() =>
                  trackProductNavigation({
                    sourcePage: '/',
                    targetPage: `/study/${book.slug}`,
                    navLocation: 'homepage_section',
                  })
                }
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all hover:shadow-md dark:bg-[#111C17] ${
                  isTrending
                    ? 'border-[#00B386]/55 shadow-sm ring-1 ring-[#00B386]/20 hover:border-[#00B386] dark:border-[#00D09C]/45 dark:ring-[#00D09C]/15 dark:hover:border-[#00D09C]'
                    : 'border-[#CFDCD5] shadow-xs hover:border-[#00B386] dark:border-[#20332A] dark:hover:border-[#00D09C]'
                }`}
              >
                <div
                  className={`relative flex min-h-[152px] flex-col justify-between bg-gradient-to-br p-5 text-white ${book.accentBg}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/85">
                      {book.seriesCode} · {STUDY_TRACK_META[book.track].label}
                    </span>
                    {isTrending && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                        <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>Trending</span>
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-black leading-snug">{book.title}</h3>
                  <div className="mt-2 text-[10.5px] font-semibold text-white/80">
                    {book.chapters.length} Chapters · {book.totalPages} Pages · {book.estimatedHours}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                  <p className="text-xs leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
                    {book.subtitle}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#008F6B] transition-transform group-hover:translate-x-0.5 dark:text-[#00D09C]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isTrending ? 'Start 90-Day Blueprint' : 'Read Workbook'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>
              </AppLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
