import assert from 'node:assert/strict';
import fs from 'node:fs';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Socket } from 'node:net';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Express } from 'express';
import { BlogArticleContent } from '../components/blog/BlogArticleContent';
import { BlogFeaturedCard } from '../components/blog/BlogFeaturedCard';
import { BlogReadingProgress } from '../components/blog/BlogReadingProgress';
import { HomepageBlogSection } from '../components/blog/HomepageBlogSection';
import { LandingFooter } from '../components/landing/LandingFooter';
import {
  __resetAnalyticsRuntimeForTests,
  __setAnalyticsConfigForTests,
} from '../lib/analytics/ga4';
import {
  __resetConsentStateForTests,
  setAnalyticsConsent,
} from '../lib/analytics/consent';
import {
  sanitizePagePath,
  trackBlogArticleView,
  trackBlogCategoryFilter,
  trackBlogCtaClick,
  trackBlogListView,
  trackBlogReadProgress,
  trackBlogSearch,
  trackBlogShare,
} from '../lib/analytics';
import {
  getAllServerBlogArticles,
  getServerBlogArticle,
} from '../lib/blog/generated/articleServerMap';
import {
  getFeaturedBlogPost,
  getPublishedBlogPosts,
  getRecentBlogPosts,
  getRelatedBlogPosts,
} from '../lib/blog/generated/blogIndex';
import {
  BLOG_CONTEXTUAL_CTA_MARKER,
  WORDS_PER_MINUTE,
  compileBlogMarkdownFile,
  sanitizeBlogHtml,
} from '../lib/blog/markdownCompiler';
import { BLOG_DISCLAIMER_TEXT } from '../lib/blog/types';
import { resolveRouteSeo } from '../lib/seo/routeMetadata';
import BlogListPage from '../pages/blog/BlogListPage';
import { BlogNotFoundPage } from '../pages/blog/BlogNotFoundPage';
import { createExpressApp } from '../server/app';
import { createProductionPageMiddleware } from '../server/seo/seoRoutes';
import { DurableStore } from '../server/storage/durableStore';

const EXPECTED_SLUGS = [
  'indian-stock-market-holidays-2027',
  'best-paper-trading-platforms-in-india',
  'best-free-stock-screeners-in-india',
  'chart-patterns-cheat-sheet-guide',
  'complete-guide-to-paper-trading-in-india',
  'practise-stock-trading-without-real-money',
  'paper-trading-vs-real-trading',
  'ai-stock-screener-for-swing-trading',
  'intraday-stock-screener-guide',
  'how-to-read-candlestick-charts',
] as const;

function invokeExpress(
  app: Express,
  urlPath: string,
  headers: Record<string, string> = {}
): Promise<{ status: number; headers: Record<string, string>; body: string }> {
  return new Promise((resolve, reject) => {
    const socket = new Socket();
    const chunks: Buffer[] = [];
    const req = new IncomingMessage(socket);
    req.url = urlPath;
    req.method = 'GET';
    req.headers = Object.fromEntries(
      Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])
    );

    const res = new ServerResponse(req);
    res.assignSocket(socket);
    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);

    res.write = ((chunk: unknown) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      return true;
    }) as typeof origWrite;

    res.end = ((chunk?: unknown) => {
      if (chunk && typeof chunk !== 'function') {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      }
      const rawHeaders = res.getHeaders();
      const outHeaders: Record<string, string> = {};
      for (const [k, v] of Object.entries(rawHeaders)) {
        if (v !== undefined) outHeaders[k.toLowerCase()] = Array.isArray(v) ? v.join(', ') : String(v);
      }
      res.emit('finish');
      resolve({ status: res.statusCode, headers: outHeaders, body: Buffer.concat(chunks).toString('utf8') });
      return res;
    }) as typeof origEnd;

    const handler = app as unknown as (
      request: IncomingMessage,
      response: ServerResponse,
      next: (err?: unknown) => void
    ) => void;
    handler(req, res, (err?: unknown) => {
      if (err) reject(err);
    });
  });
}

