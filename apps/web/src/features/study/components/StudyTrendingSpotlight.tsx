import React from 'react';
import { ArrowRight, BookOpen, Clock, Flame } from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import { readSavedBookPage } from '../hooks/useStudyReaderState';
import type { StudyBookSummary } from '../types';

interface StudyTrendingSpotlightProps {
  book: StudyBookSummary;
}

const ROADMAP_PHASES = [
  { tag: 'Days 1–30', label: 'Mechanics' },
  { tag: 'Days 31–60', label: '30 Samples' },
  { tag: 'Days 61–90', label: 'Readiness' },
] as const;

export const StudyTrendingSpotlight: React.FC<StudyTrendingSpotlightProps> = ({ book }) => {
  const savedPage = readSavedBookPage(book.slug);
  const hasProgress = savedPage !== null && savedPage > 2;
  const firstChapter = book.chapters[0];

  return (
    <aside
      aria-labelledby="study-trending-heading"
      className="overflow-hidden rounded-2xl border border-[#00B386]/45 bg-white shadow-sm ring-1 ring-[#00B386]/15 dark:border-[#00D09C]/35 dark:bg-[#111C17] dark:ring-[#00D09C]/15"
    >
      <div className="grid grid-cols-1 sm:grid-cols-[158px_minmax(0,1fr)]">
        <AppLink
          href={`/study/${book.slug}`}
          className={`relative flex min-h-[196px] flex-col justify-between overflow-hidden bg-gradient-to-br p-4 text-white ${book.accentBg}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
          />
          <div className="pl-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/85">
            {book.seriesCode}
          </div>
          <div className="my-2.5 space-y-1 pl-2">
            <div className="text-[15px] font-black leading-snug">{book.title}</div>
            <p className="text-[10.5px] leading-snug text-white/80">{book.coverTagline}</p>
          </div>
          <div className="pl-2 text-[10px] font-bold text-white/80">
            {book.totalPages} Pages · {book.level}
          </div>
        </AppLink>

        <div className="flex flex-col justify-between space-y-3 p-4 sm:p-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10.5px] font-extrabold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/12 dark:text-amber-300">
                <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Trending Workbook</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[#5B7066] dark:text-[#9AB0A5]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {book.estimatedHours}
              </span>
            </div>

            <h2
              id="study-trending-heading"
              className="text-sm font-black leading-snug text-[#15241D] dark:text-white"
            >
              {book.title}
            </h2>

            <p className="text-[11.5px] leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
              Structured {book.chapters.length}-chapter interactive workbook with 30-60-90 day
              milestones, chapter knowledge checks, and practical paper trading review exercises.
            </p>

            <div className="grid grid-cols-3 gap-1.5 pt-0.5">
              {ROADMAP_PHASES.map((phase) => (
                <div
                  key={phase.tag}
                  className="rounded-lg border border-[#DCEAE3] bg-[#F4F8F6] px-2 py-1.5 dark:border-[#1E332A] dark:bg-[#0D1612]"
                >
                  <div className="text-[9.5px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
                    {phase.tag}
                  </div>
                  <div className="truncate text-[10.5px] font-bold text-[#15241D] dark:text-[#E9F2EE]">
                    {phase.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <AppLink
              href={`/study/${book.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#00B386] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#009973] dark:bg-[#00D09C] dark:text-[#04261C] dark:hover:bg-[#1BE3B0]"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{hasProgress ? `Resume (p. ${savedPage})` : 'Start 90-Day Blueprint'}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </AppLink>
            {firstChapter && (
              <AppLink
                href={`/study/${book.slug}/${firstChapter.slug}`}
                className="inline-flex items-center gap-1 rounded-xl border border-[#CFDCD5] px-3 py-2 text-[11.5px] font-bold text-[#2A3F36] transition-colors hover:border-[#00B386] hover:text-[#008F6B] dark:border-[#20332A] dark:text-[#CFE0D8] dark:hover:border-[#00D09C] dark:hover:text-[#00D09C]"
              >
                <span>Ch. 1</span>
                <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </AppLink>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};
