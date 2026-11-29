import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import { trackProductNavigation } from '../../../lib/analytics';
import { AppLink, usePathname } from '../../../lib/navigation';
import { LEARN_GUIDE_GROUPS, LEARN_NEXT_RESOURCES } from '../data/learnChartsGuideData';

export function LearnChartsSeoGuide() {
  const pathname = usePathname();
  const trackLink = (targetPage: string) =>
    trackProductNavigation({
      sourcePage: pathname,
      targetPage,
      navLocation: 'inline',
    });

  return (
    <div className="space-y-6 pt-2">
      <section
        aria-labelledby="chart-pattern-categories-heading"
        className="rounded-2xl border border-[#e2eae6] dark:border-[#20332a] bg-white dark:bg-[#111c17] p-5 sm:p-6 shadow-xs space-y-5"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00b386] dark:text-[#00d09c]">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Structured Chart Pattern Taxonomy</span>
            </div>
            <h2
              id="chart-pattern-categories-heading"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#15241d] dark:text-white"
            >
              Stock Market Chart &amp; Candlestick Pattern Categories
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#5b7066] dark:text-[#9ab0a5]">
              Explore how candlestick, bullish, bearish, reversal, continuation, and breakout chart
              patterns relate to support and resistance zones across Indian equity timeframes.
            </p>
          </div>
          <AppLink
            href="/chart-patterns-pdf"
            onClick={() => trackLink('/chart-patterns-pdf')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#00b386]/35 dark:border-[#00d09c]/35 bg-[#00b386]/10 dark:bg-[#00d09c]/10 px-4 py-2.5 text-xs font-extrabold text-[#008f6b] dark:text-[#00d09c] hover:bg-[#00b386]/20 transition-colors shrink-0"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Free Chart Patterns PDF</span>
          </AppLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {LEARN_GUIDE_GROUPS.map((group) => (
            <article
              key={group.id}
              className="rounded-xl border border-[#e2eae6] dark:border-[#20332a] bg-[#f6f9f7] dark:bg-[#16241e] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#15241d] dark:text-white">
                    {group.title}
                  </h3>
                  <span className="rounded-full bg-[#00b386]/10 dark:bg-[#00d09c]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#008f6b] dark:text-[#00d09c] shrink-0">
                    {group.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5b7066] dark:text-[#9ab0a5]">
                  {group.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 pt-1 border-t border-[#e2eae6] dark:border-[#20332a]">
                {group.links.map((link) => (
                  <AppLink
                    key={link.href}
                    href={link.href}
                    onClick={() => trackLink(link.href)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#008f6b] dark:text-[#00d09c] hover:underline"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </AppLink>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="learn-next-steps-heading"
        className="rounded-2xl border border-[#e2eae6] dark:border-[#20332a] bg-white dark:bg-[#111c17] p-5 sm:p-6 shadow-xs space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="learn-next-steps-heading"
            className="text-lg sm:text-xl font-extrabold tracking-tight text-[#15241d] dark:text-white"
          >
            Continue Your Chart Learning Path
          </h2>
          <p className="text-xs sm:text-sm text-[#5b7066] dark:text-[#9ab0a5]">
            Pair interactive chart lessons with our printable cheat sheet, candlestick guide, quiz
            challenges, and virtual NSE trading practice.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {LEARN_NEXT_RESOURCES.map((item) => (
            <div
              key={item.href}
              className="rounded-xl border border-[#e2eae6] dark:border-[#20332a] bg-[#f6f9f7] dark:bg-[#16241e] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-[#15241d] dark:text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-[#5b7066] dark:text-[#9ab0a5]">
                  {item.description}
                </p>
              </div>
              <AppLink
                href={item.href}
                onClick={() => trackLink(item.href)}
                className="inline-flex w-fit items-center gap-1.5 text-xs font-extrabold text-[#008f6b] dark:text-[#00d09c] hover:underline"
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </AppLink>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