test('Markdown blog compiler validates frontmatter, sanitizes XSS, extracts TOC, and computes reading time', () => {
  const sample = `---
title: "Sample Educational Guide"
slug: "sample-educational-guide"
description: "Short intro description for test article."
excerpt: "Short excerpt for test card."
category: "Paper Trading"
tags:
  - "paper trading"
author: "Tradedia Editorial Team"
publishedAt: "2026-11-29"
coverImage: "/images/blog/practise-stock-trading-without-real-money.webp"
coverImageAlt: "Test cover alt"
ogImage: "/images/blog/practise-stock-trading-without-real-money-og.jpg"
seoTitle: "Sample Educational Guide for Indian Traders | Tradedia"
seoDescription: "A concise 140 character meta description explaining how this educational guide helps Indian stock market beginners understand virtual trading."
primaryKeyword: "sample keyword"
secondaryKeywords:
  - "secondary one"
featured: false
published: false
primaryCta:
  label: "Start Paper Trading"
  href: "/paper-trading-india"
  ctaType: "test_cta"
---

Intro paragraph with [safe link](/paper-trading-india) and [bad](javascript:alert(1)).

## First Section

<script>alert("xss")</script>

### Sub Section

| Col A | Col B |
| --- | --- |
| Value 1 | Value 2 |
`;

  const compiled = compileBlogMarkdownFile(sample, 'sample.md');
  assert.equal(compiled.slug, 'sample-educational-guide');
  assert.equal(compiled.published, false);
  assert.equal(compiled.toc.length, 2);
  assert.equal(compiled.toc[0].id, 'first-section');
  assert.equal(compiled.toc[1].level, 3);
  assert.ok(compiled.html.includes('<table>'));
  assert.ok(!compiled.html.includes('<script>'));
  assert.ok(!compiled.html.includes('javascript:'));
  assert.equal(WORDS_PER_MINUTE, 220);
  assert.equal(compiled.readingTime, Math.max(1, Math.ceil(compiled.wordCount / 220)));

  const withCtaMarker = compileBlogMarkdownFile(
    `${sample}\n<!-- contextual-cta -->\n\nClosing note.`,
    'sample-cta.md'
  );
  assert.ok(withCtaMarker.html.includes(BLOG_CONTEXTUAL_CTA_MARKER));

  const cleaned = sanitizeBlogHtml('<p onclick="evil()">Safe</p><iframe src="https://evil.test"></iframe>');
  assert.ok(!cleaned.includes('onclick'));
  assert.ok(!cleaned.includes('<iframe'));
  assert.ok(cleaned.includes('<p>Safe</p>'));

  // Brand capitalization check rejects TradeDia
  assert.throws(() => compileBlogMarkdownFile(sample.replace('Tradedia', 'TradeDia'), 'bad-brand.md'));
});

test('all ten published blog articles have valid metadata, unique SEO tags, verified assets, and complete content', () => {
  const posts = getPublishedBlogPosts();
  assert.equal(posts.length, EXPECTED_SLUGS.length);
  assert.deepEqual(
    new Set(posts.map((p) => p.slug)),
    new Set(EXPECTED_SLUGS)
  );

  const featured = getFeaturedBlogPost();
  assert.equal(featured?.slug, 'best-paper-trading-platforms-in-india');
  assert.equal(getRecentBlogPosts(3).length, 3);

  const seoTitles = new Set<string>();
  const seoDescriptions = new Set<string>();

  for (const slug of EXPECTED_SLUGS) {
    const full = getServerBlogArticle(slug);
    assert.ok(full, `Missing compiled article for ${slug}`);
    assert.equal(full.published, true);
    assert.ok(full.wordCount >= 1200, `Expected comprehensive article length for ${slug}, got ${full.wordCount}`);
    assert.ok(full.toc.length >= 5, `Expected TOC entries for ${slug}`);
    assert.equal(full.faqs.length, 5, `Expected 5 FAQs for ${slug}`);
    assert.ok(full.keyTakeaways.length >= 3, `Expected key takeaways for ${slug}`);
    assert.ok(full.references.length >= 2, `Expected official references for ${slug}`);
    assert.ok(full.seoTitle.length >= 48 && full.seoTitle.length <= 62, `SEO title length on ${slug}: ${full.seoTitle.length}`);
    assert.ok(full.seoDescription.length >= 135 && full.seoDescription.length <= 162, `SEO description length on ${slug}: ${full.seoDescription.length}`);
    assert.ok(!full.html.includes('TradeDia'), `Incorrect brand casing in ${slug}`);
    assert.ok(!/SEBI[- ]approved/i.test(full.html), `Must not claim SEBI approval in ${slug}`);

    const coverDiskPath = path.resolve(process.cwd(), 'public', full.coverImage.replace(/^\//, ''));
    const ogDiskPath = path.resolve(process.cwd(), 'public', full.ogImage.replace(/^\//, ''));
    assert.ok(fs.existsSync(coverDiskPath), `Missing cover image on disk: ${coverDiskPath}`);
    assert.ok(fs.existsSync(ogDiskPath), `Missing OG image on disk: ${ogDiskPath}`);

    seoTitles.add(full.seoTitle);
    seoDescriptions.add(full.seoDescription);
    assert.ok(getRelatedBlogPosts(slug, 3).length === 3);
  }

  assert.equal(seoTitles.size, EXPECTED_SLUGS.length);
  assert.equal(seoDescriptions.size, EXPECTED_SLUGS.length);
  assert.equal(getAllServerBlogArticles().length, EXPECTED_SLUGS.length);

  // Verify embedded SVG illustrations exist on disk for candlestick, chart patterns cheat sheet, and paper trading guides
  const candleArticle = getServerBlogArticle('how-to-read-candlestick-charts');
  assert.ok(candleArticle);
  for (const svgName of [
    'candlestick-anatomy.svg',
    'single-candle-patterns.svg',
    'multi-candle-patterns.svg',
    'support-resistance-context.svg',
  ]) {
    assert.ok(candleArticle.html.includes(svgName), `Expected ${svgName} in candlestick guide`);
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), 'public/images/blog/illustrations', svgName)),
      `Missing SVG on disk: ${svgName}`
    );
  }

  const cheatSheetArticle = getServerBlogArticle('chart-patterns-cheat-sheet-guide');
  assert.ok(cheatSheetArticle);
  for (const svgName of ['reversal-chart-patterns.svg', 'continuation-breakout-patterns.svg']) {
    assert.ok(cheatSheetArticle.html.includes(svgName), `Expected ${svgName} in cheat sheet guide`);
    assert.ok(
      fs.existsSync(path.resolve(process.cwd(), 'public/images/blog/illustrations', svgName)),
      `Missing SVG on disk: ${svgName}`
    );
  }

  const paperGuideArticle = getServerBlogArticle('complete-guide-to-paper-trading-in-india');
  assert.ok(paperGuideArticle);
  assert.ok(paperGuideArticle.html.includes('paper-trading-learning-loop.svg'));
  assert.ok(
    fs.existsSync(
      path.resolve(process.cwd(), 'public/images/blog/illustrations/paper-trading-learning-loop.svg')
    )
  );
});

