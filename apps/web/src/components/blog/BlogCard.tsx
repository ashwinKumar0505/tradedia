import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { buildBlogPostPath, formatBlogDate } from '../../lib/blog/blogRoutes';
import type { BlogPostSummary } from '../../lib/blog/types';
import { AppLink } from '../../lib/navigation';

interface BlogCardProps {
  post: BlogPostSummary;
  onCardClick?: () => void;
  priorityImage?: boolean;
}

export function BlogCard({ post, onCardClick, priorityImage = false }: BlogCardProps) {
  const href = buildBlogPostPath(post.slug);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#CFDCD5] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B386]/60 hover:shadow-lg dark:border-[#20332A] dark:bg-[#111C17] dark:hover:border-[#00D09C]/50">
      <AppLink
        href={href}
        onClick={onCardClick}
        className="relative block aspect-[1200/630] w-full overflow-hidden bg-[#07110D] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00D09C]"
      >
        <img
          src={post.coverImage}
          alt={post.coverImageAlt}
          width={post.coverImageWidth}
          height={post.coverImageHeight}
          loading={priorityImage ? 'eager' : 'lazy'}
          decoding={priorityImage ? 'sync' : 'async'}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </AppLink>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span className="inline-flex items-center rounded-full border border-[#00B386]/25 bg-[#00B386]/10 px-2.5 py-0.5 font-bold text-[#008C69] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/12 dark:text-[#00D09C]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#5B7066] dark:text-[#8EA69A]">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {post.readingTimeLabel}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-[#15241D] transition-colors group-hover:text-[#00B386] dark:text-white dark:group-hover:text-[#00D09C]">
          <AppLink
            href={href}
            onClick={onCardClick}
            className="focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D09C]"
          >
            {post.title}
          </AppLink>
        </h3>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2EAE6] pt-4 text-xs dark:border-[#20332A]">
          <time
            dateTime={post.publishedAt}
            className="inline-flex items-center gap-1.5 font-medium text-[#5B7066] dark:text-[#8EA69A]"
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {formatBlogDate(post.publishedAt)}
          </time>

          <AppLink
            href={href}
            onClick={onCardClick}
            className="inline-flex items-center gap-1 font-bold text-[#00B386] transition-colors hover:text-[#008C69] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D09C] dark:text-[#00D09C] dark:hover:text-[#34EAB9]"
          >
            <span>Read Article</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </AppLink>
        </div>
      </div>
    </article>
  );
}
