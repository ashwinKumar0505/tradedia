import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { AppLink } from '../../../lib/navigation';
import { STUDY_BOOKS_CATALOG, STUDY_LIBRARY_TOTALS } from '../data/studyCatalog';
import type { StudyBookSummary, StudyChapterMeta } from '../types';

interface StudyBookOverviewFooterProps {
  book: StudyBookSummary;
  activeChapter: StudyChapterMeta | undefined;
  onJumpToPage: (pageNumber: number) => void;
}

function selectRelatedBooks(current: StudyBookSummary): StudyBookSummary[] {
  const index = STUDY_BOOKS_CATALOG.findIndex((item) => item.slug === current.slug);
  const picks: StudyBookSummary[] = [];
  const add = (candidate: StudyBookSummary | undefined) => {
    if (!candidate || candidate.slug === current.slug) return;
    if (!picks.some((item) => item.slug === candidate.slug)) {
      picks.push(candidate);
    }
  };

  if (index >= 0) {
    add(STUDY_BOOKS_CATALOG[index + 1]);
    add(STUDY_BOOKS_CATALOG[index - 1]);
  }
  add(STUDY_BOOKS_CATALOG.find((item) => item.badge === 'Trending'));
  for (const item of STUDY_BOOKS_CATALOG) {
    if (picks.length >= 4) break;
    if (item.track === current.track) add(item);
  }
  for (const item of STUDY_BOOKS_CATALOG) {
    if (picks.length >= 4) break;
    add(item);
  }
  return picks.slice(0, 4);
}

export const StudyBookOverviewFooter: React.FC<StudyBookOverviewFooterProps> = ({
  book,
  activeChapter,
  onJumpToPage,
}) => {
  const relatedBooks = selectRelatedBooks(book);

  return (
    <section className="study-no-print border-t border-emerald-900/10 bg-white px-4 py-8 dark:border-[#20332A] dark:bg-[#0E1713]">
      <div className="mx-auto max-w-[1280px] space-y-8">
        <BreadcrumbsNav
          items={[
            { label: 'Home', href: '/' },
            { label: 'Study Library', href: '/study' },
            { label: book.title, href: activeChapter ? `/study/${book.slug}` : undefined },
            ...(activeChapter ? [{ label: `Chapter ${activeChapter.number}` }] : []),
          ]}
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
              Chapters in {book.title}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {book.chapters.map((chapter) => (
                <AppLink
                  key={chapter.slug}
                  href={`/study/${book.slug}/${chapter.slug}`}
                  onClick={() => onJumpToPage(chapter.startPage)}
                  className="rounded-xl border border-emerald-900/10 bg-[#F8FAF9] p-3 transition-colors hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#13211B]"
                >
                  <div className="flex items-center justify-between text-[10.5px] font-bold text-[#008F6B] dark:text-[#00D09C]">
                    <span>Chapter {chapter.number}</span>
                    <span className="font-mono opacity-75">
                      p. {chapter.startPage}–{chapter.endPage}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#15241D] dark:text-[#E9F2EE]">
                    {chapter.title}
                  </div>
                </AppLink>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
                Recommended Next
              </h2>
              <AppLink
                href="/study"
                className="text-[11px] font-bold text-[#008F6B] hover:underline dark:text-[#00D09C]"
              >
                All {STUDY_LIBRARY_TOTALS.books} Books →
              </AppLink>
            </div>
            <div className="space-y-2.5">
              {relatedBooks.map((item) => (
                <AppLink
                  key={item.slug}
                  href={`/study/${item.slug}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-900/10 bg-[#F8FAF9] px-3.5 py-3 transition-colors hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#13211B]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
                      <span>
                        {item.seriesCode} · {item.level}
                      </span>
                      {item.badge === 'Trending' && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] text-amber-900 dark:bg-amber-500/20 dark:text-amber-300">
                          <Flame className="h-2.5 w-2.5" aria-hidden="true" />
                          Trending
                        </span>
                      )}
                    </div>
                    <div className="truncate text-xs font-bold">{item.title}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#5B7066]" aria-hidden="true" />
                </AppLink>
              ))}
            </div>
          </div>
        </div>

        {book.faqs.length > 0 && (
          <div className="space-y-3 border-t border-emerald-900/10 pt-6 dark:border-[#20332A]">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#5B7066] dark:text-[#9AB0A5]">
              Frequently Asked Questions — {book.title}
            </h2>
            <div className="grid gap-3 md:grid-cols-3">
              {book.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-emerald-900/10 bg-[#F8FAF9] p-4 dark:border-[#20332A] dark:bg-[#13211B]"
                >
                  <h3 className="text-xs font-extrabold text-[#15241D] dark:text-white">{faq.q}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