test('Express serves full SEO HTML for /blog and all ten articles, omits meta keywords, and returns 404 for invalid slugs', async () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const app = createExpressApp(new DurableStore({ inMemoryOnly: true }));
  app.use(
    createProductionPageMiddleware(process.cwd(), {
      templateHtml: indexHtml,
      env: { NODE_ENV: 'production' },
    })
  );

  const listRes = await invokeExpress(app, '/blog', { Host: 'www.tradedia.in' });
  assert.equal(listRes.status, 200);
  assert.ok(listRes.body.includes('<link rel="canonical" href="https://www.tradedia.in/blog" />'));
  assert.ok(listRes.body.includes('<h1>Learn, Practise and Understand the Stock Market</h1>'));
  assert.ok(listRes.body.includes('"Blog"'));
  assert.ok(listRes.body.includes('"CollectionPage"'));
  assert.ok(!listRes.body.includes('<meta name="keywords"'));
  for (const slug of EXPECTED_SLUGS) {
    assert.ok(listRes.body.includes(`/blog/${slug}`), `Blog list HTML must link to /blog/${slug}`);
  }

  for (const slug of EXPECTED_SLUGS) {
    const res = await invokeExpress(app, `/blog/${slug}`, { Host: 'www.tradedia.in' });
    const seo = resolveRouteSeo(`/blog/${slug}`);
    assert.equal(res.status, 200);
    assert.equal(res.headers['x-robots-tag'], undefined);
    assert.ok(res.body.includes(`<link rel="canonical" href="https://www.tradedia.in/blog/${slug}" />`));
    assert.ok(res.body.includes('"@type":"BlogPosting"'));
    assert.ok(res.body.includes('"@type":"BreadcrumbList"'));
    assert.ok(!res.body.includes('"@type":"FAQPage"'), 'Financial blog articles must not emit FAQPage rich result schema');
    assert.ok(!res.body.includes('<meta name="keywords"'), 'Blog articles must omit outdated meta keywords tag');
    assert.ok(res.body.includes('<meta property="article:published_time"'));
    assert.ok(res.body.includes(BLOG_DISCLAIMER_TEXT));
    assert.ok(res.body.includes(seo.ogImage));
  }

  const invalidRes = await invokeExpress(app, '/blog/non-existent-article-slug', { Host: 'www.tradedia.in' });
  assert.equal(invalidRes.status, 404);
  assert.equal(invalidRes.headers['x-robots-tag'], 'noindex, nofollow');
  assert.ok(!invalidRes.body.includes('rel="canonical"'));

  const trailingSlashRes = await invokeExpress(app, '/blog/', { Host: 'www.tradedia.in' });
  assert.equal(trailingSlashRes.status, 301);
  assert.equal(trailingSlashRes.headers.location, '/blog');
});

