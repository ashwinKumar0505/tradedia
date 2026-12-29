import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { ProductVideoModalButton } from '../../../components/common/ProductVideoModalButton';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { useOptionalTrading } from '../../../context/TradingContext';
import { PRODUCT_VIDEOS } from '../../../data/productVideos';
import { AppLink } from '../../../lib/navigation';
import { DEFAULT_TRIAL_DURATION_DAYS, DEFAULT_TRIAL_UPFRONT_INR } from '../../../lib/subscription';
import { formatINR } from '../../../utils/pricing';
import { StudyBookCard } from '../components/StudyBookCard';
import { StudyLearningHighlights } from '../components/StudyLearningHighlights';
import { StudyTrendingSpotlight } from '../components/StudyTrendingSpotlight';
import {
  getStudyBooksByTrack,
  STUDY_BOOKS_CATALOG,
  STUDY_LIBRARY_TOTALS,
  STUDY_TRACK_META,
  STUDY_TRACK_ORDER,
} from '../data/studyCatalog';
import { STUDY_HUB_FAQS } from '../data/studyFaqs';
import type { StudyTrack } from '../types';

type TrackFilter = 'all' | StudyTrack;

export const StudyHubPage: React.FC = () => {
  const trading = useOptionalTrading();
  const isLoggedIn = Boolean(trading?.user);
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('all');
  const visibleTracks = selectedTrack === 'all' ? STUDY_TRACK_ORDER : [selectedTrack];
  const trendingBook = STUDY_BOOKS_CATALOG.find((book) => book.badge === 'Trending');

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE]">
      <main className="mx-auto max-w-[1280px] space-y-9 px-4 py-8 text-left sm:px-6 sm:py-11 lg:px-8">
        <BreadcrumbsNav items={[{ label: 'Home', href: '/' }, { label: 'Study Library' }]} />

        <div className="space-y-6">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_470px] lg:items-center xl:grid-cols-[minmax(0,1fr)_500px]">
            <header className="space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CFDCD5] bg-white/90 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#008F6B] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#00D09C]">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Free Interactive Stock Market Courses · India</span>
              </div>
              <h1 className="text-3xl font-black leading-[1.08] tracking-tight text-[#15241D] sm:text-5xl dark:text-white">
                Learn the Stock Market Through{' '}
                <span className="text-[#00B386] dark:text-[#00D09C]">Interactive Workbooks</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#4C6258] sm:text-lg dark:text-[#9AB0A5]">
                Explore {STUDY_LIBRARY_TOTALS.books} structured, interactive stock market workbooks.
                Learn through detailed chapters, test your knowledge with interactive questions and
                answers, and apply what you learn through simulated paper trading.
              </p>
              <p className="text-xs font-extrabold tracking-wide text-[#008F6B] sm:text-[13px] dark:text-[#00D09C]">
                Self-paced learning · Interactive knowledge checks · Practical trading experience
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-xs font-bold text-[#3A5247] dark:text-[#B9CEC3]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-[#00B386]" aria-hidden="true" />
                  {STUDY_LIBRARY_TOTALS.books} Interactive Workbooks
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-[#00B386]" aria-hidden="true" />
                  {STUDY_LIBRARY_TOTALS.chapters} Chapters · {STUDY_LIBRARY_TOTALS.pages} Pages
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00B386]" aria-hidden="true" />
                  Free Open Access
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ProductVideoModalButton
                  video={PRODUCT_VIDEOS.studyWorkbooks}
                  label="Watch 2-Min Workbook Tour (1:45)"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CFDCD5] bg-white px-5 py-3 text-xs font-bold text-[#15241D] shadow-xs transition-colors hover:border-[#00B386] hover:bg-[#F7FBF9] sm:text-sm dark:border-[#263E34] dark:bg-[#111C17] dark:text-white dark:hover:border-[#00D09C] dark:hover:bg-[#16241E] cursor-pointer"
                />
              </div>
            </header>

            {trendingBook && <StudyTrendingSpotlight book={trendingBook} />}
          </div>

          <StudyLearningHighlights />

          <div
            role="group"
            aria-label="Filter workbooks by learning track"
            className="flex flex-wrap items-center gap-2"
          >
            {(
              [
                { id: 'all', label: `All Tracks (${STUDY_BOOKS_CATALOG.length})` },
                ...STUDY_TRACK_ORDER.map((track) => ({
                  id: track,
                  label: `${STUDY_TRACK_META[track].label} (${getStudyBooksByTrack(track).length})`,
                })),
              ] as const
            ).map((tab) => {
              const active = selectedTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedTrack(tab.id)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-extrabold transition-colors ${
                    active
                      ? 'border-[#00B386] bg-[#00B386] text-white dark:border-[#00D09C] dark:bg-[#00D09C] dark:text-[#04261C]'
                      : 'border-[#CFDCD5] bg-white text-[#2A3F36] hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#CFE0D8] dark:hover:border-[#00D09C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-12">
          {visibleTracks.map((trackId) => {
            const meta = STUDY_TRACK_META[trackId];
            const books = getStudyBooksByTrack(trackId);
            return (
              <section key={trackId} aria-labelledby={`study-track-${trackId}`} className="space-y-5">
                <div className="max-w-2xl space-y-1">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
                    {meta.eyebrow}
                  </div>
                  <h2
                    id={`study-track-${trackId}`}
                    className="text-2xl font-black tracking-tight text-[#15241D] dark:text-white"
                  >
                    {meta.heading}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
                    {meta.description}
                  </p>
                </div>
                <div className="grid gap-7 md:grid-cols-2">
                  {books.map((book) => (
                    <StudyBookCard key={book.slug} book={book} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section className="rounded-2xl border border-[#D5E2DC] bg-white p-6 sm:p-8 dark:border-[#20332A] dark:bg-[#111C17]">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
                Read → Practice → Review
              </div>
              <h2 className="text-xl font-black tracking-tight sm:text-2xl">
                Turn Textbook Concepts into Practical Market Skill
              </h2>
              <p className="text-sm leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
                Every workbook connects directly to Tradedia’s virtual NSE paper trading desk,
                21-pattern visual library, Guess the Chart quiz, and Nifty 500 stock screener.
                Educational platform only—not SEBI registered.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <AppLink
                href="/paper-trading-india"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#00B386] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#009973] dark:bg-[#00D09C] dark:text-[#04261C]"
              >
                <span>Start Paper Trading</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
              <AppLink
                href="/learn"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#CFDCD5] bg-[#F3F6F4] px-4 py-2.5 text-xs font-bold text-[#15241D] hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#16241E] dark:text-[#E9F2EE]"
              >
                <span>Chart Pattern Library</span>
              </AppLink>
              {!isLoggedIn && (
                <AppLink
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-400/15 px-4 py-2.5 text-xs font-extrabold text-amber-800 hover:bg-amber-400/25 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{`Try ${DEFAULT_TRIAL_DURATION_DAYS}-Day Pro Trial · ${formatINR(DEFAULT_TRIAL_UPFRONT_INR)}`}</span>
                </AppLink>
              )}
            </div>
          </div>
        </section>

        <section aria-label="Study Library FAQs" className="space-y-4">
          <h2 className="text-xl font-black tracking-tight sm:text-2xl">
            Frequently Asked Questions
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {STUDY_HUB_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#D5E2DC] bg-white p-5 dark:border-[#20332A] dark:bg-[#111C17]"
              >
                <h3 className="text-sm font-extrabold text-[#15241D] dark:text-white">{faq.q}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
};

export default StudyHubPage;
