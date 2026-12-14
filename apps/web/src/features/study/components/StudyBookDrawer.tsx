import React, { useState } from 'react';
import { BookMarked, Grid2X2, ListTree, X } from 'lucide-react';
import type { StudyBookDocument, StudyBookSummary } from '../types';

interface StudyBookDrawerProps {
  open: boolean;
  onClose: () => void;
  book: StudyBookSummary;
  documentData: StudyBookDocument;
  currentPage: number;
  onSelectPage: (pageNumber: number) => void;
}

type DrawerTab = 'chapters' | 'pages' | 'glossary';

export const StudyBookDrawer: React.FC<StudyBookDrawerProps> = ({
  open,
  onClose,
  book,
  documentData,
  currentPage,
  onSelectPage,
}) => {
  const [tab, setTab] = useState<DrawerTab>('chapters');

  if (!open) return null;

  const handleJump = (pageNumber: number) => {
    onSelectPage(pageNumber);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${book.title} Contents`}
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-[#0F1915] dark:text-[#E9F2EE]"
      >
        <div className="flex items-center justify-between border-b border-emerald-900/10 px-4 py-3 dark:border-[#20332A]">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
              {book.seriesCode} Navigator
            </div>
            <div className="text-sm font-extrabold">{book.title}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contents panel"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#5B7066] hover:bg-[#EEF5F1] dark:text-[#9AB0A5] dark:hover:bg-[#16241E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 border-b border-emerald-900/10 bg-[#F3F6F4] p-1.5 dark:border-[#20332A] dark:bg-[#0B1310]">
          {[
            { id: 'chapters' as const, label: 'Chapters', icon: ListTree },
            { id: 'pages' as const, label: 'Page Grid', icon: Grid2X2 },
            { id: 'glossary' as const, label: 'Glossary', icon: BookMarked },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-bold transition-colors ${
                tab === id
                  ? 'bg-white text-[#008F6B] shadow-2xs dark:bg-[#16241E] dark:text-[#00D09C]'
                  : 'text-[#5B7066] hover:text-[#15241D] dark:text-[#9AB0A5]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {tab === 'chapters' && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleJump(1)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                  currentPage <= 2
                    ? 'border-[#00B386] bg-[#00B386]/10 font-bold'
                    : 'border-emerald-900/10 hover:border-[#00B386]/50 dark:border-[#20332A]'
                }`}
              >
                <span>Cover &amp; Table of Contents</span>
                <span className="font-mono text-[11px] opacity-70">p. 1–2</span>
              </button>

              {book.chapters.map((chapter) => {
                const isActive = currentPage >= chapter.startPage && currentPage <= chapter.endPage;
                return (
                  <button
                    key={chapter.slug}
                    type="button"
                    onClick={() => handleJump(chapter.startPage)}
                    className={`w-full cursor-pointer rounded-xl border px-3.5 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#00B386] bg-[#00B386]/10'
                        : 'border-emerald-900/10 hover:border-[#00B386]/50 dark:border-[#20332A]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
                        Chapter {chapter.number}
                      </span>
                      <span className="font-mono text-[11px] text-[#5B7066] dark:text-[#9AB0A5]">
                        p. {chapter.startPage}–{chapter.endPage}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs font-bold leading-snug">{chapter.title}</div>
                    <p className="mt-1 text-[11px] leading-snug text-[#5B7066] dark:text-[#9AB0A5]">
                      {chapter.summary}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleJump(27)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                  currentPage >= 27
                    ? 'border-[#00B386] bg-[#00B386]/10 font-bold'
                    : 'border-emerald-900/10 hover:border-[#00B386]/50 dark:border-[#20332A]'
                }`}
              >
                <span>Quick Formulas &amp; Next Steps</span>
                <span className="font-mono text-[11px] opacity-70">p. 27–28</span>
              </button>
            </div>
          )}

          {tab === 'pages' && (
            <div className="grid grid-cols-2 gap-2.5">
              {documentData.pages.map((pg) => {
                const isActive = pg.pageNumber === currentPage;
                return (
                  <button
                    key={pg.pageNumber}
                    type="button"
                    onClick={() => handleJump(pg.pageNumber)}
                    className={`flex cursor-pointer flex-col justify-between rounded-lg border p-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-[#00B386] bg-[#00B386]/10'
                        : 'border-emerald-900/15 bg-[#F8FAF9] hover:border-[#00B386]/50 dark:border-[#20332A] dark:bg-[#13211B]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#008F6B] dark:text-[#00D09C]">
                      <span>Page {pg.pageNumber}</span>
                      {pg.chapterNumber ? <span>Ch {pg.chapterNumber}</span> : null}
                    </div>
                    <div className="mt-1.5 line-clamp-2 text-[11px] font-semibold leading-snug">
                      {pg.chapterTitle || pg.runningHeader}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {tab === 'glossary' && (
            <dl className="space-y-3">
              {documentData.glossary.map((entry) => (
                <div
                  key={entry.term}
                  className="rounded-xl border border-emerald-900/10 bg-[#F8FAF9] p-3 dark:border-[#20332A] dark:bg-[#13211B]"
                >
                  <dt className="text-xs font-extrabold text-[#008F6B] dark:text-[#00D09C]">
                    {entry.term}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#3A5247] dark:text-[#B9CEC3]">
                    {entry.definition}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
};