test('Homepage blog preview, BlogListPage, BlogNotFoundPage, and Footer render cleanly without auth', () => {
  const homeBlogHtml = renderToStaticMarkup(React.createElement(HomepageBlogSection));
  assert.ok(homeBlogHtml.includes('Learn the Stock Market with Tradedia'));
  assert.ok(homeBlogHtml.includes('View All Articles'));
  assert.ok(homeBlogHtml.includes('href="/blog"'));

  const blogListHtml = renderToStaticMarkup(React.createElement(BlogListPage));
  assert.ok(blogListHtml.includes('Learn, Practise and Understand'));
  assert.ok(blogListHtml.includes('Featured Guide'));
  assert.ok(blogListHtml.includes('Ready to Put Your Stock Market Knowledge into Practice?'));
  assert.ok(blogListHtml.includes('Start Paper Trading for Free'));
  assert.ok(blogListHtml.includes('Explore Stock Screener'));

  // Featured cover image must preserve original 1200x630 aspect ratio without cropping
  const featuredPost = getFeaturedBlogPost()!;
  const featuredHtml = renderToStaticMarkup(React.createElement(BlogFeaturedCard, { post: featuredPost }));
  assert.ok(featuredHtml.includes('aspect-[1200/630]'));
  assert.ok(featuredHtml.includes('object-contain'));
  assert.ok(!featuredHtml.includes('object-cover'));
  assert.ok(!featuredHtml.includes('lg:aspect-auto'));

  // Lightweight reading progress indicator renders accessible progressbar
  const progressHtml = renderToStaticMarkup(
    React.createElement(BlogReadingProgress, { targetRef: { current: null } })
  );
  assert.ok(progressHtml.includes('role="progressbar"'));
  assert.ok(progressHtml.includes('Article reading progress'));

  // Mid-article contextual CTA splits cleanly around marker
  const articleHtml = renderToStaticMarkup(
    React.createElement(BlogArticleContent, {
      html: `<p>Before</p>${BLOG_CONTEXTUAL_CTA_MARKER}<p>After</p>`,
      contextualCta: React.createElement('aside', null, 'Mid-Article CTA'),
    })
  );
  assert.ok(articleHtml.indexOf('Before') < articleHtml.indexOf('Mid-Article CTA'));
  assert.ok(articleHtml.indexOf('Mid-Article CTA') < articleHtml.indexOf('After'));

  const notFoundHtml = renderToStaticMarkup(React.createElement(BlogNotFoundPage));
  assert.ok(notFoundHtml.includes('Article Not Found'));
  assert.ok(notFoundHtml.includes('href="/blog"'));

  const footerHtml = renderToStaticMarkup(React.createElement(LandingFooter));
  assert.ok(footerHtml.includes('href="/stock-screener"'));
  assert.ok(footerHtml.includes('>Stock Screener</a>'));
  assert.ok(footerHtml.includes('Paper Trading Guide'));
  assert.ok(footerHtml.includes('Swing Trading Screener Guide'));
  assert.ok(footerHtml.includes('Intraday Stock Screener Guide'));
  assert.ok(footerHtml.includes('Candlestick Chart Guide'));
});

