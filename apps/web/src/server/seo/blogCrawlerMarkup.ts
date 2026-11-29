import { formatBlogDate } from '../../lib/blog/blogRoutes';
import { getServerBlogArticle } from '../../lib/blog/generated/articleServerMap';
import {
  getFeaturedBlogPost,
  getPublishedBlogPosts,
  getRelatedBlogPosts,
} from '../../lib/blog/generated/blogIndex';
import { BLOG_CONTEXTUAL_CTA_MARKER } from '../../lib/blog/markdownCompiler';
import { BLOG_DISCLAIMER_TEXT } from '../../lib/blog/types';

type EscFn = (value: string) => string;

export function renderBlogListBody(escapeHtml: EscFn): string {
  const posts = getPublishedBlogPosts();
  const featured = getFeaturedBlogPost();

  const featuredHtml = featured
    ? [
        '<section aria-label="Featured article">',
        `<p>Featured · ${escapeHtml(featured.category)} · ${escapeHtml(featured.readingTimeLabel)} · ${escapeHtml(formatBlogDate(featured.publishedAt))}</p>`,
        `<h2><a href="/blog/${escapeHtml(featured.slug)}">${escapeHtml(featured.title)}</a></h2>`,
        `<p>${escapeHtml(featured.description)}</p>`,
        `<p><a href="/blog/${escapeHtml(featured.slug)}">Read Article</a></p>`,
        '</section>',
      ].join('')
    : '';

  const listItems = posts
    .map(
      (post) =>
        `<li><article><p>${escapeHtml(post.category)} · ${escapeHtml(formatBlogDate(post.publishedAt))} · ${escapeHtml(post.readingTimeLabel)}</p><h3><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a></h3><p>${escapeHtml(post.excerpt)}</p><p><a href="/blog/${escapeHtml(post.slug)}">Read Article</a></p></article></li>`
    )
    .join('');

  return [
    '<main>',
    '<h1>Learn, Practise and Understand the Stock Market</h1>',
    '<p>Explore practical guides on paper trading, AI stock screening, technical analysis and chart patterns. Build your stock market knowledge, one article at a time.</p>',
    featuredHtml,
    `<section><h2>All Published Guides</h2><ul>${listItems}</ul></section>`,
    '<section><h2>Ready to Put Your Stock Market Knowledge into Practice?</h2><p>Start paper trading with virtual money and explore Tradedia&#39;s AI-powered stock screener.</p><p><a href="/paper-trading-india">Start Paper Trading for Free</a> · <a href="/ai-stock-screener">Explore AI Stock Screener</a></p></section>',
    '</main>',
  ].join('');
}

export function renderBlogArticleBody(slug: string, escapeHtml: EscFn): string {
  const article = getServerBlogArticle(slug);
  if (!article) return '';

  const related = getRelatedBlogPosts(article.slug, 3);
  const tocHtml = article.toc.length
    ? `<nav aria-label="Table of contents"><h2>Table of Contents</h2><ul>${article.toc
        .map((item) => `<li><a href="#${escapeHtml(item.id)}">${escapeHtml(item.text)}</a></li>`)
        .join('')}</ul></nav>`
    : '';

  const takeawaysHtml = article.keyTakeaways.length
    ? `<section><h2>Key Takeaways</h2><ul>${article.keyTakeaways
        .map((t) => `<li>${escapeHtml(t)}</li>`)
        .join('')}</ul></section>`
    : '';

  const faqsHtml = article.faqs.length
    ? `<section><h2>Frequently Asked Questions</h2>${article.faqs
        .map((f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`)
        .join('')}</section>`
    : '';

  const refsHtml = article.references.length
    ? `<section><h2>References &amp; Official Sources</h2><ul>${article.references
        .map(
          (r) =>
            `<li><a href="${escapeHtml(r.url)}" rel="noopener noreferrer">${escapeHtml(r.label)}</a>${r.note ? ` — ${escapeHtml(r.note)}` : ''}</li>`
        )
        .join('')}</ul></section>`
    : '';

  const relatedHtml = related.length
    ? `<aside><h2>Related Articles</h2><ul>${related
        .map(
          (r) =>
            `<li><a href="/blog/${escapeHtml(r.slug)}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.excerpt)}</li>`
        )
        .join('')}</ul></aside>`
    : '';

  const ctaLinks = [
    `<a href="${escapeHtml(article.primaryCta.href)}">${escapeHtml(article.primaryCta.label)}</a>`,
    article.secondaryCta
      ? `<a href="${escapeHtml(article.secondaryCta.href)}">${escapeHtml(article.secondaryCta.label)}</a>`
      : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const inlineCtaHtml = article.inlineCta
    ? `<aside><p><a href="${escapeHtml(article.inlineCta.href)}">${escapeHtml(article.inlineCta.label)}</a></p></aside>`
    : '';
  const bodyHtml = article.html.includes(BLOG_CONTEXTUAL_CTA_MARKER)
    ? article.html.replace(BLOG_CONTEXTUAL_CTA_MARKER, inlineCtaHtml)
    : `${article.html}${inlineCtaHtml}`;

  return [
    '<main>',
    '<article>',
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / <span>${escapeHtml(article.title)}</span></nav>`,
    `<p>${escapeHtml(article.category)} · By ${escapeHtml(article.author)} · Published ${escapeHtml(formatBlogDate(article.publishedAt))}${article.updatedAt && article.updatedAt !== article.publishedAt ? ` · Updated ${escapeHtml(formatBlogDate(article.updatedAt))}` : ''} · ${escapeHtml(article.readingTimeLabel)}</p>`,
    `<h1>${escapeHtml(article.title)}</h1>`,
    `<p>${escapeHtml(article.description)}</p>`,
    `<figure><img src="${escapeHtml(article.coverImage)}" alt="${escapeHtml(article.coverImageAlt)}" width="${article.coverImageWidth}" height="${article.coverImageHeight}" /></figure>`,
    tocHtml,
    takeawaysHtml,
    `<div class="blog-prose">${bodyHtml}</div>`,
    faqsHtml,
    `<section><h2>Continue Learning with Tradedia</h2><p>${ctaLinks}</p></section>`,
    `<aside aria-label="Financial education disclaimer"><p>${escapeHtml(BLOG_DISCLAIMER_TEXT)}</p></aside>`,
    refsHtml,
    '<p><a href="/blog">Back to Tradedia Blog</a></p>',
    '</article>',
    relatedHtml,
    '</main>',
  ].join('');
}
