import { HELP_ARTICLES, HELP_CENTER_UPDATED_ISO } from '../../features/help/data';
import { getPublicPatternEntries } from '../../features/quiz/utils/patternCatalog';
import {
  STUDY_BOOKS_CATALOG,
  STUDY_LIBRARY_UPDATED_ISO,
} from '../../features/study/data/studyCatalog';
import {
  BLOG_LATEST_MODIFIED_ISO,
  getPublishedBlogPosts,
} from '../../lib/blog/generated/blogIndex';
import { canonicalPath } from '../../lib/routePaths';
import {
  CANONICAL_ORIGIN,
  CHART_PATTERNS_PDF_UPDATED_ISO,
  LEGAL_LAST_UPDATED_ISO,
  buildCanonicalUrl,
} from '../../lib/seo/constants';
import { resolveRouteSeo } from '../../lib/seo/routeMetadata';

export interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeDynamicEntry(entry: SitemapEntry): SitemapEntry | null {
  try {
    const parsed = new URL(entry.loc, CANONICAL_ORIGIN);
    if (parsed.origin !== CANONICAL_ORIGIN) return null;
    if (parsed.search || parsed.hash) return null;
    const rawPathname = parsed.pathname.replace(/\/+$/, '') || '/';
    if (canonicalPath(rawPathname) !== rawPathname) return null;
    const loc = buildCanonicalUrl(rawPathname);
    const seo = resolveRouteSeo(rawPathname);
    if (seo.statusCode !== 200 || !seo.indexable || seo.canonicalUrl !== loc) return null;
    const lastmod =
      entry.lastmod && ISO_DATE_RE.test(entry.lastmod.trim()) ? entry.lastmod.trim() : undefined;
    return lastmod ? { loc, lastmod } : { loc };
  } catch {
    return null;
  }
}

export function getSitemapEntries(options?: {
  dynamicEntries?: ReadonlyArray<SitemapEntry>;
}): SitemapEntry[] {
  const staticAndEducational: SitemapEntry[] = [
    { loc: buildCanonicalUrl('/') },
    { loc: buildCanonicalUrl('/paper-trading-india') },
    { loc: buildCanonicalUrl('/stock-screener') },
    { loc: buildCanonicalUrl('/swing-trading-stock-screener') },
    { loc: buildCanonicalUrl('/intraday-stock-screener') },
    { loc: buildCanonicalUrl('/stock-technical-analysis') },
    { loc: buildCanonicalUrl('/guess-the-chart') },
    { loc: buildCanonicalUrl('/learn') },
    ...getPublicPatternEntries().map((pattern) => ({
      loc: buildCanonicalUrl(`/learn/${pattern.slug}`),
    })),
    {
      loc: buildCanonicalUrl('/chart-patterns-pdf'),
      lastmod: CHART_PATTERNS_PDF_UPDATED_ISO,
    },
    {
      loc: buildCanonicalUrl('/study'),
      lastmod: STUDY_LIBRARY_UPDATED_ISO,
    },
    ...STUDY_BOOKS_CATALOG.flatMap((book) => [
      {
        loc: buildCanonicalUrl(`/study/${book.slug}`),
        lastmod: book.updatedAt,
      },
      ...book.chapters.map((chapter) => ({
        loc: buildCanonicalUrl(`/study/${book.slug}/${chapter.slug}`),
        lastmod: book.updatedAt,
      })),
    ]),
    {
      loc: buildCanonicalUrl('/blog'),
      ...(BLOG_LATEST_MODIFIED_ISO ? { lastmod: BLOG_LATEST_MODIFIED_ISO } : {}),
    },
    ...getPublishedBlogPosts().map((post) => ({
      loc: buildCanonicalUrl(`/blog/${post.slug}`),
      lastmod: post.updatedAt || post.publishedAt,
    })),
    {
      loc: buildCanonicalUrl('/help'),
      lastmod: HELP_CENTER_UPDATED_ISO,
    },
    ...HELP_ARTICLES.map((article) => ({
      loc: buildCanonicalUrl(`/help/${article.slug}`),
      lastmod: article.updatedAt,
    })),
    {
      loc: buildCanonicalUrl('/tools/stock-profit-calculator'),
      lastmod: HELP_CENTER_UPDATED_ISO,
    },
    { loc: buildCanonicalUrl('/pricing') },
    { loc: buildCanonicalUrl('/contact'), lastmod: LEGAL_LAST_UPDATED_ISO },
    { loc: buildCanonicalUrl('/terms'), lastmod: LEGAL_LAST_UPDATED_ISO },
    { loc: buildCanonicalUrl('/privacy'), lastmod: LEGAL_LAST_UPDATED_ISO },
    { loc: buildCanonicalUrl('/refund-policy'), lastmod: LEGAL_LAST_UPDATED_ISO },
    { loc: buildCanonicalUrl('/disclaimer'), lastmod: LEGAL_LAST_UPDATED_ISO },
  ];

  const seen = new Set<string>();
  const result: SitemapEntry[] = [];

  for (const raw of [...staticAndEducational, ...(options?.dynamicEntries || [])]) {
    const normalized = normalizeDynamicEntry(raw);
    if (!normalized || seen.has(normalized.loc)) continue;
    seen.add(normalized.loc);
    result.push(normalized);
  }

  return result;
}

export function renderSitemapXml(entries: ReadonlyArray<SitemapEntry> = getSitemapEntries()): string {
  const urlNodes = entries
    .map((entry) => {
      const lines = [`  <url>`, `    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) {
        lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
      }
      lines.push(`  </url>`);
      return lines.join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

export function isPreviewHost(hostHeader?: string): boolean {
  if (!hostHeader) return false;
  const host = hostHeader.split(':')[0].trim().toLowerCase();
  return host.endsWith('.up.railway.app') || host.endsWith('.railway.app');
}

export function renderRobotsTxt(options?: { host?: string }): string {
  if (isPreviewHost(options?.host)) {
    return ['User-agent: *', 'Disallow: /', ''].join('\n');
  }

  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /paper-trading-india',
    'Allow: /stock-screener',
    'Allow: /swing-trading-stock-screener',
    'Allow: /intraday-stock-screener',
    'Allow: /stock-technical-analysis',
    'Allow: /guess-the-chart',
    'Allow: /learn',
    'Allow: /study',
    'Allow: /chart-patterns-pdf',
    'Allow: /help',
    'Allow: /tools/',
    'Allow: /blog',
    'Allow: /downloads/',
    'Allow: /images/',
    'Allow: /assets/',
    'Disallow: /api/',
    'Disallow: /admin',
    'Disallow: /profile',
    'Disallow: /trade',
    'Disallow: /markets',
    'Disallow: /paper-trading$',
    'Disallow: /stocks/',
    'Disallow: /screener',
    'Disallow: /quiz',
    'Disallow: /*?symbol=',
    'Disallow: /*?q=',
    'Disallow: /*?search=',
    '',
    `Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
}
