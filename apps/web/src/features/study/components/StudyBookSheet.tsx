import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  Radar,
  Sparkles,
} from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import type { StudyBookPage, StudyBookSummary } from '../types';
import { StudyPageBlocks } from './StudyPageBlocks';

export type PaperTheme = 'white' | 'sepia' | 'dark';

export const PAPER_THEME_CLASSES: Record<PaperTheme, string> = {
  white: 'bg-white text-[#1A2421] border-[#D6DDD9]',
  sepia: 'bg-[#FAF5E8] text-[#2C2418] border-[#DFD3BA]',
  dark: 'bg-[#121D18] text-[#E6F0EB] border-[#22352C]',
};

interface StudyBookSheetProps {
  book: StudyBookSummary;
  page: StudyBookPage;
  paperTheme: PaperTheme;
  side: 'left' | 'right' | 'single';
  fixedHeight?: boolean;
  onJumpToPage: (pageNumber: number) => void;
}

export const StudyBookSheet: React.FC<StudyBookSheetProps> = ({
  book,
  page,
  paperTheme,
  side,
  fixedHeight = false,
  onJumpToPage,
}) => {
  const heightClass = fixedHeight ? 'h-[690px] xl:h-[730px]' : 'min-h-[600px]';
  const spineShadow =
    side === 'left'
      ? 'shadow-[inset_-22px_0_28px_-18px_rgba(15,23,20,0.26)]'
      : side === 'right'
        ? 'shadow-[inset_22px_0_28px_-18px_rgba(15,23,20,0.26)]'
        : '';

  if (page.pageType === 'cover') {
    return (
      <article
        aria-label={`${book.title} Front Cover`}
        className={`relative flex w-full ${heightClass} flex-col justify-between overflow-hidden border bg-gradient-to-br p-7 sm:p-9 text-white ${book.accentBg} ${spineShadow}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <img
              src="/images/landing/logo-96.png?v=3"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              decoding="async"
              className="h-7 w-7 shrink-0 object-contain drop-shadow-xs"
            />
            <span className="text-sm font-extrabold tracking-tight text-white">Tradedia</span>
          </div>
          <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/90">
            {book.seriesCode}
          </span>
        </div>

        <div className="my-auto space-y-5 py-6">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{book.level} Workbook</span>
            </div>
            {book.badge === 'Trending' && (
              <div className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/15 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-amber-200">
                <Flame className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Trending</span>
              </div>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black leading-[1.1] tracking-tight">
            {book.title}
          </h1>
          <p className="text-sm sm:text-base font-medium leading-relaxed text-white/85">
            {book.subtitle}
          </p>
          <div className="h-0.5 w-16 bg-white/45" />
          <p className="text-xs leading-relaxed text-white/80">{book.whoIsItFor}</p>
        </div>

        <div className="space-y-3 border-t border-white/20 pt-4 text-[11px] text-white/85">
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {book.chapters.length} Chapters · {book.totalPages} Pages
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Est. {book.estimatedHours}
            </span>
          </div>
          <div className="text-[10px] text-white/65">
            Indian Capital Markets Edition (NSE · BSE · SEBI · INR) · Educational Workbook
          </div>
        </div>
      </article>
    );
  }

  if (page.pageType === 'back-cover') {
    const nextBookBlock = page.blocks.find((b) => b.kind === 'practice');
    const summarySection = page.blocks.find((b) => b.kind === 'section');
    const summaryNote =
      summarySection && summarySection.kind === 'section'
        ? summarySection.paragraphs[summarySection.paragraphs.length - 1]
        : 'Apply what you learned in a zero-risk simulated NSE portfolio before deploying real capital.';

    return (
      <article
        aria-label={`${book.title} Back Cover`}
        className={`relative flex w-full ${heightClass} flex-col justify-between overflow-hidden border bg-gradient-to-br p-7 sm:p-9 text-white ${book.accentBg} ${spineShadow}`}
      >
        {/* Top Tradedia Brand Header */}
        <div className="flex items-center justify-between gap-2">
          <AppLink href="/" className="inline-flex items-center gap-2 transition-opacity hover:opacity-90">
            <img
              src="/images/landing/logo-96.png?v=3"
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              decoding="async"
              className="h-8 w-8 shrink-0 object-contain drop-shadow-xs"
            />
            <span className="text-base font-extrabold tracking-tight text-white">Tradedia</span>
          </AppLink>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/75">
            {book.seriesCode} · Back Cover
          </span>
        </div>

        {/* Center Title & Practice CTA Card */}
        <div className="my-auto space-y-5 py-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Workbook Complete</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black leading-[1.12] tracking-tight">
              {book.title}
            </h2>
            <p className="text-xs sm:text-[13px] leading-relaxed text-white/85">{summaryNote}</p>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-white/20 bg-black/20 p-4 backdrop-blur-xs">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-white/75">
              Put Knowledge Into Practice
            </div>

            <div className="flex flex-col gap-2">
              <AppLink
                href="/paper-trading-india"
                className="inline-flex w-full items-center justify-between gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#0B3B2E] shadow-xs transition-colors hover:bg-emerald-50"
              >
                <span className="inline-flex items-center gap-2">
                  <ChartCandlestick className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Start Free NSE Paper Trading</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </AppLink>

              {nextBookBlock && nextBookBlock.kind === 'practice' && (
                <AppLink
                  href={nextBookBlock.href}
                  className="inline-flex w-full items-center justify-between gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                >
                  <span className="truncate">{nextBookBlock.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </AppLink>
              )}
            </div>

            <div className="grid grid-cols-3 gap-1.5 pt-1 text-[11px] font-semibold">
              <AppLink
                href="/stock-screener"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-1.5 text-white/90 transition-colors hover:bg-white/15"
              >
                <Radar className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">Screener</span>
              </AppLink>
              <AppLink
                href="/learn"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-1.5 text-white/90 transition-colors hover:bg-white/15"
              >
                <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">Patterns</span>
              </AppLink>
              <AppLink
                href="/study"
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2 py-1.5 text-white/90 transition-colors hover:bg-white/15"
              >
                <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">All Books</span>
              </AppLink>
            </div>
          </div>
        </div>

        {/* Footer Colophon & SEBI Educational Disclaimer */}
        <div className="space-y-2 border-t border-white/20 pt-3.5 text-[10px] leading-relaxed text-white/75">
          <p>
            Educational Workbook Only · Tradedia is not registered with SEBI as a stock broker,
            investment adviser, or research analyst. Investments in securities markets are subject
            to market risks.
          </p>
          <div className="flex items-center justify-between font-semibold text-white/85">
            <span>www.tradedia.in/study</span>
            <span>{book.seriesCode}</span>
          </div>
        </div>
      </article>
    );
  }

  const isChapterOpening =
    page.pageType === 'chapter' &&
    page.chapterNumber !== undefined &&
    book.chapters.some((c) => c.number === page.chapterNumber && c.startPage === page.pageNumber);

  return (
    <article
      aria-label={`Page ${page.pageNumber}: ${page.runningHeader}`}
      className={`relative flex w-full ${heightClass} flex-col justify-between border px-6 py-5 sm:px-8 sm:py-6 ${PAPER_THEME_CLASSES[paperTheme]} ${spineShadow}`}
    >
      <div className={fixedHeight ? 'min-h-0 flex-1 overflow-y-auto pr-1 space-y-3' : 'space-y-3'}>
        <div className="flex items-center justify-between border-b border-current/10 pb-2 text-[9.5px] font-bold uppercase tracking-wider opacity-60">
          <span className="truncate">{book.seriesCode} · {book.title}</span>
          <span className="shrink-0 pl-2">p. {page.pageNumber}</span>
        </div>

        {isChapterOpening && page.chapterTitle ? (
          <header className="pt-0.5">
            <h2 className="text-[13.5px] font-black uppercase tracking-wide">
              CHAPTER {page.chapterNumber}: {page.chapterTitle}
            </h2>
          </header>
        ) : (
          <div className="text-[10px] font-bold uppercase tracking-wider opacity-55">
            {page.runningHeader}
          </div>
        )}

        <StudyPageBlocks blocks={page.blocks} pageKey={`${book.slug}-p${page.pageNumber}`} />

        {page.pageType === 'toc' && (
          <nav aria-label="Workbook Table of Contents" className="mt-3 space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-75">
              Table of Contents
            </div>
            <ol className="divide-y divide-current/10 border-y border-current/15">
              {book.chapters.map((chapter) => (
                <li key={chapter.slug}>
                  <button
                    type="button"
                    onClick={() => onJumpToPage(chapter.startPage)}
                    className="flex w-full cursor-pointer items-baseline justify-between gap-2 py-2 text-left text-[11.5px] transition-colors hover:text-[#008F6B] dark:hover:text-[#00D09C]"
                  >
                    <span className="font-semibold">
                      <span className="mr-1.5 font-mono text-[10.5px] opacity-65">
                        Ch {chapter.number}.
                      </span>
                      {chapter.title}
                    </span>
                    <span className="shrink-0 font-mono text-[10.5px] opacity-65">
                      p. {chapter.startPage}–{chapter.endPage}
                    </span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onJumpToPage(27)}
                  className="flex w-full cursor-pointer items-baseline justify-between gap-2 py-2 text-left text-[11.5px] transition-colors hover:text-[#008F6B] dark:hover:text-[#00D09C]"
                >
                  <span className="font-semibold">Quick Formulas, Glossary &amp; Next Steps</span>
                  <span className="shrink-0 font-mono text-[10.5px] opacity-65">p. 27–28</span>
                </button>
              </li>
            </ol>
          </nav>
        )}
      </div>

      <footer className="mt-5 flex items-center justify-center border-t border-current/10 pt-2.5 text-[11px] font-mono opacity-65">
        {page.pageNumber}
      </footer>
    </article>
  );
};
