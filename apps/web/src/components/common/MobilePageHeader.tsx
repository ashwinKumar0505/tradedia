import type { ReactNode } from 'react';
import { Menu } from 'lucide-react';

interface MobilePageHeaderProps {
  title: string;
  /** Use 'h1' only when the current page view does not render its own primary <h1>. */
  as?: 'h1' | 'div';
  /** Leading icon displayed when there is no sidebar drawer trigger. */
  icon?: ReactNode;
  /** Sidebar drawer trigger handler (mirrors Stock Screener's mobile topbar menu button). */
  onMenuClick?: () => void;
  menuLabel?: string;
  /** Optional right-side slot. */
  trailing?: ReactNode;
  className?: string;
}

/**
 * Sticky mobile-only (< lg) title header bar shown below WorkspaceHeader,
 * matching Stock Screener's `.topbar` pattern when desktop nav pills are hidden.
 */
export function MobilePageHeader({
  title,
  as = 'div',
  icon,
  onMenuClick,
  menuLabel = 'Open menu',
  trailing,
  className = '',
}: MobilePageHeaderProps) {
  const TitleTag = as;

  return (
    <header
      aria-label={title}
      className={`lg:hidden sticky top-[var(--workspace-header-height,65px)] z-20 flex h-[58px] w-full items-center justify-between gap-3 border-b border-[#E2EAE6] bg-[#F3F6F4]/90 px-4 backdrop-blur-md transition-colors dark:border-[#20332A] dark:bg-[#0B1310]/90 sm:px-6 ${className}`.trim()}
    >
      <div className="flex min-w-0 items-center gap-3">
        {onMenuClick ? (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label={menuLabel}
            className="inline-grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-[9px] text-[#5B7066] transition-colors hover:bg-[#EDF3F0] dark:text-[#9AB0A5] dark:hover:bg-[#1C2D25]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : (
          icon
        )}
        <TitleTag className="truncate text-[19px] font-bold tracking-[-0.01em] text-[#15241D] dark:text-[#E9F2EE]">
          {title}
        </TitleTag>
      </div>
      {trailing && <div className="flex shrink-0 items-center gap-2">{trailing}</div>}
    </header>
  );
}
