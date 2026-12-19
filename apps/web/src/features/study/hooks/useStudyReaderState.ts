import { useCallback, useEffect, useRef, useState } from 'react';
import { applyRouteSeo } from '../../../lib/seo/useRouteSeo';
import type { PaperTheme } from '../components/StudyBookSheet';
import type { StudyBookDocument, StudyBookSlug, StudyBookSummary } from '../types';
import {
  playPageFlipSound,
  readSoundPreference,
  saveSoundPreference,
} from '../utils/pageFlipSound';

export type StudyViewMode = 'book' | 'scroll';

export interface StudyPageFlipState {
  readonly id: number;
  readonly fromAnchor: number;
  readonly toAnchor: number;
  readonly direction: 'next' | 'prev';
}

export interface BookSpreadSlots {
  readonly leftPage: number | null;
  readonly rightPage: number | null;
  readonly shiftPercent: -25 | 0 | 25;
}

const PROGRESS_KEY_PREFIX = 'tradedia:study:progress:';
const DESKTOP_FLIP_MS = 620;
const MOBILE_FLIP_MS = 520;

export function readSavedBookPage(slug: StudyBookSlug): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${PROGRESS_KEY_PREFIX}${slug}`);
    if (!raw) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : null;
  } catch {
    return null;
  }
}

function saveBookPage(slug: StudyBookSlug, pageNumber: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${PROGRESS_KEY_PREFIX}${slug}`, String(pageNumber));
  } catch {
    // Ignore storage errors in private browsing
  }
}