test('Blog GA4 analytics events respect consent, sanitize paths, and strip sensitive search terms', () => {
  assert.equal(sanitizePagePath('/blog'), '/blog');
  assert.equal(
    sanitizePagePath('/blog/practise-stock-trading-without-real-money'),
    '/blog/practise-stock-trading-without-real-money'
  );
  assert.equal(sanitizePagePath('/blog/unknown-slug'), '/not-found');

  const origWindow = (globalThis as { window?: unknown }).window;
  const origDoc = (globalThis as { document?: unknown }).document;
  const storage = new Map<string, string>();
  const mockWindow: Record<string, unknown> = {
    localStorage: {
      getItem: (k: string) => storage.get(k) ?? null,
      setItem: (k: string, v: string) => { storage.set(k, v); },
      removeItem: (k: string) => { storage.delete(k); },
    },
    location: { origin: 'https://www.tradedia.in', pathname: '/blog', search: '' },
    dataLayer: undefined,
    gtag: undefined,
  };
  (globalThis as { document?: unknown }).document = {
    head: { appendChild: (el: unknown) => el },
    querySelector: () => null,
    createElement: () => ({
      async: false,
      src: '',
      onerror: null,
      setAttribute: () => {},
    }),
  };
  (globalThis as { window?: unknown }).window = mockWindow;

  try {
    __resetAnalyticsRuntimeForTests();
    __resetConsentStateForTests();
    __setAnalyticsConfigForTests({ measurementId: 'G-TESTBLOG12', isProduction: true, enabled: true });

    const getEvents = () => {
      const layer = Array.isArray(mockWindow.dataLayer) ? mockWindow.dataLayer : [];
      return layer
        .map((entry) => Array.from(entry as ArrayLike<unknown>))
        .filter((call) => call[0] === 'event')
        .map((call) => [String(call[1]), (call[2] || {}) as Record<string, unknown>] as const);
    };

    // Must not fire before consent
    assert.equal(trackBlogListView({ sourcePage: '/blog' }), false);
    assert.equal(getEvents().length, 0);

    setAnalyticsConsent('granted');
    assert.equal(trackBlogListView({ sourcePage: '/blog' }), true);
    assert.equal(
      trackBlogArticleView({
        articleSlug: 'how-to-read-candlestick-charts',
        articleTitle: 'How to Read Candlestick Charts for Beginners',
        category: 'Chart Patterns',
        sourcePage: '/blog/how-to-read-candlestick-charts',
      }),
      true
    );
    assert.equal(
      trackBlogSearch({ sourcePage: '/blog', query: 'user@example.com', resultCount: 0 }),
      true
    );
    assert.equal(trackBlogCategoryFilter({ category: 'Paper Trading', sourcePage: '/blog' }), true);
    assert.equal(
      trackBlogCtaClick({
        articleSlug: 'practise-stock-trading-without-real-money',
        category: 'Paper Trading',
        ctaType: 'paper_trading_primary',
        destinationPath: '/paper-trading-india',
        sourcePage: '/blog/practise-stock-trading-without-real-money',
      }),
      true
    );
    assert.equal(
      trackBlogShare({
        articleSlug: 'paper-trading-vs-real-trading',
        articleTitle: 'Paper Trading vs Real Trading',
        category: 'Paper Trading',
        shareMethod: 'copy_link',
        sourcePage: '/blog/paper-trading-vs-real-trading',
      }),
      true
    );
    assert.equal(
      trackBlogReadProgress({
        articleSlug: 'intraday-stock-screener-guide',
        articleTitle: 'How to Use an Intraday Stock Screener in India',
        category: 'AI Stock Screener',
        scrollPercentage: 50,
        sourcePage: '/blog/intraday-stock-screener-guide',
      }),
      true
    );

    const events = getEvents();
    const names = events.map(([n]) => n);
    assert.deepEqual(names, [
      'blog_list_view',
      'blog_article_view',
      'blog_search',
      'blog_category_filter',
      'blog_cta_click',
      'blog_share',
      'blog_read_progress',
    ]);
    // Verify email search string was stripped
    const searchEvent = events.find(([n]) => n === 'blog_search');
    assert.equal(searchEvent?.[1].search_term, undefined);
    assert.ok(!names.includes('conversion'));
    assert.ok(!names.includes('sign_up'));
  } finally {
    __resetAnalyticsRuntimeForTests();
    __resetConsentStateForTests();
    (globalThis as { window?: unknown }).window = origWindow;
    (globalThis as { document?: unknown }).document = origDoc;
  }
});

test('Docker build context retains blog build scripts required by npm run build', () => {
  const webRoot = path.resolve(process.cwd());
  const dockerignore = fs.readFileSync(path.join(webRoot, '.dockerignore'), 'utf-8');
  const ignoreEntries = dockerignore
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));

  assert.ok(!ignoreEntries.includes('scripts'), '.dockerignore must not exclude scripts/ directory');
  assert.ok(!ignoreEntries.includes('scripts/'), '.dockerignore must not exclude scripts/ directory');
  assert.ok(!ignoreEntries.includes('scripts/generateBlogArtifacts.ts'));
  assert.ok(!ignoreEntries.includes('scripts/prerenderBlog.ts'));
  assert.ok(fs.existsSync(path.join(webRoot, 'scripts', 'generateBlogArtifacts.ts')));
  assert.ok(fs.existsSync(path.join(webRoot, 'scripts', 'prerenderBlog.ts')));
});
