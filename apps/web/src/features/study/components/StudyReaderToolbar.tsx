import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Printer,
  ScrollText,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import type { StudyBookSummary } from '../types';
import type { StudyViewMode } from '../hooks/useStudyReaderState';
import type { PaperTheme } from './StudyBookSheet';

interface StudyReaderToolbarProps {
  book: StudyBookSummary;
  viewMode: StudyViewMode;
  onViewModeChange: (mode: StudyViewMode) => void;
  paperTheme: PaperTheme;
  onPaperThemeChange: (theme: PaperTheme) => void;
  zoomPercent: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onOpenDrawer: () => void;
  onPrint: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const PAPER_OPTIONS: ReadonlyArray<{ id: PaperTheme; label: string; dot: string }> = [
  { id: 'white', label: 'White paper', dot: 'bg-white border-slate-400' },
  { id: 'sepia', label: 'Warm sepia', dot: 'bg-[#F5EBD4] border-amber-700/50' },
  { id: 'dark', label: 'Dark desk', dot: 'bg-[#121D18] border-emerald-400/50' },
];

export const StudyReaderToolbar: React.FC<StudyReaderToolbarProps> = ({
  book,
  viewMode,
  onViewModeChange,
  paperTheme,
  onPaperThemeChange,
  zoomPercent,
  onZoomOut,
  onZoomIn,
  onOpenDrawer,
  onPrint,
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
}) => (
  <div className="study-no-print sticky top-0 z-20 border-b border-emerald-900/10 bg-white/95 backdrop-blur-md dark:border-[#20332A] dark:bg-[#0E1713]/95">
    <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <AppLink
          href="/study"
          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-emerald-900/15 bg-[#F3F6F4] px-2.5 text-xs font-bold text-[#15241D] transition-colors hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#13211B] dark:text-[#E9F2EE]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Library</span>
        </AppLink>
        <div className="min-w-0">
          <div className="truncate text-xs sm:text-sm font-extrabold text-[#15241D] dark:text-[#E9F2EE]">
            <span className="mr-1.5 text-[#008F6B] dark:text-[#00D09C]">{book.seriesCode}:</span>
            {book.title}
          </div>
        </div>
      </div>

      {/* Center Textbook Controls (matching NISM flipbook toolbar) */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={onOpenDrawer}
          title="Table of Contents & Page Grid"
          aria-label="Open Table of Contents and Page Grid"
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-transparent px-2.5 text-xs font-bold text-[#3A5247] transition-colors hover:border-emerald-900/15 hover:bg-[#EEF5F1] dark:text-[#B9CEC3] dark:hover:border-[#20332A] dark:hover:bg-[#16241E]"
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          <span className="hidden md:inline">Contents</span>
        </button>

        <div
          role="group"
          aria-label="Reading layout"
          className="inline-flex items-center rounded-lg border border-emerald-900/10 bg-[#EEF5F1] p-0.5 dark:border-[#20332A] dark:bg-[#13211B]"
        >
          <button
            type="button"
            onClick={() => onViewModeChange('book')}
            aria-pressed={viewMode === 'book'}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-[11px] font-bold transition-colors ${
              viewMode === 'book'
                ? 'bg-white text-[#008F6B] shadow-2xs dark:bg-[#00D09C] dark:text-[#04261C]'
                : 'text-[#5B7066] hover:text-[#15241D] dark:text-[#9AB0A5]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('scroll')}
            aria-pressed={viewMode === 'scroll'}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-md px-2 text-[11px] font-bold transition-colors ${
              viewMode === 'scroll'
                ? 'bg-white text-[#008F6B] shadow-2xs dark:bg-[#00D09C] dark:text-[#04261C]'
                : 'text-[#5B7066] hover:text-[#15241D] dark:text-[#9AB0A5]'
            }`}
          >
            <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Scroll</span>
          </button>
        </div>

        {viewMode === 'book' && (
          <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-emerald-900/10 px-1 py-0.5 dark:border-[#20332A]">
            <button
              type="button"
              onClick={onZoomOut}
              disabled={zoomPercent <= 85}
              aria-label="Zoom out"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[#3A5247] hover:bg-[#EEF5F1] disabled:opacity-40 dark:text-[#B9CEC3] dark:hover:bg-[#16241E]"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[38px] text-center font-mono text-[11px] font-bold text-[#5B7066] dark:text-[#9AB0A5]">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={onZoomIn}
              disabled={zoomPercent >= 125}
              aria-label="Zoom in"
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[#3A5247] hover:bg-[#EEF5F1] disabled:opacity-40 dark:text-[#B9CEC3] dark:hover:bg-[#16241E]"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="hidden md:flex items-center gap-1 rounded-lg border border-emerald-900/10 px-1.5 py-1 dark:border-[#20332A]">
          {PAPER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onPaperThemeChange(opt.id)}
              title={opt.label}
              aria-label={opt.label}
              aria-pressed={paperTheme === opt.id}
              className={`h-4 w-4 cursor-pointer rounded-full border transition-transform ${opt.dot} ${
                paperTheme === opt.id ? 'scale-110 ring-2 ring-[#00B386] ring-offset-1 dark:ring-offset-[#0E1713]' : 'opacity-75 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute page flip sound' : 'Enable page flip sound'}
          aria-label={soundEnabled ? 'Mute page flip sound' : 'Enable page flip sound'}
          aria-pressed={soundEnabled}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#3A5247] transition-colors hover:bg-[#EEF5F1] dark:text-[#B9CEC3] dark:hover:bg-[#16241E]"
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 text-[#008F6B] dark:text-[#00D09C]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 opacity-60" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={onPrint}
          title="Print or Save as PDF"
          aria-label="Print or Save Workbook as PDF"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#3A5247] transition-colors hover:bg-[#EEF5F1] dark:text-[#B9CEC3] dark:hover:bg-[#16241E]"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Reader'}
          aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#3A5247] transition-colors hover:bg-[#EEF5F1] dark:text-[#B9CEC3] dark:hover:bg-[#16241E]"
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
);
