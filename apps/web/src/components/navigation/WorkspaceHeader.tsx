import { useState } from 'react';
import {
  BookOpen,
  ChartCandlestick,
  ChevronRight,
  Crown,
  GraduationCap,
  Newspaper,
  Radar,
} from 'lucide-react';
import { useTrading } from '../../context/TradingContext';
import { AppLink, usePathname } from '../../lib/navigation';
import { HeaderFrame } from './HeaderFrame';
import { ThemeToggle } from './ThemeToggle';
import { UserProfileMenu } from './UserProfileMenu';

export function WorkspaceHeader() {
  const pathname = usePathname();
  const { user, setCurrentTab, openAuthModal } = useTrading();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isScreener = pathname.startsWith('/screener') || pathname === '/stock-screener';
  const isTrade =
    pathname === '/trade' || pathname.startsWith('/trade/') || pathname === '/paper-trading-india';
  const isLearn =
    pathname === '/learn' ||
    pathname.startsWith('/learn/') ||
    pathname === '/chart-patterns-pdf';
  const isStudy = pathname === '/study' || pathname.startsWith('/study/');
  const isQuiz = pathname === '/quiz' || pathname === '/quiz/play' || pathname === '/guess-the-chart';
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');
  const isPricing = pathname === '/pricing';

  const modes = [
    {
      href: '/trade',
      label: 'Paper Trading',
      icon: ChartCandlestick,
      active: isTrade,
      select: () => setCurrentTab('explore'),
    },
    {
      href: '/screener',
      label: 'Stock Screener',
      icon: Radar,
      active: isScreener,
    },
    {
      href: '/learn',
      label: 'Learn Charts',
      icon: BookOpen,
      active: isLearn || isQuiz,
    },
    {
      href: '/study',
      label: 'Study',
      icon: GraduationCap,
      active: isStudy,
    },
    {
      href: '/blog',
      label: 'Blog',
      icon: Newspaper,
      active: isBlog,
    },
    {
      href: '/pricing',
      label: 'Pricing',
      icon: Crown,
      active: isPricing,
    },
  ];

  const navigation = (
    <nav
      aria-label="Primary navigation"
      className="mx-auto flex w-max items-center gap-0.5 xl:gap-1 rounded-full border border-emerald-900/10 bg-[#EEF5F1] p-1 dark:border-[#1E352B] dark:bg-[#111F19]"
    >
      {modes.map(({ href, label, icon: Icon, active, select }) => (
        <AppLink
          key={href}
          href={href}
          onClick={select}
          aria-current={active ? 'page' : undefined}
          className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 xl:px-4 py-1.5 xl:py-2 text-xs font-bold whitespace-nowrap transition-all ${
            active
              ? 'bg-[#00B386] text-white shadow-xs dark:bg-[#00D09C] dark:text-[#04261C]'
              : 'text-[#3A5247] hover:bg-[#00B386] hover:text-white dark:text-[#9AB0A5] dark:hover:bg-[#00D09C] dark:hover:text-[#04261C]'
          }`}
        >
          <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </AppLink>
      ))}
    </nav>
  );

  const renderMobileMenu = (closeMenu: () => void) => (
    <div className="mx-auto max-w-xl space-y-4">
      <nav aria-label="Mobile primary navigation" className="flex flex-col gap-1.5">
        {modes.map(({ href, label, icon: Icon, active, select }) => (
          <AppLink
            key={href}
            href={href}
            onClick={() => {
              select?.();
              closeMenu();
            }}
            aria-current={active ? 'page' : undefined}
            className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
              active
                ? 'bg-[#00B386] text-white shadow-xs dark:bg-[#00D09C] dark:text-[#04261C]'
                : 'text-[#15241D] hover:bg-[#EEF5F1] dark:text-[#E9F2EE] dark:hover:bg-[#16241E]'
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? 'text-current' : 'text-[#00B386] dark:text-[#00D09C]'
                }`}
                aria-hidden="true"
              />
              <span>{label}</span>
            </span>
            <ChevronRight
              className={`h-4 w-4 shrink-0 ${
                active ? 'text-current opacity-85' : 'text-[#5B7066] dark:text-[#7F9C8E]'
              }`}
              aria-hidden="true"
            />
          </AppLink>
        ))}
      </nav>

      {!user && (
        <div className="grid grid-cols-2 gap-2 border-t border-emerald-900/10 pt-3 dark:border-[#20332A] min-[375px]:hidden">
          <button
            type="button"
            onClick={() => {
              closeMenu();
              openAuthModal('signin');
            }}
            className="min-h-[44px] cursor-pointer rounded-xl border border-emerald-900/15 bg-[#EEF5F1] px-3 py-2 text-xs font-bold text-[#15241D] transition-colors hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#111F19] dark:text-[#E9F2EE]"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              closeMenu();
              openAuthModal('signup');
            }}
            className="min-h-[44px] cursor-pointer rounded-xl bg-[#00B386] px-3 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#009A73] dark:bg-[#00D09C] dark:text-[#04261C]"
          >
            Start Free
          </button>
        </div>
      )}
    </div>
  );

  return (
    <HeaderFrame
      label="Workspace header"
      navigation={navigation}
      renderMobileMenu={renderMobileMenu}
      mobileMenuOpen={mobileMenuOpen}
      onMobileMenuOpenChange={setMobileMenuOpen}
      utilities={
        <>
          <ThemeToggle />
          <UserProfileMenu />
        </>
      }
    />
  );
}
