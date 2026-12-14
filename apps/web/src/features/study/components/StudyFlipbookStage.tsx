import React from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react';
import { useBookDragFlip } from '../hooks/useBookDragFlip';
import {
  getBookSpreadSlots,
  type StudyPageFlipState,
} from '../hooks/useStudyReaderState';
import type { StudyBookDocument, StudyBookSummary } from '../types';
import { StudyBookSheet, type PaperTheme } from './StudyBookSheet';

interface StudyFlipbookStageProps {
  book: StudyBookSummary;
  documentData: StudyBookDocument;
  currentAnchor: number;
  displayAnchor: number;
  flipState: StudyPageFlipState | null;
  isDesktopSpread: boolean;
  paperTheme: PaperTheme;
  soundEnabled: boolean;
  zoomPercent: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpToPage: (pageNumber: number) => void;
  onCommitDragTurn: (toAnchor: number) => void;
  onToggleFullscreen: () => void;
}

export const StudyFlipbookStage: React.FC<StudyFlipbookStageProps> = ({
  book,
  documentData,
  currentAnchor,
  displayAnchor,
  flipState,
  isDesktopSpread,
  paperTheme,
  soundEnabled,
  zoomPercent,
  canGoPrev,
  canGoNext,
  isFullscreen,
  onPrev,
  onNext,
  onJumpToPage,
  onCommitDragTurn,
  onToggleFullscreen,
}) => {
  const pages = documentData.pages;
  const totalPages = pages.length;

  const { dragFlip, bookBoxRef, glideRef, leafRef, shadowRef, startEdgeDrag } = useBookDragFlip({
    currentAnchor,
    totalPages,
    isDesktopSpread,
    isFlipping: Boolean(flipState),
    soundEnabled,
    onCommitDrag: onCommitDragTurn,
    onClickTurn: (dir) => (dir === 'next' ? onNext() : onPrev()),
  });

  const activeTurn = dragFlip ?? flipState;
  const isLiveDrag = Boolean(dragFlip);

  const restingSlots = getBookSpreadSlots(currentAnchor, isDesktopSpread, totalPages);
  const displaySlots = getBookSpreadSlots(displayAnchor, isDesktopSpread, totalPages);

  // Resolve base underneath pages and 3D turning leaf faces for any spread/cover transition
  let baseLeftNum: number | null = restingSlots.leftPage;
  let baseRightNum: number | null = restingSlots.rightPage;
  let desktopFrontNum: number | null = null;
  let desktopBackNum: number | null = null;
  let mobileLeafNum: number | null = null;

  if (activeTurn) {
    const fromSlots = getBookSpreadSlots(activeTurn.fromAnchor, isDesktopSpread, totalPages);
    const toSlots = getBookSpreadSlots(activeTurn.toAnchor, isDesktopSpread, totalPages);
    if (isDesktopSpread) {
      if (activeTurn.direction === 'next') {
        baseLeftNum = fromSlots.leftPage;
        baseRightNum = toSlots.rightPage;
        desktopFrontNum = fromSlots.rightPage;
        desktopBackNum = toSlots.leftPage;
      } else {
        baseLeftNum = toSlots.leftPage;
        baseRightNum = fromSlots.rightPage;
        desktopFrontNum = fromSlots.leftPage;
        desktopBackNum = toSlots.rightPage;
      }
    } else {
      baseLeftNum =
        activeTurn.direction === 'next' ? toSlots.leftPage : fromSlots.leftPage;
      mobileLeafNum =
        activeTurn.direction === 'next' ? fromSlots.leftPage : toSlots.leftPage;
    }
  }

  const pageAt = (num: number | null) => (num !== null ? pages[num - 1] : undefined);
  const baseLeftPage = pageAt(baseLeftNum);
  const baseRightPage = pageAt(baseRightNum);
  const desktopFlipFront = pageAt(desktopFrontNum);
  const desktopFlipBack = pageAt(desktopBackNum);
  const mobileFlipPage = pageAt(mobileLeafNum);

  // Horizontal book centering shift (closed cover centers at -25%, open spread at 0%, back cover at +25%)
  const glideShiftPercent = isLiveDrag
    ? restingSlots.shiftPercent
    : displaySlots.shiftPercent;

  // Footer status label
  const indicatorLeft = pageAt(displaySlots.leftPage);
  const indicatorRight = pageAt(displaySlots.rightPage);
  const rightStartsChapter =
    indicatorRight?.chapterNumber !== undefined &&
    book.chapters.some(
      (c) => c.number === indicatorRight.chapterNumber && c.startPage === indicatorRight.pageNumber
    );

  const activeChapter = rightStartsChapter && indicatorRight
    ? `Ch ${indicatorRight.chapterNumber}: ${indicatorRight.chapterTitle}`
    : indicatorLeft?.chapterNumber !== undefined
      ? `Ch ${indicatorLeft.chapterNumber}: ${indicatorLeft.chapterTitle}`
      : indicatorRight?.chapterNumber !== undefined
        ? `Ch ${indicatorRight.chapterNumber}: ${indicatorRight.chapterTitle}`
        : displayAnchor <= 1
          ? 'Front Cover'
          : displayAnchor >= totalPages
            ? 'Back Cover & Notice'
            : 'Table of Contents';

  const pageCounterLabel =
    isDesktopSpread && displaySlots.leftPage && displaySlots.rightPage
      ? `${displaySlots.leftPage}–${displaySlots.rightPage} / ${totalPages}`
      : `${displaySlots.leftPage ?? displaySlots.rightPage ?? 1} / ${totalPages}`;

  const deskSurface =
    paperTheme === 'dark'
      ? 'bg-[#09100D]'
      : paperTheme === 'sepia'
        ? 'bg-[#EAE3D2]'
        : 'bg-[#E9ECEB] dark:bg-[#0A120F]';

  const leftEdgeThickness =
    displaySlots.leftPage !== null ? Math.min(8, Math.floor((displaySlots.leftPage - 1) / 3)) : 0;
  const rightPageNum = displaySlots.rightPage ?? displaySlots.leftPage ?? 1;
  const rightEdgeThickness =
    displaySlots.rightPage !== null ? Math.min(8, Math.floor((totalPages - rightPageNum) / 3)) : 0;

  const leftStackStyle =
    paperTheme === 'dark'
      ? 'border-slate-700/70 bg-[repeating-linear-gradient(90deg,#16231d_0px,#16231d_2px,#2a3f35_2px,#2a3f35_3px)]'
      : paperTheme === 'sepia'
        ? 'border-amber-900/25 bg-[repeating-linear-gradient(90deg,#f5ecd8_0px,#f5ecd8_2px,#d6c6a6_2px,#d6c6a6_3px)]'
        : 'border-slate-400/60 bg-[repeating-linear-gradient(90deg,#ffffff_0px,#ffffff_2px,#cbd5e1_2px,#cbd5e1_3px)]';

  const rightStackStyle =
    paperTheme === 'dark'
      ? 'border-slate-700/70 bg-[repeating-linear-gradient(90deg,#2a3f35_0px,#2a3f35_1px,#16231d_1px,#16231d_3px)]'
      : paperTheme === 'sepia'
        ? 'border-amber-900/25 bg-[repeating-linear-gradient(90deg,#d6c6a6_0px,#d6c6a6_1px,#f5ecd8_1px,#f5ecd8_3px)]'
        : 'border-slate-400/60 bg-[repeating-linear-gradient(90deg,#cbd5e1_0px,#cbd5e1_1px,#ffffff_1px,#ffffff_3px)]';

  const isClosedFront = isDesktopSpread && displayAnchor <= 1 && !activeTurn;
  const isClosedBack = isDesktopSpread && displayAnchor >= totalPages && !activeTurn;
  const showInteractiveHandles = !activeTurn;

  return (
    <div className={`flex flex-1 flex-col justify-between transition-colors ${deskSurface}`}>
      {/* Open / Closed Book Desk Area */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center overflow-x-clip px-3 py-5 sm:px-10 sm:py-7">
        {/* Left Navigation Arrow */}
        <button
          type="button"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label="Previous page"
          className="study-no-print fixed left-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/85 text-slate-700 shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white hover:text-[#008F6B] disabled:pointer-events-none disabled:opacity-20 lg:static lg:mr-5 lg:flex lg:translate-y-0 dark:border-[#20332A] dark:bg-[#13211B]/90 dark:text-[#C5D8CE] dark:hover:text-[#00D09C]"
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>

        {/* Zoom Wrapper */}
        <div
          ref={bookBoxRef}
          className="relative w-full max-w-[1080px] transition-transform duration-200"
          style={
            zoomPercent !== 100
              ? { transform: `scale(${zoomPercent / 100})`, transformOrigin: 'top center' }
              : undefined
          }
        >
          {/* GPU Glide Wrapper — centers Closed Front Cover (-25%), Open Spread (0%), Closed Back Cover (+25%) */}
          <div
            ref={glideRef}
            className="study-cover-glide relative w-full"
            style={
              isDesktopSpread
                ? { transform: `translateX(${glideShiftPercent}%)` }
                : undefined
            }
          >
            {/* Left stacked pages edge (only when left side holds pages) */}
            {isDesktopSpread && leftEdgeThickness > 0 && baseLeftPage && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 hidden rounded-l-xs border-y border-l lg:block ${leftStackStyle}`}
                style={{ left: `-${leftEdgeThickness * 2}px`, width: `${leftEdgeThickness * 2}px` }}
              />
            )}

            {/* Right stacked pages edge (visible on Closed Front Cover and open spreads!) */}
            {isDesktopSpread && rightEdgeThickness > 0 && (baseRightPage || desktopFlipFront) && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-1 bottom-1 hidden rounded-r-xs border-y border-r lg:block ${rightStackStyle}`}
                style={{ right: `-${rightEdgeThickness * 2}px`, width: `${rightEdgeThickness * 2}px` }}
              />
            )}

            {/* 3D Perspective Book Spread */}
            <div className="study-book-perspective study-book-spread relative">
              {/* Base Spread Underneath */}
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div
                  className={
                    baseLeftPage
                      ? 'shadow-[0_22px_50px_-18px_rgba(10,24,18,0.42)]'
                      : 'pointer-events-none hidden lg:block'
                  }
                >
                  {baseLeftPage && (
                    <StudyBookSheet
                      book={book}
                      page={baseLeftPage}
                      paperTheme={paperTheme}
                      side={isDesktopSpread ? 'left' : 'single'}
                      fixedHeight={isDesktopSpread}
                      onJumpToPage={onJumpToPage}
                    />
                  )}
                </div>

                {isDesktopSpread && (
                  <div
                    className={
                      baseRightPage
                        ? 'shadow-[0_22px_50px_-18px_rgba(10,24,18,0.42)]'
                        : 'pointer-events-none hidden lg:block'
                    }
                  >
                    {baseRightPage && (
                      <StudyBookSheet
                        book={book}
                        page={baseRightPage}
                        paperTheme={paperTheme}
                        side="right"
                        fixedHeight
                        onJumpToPage={onJumpToPage}
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Dynamic Cast Shadow Overlay (clipped strictly to occupied book halves) */}
              {activeTurn && (
                <div
                  ref={shadowRef}
                  key={`shadow-${activeTurn.id}`}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 z-10 ${
                    isDesktopSpread && !baseLeftPage
                      ? 'left-1/2 w-1/2'
                      : isDesktopSpread && !baseRightPage
                        ? 'left-0 w-1/2'
                        : 'inset-x-0'
                  } ${
                    isLiveDrag ? 'opacity-0' : 'study-leaf-shadow'
                  } ${
                    activeTurn.direction === 'next'
                      ? 'bg-gradient-to-l from-black/26 via-black/10 to-transparent'
                      : 'bg-gradient-to-r from-black/26 via-black/10 to-transparent'
                  }`}
                />
              )}

              {/* Desktop True 3D Double-Sided Turning Leaf (Animated or Live-Dragged) */}
              {activeTurn && isDesktopSpread && desktopFlipFront && desktopFlipBack && (
                <div
                  ref={leafRef}
                  key={`leaf-${activeTurn.id}`}
                  aria-hidden="true"
                  className={`study-leaf-3d pointer-events-none absolute inset-y-0 z-20 w-1/2 ${
                    activeTurn.direction === 'next' ? 'left-1/2 origin-left' : 'left-0 origin-right'
                  } ${
                    isLiveDrag
                      ? ''
                      : activeTurn.direction === 'next'
                        ? 'study-leaf-turn-next'
                        : 'study-leaf-turn-prev'
                  }`}
                >
                  <div className="study-leaf-face absolute inset-0 overflow-hidden shadow-[0_10px_32px_rgba(0,0,0,0.26)]">
                    <StudyBookSheet
                      book={book}
                      page={desktopFlipFront}
                      paperTheme={paperTheme}
                      side={activeTurn.direction === 'next' ? 'right' : 'left'}
                      fixedHeight
                      onJumpToPage={onJumpToPage}
                    />
                    <div
                      className={`pointer-events-none absolute inset-0 ${
                        activeTurn.direction === 'next'
                          ? 'bg-gradient-to-r from-black/15 via-white/15 to-transparent'
                          : 'bg-gradient-to-l from-black/15 via-white/15 to-transparent'
                      }`}
                    />
                  </div>

                  <div
                    className={`study-leaf-face absolute inset-0 overflow-hidden shadow-[0_10px_32px_rgba(0,0,0,0.26)] ${
                      activeTurn.direction === 'next'
                        ? 'study-leaf-back-next'
                        : 'study-leaf-back-prev'
                    }`}
                  >
                    <StudyBookSheet
                      book={book}
                      page={desktopFlipBack}
                      paperTheme={paperTheme}
                      side={activeTurn.direction === 'next' ? 'left' : 'right'}
                      fixedHeight
                      onJumpToPage={onJumpToPage}
                    />
                    <div
                      className={`pointer-events-none absolute inset-0 ${
                        activeTurn.direction === 'next'
                          ? 'bg-gradient-to-l from-black/14 via-transparent to-black/5'
                          : 'bg-gradient-to-r from-black/14 via-transparent to-black/5'
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* Mobile Single-Page Turning Leaf */}
              {activeTurn && !isDesktopSpread && mobileFlipPage && (
                <div
                  ref={leafRef}
                  key={`mobile-leaf-${activeTurn.id}`}
                  aria-hidden="true"
                  className={`study-leaf-3d pointer-events-none absolute inset-0 z-20 origin-left overflow-hidden shadow-2xl ${
                    isLiveDrag
                      ? ''
                      : activeTurn.direction === 'next'
                        ? 'study-single-turn-next'
                        : 'study-single-turn-prev'
                  }`}
                >
                  <StudyBookSheet
                    book={book}
                    page={mobileFlipPage}
                    paperTheme={paperTheme}
                    side="single"
                    onJumpToPage={onJumpToPage}
                  />
                </div>
              )}

              {/* Center Spine Crease (visible when book is open) */}
              {isDesktopSpread && !isClosedFront && !isClosedBack && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-[3px] -translate-x-1/2 bg-gradient-to-b from-black/12 via-black/26 to-black/12 lg:block"
                />
              )}

              {/* Outer Edge Drag Strip + Crisp Top/Bottom Corner Peels (Right = Next) */}
              {showInteractiveHandles && canGoNext && (
                <>
                  <div
                    role="presentation"
                    title="Drag or click to turn page"
                    onPointerDown={(e) => startEdgeDrag('next', e)}
                    className="study-no-print absolute inset-y-12 right-0 z-30 w-10 touch-none cursor-grab active:cursor-grabbing sm:w-14"
                  />
                  <button
                    type="button"
                    onPointerDown={(e) => startEdgeDrag('next', e)}
                    title="Drag or click corner to open next page"
                    aria-label="Turn to next page"
                    className={`study-no-print study-peel-tr absolute top-0 right-0 z-30 touch-none cursor-grab active:cursor-grabbing ${
                      isClosedFront
                        ? 'h-12 w-12 opacity-90 hover:h-16 hover:w-16 hover:opacity-100'
                        : 'h-9 w-9 opacity-60 hover:h-14 hover:w-14 hover:opacity-100'
                    }`}
                  />
                  <button
                    type="button"
                    onPointerDown={(e) => startEdgeDrag('next', e)}
                    title="Drag or click corner to open next page"
                    aria-label="Turn to next page (bottom corner)"
                    className="study-no-print study-peel-br absolute bottom-0 right-0 z-30 h-9 w-9 touch-none cursor-grab opacity-55 hover:h-14 hover:w-14 hover:opacity-100 active:cursor-grabbing"
                  />
                </>
              )}

              {/* Outer Edge Drag Strip + Crisp Top/Bottom Corner Peels (Left = Prev) */}
              {showInteractiveHandles && canGoPrev && (
                <>
                  <div
                    role="presentation"
                    title="Drag or click to turn back"
                    onPointerDown={(e) => startEdgeDrag('prev', e)}
                    className="study-no-print absolute inset-y-12 left-0 z-30 w-10 touch-none cursor-grab active:cursor-grabbing sm:w-14"
                  />
                  <button
                    type="button"
                    onPointerDown={(e) => startEdgeDrag('prev', e)}
                    title="Drag or click corner to turn back"
                    aria-label="Turn to previous page"
                    className={`study-no-print study-peel-tl absolute top-0 left-0 z-30 touch-none cursor-grab active:cursor-grabbing ${
                      isClosedBack
                        ? 'h-12 w-12 opacity-90 hover:h-16 hover:w-16 hover:opacity-100'
                        : 'h-9 w-9 opacity-55 hover:h-14 hover:w-14 hover:opacity-100'
                    }`}
                  />
                  <button
                    type="button"
                    onPointerDown={(e) => startEdgeDrag('prev', e)}
                    title="Drag or click corner to turn back"
                    aria-label="Turn to previous page (bottom corner)"
                    className="study-no-print study-peel-bl absolute bottom-0 left-0 z-30 h-9 w-9 touch-none cursor-grab opacity-55 hover:h-14 hover:w-14 hover:opacity-100 active:cursor-grabbing"
                  />
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Navigation Arrow */}
        <button
          type="button"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Next page"
          className="study-no-print fixed right-2 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-900/10 bg-white/85 text-slate-700 shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:bg-white hover:text-[#008F6B] disabled:pointer-events-none disabled:opacity-20 lg:static lg:ml-5 lg:flex lg:translate-y-0 dark:border-[#20332A] dark:bg-[#13211B]/90 dark:text-[#C5D8CE] dark:hover:text-[#00D09C]"
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Scrubber Bar */}
      <div className="study-no-print border-t border-emerald-900/10 bg-white/95 px-4 py-2.5 backdrop-blur-md dark:border-[#20332A] dark:bg-[#0E1713]/95">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={onPrev}
                disabled={!canGoPrev}
                aria-label="Previous page"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-900/15 bg-[#F3F6F4] text-[#15241D] disabled:opacity-35 dark:border-[#20332A] dark:bg-[#13211B] dark:text-[#E9F2EE]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!canGoNext}
                aria-label="Next page"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-900/15 bg-[#F3F6F4] text-[#15241D] disabled:opacity-35 dark:border-[#20332A] dark:bg-[#13211B] dark:text-[#E9F2EE]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <span className="font-mono text-xs font-bold text-[#15241D] dark:text-[#E9F2EE]">
              {pageCounterLabel}
            </span>
            <span className="hidden sm:inline truncate max-w-[300px] text-xs font-medium text-[#5B7066] dark:text-[#9AB0A5]">
              · {activeChapter}
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center px-2 sm:max-w-md">
            <label htmlFor="study-page-scrubber" className="sr-only">
              Jump to workbook page
            </label>
            <input
              id="study-page-scrubber"
              type="range"
              min={1}
              max={totalPages}
              step={1}
              value={displayAnchor}
              onChange={(event) => onJumpToPage(Number(event.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#008F6B] dark:accent-[#00D09C]"
            />
          </div>

          <div className="flex items-center gap-3 text-[11px] font-semibold text-[#5B7066] dark:text-[#9AB0A5]">
            <span className="hidden md:inline">Drag page corners or use ← / → keys</span>
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md hover:bg-[#EEF5F1] hover:text-[#15241D] dark:hover:bg-[#16241E] dark:hover:text-[#E9F2EE]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
