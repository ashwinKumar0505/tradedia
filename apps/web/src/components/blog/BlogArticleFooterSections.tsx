import { ArrowLeft, ExternalLink } from 'lucide-react';
import type { BlogPostSummary, BlogReferenceItem } from '../../lib/blog/types';
import { AppLink } from '../../lib/navigation';
import { BlogCard } from './BlogCard';

export function BlogReferencesSection({
  references,
}: {
  references: readonly BlogReferenceItem[];
}) {
  if (references.length === 0) return null;

  return (
    <section
      aria-labelledby="blog-references-heading"
      className="rounded-2xl border border-[#CFDCD5] bg-white p-5 sm:p-6 dark:border-[#20332A] dark:bg-[#111C17]"
    >
      <h2
        id="blog-references-heading"
        className="text-sm font-extrabold uppercase tracking-wider text-[#15241D] dark:text-white"
      >
        References &amp; Official Sources
      </h2>
      <ul className="mt-3 space-y-2.5 text-xs sm:text-sm">
        {references.map((ref) => (
          <li key={ref.url} className="text-[#5B7066] dark:text-[#9AB0A5]">
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#008C69] underline underline-offset-2 hover:text-[#00B386] dark:text-[#00D09C]"
            >
              <span>{ref.label}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
            {ref.note ? ` — ${ref.note}` : ''}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogRelatedSection({ related }: { related: readonly BlogPostSummary[] }) {
  if (related.length === 0) return null;

  return (
    <section
      aria-labelledby="related-articles-heading"
      className="mt-16 space-y-6 border-t border-[#CFDCD5] pt-12 dark:border-[#20332A]"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:text-[#00D09C]">
            Keep Reading
          </div>
          <h2
            id="related-articles-heading"
            className="mt-1 text-2xl font-extrabold tracking-tight text-[#15241D] dark:text-white"
          >
            Related Articles
          </h2>
        </div>
        <AppLink
          href="/blog"
          className="text-xs font-bold text-[#008C69] hover:text-[#00B386] dark:text-[#00D09C]"
        >
          View All Articles →
        </AppLink>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <BlogCard key={item.slug} post={item} />
        ))}
      </div>
    </section>
  );
}

export function BlogBackLink() {
  return (
    <div className="pt-2">
      <AppLink
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-bold text-[#008C69] hover:text-[#00B386] dark:text-[#00D09C]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to all Tradedia Blog articles</span>
      </AppLink>
    </div>
  );
}
