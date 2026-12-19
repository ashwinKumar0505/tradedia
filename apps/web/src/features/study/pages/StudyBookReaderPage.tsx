import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { LoadingState } from '../../../components/common/LoadingState';
import { AppLink } from '../../../lib/navigation';
import { NotFoundPage } from '../../../pages/NotFoundPage';
import { StudyBookDrawer } from '../components/StudyBookDrawer';
import { StudyBookOverviewFooter } from '../components/StudyBookOverviewFooter';
import { StudyFlipbookStage } from '../components/StudyFlipbookStage';
import { StudyReaderToolbar } from '../components/StudyReaderToolbar';
import { StudyScrollReader } from '../components/StudyScrollReader';
import { loadStudyBookDocument } from '../data/loadStudyBook';
import { getStudyBookSummary } from '../data/studyCatalog';
import { getBookSpreadSlots, useStudyReaderState } from '../hooks/useStudyReaderState';
import type { StudyBookDocument, StudyBookSummary } from '../types';

interface StudyBookReaderPageProps {
  bookSlug: string;
  chapterSlug: string | null;
}

const LoadedBookReader: React.FC<{
  book: StudyBookSummary;
  chapterSlug: string | null;
  documentData: StudyBookDocument;
}> = ({ book, chapterSlug, documentData }) => {
  const reader = useStudyReaderState({ book, chapterSlug, documentData });
  const [dismissedResume, setDismissedResume] = useState(false);

  const showResumeBanner =
    !chapterSlug &&
    !dismissedResume &&
    reader.currentPage <= 2 &&
    reader.savedResumePage !== null &&
    reader.savedResumePage > 2;

  const displaySlots = getBookSpreadSlots(reader.displayAnchor, reader.isDesktopSpread, book.totalPages);
  const activeChapter =
    book.chapters.find((c) => displaySlots.rightPage !== null && c.startPage === displaySlots.rightPage) ??
    book.chapters.find(
      (c) =>
        (displaySlots.leftPage !== null && displaySlots.leftPage >= c.startPage && displaySlots.leftPage <= c.endPage) ||
        (displaySlots.rightPage !== null && displaySlots.rightPage >= c.startPage && displaySlots.rightPage <= c.endPage)
    );

  return (
    <div className="flex min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full flex-col bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE]">
      <div
        ref={reader.stageRef}
        className={`flex w-full flex-col bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE] ${
          reader.isFullscreen
            ? reader.viewMode === 'book'
              ? 'h-dvh overflow-hidden'
              : 'h-dvh overflow-y-auto'
            : 'min-h-[calc(100dvh-var(--workspace-header-height,65px))]'
        }`}
      >
        <StudyReaderToolbar
          book={book}
          viewMode={reader.viewMode}
          onViewModeChange={reader.setViewMode}
          paperTheme={reader.paperTheme}
          onPaperThemeChange={reader.setPaperTheme}
          zoomPercent={reader.zoomPercent}
          onZoomOut={reader.zoomOut}
          onZoomIn={reader.zoomIn}
          onOpenDrawer={() => reader.setDrawerOpen(true)}
          onPrint={() => window.print()}
          soundEnabled={reader.soundEnabled}
          onToggleSound={reader.toggleSound}
          isFullscreen={reader.isFullscreen}
          onToggleFullscreen={reader.toggleFullscreen}
        />

        {showResumeBanner && !reader.isFullscreen && reader.savedResumePage && (
          <div className="study-no-print border-b border-emerald-900/10 bg-[#E8F6F1] px-4 py-2 text-xs dark:border-[#20332A] dark:bg-[#10241D]">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[#15241D] dark:text-[#E9F2EE]">
                Continue where you left off on Page {reader.savedResumePage}?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { reader.goToPage(reader.savedResumePage!); setDismissedResume(true); }}
                  className="cursor-pointer rounded-md bg-[#008F6B] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#007457]"
                >
                  Resume Page {reader.savedResumePage}
                </button>
                <button
                  type="button"
                  onClick={() => setDismissedResume(true)}
                  className="cursor-pointer px-2 py-1 text-[11px] font-semibold text-[#5B7066] hover:text-[#15241D] dark:text-[#9AB0A5]"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {reader.viewMode === 'book' ? (
          <StudyFlipbookStage
            book={book}
            documentData={documentData}
            currentAnchor={reader.currentAnchor}
            displayAnchor={reader.displayAnchor}
            flipState={reader.flipState}
            isDesktopSpread={reader.isDesktopSpread}
            paperTheme={reader.paperTheme}
            soundEnabled={reader.soundEnabled}
            zoomPercent={reader.zoomPercent}
            canGoPrev={reader.canGoPrev}
            canGoNext={reader.canGoNext}
            isFullscreen={reader.isFullscreen}
            onPrev={reader.stepPrev}
            onNext={reader.stepNext}
            onJumpToPage={reader.goToPage}
            onCommitDragTurn={reader.commitDragTurn}
            onToggleFullscreen={reader.toggleFullscreen}
          />
        ) : (
          <StudyScrollReader
            book={book}
            documentData={documentData}
            paperTheme={reader.paperTheme}
            onJumpToPage={reader.goToPage}
          />
        )}

        <StudyBookDrawer
          open={reader.drawerOpen}
          onClose={() => reader.setDrawerOpen(false)}
          book={book}
          documentData={documentData}
          currentPage={reader.currentPage}
          onSelectPage={reader.goToPage}
        />
      </div>

      <StudyBookOverviewFooter
        book={book}
        activeChapter={activeChapter}
        onJumpToPage={reader.goToPage}
      />
    </div>
  );
};

export const StudyBookReaderPage: React.FC<StudyBookReaderPageProps> = ({
  bookSlug,
  chapterSlug,
}) => {
  const book = getStudyBookSummary(bookSlug);
  const validChapter =
    !chapterSlug || Boolean(book?.chapters.some((item) => item.slug === chapterSlug));
  const [documentData, setDocumentData] = useState<StudyBookDocument | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    if (!book || !validChapter) return;
    let active = true;
    setDocumentData(null);
    setLoadError(null);
    loadStudyBookDocument(book.slug)
      .then((doc) => {
        if (active) setDocumentData(doc);
      })
      .catch(() => {
        if (active) setLoadError('Unable to load this study workbook right now.');
      });
    return () => {
      active = false;
    };
  }, [book, validChapter]);

  if (!book || !validChapter) {
    return <NotFoundPage />;
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-xl space-y-4 px-4 py-16 text-center">
        <BookOpen className="mx-auto h-10 w-10 text-[#008F6B]" aria-hidden="true" />
        <h1 className="text-xl font-extrabold">{loadError}</h1>
        <AppLink
          href="/study"
          className="inline-flex items-center gap-2 rounded-xl bg-[#00B386] px-4 py-2 text-sm font-bold text-white"
        >
          Back to Study Library
        </AppLink>
      </div>
    );
  }

  if (!documentData) {
    return (
      <LoadingState className="p-16 text-center text-slate-500 dark:text-[#9ab0a5]">
        Opening {book.title} workbook…
      </LoadingState>
    );
  }

  return (
    <LoadedBookReader
      key={book.slug}
      book={book}
      chapterSlug={chapterSlug}
      documentData={documentData}
    />
  );
};

export default StudyBookReaderPage;
