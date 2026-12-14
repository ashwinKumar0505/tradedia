import React,{ lazy,Suspense,useEffect } from 'react';
import { AuthGatePlaceholder } from '../components/AuthGatePlaceholder';
import { LoadingState } from '../components/common/LoadingState';
import { LegalPage,type LegalPageKind } from '../components/LegalPages';
import { PricingPage } from '../components/PricingPage';
import { ProfilePage } from '../components/ProfilePage';
import { useTrading } from '../context/TradingContext';
import { resolvePatternBySlug } from '../features/quiz/utils/patternCatalog';
import TradingWorkspace from '../features/virtual-trading/components/TradingWorkspace';
import { getBlogSlugFromPath } from '../lib/blog/blogRoutes';
import {
  getHelpSlugFromPath,
  getLearnPatternSlugFromPath,
  getStudyRouteParams,
} from '../lib/routePaths';
import { scrollToHashTarget, usePathname } from '../lib/navigation';
import { BlogNotFoundPage } from '../pages/blog/BlogNotFoundPage';
import { NotFoundPage } from '../pages/NotFoundPage';

const QuizApp = lazy(() => import('../features/quiz/QuizApp'));
const ScreenerApp = lazy(() => import('../features/screener/App'));
const BlogListPage = lazy(() => import('../pages/blog/BlogListPage'));
const BlogArticlePage = lazy(() => import('../pages/blog/BlogArticlePage'));
const PaperTradingLandingPage = lazy(
  () => import('../features/feature-landing/pages/PaperTradingLandingPage')
);
const ScreenerLandingPage = lazy(
  () => import('../features/feature-landing/pages/ScreenerLandingPage')
);
const ScreenerPillarLandingPage = lazy(
  () => import('../features/feature-landing/pages/ScreenerPillarLandingPage')
);
const GuessChartLandingPage = lazy(
  () => import('../features/feature-landing/pages/GuessChartLandingPage')
);
const ChartPatternsPdfPage = lazy(
  () => import('../features/resources/pages/ChartPatternsPdfPage')
);
const HelpCenterHubPage = lazy(
  () => import('../features/help/pages/HelpCenterHubPage')
);
const HelpArticlePage = lazy(
  () => import('../features/help/pages/HelpArticlePage')
);
const StockProfitCalculatorPage = lazy(
  () => import('../features/tools/pages/StockProfitCalculatorPage')
);
const StudyHubPage = lazy(() => import('../features/study/pages/StudyHubPage'));
const StudyBookReaderPage = lazy(() => import('../features/study/pages/StudyBookReaderPage'));

