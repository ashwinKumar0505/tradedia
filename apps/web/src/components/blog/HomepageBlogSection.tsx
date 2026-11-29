import { ArrowRight, BookOpen } from 'lucide-react';
import { trackProductNavigation } from '../../lib/analytics';
import { getRecentBlogPosts } from '../../lib/blog/generated/blogIndex';
import { AppLink } from '../../lib/navigation';
import { BlogCard } from './BlogCard';

export function HomepageBlogSection() {
  const recentPosts = getRecentBlogPosts(3);
  if (recentPosts.length === 0) return null;

  return (
    <section
      aria-labelledby="homepage-blog-heading"
      className="px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1880px] space-y-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2.5 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:text-[#00D09C]">
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tradedia Blog &amp; Market Guides</span>
            </div>
            <h2
              id="homepage-blog-heading"
              className="text-2xl font-extrabold tracking-tight text-[#15241D] sm:text-4xl dark:text-white"
            >
              Learn the Stock Market with Tradedia
            </h2>
            <p className="text-sm leading-relaxed text-[#5B7066] sm:text-base dark:text-[#9AB0A5]">
              Explore practical guides, trading concepts and educational resources designed for
              Indian stock market learners.
            </p>
          </div>

          <AppLink
            href="/blog"
            onClick={() =>
              trackProductNavigation({
                sourcePage: '/',
                targetPage: '/blog',
                navLocation: 'homepage_section',
              })
            }
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#CFDCD5] bg-white px-5 py-3 text-xs font-extrabold text-[#15241D] transition-all hover:border-[#00B386] hover:text-[#00B386] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#E9F2EE] dark:hover:border-[#00D09C] dark:hover:text-[#00D09C]"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <BlogCard
              key={post.slug}
              post={post}
              onCardClick={() =>
                trackProductNavigation({
                  sourcePage: '/',
                  targetPage: `/blog/${post.slug}`,
                  navLocation: 'homepage_section',
                })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
