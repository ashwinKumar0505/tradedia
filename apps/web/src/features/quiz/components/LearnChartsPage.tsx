import {
  ArrowRight,
  FileText,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { MobilePageHeader } from '../../../components/common/MobilePageHeader';
import { SebiEducationalAlert } from '../../../components/common/SebiEducationalAlert';
import { LockedFeatureCard } from '../../../components/LockedFeatureCard';
import { Button } from '../../../components/ui/button';
import { AppLink, navigate, usePathname } from '../../../lib/navigation';
import { LEARN_CHARTS_SEO_INTRO } from '../data/learnChartsGuideData';
import type { DifficultyLevel, GameMode } from '../types/trading';
import { PATTERN_TEMPLATES } from '../utils/dataGenerator';

import { usePatternLesson } from '../hooks/usePatternLesson';
import { shortName } from '../utils/patternCatalog';
import { LearnChartsSeoGuide } from './LearnChartsSeoGuide';
import { PatternCatalog } from './PatternCatalog';
import { PatternDemonstration } from './PatternDemonstration';
import { PatternExplanation } from './PatternExplanation';

interface Props {
  onBackToHome: () => void;
  onStartQuiz: (mode: GameMode, difficulty: DifficultyLevel) => void;
}

export function LearnChartsPage({ onStartQuiz }: Props) {
  const pathname = usePathname();
  const isLearnHub = pathname === '/learn';
  const lesson = usePatternLesson();
  const { setSidebarOpen, pattern, isCurrentPatternLocked } = lesson;
  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] flex bg-[#f3f6f4] dark:bg-[#0b1310] text-[#15241d] dark:text-[#e9f2ee] font-sans">
      <PatternCatalog {...lesson} />
      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Title Header (< lg), matching Stock Screener's mobile topbar */}
        <MobilePageHeader
          title="Learn Chart Patterns"
          onMenuClick={() => setSidebarOpen(true)}
          menuLabel={`Open pattern library (${PATTERN_TEMPLATES.length} patterns)`}
        />

        {/* Subheader: sticky on desktop (lg+), flows cleanly below mobile title header on < lg */}
        <div className="lg:sticky lg:top-[var(--workspace-header-height,65px)] z-10 lg:z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#e2eae6] dark:border-[#20332a] bg-[#f3f6f4]/90 dark:bg-[#0b1310]/90 backdrop-blur-md px-4 py-3 sm:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5b7066] dark:text-[#9ab0a5]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#00b386] dark:bg-[#00d09c]" />
              <span>Chart Pattern Playbook</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline text-[#15241d] dark:text-[#e9f2ee] font-bold">
                {shortName(pattern.name)}
              </span>
            </div>
          </div>

          {/* Right Corner CTA: Guess the Chart Learning -> lands on /quiz */}
          <div className="flex items-center gap-2">
            <Button variant="unstyled" size="unstyled"
              type="button"
              onClick={() => onStartQuiz('quiz', pattern.difficulty)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#00b386]/40 dark:border-[#00d09c]/40 bg-[#00b386]/10 dark:bg-[#00d09c]/10 px-3.5 py-2 text-xs font-bold text-[#008f6b] dark:text-[#00d09c] hover:bg-[#00b386]/20 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Practice {pattern.difficulty}</span>
            </Button>
            <Button variant="unstyled" size="unstyled"
              type="button"
              onClick={() => navigate('/quiz')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00b386] hover:bg-[#009a73] dark:bg-[#00d09c] dark:hover:bg-[#00b386] px-4 py-2 text-xs sm:text-sm font-extrabold text-white dark:text-[#04261c] shadow-sm transition-all"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Guess the Chart</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Ordered Lesson Content: 1. Title -> 2. Description -> 3. Why the Chart -> 4. Interactive Chart */}
        <main className="mx-auto w-full max-w-[1920px] px-4 py-6 sm:px-8 lg:px-10 sm:py-8 space-y-6">
          {!isLearnHub && (
            <BreadcrumbsNav
              items={[
                { label: 'Home', href: '/' },
                { label: 'Learn Chart Patterns', href: '/learn' },
                { label: shortName(pattern.name) },
              ]}
            />
          )}
          {isLearnHub && (
            <header className="rounded-2xl border border-[#e2eae6] dark:border-[#20332a] bg-white dark:bg-[#111c17] p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#15241d] dark:text-white">
                  {LEARN_CHARTS_SEO_INTRO.h1}
                </h1>
                <p className="text-xs sm:text-sm leading-relaxed text-[#5b7066] dark:text-[#9ab0a5]">
                  {LEARN_CHARTS_SEO_INTRO.subtitle}
                </p>
              </div>
              <AppLink
                href="/chart-patterns-pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[#00b386]/40 dark:border-[#00d09c]/40 bg-[#00b386]/10 dark:bg-[#00d09c]/10 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#008f6b] dark:text-[#00d09c] hover:bg-[#00b386]/20 transition-colors shrink-0 w-fit"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Free Chart Patterns PDF</span>
              </AppLink>
            </header>
          )}
          {isCurrentPatternLocked ? (
            <LockedFeatureCard
              requiredTier="beginner"
              featureName={`Unlock "${shortName(pattern.name)}" & Full 21-Pattern Interactive Library`}
              description="Free Starter accounts include the 8 foundational beginner patterns. Upgrade to Beginner (₹299/mo) or Advanced (₹699/mo) to unlock all 21 Reversal, Continuation, Bilateral & Candlestick patterns with Entry, Stop-Loss, and Target rules."
              bullets={[
                'All 21 Interactive Chart Patterns (Reversal, Continuation, Bilateral & Special)',
                'Full Entry Trigger, Stop-Loss Invalidation & Profit Target Playbook Rules',
                'Unlimited New Chart Example Variations + SMA 50 & RSI Indicator Overlays',
              ]}
            />
          ) : (
            <>
              <PatternExplanation {...lesson} headingLevel={isLearnHub ? 'h2' : 'h1'} />
              <PatternDemonstration {...lesson} />
            </>
          )}
          <LearnChartsSeoGuide />
          <SebiEducationalAlert />
        </main>
      </div>
    </div>
  );
}
