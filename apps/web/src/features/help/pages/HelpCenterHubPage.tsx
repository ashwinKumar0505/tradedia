import React from 'react';
import { ArrowRight, BookOpen, Calculator, CheckCircle2, HelpCircle, Layers, TrendingUp } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { trackProductNavigation } from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import { btnPrimary, btnSecondary, sectionHeading, surface, textMuted, textStrong } from '../../pricing/pricingStyles';
import { HELP_ARTICLES } from '../data';
import { HelpVideoGuidesSection } from '../components/HelpVideoGuidesSection';
import type { HelpArticle, HelpArticleSlug } from '../types';

const cardSurface = `rounded-2xl ${surface} shadow-xs`;

const HELP_SECTIONS: ReadonlyArray<{
  id: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
  slugs: readonly HelpArticleSlug[];
}> = [
  {
    id: 'getting-started',
    eyebrow: 'GETTING STARTED',
    heading: 'Paper Trading Basics & Access',
    subtitle: 'Everything Indian beginners ask before placing their first virtual NSE trade.',
    slugs: [
      'first-paper-trade',
      'is-paper-trading-legal-in-india',
      'is-tradedia-free',
      'paper-trading-on-mobile',
    ],
  },
  {
    id: 'orders-and-timings',
    eyebrow: 'ORDERS, MARGINS & TIMINGS',
    heading: 'NSE Execution Rules & Charges',
    subtitle: 'Master Delivery vs Intraday margins, order types, 3:20 PM square-off, and simulated statutory fees.',
    slugs: [
      'cnc-vs-mis',
      'order-types-explained',
      'nse-market-timings-and-amo',
      'paper-trading-charges',
    ],
  },
  {
    id: 'wallet-and-plans',
    eyebrow: 'WALLET & PLANS',
    heading: 'Virtual Capital, Resets & Top-Ups',
    subtitle: 'Understand your ₹1L–₹50L virtual capital limits, monthly refreshes, and resets.',
    slugs: ['virtual-capital'],
  },
];

const POPULAR_RESOURCES = [
  {
    icon: BookOpen,
    title: 'Paper Trading vs Real Trading',
    description: 'Compare capital risk, slippage, psychology, and liquidity before deploying real savings.',
    href: '/blog/paper-trading-vs-real-trading',
    cta: 'Read Full Guide',
  },
  {
    icon: Calculator,
    title: 'Free INR Stock Profit Calculator',
    description: 'Compute gross vs net P&L, ROI %, and breakeven price after your custom brokerage or statutory fees.',
    href: '/tools/stock-profit-calculator',
    cta: 'Open Calculator',
  },
  {
    icon: Layers,
    title: 'Stock Screener & Technical Analysis',
    description: 'Compare daily EOD Swing screening, 15-minute Intraday scanning, and Stock Technical Analysis.',
    href: '/stock-screener',
    cta: 'Explore Screener Hub',
  },
];

const ARTICLE_BY_SLUG = new Map<HelpArticleSlug, HelpArticle>(
  HELP_ARTICLES.map((article) => [article.slug, article])
);

