import { useCallback, useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../BrandLogo';
import { AppLink, usePathname } from '../../lib/navigation';

interface HeaderFrameProps {
  navigation: ReactNode;
  renderMobileMenu?: (closeMenu: () => void) => ReactNode;
  utilities: ReactNode;
  label: string;
  mobileMenuOpen?: boolean;
  onMobileMenuOpenChange?: (open: boolean) => void;
}

/** Shared Tradedia single-row header frame across every route. */
export function HeaderFrame({
  navigation,
  renderMobileMenu,
  utilities,
  label,
  mobileMenuOpen = false,
  onMobileMenuOpenChange,
}: HeaderFrameProps) {
  const pathname = usePathname();
  const mobileMenuId = useId();
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  const setOpen = useCallback(
    (next: boolean) => {
      onMobileMenuOpenChange?.(next);
    },
    [onMobileMenuOpenChange]
  );

  const closeMenu = useCallback(() => setOpen(false), [setOpen]);

  // Automatically close mobile drawer on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  // Close drawer on Escape, desktop resize (>= 1024px), and lock background scroll while open
  useEffect(() => {
    if (!mobileMenuOpen) {
      if (prevOpenRef.current) {
        toggleBtnRef.current?.focus();
      }
      prevOpenRef.current = false;
      return;
    }

    prevOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = drawerRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])');
    firstLink?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
      }
    };

    const mediaQuery =
      typeof window.matchMedia === 'function' ? window.matchMedia('(min-width: 1024px)') : null;
    const onMediaChange = (e: MediaQueryListEvent) => {
      if (e.matches) closeMenu();
    };

    window.addEventListener('keydown', onKeyDown);
    mediaQuery?.addEventListener?.('change', onMediaChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      mediaQuery?.removeEventListener?.('change', onMediaChange);
    };
  }, [mobileMenuOpen, closeMenu]);

  const handleDrawerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const items = Array.from(
      drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
    );
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    event.preventDefault();
    if (event.key === 'Home') items[0].focus();
    else if (event.key === 'End') items[items.length - 1].focus();
    else if (event.key === 'ArrowDown') items[(currentIndex + 1 + items.length) % items.length].focus();
    else if (event.key === 'ArrowUp') items[(currentIndex - 1 + items.length) % items.length].focus();
  };

  return (
    <header
      aria-label={label}
      className="platform-header sticky top-0 z-40 border-b border-emerald-900/10 bg-white/95 text-[#15241D] backdrop-blur-md dark:border-[#1E352B] dark:bg-[#0B1410]/95 dark:text-[#E9F2EE]"
    >
      <div className="mx-auto flex h-16 w-full max-w-[1920px] items-center justify-between gap-2 px-3 sm:px-6 lg:grid lg:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] lg:items-center lg:gap-3 xl:gap-4 xl:px-8">
        <AppLink
          href="/"
          aria-label="Tradedia home"
          className="shrink-0 justify-self-start rounded-lg"
          onClick={() => {
            closeMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <BrandLogo />
        </AppLink>

        {/* Always kept in DOM for SEO crawlability; shown centered on desktop (>=1024px) */}
        <div className="hidden min-w-0 lg:flex lg:justify-center lg:justify-self-center">{navigation}</div>

        <div className="flex min-w-0 shrink-0 items-center justify-end gap-1 sm:gap-2 lg:justify-self-end">
          {utilities}
          {renderMobileMenu && (
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-emerald-900/10 bg-[#EEF5F1] text-[#15241D] transition-colors hover:border-[#00B386]/50 hover:text-[#00B386] dark:border-[#1E352B] dark:bg-[#111F19] dark:text-[#E9F2EE] dark:hover:border-[#00D09C]/60 dark:hover:text-[#00D09C] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {renderMobileMenu && mobileMenuOpen && (
        <div className="lg:hidden">
          <div
            aria-hidden="true"
            onClick={closeMenu}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/50 backdrop-blur-[2px]"
          />
          <div
            id={mobileMenuId}
            ref={drawerRef}
            role="region"
            aria-label="Mobile navigation"
            onKeyDown={handleDrawerKeyDown}
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-emerald-900/15 bg-white/98 px-4 py-4 shadow-2xl dark:border-[#20332A] dark:bg-[#0D1713]/98 sm:px-6"
          >
            {renderMobileMenu(closeMenu)}
          </div>
        </div>
      )}
    </header>
  );
}