function resolveInitialPage(book: StudyBookSummary, chapterSlug: string | null): number {
  if (chapterSlug) {
    const matched = book.chapters.find((c) => c.slug === chapterSlug);
    if (matched) return matched.startPage;
  }
  return 1;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Normalizes any 1-based page number to a valid physical book spread anchor:
 * - Desktop: 1 (closed front cover), even spreads 2..26 (2-3, 4-5, ..., 26-27), and 28 (closed back cover).
 * - Mobile: any single page 1..totalPages.
 */
export function normalizeBookAnchor(
  page: number,
  isDesktopSpread: boolean,
  totalPages: number
): number {
  const clamped = Math.max(1, Math.min(totalPages, Math.round(page)));
  if (!isDesktopSpread) return clamped;
  if (clamped === 1) return 1;
  if (clamped >= totalPages) return totalPages;
  return clamped % 2 === 0 ? clamped : clamped - 1;
}

export function getBookSpreadSlots(
  anchor: number,
  isDesktopSpread: boolean,
  totalPages: number
): BookSpreadSlots {
  if (!isDesktopSpread) {
    return { leftPage: anchor, rightPage: null, shiftPercent: 0 };
  }
  if (anchor <= 1) {
    return { leftPage: null, rightPage: 1, shiftPercent: -25 };
  }
  if (anchor >= totalPages) {
    return { leftPage: totalPages, rightPage: null, shiftPercent: 25 };
  }
  return {
    leftPage: anchor,
    rightPage: anchor + 1 <= totalPages ? anchor + 1 : null,
    shiftPercent: 0,
  };
}

export function getAdjacentAnchor(
  anchor: number,
  direction: 'next' | 'prev',
  isDesktopSpread: boolean,
  totalPages: number
): number {
  if (!isDesktopSpread) {
    return direction === 'next' ? Math.min(totalPages, anchor + 1) : Math.max(1, anchor - 1);
  }
  if (direction === 'next') {
    if (anchor <= 1) return 2;
    return Math.min(totalPages, anchor + 2);
  }
  if (anchor <= 2) return 1;
  return Math.max(1, anchor - 2);
}

export function useStudyReaderState(options: {
  book: StudyBookSummary;
  chapterSlug: string | null;
  documentData: StudyBookDocument | null;
}) {
  const { book, chapterSlug, documentData } = options;
  const totalPages = book.totalPages;

  const [currentPage, setCurrentPage] = useState<number>(() =>
    resolveInitialPage(book, chapterSlug)
  );
  const [flipState, setFlipState] = useState<StudyPageFlipState | null>(null);
  const [viewMode, setViewMode] = useState<StudyViewMode>('book');
  const [paperTheme, setPaperTheme] = useState<PaperTheme>('white');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => readSoundPreference());
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDesktopSpread, setIsDesktopSpread] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const flipSeqRef = useRef<number>(0);
  const savedResumePage = readSavedBookPage(book.slug);

  const clearFlipTimer = useCallback(() => {
    if (flipTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearFlipTimer, [clearFlipTimer]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => {
      clearFlipTimer();
      setFlipState(null);
      setIsDesktopSpread(mq.matches);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [clearFlipTimer]);

  useEffect(() => {
    clearFlipTimer();
    setFlipState(null);
    setCurrentPage(resolveInitialPage(book, chapterSlug));
  }, [book, chapterSlug, clearFlipTimer]);

  const currentAnchor = normalizeBookAnchor(currentPage, isDesktopSpread, totalPages);
  const displayAnchor = flipState ? flipState.toAnchor : currentAnchor;

  // Persist reading progress & sync clean chapter URL without breaking odd-page chapter openings
  useEffect(() => {
    saveBookPage(book.slug, displayAnchor);
    if (typeof window === 'undefined' || !documentData) return;
    const slots = getBookSpreadSlots(displayAnchor, isDesktopSpread, totalPages);
    const leftDoc = slots.leftPage ? documentData.pages[slots.leftPage - 1] : undefined;
    const rightDoc = slots.rightPage ? documentData.pages[slots.rightPage - 1] : undefined;

    const rightStartsChapter =
      rightDoc?.chapterSlug &&
      book.chapters.some((c) => c.slug === rightDoc.chapterSlug && c.startPage === rightDoc.pageNumber);

    const activeSlug = rightStartsChapter
      ? rightDoc.chapterSlug
      : leftDoc?.chapterSlug || rightDoc?.chapterSlug || null;

    const targetPath = activeSlug ? `/study/${book.slug}/${activeSlug}` : `/study/${book.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.replaceState(null, '', targetPath);
    }
    applyRouteSeo(targetPath);
  }, [book, displayAnchor, documentData, isDesktopSpread, totalPages]);

  const triggerPageTurn = useCallback(
    (targetPage: number, forcedDirection?: 'next' | 'prev') => {
      const fromAnchor = flipState ? flipState.toAnchor : currentAnchor;
      const toAnchor = normalizeBookAnchor(targetPage, isDesktopSpread, totalPages);
      if (toAnchor === fromAnchor) return;

      const direction: 'next' | 'prev' =
        forcedDirection ?? (toAnchor > fromAnchor ? 'next' : 'prev');

      if (soundEnabled) {
        playPageFlipSound(direction);
      }

      if (viewMode !== 'book' || prefersReducedMotion() || typeof window === 'undefined') {
        clearFlipTimer();
        setFlipState(null);
        setCurrentPage(toAnchor);
        return;
      }

      clearFlipTimer();
      setCurrentPage(fromAnchor);
      flipSeqRef.current += 1;
      const id = flipSeqRef.current;
      setFlipState({ id, fromAnchor, toAnchor, direction });

      const duration = isDesktopSpread ? DESKTOP_FLIP_MS : MOBILE_FLIP_MS;
      flipTimerRef.current = window.setTimeout(() => {
        flipTimerRef.current = null;
        setCurrentPage(toAnchor);
        setFlipState(null);
      }, duration);
    },
    [
      clearFlipTimer,
      currentAnchor,
      flipState,
      isDesktopSpread,
      soundEnabled,
      totalPages,
      viewMode,
    ]
  );

  const commitDragTurn = useCallback(
    (toAnchor: number) => {
      clearFlipTimer();
      setFlipState(null);
      setCurrentPage(normalizeBookAnchor(toAnchor, isDesktopSpread, totalPages));
    },
    [clearFlipTimer, isDesktopSpread, totalPages]
  );

  const goToPage = useCallback((target: number) => triggerPageTurn(target), [triggerPageTurn]);

  const stepPrev = useCallback(() => {
    const anchor = flipState ? flipState.toAnchor : currentAnchor;
    triggerPageTurn(getAdjacentAnchor(anchor, 'prev', isDesktopSpread, totalPages), 'prev');
  }, [currentAnchor, flipState, isDesktopSpread, totalPages, triggerPageTurn]);

  const stepNext = useCallback(() => {
    const anchor = flipState ? flipState.toAnchor : currentAnchor;
    triggerPageTurn(getAdjacentAnchor(anchor, 'next', isDesktopSpread, totalPages), 'next');
  }, [currentAnchor, flipState, isDesktopSpread, totalPages, triggerPageTurn]);

  const canGoPrev = displayAnchor > 1;
  const canGoNext = displayAnchor < totalPages;

  useEffect(() => {
    if (viewMode !== 'book') return;
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepPrev();
      } else if (event.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, stepNext, stepPrev, viewMode]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stageRef.current?.requestFullscreen) {
      stageRef.current.requestFullscreen().catch(() => {});
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      saveSoundPreference(next);
      if (next) playPageFlipSound('next');
      return next;
    });
  }, []);

  const zoomIn = useCallback(() => setZoomPercent((z) => Math.min(125, z + 10)), []);
  const zoomOut = useCallback(() => setZoomPercent((z) => Math.max(85, z - 10)), []);

  return {
    stageRef,
    currentPage: displayAnchor,
    currentAnchor,
    displayAnchor,
    flipState,
    viewMode,
    setViewMode,
    paperTheme,
    setPaperTheme,
    soundEnabled,
    toggleSound,
    zoomPercent,
    zoomIn,
    zoomOut,
    drawerOpen,
    setDrawerOpen,
    isFullscreen,
    toggleFullscreen,
    isDesktopSpread,
    canGoPrev,
    canGoNext,
    goToPage,
    stepPrev,
    stepNext,
    commitDragTurn,
    savedResumePage,
  };
}