export const WorkspaceContent: React.FC = () => {
  const { user } = useTrading();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      scrollToHashTarget(window.location.hash);
    }
  }, [pathname]);

  // 0. Public Feature Landing Pages & Pricing are open without login
  if (
    pathname === '/paper-trading-india' ||
    pathname === '/stock-screener' ||
    pathname === '/swing-trading-stock-screener' ||
    pathname === '/intraday-stock-screener' ||
    pathname === '/stock-technical-analysis' ||
    pathname === '/guess-the-chart'
  ) {
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Tradedia…
          </LoadingState>
        }
      >
        {pathname === '/paper-trading-india' ? (
          <PaperTradingLandingPage />
        ) : pathname === '/stock-screener' ? (
          <ScreenerLandingPage />
        ) : pathname === '/swing-trading-stock-screener' ? (
          <ScreenerPillarLandingPage kind="swing" />
        ) : pathname === '/intraday-stock-screener' ? (
          <ScreenerPillarLandingPage kind="intraday" />
        ) : pathname === '/stock-technical-analysis' ? (
          <ScreenerPillarLandingPage kind="analysis" />
        ) : (
          <GuessChartLandingPage />
        )}
      </Suspense>
    );
  }

  if (pathname === '/chart-patterns-pdf') {
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Chart Patterns PDF…
          </LoadingState>
        }
      >
        <ChartPatternsPdfPage />
      </Suspense>
    );
  }

  if (pathname === '/blog') {
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Tradedia Blog…
          </LoadingState>
        }
      >
        <BlogListPage />
      </Suspense>
    );
  }

  if (pathname.startsWith('/blog/')) {
    const blogSlug = getBlogSlugFromPath(pathname);
    if (!blogSlug) return <BlogNotFoundPage />;
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading article…
          </LoadingState>
        }
      >
        <BlogArticlePage slug={blogSlug} />
      </Suspense>
    );
  }

  if (pathname === '/study') {
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Study Library…
          </LoadingState>
        }
      >
        <StudyHubPage />
      </Suspense>
    );
  }

  if (pathname.startsWith('/study/')) {
    const studyParams = getStudyRouteParams(pathname);
    if (!studyParams) return <NotFoundPage />;
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Opening Study Workbook…
          </LoadingState>
        }
      >
        <StudyBookReaderPage
          bookSlug={studyParams.bookSlug}
          chapterSlug={studyParams.chapterSlug}
        />
      </Suspense>
    );
  }

  if (pathname === '/help') {
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Help Center…
          </LoadingState>
        }
      >
        <HelpCenterHubPage />
      </Suspense>
    );
  }

  if (pathname.startsWith('/help/')) {
    const helpSlug = getHelpSlugFromPath(pathname);
    if (!helpSlug) return <NotFoundPage />;
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Help Guide…
          </LoadingState>
        }
      >
        <HelpArticlePage slug={helpSlug} />
      </Suspense>
    );
  }

  if (pathname === '/tools/stock-profit-calculator') {
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Stock Profit Calculator…
          </LoadingState>
        }
      >
        <StockProfitCalculatorPage />
      </Suspense>
    );
  }

  if (pathname === '/pricing') {
    return <PricingPage />;
  }

  // 0a. My Profile Page (/profile) requires login
  if (pathname === '/profile') {
    if (!user) {
      return <AuthGatePlaceholder feature="profile" />;
    }
    return <ProfilePage />;
  }

  // 0b. Legal & Compliance Pages are public
  const legalRoutes: Record<string, LegalPageKind> = {
    '/terms': 'terms',
    '/privacy': 'privacy',
    '/refund-policy': 'refund-policy',
    '/disclaimer': 'disclaimer',
    '/contact': 'contact',
  };
  if (pathname in legalRoutes) {
    return <LegalPage kind={legalRoutes[pathname]} />;
  }

  // 1. Stock Screener modules require login
  if (pathname.startsWith('/screener')) {
    if (!user) {
      return <AuthGatePlaceholder feature="screener" />;
    }
    return (
      <Suspense
        fallback={
          <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
            Loading Tradedia Stock Screener…
          </LoadingState>
        }
      >
        <ScreenerApp />
      </Suspense>
    );
  }

  // 2. Learn Charts (/learn, /learn/:slug, /pattern-library) is open to everyone without login;
  //    Guess the Chart Quiz (/quiz, /quiz/play) requires login.
  const isLearnRoute =
    pathname === '/learn' ||
    pathname === '/pattern-library' ||
    Boolean(resolvePatternBySlug(getLearnPatternSlugFromPath(pathname)));
  const isQuizRoute = pathname === '/quiz' || pathname === '/quiz/play';
  if (isLearnRoute || isQuizRoute) {
    if (isQuizRoute && !user) {
      return <AuthGatePlaceholder feature="quiz" />;
    }
    return (
      <div className="quiz-shell">
        <Suspense
          fallback={
            <LoadingState className="p-12 text-center text-slate-500 dark:text-slate-300">
              Loading chart learning studio…
            </LoadingState>
          }
        >
          <QuizApp />
        </Suspense>
      </div>
    );
  }

  // 3. Virtual Trading Desk & individual stock detail pages (/trade, /trade/:symbol) require login
  const isTradeRoute = pathname === '/trade' || pathname.startsWith('/trade/');
  if (isTradeRoute && !user) {
    return <AuthGatePlaceholder feature="trade" />;
  }

  if (!isTradeRoute) {
    return <NotFoundPage />;
  }

  return <TradingWorkspace />;
};