export const HelpCenterHubPage: React.FC = () => (
  <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] dark:bg-[#0B1310] text-[#15241D] dark:text-[#E9F2EE] font-sans">
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 text-left">
      <BreadcrumbsNav items={[{ label: 'Home', href: '/' }, { label: 'Help Center' }]} />

      <header className="space-y-5 max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CFDCD5] dark:border-[#20332A] bg-white/90 dark:bg-[#111C17] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
          <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Tradedia India Help Center</span>
        </div>
        <h1 className={`text-3xl sm:text-5xl font-black tracking-tight leading-[1.1] ${textStrong}`}>
          How to Start <span className="text-[#00B386] dark:text-[#00D09C]">Paper Trading in India</span>
        </h1>
        <p className={`text-base sm:text-lg leading-relaxed ${textMuted}`}>
          Clear task-by-task guides covering your first NSE equity paper trade, legality in India,
          free vs paid plans, Delivery vs 5x Intraday, order types, NSE timings, and simulated charges.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <AppLink
            href="/help/first-paper-trade"
            onClick={() =>
              trackProductNavigation({
                sourcePage: '/help',
                targetPage: '/help/first-paper-trade',
                navLocation: 'help',
              })
            }
            className={`${btnPrimary} px-5 py-3`}
          >
            <span>Start: First Paper Trade Guide</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </AppLink>
          <AppLink
            href="/trade"
            onClick={() =>
              trackProductNavigation({
                sourcePage: '/help',
                targetPage: '/trade',
                navLocation: 'help',
              })
            }
            className={`${btnSecondary} px-5 py-3 bg-white/80 dark:bg-[#111C17]`}
          >
            <TrendingUp className="w-4 h-4" aria-hidden="true" />
            <span>Start Paper Trading</span>
          </AppLink>
        </div>
      </header>

      <HelpVideoGuidesSection />

      {HELP_SECTIONS.map((section) => {
        const items = section.slugs
          .map((slug) => ARTICLE_BY_SLUG.get(slug))
          .filter((item): item is HelpArticle => Boolean(item));
        return (
          <section key={section.id} aria-labelledby={`help-sec-${section.id}`} className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#008F6B] dark:text-[#00D09C]">
                {section.eyebrow}
              </p>
              <h2 id={`help-sec-${section.id}`} className={sectionHeading}>
                {section.heading}
              </h2>
              <p className={`text-sm sm:text-base ${textMuted}`}>{section.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((article) => (
                <article
                  key={article.slug}
                  className={`group relative ${cardSurface} p-6 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B386]/60 hover:shadow-lg dark:hover:border-[#00D09C]/50 cursor-pointer`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                      <span className="text-[#008F6B] dark:text-[#00D09C]">{article.category}</span>
                      <span className="text-[#5B7066] dark:text-[#7F9C8E]">{article.readingMinutes} min read</span>
                    </div>
                    <h3 className={`text-base sm:text-lg font-extrabold leading-snug ${textStrong} group-hover:text-[#00B386] dark:group-hover:text-[#00D09C] transition-colors`}>
                      <AppLink
                        href={`/help/${article.slug}`}
                        onClick={() =>
                          trackProductNavigation({
                            sourcePage: '/help',
                            targetPage: `/help/${article.slug}`,
                            navLocation: 'help',
                          })
                        }
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-[#00D09C]"
                      >
                        {article.title}
                      </AppLink>
                    </h3>
                    <p className={`text-sm leading-relaxed line-clamp-3 ${textMuted}`}>{article.summary}</p>
                  </div>

                  <div className="pt-2.5 border-t border-emerald-900/10 dark:border-[#20332A] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#5B7066] dark:text-[#7F9C8E]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
                      <span>Updated {article.updatedDisplay}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#008F6B] dark:text-[#00D09C] group-hover:underline">
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}

      <section aria-labelledby="help-tools-heading" className="space-y-5">
        <div className="space-y-1.5">
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#008F6B] dark:text-[#00D09C]">
            POPULAR READING &amp; FREE TOOLS
          </p>
          <h2 id="help-tools-heading" className={sectionHeading}>
            Go Deeper with Guides &amp; Calculators
          </h2>
          <p className={`text-sm sm:text-base ${textMuted}`}>
            Jump straight from Help into in-depth comparisons, free INR calculators, or stock screening.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {POPULAR_RESOURCES.map(({ icon: Icon, title, description, href, cta }) => (
            <div
              key={title}
              className={`group relative ${cardSurface} p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B386]/60 hover:shadow-lg dark:hover:border-[#00D09C]/50 cursor-pointer`}
            >
              <div className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#00B386]/10 dark:bg-[#00D09C]/10 text-[#008F6B] dark:text-[#00D09C] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className={`text-base font-extrabold ${textStrong} group-hover:text-[#00B386] dark:group-hover:text-[#00D09C] transition-colors`}>
                  <AppLink
                    href={href}
                    onClick={() =>
                      trackProductNavigation({
                        sourcePage: '/help',
                        targetPage: href.split('#')[0],
                        navLocation: 'help',
                      })
                    }
                    className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-[#00D09C]"
                  >
                    {title}
                  </AppLink>
                </h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>{description}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#008F6B] dark:text-[#00D09C] group-hover:underline">
                <span>{cta}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={`${cardSurface} p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div className="flex items-start gap-3">
          <BookOpen className="w-5 h-5 text-[#00B386] dark:text-[#00D09C] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className={`text-base font-extrabold ${textStrong}`}>Need account or billing support?</h2>
            <p className={`text-xs sm:text-sm ${textMuted}`}>
              Check our Pricing &amp; Plans comparison, Refund Policy, or reach Tradedia Support in Bengaluru.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <AppLink href="/pricing" className={`${btnSecondary} px-4 py-2.5 text-xs`}>
            Compare Plans
          </AppLink>
          <AppLink href="/contact" className={`${btnPrimary} px-4 py-2.5 text-xs`}>
            Contact Support
          </AppLink>
        </div>
      </section>
    </main>
    <LandingFooter />
  </div>
);

export default HelpCenterHubPage;
