import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { BlogCard } from '../../components/blog/BlogCard';
import {
  BlogCategoryFilter,
  type BlogCategoryFilterValue,
} from '../../components/blog/BlogCategoryFilter';
import { BlogFeaturedCard } from '../../components/blog/BlogFeaturedCard';
import { BlogProductCta } from '../../components/blog/BlogProductCta';
import { LandingFooter } from '../../components/landing/LandingFooter';
import {
  trackBlogCategoryFilter,
  trackBlogListView,
  trackBlogSearch,
} from '../../lib/analytics';
import {
  getFeaturedBlogPost,
  getPublishedBlogPosts,
  getPublishedCategories,
} from '../../lib/blog/generated/blogIndex';

const PAGE_SIZE = 9;

export default function BlogListPage() {
  const allPosts = getPublishedBlogPosts();
  const categories = getPublishedCategories();
  const featuredPost = getFeaturedBlogPost();

  const [selectedCategory, setSelectedCategory] = useState<BlogCategoryFilterValue>('All Articles');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const listViewTrackedRef = useRef(false);

  useEffect(() => {
    if (listViewTrackedRef.current) return;
    listViewTrackedRef.current = true;
    trackBlogListView({ sourcePage: '/blog' });
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const post of allPosts) {
      counts[post.category] = (counts[post.category] ?? 0) + 1;
    }
    return counts;
  }, [allPosts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltering = selectedCategory !== 'All Articles' || normalizedQuery.length > 0;

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      if (selectedCategory !== 'All Articles' && post.category !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = [
        post.title,
        post.description,
        post.excerpt,
        post.category,
        ...post.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [allPosts, selectedCategory, normalizedQuery]);

  // Debounced search analytics event (fires only for non-empty queries)
  useEffect(() => {
    if (!normalizedQuery) return;
    const timer = window.setTimeout(() => {
      trackBlogSearch({
        sourcePage: '/blog',
        query: normalizedQuery,
        resultCount: filteredPosts.length,
      });
    }, 550);
    return () => window.clearTimeout(timer);
  }, [normalizedQuery, filteredPosts.length]);

  const handleCategorySelect = (category: BlogCategoryFilterValue) => {
    setSelectedCategory(category);
    setVisibleCount(PAGE_SIZE);
    trackBlogCategoryFilter({ category, sourcePage: '/blog' });
  };

  const gridPosts = useMemo(() => {
    if (!isFiltering && featuredPost) {
      return filteredPosts.filter((post) => post.slug !== featuredPost.slug);
    }
    return filteredPosts;
  }, [filteredPosts, isFiltering, featuredPost]);

  const displayedPosts = gridPosts.slice(0, visibleCount);
  const hasMore = gridPosts.length > visibleCount;

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height))] bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE]">
      <main className="mx-auto w-full max-w-7xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto max-w-3xl space-y-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CFDCD5] bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#00D09C]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tradedia Blog · Stock Market Education</span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-[#15241D] sm:text-5xl dark:text-white">
            Learn, Practise and Understand{' '}
            <span className="text-[#00B386] dark:text-[#00D09C]">the Stock Market</span>
          </h1>

          <p className="text-sm leading-relaxed text-[#5B7066] sm:text-lg dark:text-[#9AB0A5]">
            Explore practical guides on paper trading, AI stock screening, technical analysis and
            chart patterns. Build your stock market knowledge, one article at a time.
          </p>

          {/* Local Blog Search Input */}
          <div className="mx-auto max-w-xl pt-2">
            <label htmlFor="tradedia-blog-search" className="sr-only">
              Search Tradedia blog articles
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B7066] dark:text-[#7F9C8E]"
                aria-hidden="true"
              />
              <input
                id="tradedia-blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search paper trading, swing screener, VWAP, candlesticks..."
                className="w-full rounded-2xl border border-[#CFDCD5] bg-white py-3.5 pl-11 pr-10 text-sm text-[#15241D] shadow-xs outline-none transition-colors placeholder:text-[#738A7F] focus:border-[#00B386] focus:ring-2 focus:ring-[#00B386]/20 dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#E9F2EE] dark:placeholder:text-[#6E897C] dark:focus:border-[#00D09C] dark:focus:ring-[#00D09C]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear blog search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-[#5B7066] hover:text-[#15241D] dark:text-[#9AB0A5] dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Featured Article (shown in default unfiltered view) */}
        {!isFiltering && featuredPost && (
          <section aria-label="Featured article">
            <BlogFeaturedCard post={featuredPost} />
          </section>
        )}

        {/* Category Filters & Article Grid */}
        <section aria-label="Blog articles" className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <BlogCategoryFilter
              categories={categories}
              activeCategory={selectedCategory}
              counts={categoryCounts}
              totalCount={allPosts.length}
              onSelect={handleCategorySelect}
            />
            <div className="text-xs font-semibold text-[#5B7066] dark:text-[#8EA69A]">
              Showing {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
            </div>
          </div>

          {displayedPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#CFDCD5] bg-white p-10 text-center dark:border-[#20332A] dark:bg-[#111C17]">
              <p className="text-base font-bold text-[#15241D] dark:text-white">
                No matching articles found
              </p>
              <p className="mt-1.5 text-sm text-[#5B7066] dark:text-[#9AB0A5]">
                Try a different keyword or reset the category filter to browse all guides.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Articles');
                }}
                className="mt-4 inline-flex cursor-pointer items-center rounded-xl bg-[#00D09C] px-4 py-2 text-xs font-extrabold text-[#04261C] hover:bg-[#00B386]"
              >
                Reset Filters
              </button>
            </div>
          )}

          {hasMore && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="cursor-pointer rounded-xl border border-[#CFDCD5] bg-white px-6 py-3 text-sm font-bold text-[#15241D] transition-colors hover:border-[#00B386] hover:text-[#00B386] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#E9F2EE] dark:hover:border-[#00D09C] dark:hover:text-[#00D09C]"
              >
                Load More Articles
              </button>
            </div>
          )}
        </section>

        {/* Bottom Conversion CTA */}
        <BlogProductCta
          heading="Ready to Put Your Stock Market Knowledge into Practice?"
          description="Start paper trading with virtual money and explore Tradedia's AI-powered stock screener."
          primaryCta={{
            label: 'Start Paper Trading for Free',
            href: '/paper-trading-india',
            ctaType: 'blog_list_paper_trading',
          }}
          secondaryCta={{
            label: 'Explore AI Stock Screener',
            href: '/ai-stock-screener',
            ctaType: 'blog_list_ai_screener',
          }}
          sourcePage="/blog"
        />
      </main>

      <LandingFooter />
    </div>
  );
}
