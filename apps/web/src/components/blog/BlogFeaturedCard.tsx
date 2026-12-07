import { ArrowRight, Calendar, Clock, Sparkles } from 'lucide-react';
import { buildBlogPostPath, formatBlogDate } from '../../lib/blog/blogRoutes';
import type { BlogPostSummary } from '../../lib/blog/types';
import { AppLink } from '../../lib/navigation';

interface BlogFeaturedCardProps {
  post: BlogPostSummary;
}

export function BlogFeaturedCard({ post }: BlogFeaturedCardProps) {
  const href = buildBlogPostPath(post.slug);

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-[#CFDCD5] bg-white shadow-sm transition-all hover:border-[#00B386]/60 hover:shadow-xl dark:border-[#20332A] dark:bg-[#111C17] dark:hover:border-[#00D09C]/50 cursor-pointer">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
        <div className="relative flex w-full items-center justify-center overflow-hidden bg-[#07110D] lg:col-span-7 lg:h-full">
          <img
            src={post.coverImage}
            alt={post.coverImageAlt}
            width={post.coverImageWidth}
            height={post.coverImageHeight}
            loading="eager"
            fetchPriority="high"
            className="block aspect-[1200/630] h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#00B386] px-3 py-1 font-extrabold text-white dark:bg-[#00D09C] dark:text-[#04261C]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Featured Guide
              </span>
              <span className="rounded-full border border-[#00B386]/25 bg-[#00B386]/10 px-2.5 py-1 font-bold text-[#008C69] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/12 dark:text-[#00D09C]">
                {post.category}
              </span>
            </div>

            <h2 className="text-2xl font-black leading-tight tracking-tight text-[#15241D] transition-colors group-hover:text-[#00B386] sm:text-3xl dark:text-white dark:group-hover:text-[#00D09C]">
              <AppLink
                href={href}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-[#00D09C]"
              >
                {post.title}
              </AppLink>
            </h2>

            <p className="text-sm leading-relaxed text-[#5B7066] sm:text-base dark:text-[#9AB0A5]">
              {post.description}
            </p>
          </div>

          <div className="mt-6 space-y-5 border-t border-[#E2EAE6] pt-5 dark:border-[#20332A]">
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#5B7066] dark:text-[#8EA69A]">
              <time dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {formatBlogDate(post.publishedAt)}
              </time>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTimeLabel}
              </span>
            </div>

            <span className="inline-flex items-center gap-2 rounded-xl bg-[#00D09C] px-5 py-3 text-sm font-extrabold text-[#04261C] shadow-md transition-all group-hover:bg-[#00B386]">
              <span>Read Article</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
