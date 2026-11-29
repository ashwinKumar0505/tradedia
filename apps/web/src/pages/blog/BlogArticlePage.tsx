import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, ChevronRight, Clock, User } from 'lucide-react';
import { BlogArticleContent } from '../../components/blog/BlogArticleContent';
import {
  BlogBackLink,
  BlogReferencesSection,
  BlogRelatedSection,
} from '../../components/blog/BlogArticleFooterSections';
import { BlogDisclaimer } from '../../components/blog/BlogDisclaimer';
import { BlogFaqAccordion } from '../../components/blog/BlogFaqAccordion';
import { BlogProductCta } from '../../components/blog/BlogProductCta';
import { BlogReadingProgress } from '../../components/blog/BlogReadingProgress';
import { BlogShareBar } from '../../components/blog/BlogShareBar';
import { BlogToc } from '../../components/blog/BlogToc';
import { useBlogArticleTracking } from '../../components/blog/useBlogArticleTracking';
import { LoadingState } from '../../components/common/LoadingState';
import { LandingFooter } from '../../components/landing/LandingFooter';
import { trackBlogCtaClick } from '../../lib/analytics';
import { buildBlogPostPath, formatBlogDate } from '../../lib/blog/blogRoutes';
import { loadBlogArticle } from '../../lib/blog/generated/articleLoaders';
import {
  getBlogPostSummaryBySlug,
  getRelatedBlogPosts,
} from '../../lib/blog/generated/blogIndex';
import type { BlogPostFull } from '../../lib/blog/types';
import { AppLink } from '../../lib/navigation';
import { buildCanonicalUrl } from '../../lib/seo/constants';
import { BlogNotFoundPage } from './BlogNotFoundPage';

interface BlogArticlePageProps {
  slug: string;
}

export default function BlogArticlePage({ slug }: BlogArticlePageProps) {
  const summary = getBlogPostSummaryBySlug(slug);
  const [article, setArticle] = useState<BlogPostFull | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(summary));
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    if (!summary) {
      setArticle(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    loadBlogArticle(summary.slug).then((loaded) => {
      if (!active) return;
      setArticle(loaded);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [summary]);

  useBlogArticleTracking(article, articleRef);

  if (!summary) return <BlogNotFoundPage />;
  if (loading || !article) {
    return (
      <LoadingState className="p-16 text-center text-[#5B7066] dark:text-[#9AB0A5]">
        Loading article…
      </LoadingState>
    );
  }

  const related = getRelatedBlogPosts(article.slug, 3);
  const articlePath = buildBlogPostPath(article.slug);
  const canonicalUrl = buildCanonicalUrl(articlePath);

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height))] bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE]">
      <BlogReadingProgress targetRef={articleRef} />
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#5B7066] dark:text-[#8EA69A]"
        >
          <AppLink href="/" className="hover:text-[#00B386] dark:hover:text-[#00D09C]">
            Home
          </AppLink>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <AppLink href="/blog" className="hover:text-[#00B386] dark:hover:text-[#00D09C]">
            Blog
          </AppLink>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate text-[#15241D] dark:text-[#E9F2EE]">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article ref={articleRef} className="mx-auto w-full max-w-[780px] space-y-8 lg:col-span-8 lg:mx-0">
            <header className="space-y-4">
              <span className="inline-flex items-center rounded-full border border-[#00B386]/25 bg-[#00B386]/10 px-3 py-1 text-xs font-bold text-[#008C69] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/12 dark:text-[#00D09C]">
                {article.category}
              </span>
              <h1 className="text-3xl font-black leading-[1.15] tracking-tight text-[#15241D] sm:text-4xl dark:text-white">
                {article.title}
              </h1>
              <p className="text-base leading-relaxed text-[#5B7066] sm:text-lg dark:text-[#9AB0A5]">
                {article.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#CFDCD5] py-3.5 text-xs font-medium text-[#5B7066] dark:border-[#20332A] dark:text-[#8EA69A]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#15241D] dark:text-[#E9F2EE]">
                  <User className="h-3.5 w-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
                  {article.author}
                </span>
                <time dateTime={article.publishedAt} className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Published {formatBlogDate(article.publishedAt)}
                </time>
                {article.updatedAt && article.updatedAt !== article.publishedAt && (
                  <time dateTime={article.updatedAt}>Updated {formatBlogDate(article.updatedAt)}</time>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readingTimeLabel}
                </span>
              </div>
            </header>

            <figure className="overflow-hidden rounded-2xl border border-[#CFDCD5] bg-[#07110D] dark:border-[#20332A]">
              <img
                src={article.coverImage}
                alt={article.coverImageAlt}
                width={article.coverImageWidth}
                height={article.coverImageHeight}
                loading="eager"
                fetchPriority="high"
                className="block aspect-[1200/630] h-auto w-full object-contain"
              />
            </figure>

            <BlogToc items={article.toc} variant="mobile" />

            {article.keyTakeaways.length > 0 && (
              <section
                aria-label="Key takeaways"
                className="rounded-2xl border border-[#00B386]/25 bg-[#00B386]/[0.06] p-5 sm:p-6 dark:border-[#00D09C]/25 dark:bg-[#00D09C]/[0.06]"
              >
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#008C69] dark:text-[#00D09C]">
                  Key Takeaways
                </div>
                <ul className="mt-3 space-y-2.5 text-sm text-[#1E352B] dark:text-[#D5E6DE]">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00B386] dark:text-[#00D09C]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <BlogArticleContent
              html={article.html}
              contextualCta={
                article.inlineCta ? (
                  <aside className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#00B386]/30 bg-white p-5 sm:flex-row sm:items-center dark:border-[#00D09C]/25 dark:bg-[#111C17]">
                    <div className="space-y-1">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:text-[#00D09C]">
                        Put It Into Practice on Tradedia
                      </div>
                      <p className="text-sm font-medium text-[#3A5247] dark:text-[#C5D8CF]">
                        Try these concepts safely inside Tradedia’s educational workspace.
                      </p>
                    </div>
                    <AppLink
                      href={article.inlineCta.href}
                      onClick={() =>
                        trackBlogCtaClick({
                          articleSlug: article.slug,
                          category: article.category,
                          ctaType: article.inlineCta!.ctaType,
                          destinationPath: article.inlineCta!.href,
                          sourcePage: articlePath,
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#00D09C] px-4 py-2.5 text-xs font-extrabold text-[#04261C] transition-colors hover:bg-[#00B386]"
                    >
                      <span>{article.inlineCta.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </aside>
                ) : undefined
              }
            />

            <BlogFaqAccordion faqs={article.faqs} />
            <BlogShareBar
              slug={article.slug}
              title={article.title}
              description={article.description}
              category={article.category}
              canonicalUrl={canonicalUrl}
              sourcePage={articlePath}
            />
            <BlogProductCta
              heading="Continue Learning with Tradedia"
              description="Practise stock trading with virtual capital, explore quantitative stock screening, and strengthen chart pattern recognition — free to get started."
              primaryCta={article.primaryCta}
              secondaryCta={article.secondaryCta}
              articleSlug={article.slug}
              category={article.category}
              sourcePage={articlePath}
            />
            <BlogDisclaimer />
            <BlogReferencesSection references={article.references} />
            <BlogBackLink />
          </article>

          <div className="lg:col-span-4">
            <BlogToc items={article.toc} variant="desktop" />
          </div>
        </div>

        <BlogRelatedSection related={related} />
      </main>
      <LandingFooter />
    </div>
  );
}
