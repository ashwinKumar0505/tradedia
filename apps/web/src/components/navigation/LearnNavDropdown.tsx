import { useCallback, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { BookOpen, ChevronDown, FileText, GraduationCap } from 'lucide-react';
import { AppLink } from '../../lib/navigation';

export interface LearnNavDropdownProps {
  isLearnCharts: boolean;
  isStudy: boolean;
  isChartPatternsPdf: boolean;
  pathname: string;
}

const LEARN_ITEMS = [
  { href: '/learn', label: 'Learn Charts', description: 'Interactive patterns & Guess the Chart', icon: BookOpen, key: 'learn' },
  { href: '/study', label: 'Study Workbooks', description: 'Guided trading modules & exercises', icon: GraduationCap, key: 'study' },
  { href: '/chart-patterns-pdf', label: 'Chart Patterns PDF', description: 'Free printable cheat sheet', icon: FileText, key: 'pdf' },
] as const;

export function LearnNavDropdown({
  isLearnCharts,
  isStudy,
  isChartPatternsPdf,
  pathname,
}: LearnNavDropdownProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isActive = isLearnCharts || isStudy || isChartPatternsPdf;
  const activeByKey = { learn: isLearnCharts, study: isStudy, pdf: isChartPatternsPdf };

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeMenu = useCallback(() => {
    cancelCloseTimer();
    setOpen(false);
  }, [cancelCloseTimer]);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => () => cancelCloseTimer(), [cancelCloseTimer]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        closeMenu();
      }
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeMenu]);

  const focusMenuLink = (index: number) => {
    const links = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? []);
    if (links.length === 0) return;
    links[(index + links.length) % links.length].focus();
  };

  const handleMouseEnter = () => {
    cancelCloseTimer();
    setOpen(true);
  };

  const handleMouseLeave = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      closeTimerRef.current = null;
    }, 150);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!containerRef.current?.contains(event.relatedTarget as Node | null)) {
      closeMenu();
    }
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      cancelCloseTimer();
      setOpen(true);
      requestAnimationFrame(() => focusMenuLink(0));
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const links = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? []);
    if (links.length === 0) return;
    const currentIndex = links.indexOf(document.activeElement as HTMLElement);
    event.preventDefault();
    if (event.key === 'Home') focusMenuLink(0);
    else if (event.key === 'End') focusMenuLink(links.length - 1);
    else if (event.key === 'ArrowDown') focusMenuLink(currentIndex + 1);
    else if (event.key === 'ArrowUp') focusMenuLink(currentIndex - 1);
  };

  return (
    <div
      ref={containerRef}
      className="relative shrink-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          cancelCloseTimer();
          setOpen((prev) => !prev);
        }}
        onKeyDown={handleTriggerKeyDown}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 xl:px-3.5 py-1.5 xl:py-2 text-[11px] xl:text-xs font-bold whitespace-nowrap transition-all ${
          isActive
            ? 'bg-[#00B386] text-white shadow-xs dark:bg-[#00D09C] dark:text-[#04261C]'
            : open
              ? 'bg-emerald-900/10 text-[#15241D] dark:bg-[#1A2F26] dark:text-white'
              : 'text-[#3A5247] hover:bg-[#00B386] hover:text-white dark:text-[#9AB0A5] dark:hover:bg-[#00D09C] dark:hover:text-[#04261C]'
        }`}
      >
        <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
        <span>Learn</span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden={true}
        />
      </button>

      <div
        id={menuId}
        ref={menuRef}
        aria-label="Learn navigation"
        onKeyDown={handleMenuKeyDown}
        className={`absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-2 transition-all duration-150 ${
          open
            ? 'visible translate-y-0 opacity-100 pointer-events-auto'
            : 'invisible translate-y-1 opacity-0 pointer-events-none'
        }`}
      >
        <div className="rounded-2xl border border-emerald-900/15 bg-white p-1.5 shadow-2xl dark:border-[#20332A] dark:bg-[#111C17]">
          {LEARN_ITEMS.map(({ href, label, description, icon: Icon, key }) => {
            const active = activeByKey[key];
            return (
            <AppLink
              key={href}
              href={href}
              tabIndex={open ? 0 : -1}
              aria-current={active ? 'page' : undefined}
              onClick={closeMenu}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                active
                  ? 'bg-[#EEF5F1] text-[#008F6B] dark:bg-[#162921] dark:text-[#00D09C]'
                  : 'text-[#15241D] hover:bg-[#EEF5F1] dark:text-[#E9F2EE] dark:hover:bg-[#16241E]'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                  active
                    ? 'border-[#00B386]/30 bg-[#00B386]/15 text-[#008F6B] dark:border-[#00D09C]/35 dark:bg-[#00D09C]/15 dark:text-[#00D09C]'
                    : 'border-emerald-900/10 bg-[#EEF5F1] text-[#00B386] dark:border-[#1E352B] dark:bg-[#16241E] dark:text-[#00D09C]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden={true} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-bold leading-snug">{label}</span>
                <span className="mt-0.5 block truncate text-[11px] font-medium leading-snug text-[#5B7066] dark:text-[#9AB0A5]">
                  {description}
                </span>
              </span>
            </AppLink>
            );
          })}
        </div>
      </div>
    </div>
  );
}
