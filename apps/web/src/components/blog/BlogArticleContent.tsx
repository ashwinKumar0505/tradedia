import type { MouseEvent, ReactNode } from 'react';
import { BLOG_CONTEXTUAL_CTA_MARKER } from '../../lib/blog/markdownCompiler';
import { navigate } from '../../lib/navigation';

interface BlogArticleContentProps {
  html: string;
  contextualCta?: ReactNode;
}

export function BlogArticleContent({ html, contextualCta }: BlogArticleContentProps) {
  const handleContentClick = (event: MouseEvent<HTMLDivElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[data-blog-link="internal"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('/')) return;
    event.preventDefault();
    navigate(href);
  };

  if (contextualCta && html.includes(BLOG_CONTEXTUAL_CTA_MARKER)) {
    const [before, ...rest] = html.split(BLOG_CONTEXTUAL_CTA_MARKER);
    const after = rest.join('');
    return (
      <div onClick={handleContentClick} className="space-y-8">
        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: before }} />
        {contextualCta}
        {after.trim() && <div className="blog-prose" dangerouslySetInnerHTML={{ __html: after }} />}
      </div>
    );
  }

  return (
    <div onClick={handleContentClick} className="space-y-8">
      <div className="blog-prose" dangerouslySetInnerHTML={{ __html: html }} />
      {contextualCta}
    </div>
  );
}
