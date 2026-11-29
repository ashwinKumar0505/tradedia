import { useEffect, useRef, type RefObject } from 'react';
import { trackBlogArticleView, trackBlogReadProgress } from '../../lib/analytics';
import { buildBlogPostPath } from '../../lib/blog/blogRoutes';
import type { BlogPostFull } from '../../lib/blog/types';

export function useBlogArticleTracking(
  article: BlogPostFull | null,
  articleRef: RefObject<HTMLElement | null>
): void {
  const viewedSlugRef = useRef<string | null>(null);
  const progressFiredRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    progressFiredRef.current = new Set();
  }, [article?.slug]);

  useEffect(() => {
    if (!article || viewedSlugRef.current === article.slug) return;
    viewedSlugRef.current = article.slug;
    trackBlogArticleView({
      articleSlug: article.slug,
      articleTitle: article.title,
      category: article.category,
      sourcePage: buildBlogPostPath(article.slug),
    });
  }, [article]);

  useEffect(() => {
    if (!article || typeof window === 'undefined') return;
    const sourcePage = buildBlogPostPath(article.slug);

    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.5);
      const progressed = Math.max(0, -rect.top + window.innerHeight * 0.35);
      const pct = (progressed / total) * 100;

      for (const milestone of [50, 90] as const) {
        if (pct >= milestone && !progressFiredRef.current.has(milestone)) {
          progressFiredRef.current.add(milestone);
          trackBlogReadProgress({
            articleSlug: article.slug,
            articleTitle: article.title,
            category: article.category,
            scrollPercentage: milestone,
            sourcePage,
          });
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article, articleRef]);
}
