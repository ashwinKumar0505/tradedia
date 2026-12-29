import { useState } from 'react';
import {
  BookOpen,
  ChartCandlestick,
  Crown,
  GraduationCap,
  HelpCircle,
  Newspaper,
  Radar,
} from 'lucide-react';
import { useTrading } from '../../context/TradingContext';
import { AppLink, usePathname } from '../../lib/navigation';
import { isClientTrialEligible } from '../../utils/pricing';
import { HeaderFrame } from './HeaderFrame';
import { useHeaderTrialDismissed } from './headerTrialDismiss';
import { LearnNavDropdown } from './LearnNavDropdown';
import { ThemeToggle } from './ThemeToggle';
import { UserProfileMenu } from './UserProfileMenu';
import { WorkspaceMobileMenu, type WorkspaceNavMode } from './WorkspaceMobileMenu';

const DESKTOP_NAV_LINK_CLASS =
  'flex shrink-0 items-center gap-1.5 rounded-full px-2.5 xl:px-3.5 py-1.5 xl:py-2 text-[11px] xl:text-xs font-bold whitespace-nowrap transition-all';

export function WorkspaceHeader() {
  const pathname = usePathname();
  const {
    user,
    subscriptionTier,
    setCurrentTab,
    openAuthModal,
    openRazorpayCheckout,
    queuePostAuthCheckout,
  } = useTrading();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { dismissed: headerTrialDismissed, dismiss: dismissHeaderTrial } = useHeaderTrialDismissed(user?.uid);

  const trialEligible = isClientTrialEligible({
    isLoggedIn: Boolean(user),
    subscriptionTier,
    trialUsedAt: user?.trialUsedAt,
    trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt,
    razorpaySubscriptionId: user?.razorpaySubscriptionId,
  });

  const isScreener = pathname.startsWith('/screener') || pathname === '/stock-screener';
  const isTrade =
    pathname === '/trade' || pathname.startsWith('/trade/') || pathname === '/paper-trading-india';
  const isChartPatternsPdf = pathname === '/chart-patterns-pdf';
  const isLearnCharts =
    pathname === '/learn' ||
    pathname.startsWith('/learn/') ||
    pathname === '/quiz' ||
    pathname === '/quiz/play' ||
    pathname === '/guess-the-chart';
  const isStudy = pathname === '/study' || pathname.startsWith('/study/');
  const isBlog = pathname === '/blog' || pathname.startsWith('/blog/');
  const isHelp = pathname === '/help' || pathname.startsWith('/help/');
  const isPricing = pathname === '/pricing';

  const leadingModes: WorkspaceNavMode[] = [
    { href: '/trade', label: 'Paper Trading', icon: ChartCandlestick, active: isTrade, select: () => setCurrentTab('explore') },
    { href: '/screener', label: 'Stock Screener', icon: Radar, active: isScreener },
  ];

  const trailingModes: WorkspaceNavMode[] = [
    { href: '/blog', label: 'Blog', icon: Newspaper, active: isBlog },
    { href: '/help', label: 'Help', icon: HelpCircle, active: isHelp },
    { href: '/pricing', label: 'Pricing', icon: Crown, active: isPricing },
  ];

  const mobileModes: WorkspaceNavMode[] = [
    ...leadingModes,
    { href: '/learn', label: 'Learn Charts', icon: BookOpen, active: isLearnCharts || isChartPatternsPdf },
    { href: '/study', label: 'Study', icon: GraduationCap, active: isStudy },
    { href: '/blog', label: 'Blog', icon: Newspaper, active: isBlog },
    { href: '/help', label: 'Help Center', icon: HelpCircle, active: isHelp },
    { href: '/pricing', label: 'Pricing', icon: Crown, active: isPricing },
  ];

  const handleStartTrial = () => {
    if (user) {
      openRazorpayCheckout('advanced', 'monthly', { startTrial: true });
    } else {
      queuePostAuthCheckout('advanced', 'monthly', { startTrial: true });
    }
  };

  const renderDesktopLink = ({ href, label, icon: Icon, active, select }: WorkspaceNavMode) => (
    <AppLink
      key={href}
      href={href}
      onClick={select}
      aria-current={active ? 'page' : undefined}
      className={`${DESKTOP_NAV_LINK_CLASS} ${
        active
          ? 'bg-[#00B386] text-white shadow-xs dark:bg-[#00D09C] dark:text-[#04261C]'
          : 'text-[#3A5247] hover:bg-[#00B386] hover:text-white dark:text-[#9AB0A5] dark:hover:bg-[#00D09C] dark:hover:text-[#04261C]'
      }`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />
      <span>{label}</span>
    </AppLink>
  );

  const navigation = (
    <nav
      aria-label="Primary navigation"
      className="mx-auto flex w-max items-center gap-0.5 xl:gap-1 rounded-full border border-emerald-900/10 bg-[#EEF5F1] p-1 dark:border-[#1E352B] dark:bg-[#111F19]"
    >
      {leadingModes.map(renderDesktopLink)}
      <LearnNavDropdown
        isLearnCharts={isLearnCharts}
        isStudy={isStudy}
        isChartPatternsPdf={isChartPatternsPdf}
        pathname={pathname}
      />
      {trailingModes.map(renderDesktopLink)}
    </nav>
  );

  return (
    <HeaderFrame
      label="Workspace header"
      navigation={navigation}
      renderMobileMenu={(closeMenu) => (
        <WorkspaceMobileMenu
          modes={mobileModes}
          isSignedIn={Boolean(user)}
          trialEligible={trialEligible && !headerTrialDismissed}
          onClose={closeMenu}
          onStartTrial={handleStartTrial}
          onDismissTrial={dismissHeaderTrial}
          onOpenAuth={openAuthModal}
        />
      )}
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
