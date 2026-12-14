import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, GraduationCap, Layers } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { AppLink } from '../../../lib/navigation';
import { STUDY_BOOKS_CATALOG } from '../data/studyCatalog';
import { STUDY_HUB_FAQS } from '../data/studyFaqs';
import { readSavedBookPage } from '../hooks/useStudyReaderState';

export const StudyHubPage: React.FC = () => {
  const totalChapters = STUDY_BOOKS_CATALOG.reduce((sum, b) => sum + b.chapters.length, 0);
  const totalPages = STUDY_BOOKS_CATALOG.reduce((sum, b) => sum + b.totalPages, 0);

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE]">
      <main className="mx-auto max-w-[1280px] space-y-12 px-4 py-8 text-left sm:px-6 sm:py-12 lg:px-8">
        <BreadcrumbsNav items={[{ label: 'Home', href: '/' }, { label: 'Study Library' }]} />

        {/* Hero Header */}
        <header className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CFDCD5] bg-white/90 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#008F6B] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#00D09C]">
            <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Free Indian Stock Market Study Library</span>
          </div>
          <h1 className="text-3xl font-black leading-[1.08] tracking-tight text-[#15241D] sm:text-5xl dark:text-white">
            Learn the Stock Market Like a{' '}
            <span className="text-[#00B386] dark:text-[#00D09C]">Structured Textbook</span>
          </h1>
          <p className="text-base leading-relaxed text-[#4C6258] sm:text-lg dark:text-[#9AB0A5]">
            Four original, workbook-grade Indian equity study books—designed as crisp interactive
            flipbooks with learning objectives, worked ₹ examples, diagrams, and self-checks. Zero
            login required.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-bold text-[#3A5247] dark:text-[#B9CEC3]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-[#00B386]" aria-hidden="true" />
              {STUDY_BOOKS_CATALOG.length} Interactive Workbooks
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[#00B386]" aria-hidden="true" />
              {totalChapters} Chapters · {totalPages} Textbook Pages
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#00B386]" aria-hidden="true" />
              100% Free · NSE / BSE / SEBI Context
            </span>
          </div>
        </header>

        {/* Bookshelf Grid */}
        <section aria-label="Study Workbooks" className="grid gap-7 md:grid-cols-2">
          {STUDY_BOOKS_CATALOG.map((book) => {
            const savedPage = readSavedBookPage(book.slug);
            const hasProgress = savedPage !== null && savedPage > 2;

            return (
              <article
                key={book.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#D5E2DC] bg-white shadow-xs transition-shadow hover:shadow-md dark:border-[#20332A] dark:bg-[#111C17]"
              >
                {/* Book Cover Header */}
                <div className="grid grid-cols-1 sm:grid-cols-[180px_minmax(0,1fr)]">
                  <AppLink
                    href={`/study/${book.slug}`}
                    className={`relative flex min-h-[210px] flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${book.accentBg}`}
                  >
                    {/* Simulated book spine groove */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent"
                    />
                    <div className="pl-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/80">
                      {book.seriesCode}
                    </div>
                    <div className="my-3 pl-2 space-y-1.5">
                      <h2 className="text-lg font-black leading-tight">{book.title}</h2>
                      <p className="text-[11px] leading-snug text-white/80">{book.coverTagline}</p>
                    </div>
                    <div className="pl-2 text-[10px] font-bold text-white/75">
                      {book.totalPages} Pages · {book.level}
                    </div>
                  </AppLink>

                  <div className="flex flex-col justify-between p-5 space-y-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                        <span className="rounded-full bg-[#EEF5F1] px-2.5 py-0.5 text-[#008F6B] dark:bg-[#162820] dark:text-[#00D09C]">
                          {book.level}
                        </span>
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
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <AppLink
                        href={`/study/${book.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#00B386] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#009973] dark:bg-[#00D09C] dark:text-[#04261C] dark:hover:bg-[#1BE3B0]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{hasProgress ? `Resume (p. ${savedPage})` : 'Open Flipbook'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </AppLink>
                    </div>
                  </div>
                </div>

                {/* Crawl-friendly Chapter Links */}
                <div className="border-t border-[#E4ECE8] bg-[#F8FAF9] px-5 py-4 dark:border-[#1E3129] dark:bg-[#0E1713]">
                  <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#5B7066] dark:text-[#8CA398]">
                    Inside This Workbook ({book.chapters.length} Chapters)
                  </div>
                  <ol className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                    {book.chapters.map((chapter) => (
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
                          <span className="shrink-0 font-mono text-[10px] text-[#6E857B] dark:text-[#7F9C8E]">
                            p.{chapter.startPage}
                          </span>
                        </AppLink>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </section>

        {/* Recommended Practice Bridge */}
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
            </div>
          </div>
        </section>

        {/* FAQs */}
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
