import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Flame, Layers, Lock } from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import { isStudyBookPublicFree, isStudyChapterPublicFree } from '../data/studyCatalog';
import { readSavedBookPage } from '../hooks/useStudyReaderState';
import type { StudyBookSummary } from '../types';

interface StudyBookCardProps {
  book: StudyBookSummary;
}

function getWorkbookFeatureBadges(book: StudyBookSummary): readonly {
  readonly id: 'interactive' | 'checks' | 'chapters';
  readonly label: string;
}[] {
  const badges: Array<{ id: 'interactive' | 'checks' | 'chapters'; label: string }> = [];
  if (book.totalPages > 0) {
    badges.push({ id: 'interactive', label: 'Interactive Workbook' });
  }
  if (book.chapters.length > 0) {
    badges.push({ id: 'checks', label: 'Knowledge Checks' });
    badges.push({ id: 'chapters', label: 'Chapter-wise Learning' });
  }
  return badges;
}

export const StudyBookCard: React.FC<StudyBookCardProps> = ({ book }) => {
  const savedPage = readSavedBookPage(book.slug);
  const hasProgress = savedPage !== null && savedPage > 2;
  const isFree = isStudyBookPublicFree(book);
  const isTrending = book.badge === 'Trending';
  const featureBadges = getWorkbookFeatureBadges(book);

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-md dark:bg-[#111C17] ${
        isTrending
          ? 'border-[#00B386]/55 shadow-sm ring-1 ring-[#00B386]/20 dark:border-[#00D09C]/40 dark:ring-[#00D09C]/15'
          : 'border-[#D5E2DC] shadow-xs dark:border-[#20332A]'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)]">
        <AppLink
          href={`/study/${book.slug}`}
          className={`relative flex min-h-[210px] flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${book.accentBg}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
          />
          <div className="pl-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/85">
            {book.seriesCode}
          </div>
          <div className="my-3 space-y-1.5 pl-2">
            <h3 className="text-lg font-black leading-tight">{book.title}</h3>
            <p className="text-[11px] leading-snug text-white/85">{book.coverTagline}</p>
          </div>
          <div className="pl-2 text-[10px] font-bold text-white/80">
            {book.totalPages} Pages · {book.level}
          </div>
        </AppLink>

        <div className="flex flex-col justify-between space-y-3 p-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-[#EEF5F1] px-2.5 py-0.5 text-[#008F6B] dark:bg-[#162820] dark:text-[#00D09C]">
                  {book.level}
                </span>
                {isTrending && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10.5px] font-extrabold text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/12 dark:text-amber-300">
                    <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>Trending</span>
                  </span>
                )}
                {!isFree && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold capitalize text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                    <span>{book.requiredTier} · Ch. 1 Free</span>
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 text-[#5B7066] dark:text-[#9AB0A5]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {book.estimatedHours}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#15241D] dark:text-[#E9F2EE]">
              {book.subtitle}
            </p>
            <p className="text-xs leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
              {book.whoIsItFor}
            </p>
            {featureBadges.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {featureBadges.map((badge) => (
                  <span
                    key={badge.id}
                    className="inline-flex items-center gap-1 rounded-md border border-[#DCEAE3] bg-[#F3F8F5] px-2 py-0.5 text-[10px] font-semibold text-[#2E5445] dark:border-[#1E332A] dark:bg-[#14231C] dark:text-[#98D9C1]"
                  >
                    {badge.id === 'interactive' ? (
                      <BookOpen className="h-2.5 w-2.5 shrink-0 text-[#008F6B] dark:text-[#00D09C]" aria-hidden="true" />
                    ) : badge.id === 'checks' ? (
                      <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#008F6B] dark:text-[#00D09C]" aria-hidden="true" />
                    ) : (
                      <Layers className="h-2.5 w-2.5 shrink-0 text-[#008F6B] dark:text-[#00D09C]" aria-hidden="true" />
                    )}
                    <span>{badge.label}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <AppLink
              href={`/study/${book.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#00B386] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#009973] dark:bg-[#00D09C] dark:text-[#04261C] dark:hover:bg-[#1BE3B0]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {hasProgress ? `Resume (p. ${savedPage})` : isFree ? 'Open Flipbook' : 'Preview Ch. 1'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E4ECE8] bg-[#F8FAF9] px-5 py-4 dark:border-[#1E3129] dark:bg-[#0E1713]">
        <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#5B7066] dark:text-[#8CA398]">
          Inside This Workbook ({book.chapters.length} Chapters)
        </div>
        <ol className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
          {book.chapters.map((chapter) => {
            const chapterFree = isStudyChapterPublicFree(book, chapter);
            return (
              <li key={chapter.slug}>
                <AppLink
                  href={`/study/${book.slug}/${chapter.slug}`}
                  className="group flex items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors hover:bg-white dark:hover:bg-[#16241E]"
                >
                  <span className="truncate font-semibold text-[#2A3F36] group-hover:text-[#008F6B] dark:text-[#CFE0D8] dark:group-hover:text-[#00D09C]">
                    <span className="mr-1 font-mono text-[10.5px] opacity-60">
                      {chapter.number}.
                    </span>
                    {chapter.shortTitle}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-[#6E857B] dark:text-[#7F9C8E]">
                    {!chapterFree && <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
                    <span>p.{chapter.startPage}</span>
                  </span>
                </AppLink>
              </li>
            );
          })}
        </ol>
      </div>
    </article>
  );
};
