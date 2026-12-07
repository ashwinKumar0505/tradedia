import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Info, ShieldCheck } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { trackFeatureCtaClick, trackProductNavigation } from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import { NotFoundPage } from '../../../pages/NotFoundPage';
import { btnPrimary, btnSecondary, sectionHeading, surface, textMuted, textStrong } from '../../pricing/pricingStyles';
const cardSurface = `rounded-2xl ${surface} shadow-xs`;
import { getHelpArticleBySlug, getRelatedHelpArticles } from '../data';

interface HelpArticlePageProps {
  slug: string;
}

export const HelpArticlePage: React.FC<HelpArticlePageProps> = ({ slug }) => {
  const article = getHelpArticleBySlug(slug);
  if (!article) return <NotFoundPage />;

  const sourcePath = `/help/${article.slug}`;
  const related = getRelatedHelpArticles(article.relatedSlugs);

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] dark:bg-[#0B1310] text-[#15241D] dark:text-[#E9F2EE] font-sans">
      <main className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 text-left">
        <BreadcrumbsNav
          items={[
            { label: 'Home', href: '/' },
            { label: 'Help Center', href: '/help' },
            { label: article.shortLabel },
          ]}
        />

        <article className="space-y-8">
          <header className="space-y-4 pb-6 border-b border-emerald-900/10 dark:border-[#20332A]">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <span className="rounded-full border border-[#00B386]/30 bg-[#00B386]/10 px-3 py-1 text-[#008F6B] dark:text-[#00D09C]">
                {article.category}
              </span>
              <span className={`inline-flex items-center gap-1 ${textMuted}`}>
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {article.readingMinutes} min read
              </span>
              <span className={textMuted}>Updated {article.updatedDisplay}</span>
            </div>

            <h1 className={`text-3xl sm:text-4xl font-black tracking-tight leading-[1.12] ${textStrong}`}>
              {article.title}
            </h1>
            <p className={`text-base sm:text-lg leading-relaxed ${textMuted}`}>{article.summary}</p>

            <div className="rounded-xl border border-[#00B386]/25 bg-white/90 dark:bg-[#111C17] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#00B386] dark:text-[#00D09C] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong className={textStrong}>Plan availability: </strong>
                <span className={textMuted}>{article.planSummary}</span>
              </div>
            </div>
          </header>

          <div className="space-y-7">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className={`${cardSurface} p-6 space-y-3.5`}>
                <h2 className={`text-xl font-extrabold tracking-tight ${textStrong}`}>
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#15241D] dark:text-[#D6E6DE]">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="rounded-xl border border-emerald-900/15 dark:border-[#20332A] bg-[#F3F6F4] dark:bg-[#0B1310] p-4 flex items-start gap-3">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#008F6B] dark:text-[#00D09C]" aria-hidden="true" />
                    <div className="space-y-1 text-xs sm:text-sm">
                      <p className={`font-extrabold ${textStrong}`}>{section.callout.title}</p>
                      <p className={textMuted}>{section.callout.body}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {article.comparison && (
            <section className={`${cardSurface} p-6 space-y-4`}>
              <h2 className={`text-xl font-extrabold ${textStrong}`}>{article.comparison.heading}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-emerald-900/15 dark:border-[#20332A] text-[#5B7066] dark:text-[#9AB0A5]">
                      <th className="py-2.5 pr-4 font-extrabold">Attribute</th>
                      <th className="py-2.5 px-4 font-extrabold">{article.comparison.leftHeader}</th>
                      <th className="py-2.5 pl-4 font-extrabold">{article.comparison.rightHeader}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-900/10 dark:divide-[#20332A]">
                    {article.comparison.rows.map((row) => (
                      <tr key={row.feature}>
                        <td className={`py-3 pr-4 font-bold ${textStrong}`}>{row.feature}</td>
                        <td className={`py-3 px-4 ${textMuted}`}>{row.left}</td>
                        <td className={`py-3 pl-4 ${textMuted}`}>{row.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="space-y-4">
            <h2 className={sectionHeading}>Frequently Asked Questions</h2>
            <div className="space-y-3">
              {article.faqs.map((faq) => (
                <div key={faq.q} className={`${cardSurface} p-5 space-y-1.5`}>
                  <h3 className={`text-sm sm:text-base font-extrabold ${textStrong}`}>{faq.q}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#00B386]/30 bg-[#0C1D16] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-lg sm:text-xl font-black">Put This Guide Into Practice</h2>
              <p className="text-xs sm:text-sm text-[#B6C9C0]">
                Place a demo trade in your browser or start paper trading with ₹1,00,000 in virtual money.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <AppLink
                href={article.primaryAction.href}
                onClick={() =>
                  trackFeatureCtaClick({
                    sourcePage: sourcePath,
                    ctaId: article.primaryAction.ctaId,
                    destinationPath: article.primaryAction.href.split('#')[0],
                    placement: 'final_cta',
                  })
                }
                className={`${btnPrimary} px-5 py-3 text-xs sm:text-sm`}
              >
                <span>{article.primaryAction.label}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
              <AppLink
                href={article.secondaryAction.href}
                onClick={() =>
                  trackFeatureCtaClick({
                    sourcePage: sourcePath,
                    ctaId: article.secondaryAction.ctaId,
                    destinationPath: article.secondaryAction.href.split('#')[0],
                    placement: 'final_cta',
                  })
                }
                className={`${btnSecondary} px-4 py-3 text-xs sm:text-sm bg-[#12281F] text-white border-[#1D3A2D] hover:bg-[#193529]`}
              >
                <span>{article.secondaryAction.label}</span>
              </AppLink>
            </div>
          </section>
        </article>

        <aside aria-labelledby="related-help-heading" className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-4">
            <h2 id="related-help-heading" className={`text-lg font-extrabold ${textStrong}`}>
              Related Help Guides
            </h2>
            <AppLink
              href="/help"
              onClick={() =>
                trackProductNavigation({ sourcePage: sourcePath, targetPage: '/help', navLocation: 'help' })
              }
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Help Guides</span>
            </AppLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item) => (
              <AppLink
                key={item.slug}
                href={`/help/${item.slug}`}
                onClick={() =>
                  trackProductNavigation({
                    sourcePage: sourcePath,
                    targetPage: `/help/${item.slug}`,
                    navLocation: 'help',
                  })
                }
                className={`${cardSurface} p-4 space-y-1.5 hover:border-[#00B386]/50 transition-colors block`}
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
                  {item.category}
                </span>
                <h3 className={`text-sm font-extrabold leading-snug ${textStrong}`}>{item.shortLabel}</h3>
                <p className={`text-xs line-clamp-2 ${textMuted}`}>{item.summary}</p>
              </AppLink>
            ))}
          </div>
        </aside>
      </main>
      <LandingFooter />
    </div>
  );
};

export default HelpArticlePage;
