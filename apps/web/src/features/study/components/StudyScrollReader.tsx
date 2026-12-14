import React from 'react';
import { AppLink } from '../../../lib/navigation';
import type { StudyBookDocument, StudyBookSummary } from '../types';
import { StudyBookSheet, type PaperTheme } from './StudyBookSheet';

interface StudyScrollReaderProps {
  book: StudyBookSummary;
  documentData: StudyBookDocument;
  paperTheme: PaperTheme;
  onJumpToPage: (pageNumber: number) => void;
}

export const StudyScrollReader: React.FC<StudyScrollReaderProps> = ({
  book,
  documentData,
  paperTheme,
  onJumpToPage,
}) => (
  <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[260px_minmax(0,1fr)]">
    <aside className="study-no-print hidden lg:block">
      <div className="sticky top-20 rounded-2xl border border-emerald-900/10 bg-white p-4 dark:border-[#20332A] dark:bg-[#111C17]">
        <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
          {book.seriesCode} Chapters
        </div>
        <nav aria-label="Chapter jump links" className="mt-3 space-y-1">
          {book.chapters.map((chapter) => (
            <AppLink
              key={chapter.slug}
              href={`/study/${book.slug}/${chapter.slug}`}
              onClick={() => {
                const el = document.getElementById(`study-page-${chapter.startPage}`);
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-[#3A5247] transition-colors hover:bg-[#EEF5F1] hover:text-[#008F6B] dark:text-[#B9CEC3] dark:hover:bg-[#16241E] dark:hover:text-[#00D09C]"
            >
              <span className="mr-1.5 font-mono text-[10.5px] opacity-65">Ch {chapter.number}.</span>
              {chapter.shortTitle}
            </AppLink>
          ))}
        </nav>
      </div>
    </aside>

    <div className="mx-auto w-full max-w-[760px] space-y-6">
      {documentData.pages.map((page) => (
        <div
          key={page.pageNumber}
          id={`study-page-${page.pageNumber}`}
          className="scroll-mt-20 overflow-hidden rounded-md shadow-sm"
        >
          <StudyBookSheet
            book={book}
            page={page}
            paperTheme={paperTheme}
            side="single"
            onJumpToPage={(pg) => {
              onJumpToPage(pg);
              document.getElementById(`study-page-${pg}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />
        </div>
      ))}
    </div>
  </div>
);
