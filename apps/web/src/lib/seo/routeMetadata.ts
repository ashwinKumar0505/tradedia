import { getFeatureLandingContent } from '../../features/feature-landing/data/featureContentMap';
import type { FeatureLandingRoute } from '../../features/feature-landing/types';
import { getHelpArticleBySlug } from '../../features/help/data';
import type { HelpArticle } from '../../features/help/types';
import { resolvePatternBySlug, type PatternCatalogEntry } from '../../features/quiz/utils/patternCatalog';
import {
  CHART_PATTERNS_PDF_CONTENT,
  CHART_PATTERNS_PDF_FILE,
  CHART_PATTERNS_PDF_OG_IMAGE,
  CHART_PATTERNS_PDF_ROUTE,
} from '../../features/resources/data/chartPatternsPdfContent';
import {
  getStudyBookSummary,
  getStudyChapterMeta,
  isStudyChapterPublicFree,
  STUDY_BOOKS_CATALOG,
} from '../../features/study/data/studyCatalog';
import { STUDY_HUB_FAQS } from '../../features/study/data/studyFaqs';
import type { StudyBookSummary, StudyChapterMeta } from '../../features/study/types';
import { getBlogSlugFromPath } from '../blog/blogRoutes';
import {
  getBlogPostSummaryBySlug,
  getPublishedBlogPosts,
} from '../blog/generated/blogIndex';
import type { BlogPostSummary } from '../blog/types';
import {
  canonicalPath,
  getHelpSlugFromPath,
  getLearnPatternSlugFromPath,
  getStudyRouteParams,
} from '../routePaths';
import {
  BRAND_NAME,
  CANONICAL_ORIGIN,
  CHART_PATTERNS_PDF_UPDATED_ISO,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_TYPE,
  DEFAULT_OG_IMAGE_URL,
  buildCanonicalUrl,
} from './constants';
import {
  AUTH_GATED_META,
  CORE_KEYWORDS,
  FEATURE_LANDING_META,
  LEGAL_META,
  PUBLIC_PAGE_COPY,
  type LegalRouteKey,
} from './staticRouteMeta';
import {
  buildBlogCollectionSchema,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildChartPatternsPdfSchema,
  buildFaqPageSchema,
  buildHelpArticleSchema,
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildPatternLearningResourceSchema,
  buildStudyBookSchema,
  buildStudyChapterSchema,
  buildStudyHubSchema,
  buildToolWebApplicationSchema,
  buildWebApplicationSchema,
  buildWebSiteSchema,
  type JsonLdGraph,
} from './structuredData';

export type { LegalRouteKey };

export type RouteSeoKind =
  | 'home' | 'feature-landing' | 'learn-hub' | 'learn-pattern' | 'educational-resource'
  | 'study-hub' | 'study-book' | 'study-chapter'
  | 'help-hub' | 'help-article' | 'tool'
  | 'blog-index' | 'blog-article'
  | 'pricing' | 'legal' | 'auth-gated' | 'not-found';

export interface RouteSeoMetadata {
  statusCode: 200 | 404;
  kind: RouteSeoKind;
  canonicalPath: string;
  canonicalUrl: string | null;
  title: string;
  description: string;
  keywords?: string;
  robots: 'index, follow' | 'noindex, follow' | 'noindex, nofollow';
  indexable: boolean;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageAlt: string;
  ogImageType?: 'image/png' | 'image/jpeg' | 'image/webp';
  articleAuthor?: string;
  articlePublishedAt?: string;
  articleModifiedAt?: string;
  articleSection?: string;
  structuredData: JsonLdGraph | null;
  patternEntry?: PatternCatalogEntry;
  blogPost?: BlogPostSummary;
  legalKind?: LegalRouteKey;
  featureRoute?: FeatureLandingRoute;
  helpArticle?: HelpArticle;
  studyBook?: StudyBookSummary;
  studyChapter?: StudyChapterMeta;
}

function truncateSentence(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const boundary = sliced.lastIndexOf(' ');
  return `${(boundary > 90 ? sliced.slice(0, boundary) : sliced).replace(/[,;:\-]+$/, '')}…`;
}

function makeSeo(
  overrides: Partial<RouteSeoMetadata> &
    Pick<RouteSeoMetadata, 'kind' | 'canonicalPath' | 'title' | 'description'>
): RouteSeoMetadata {
  const statusCode = overrides.statusCode ?? 200;
  const robots = overrides.robots ?? 'index, follow';
  return {
    statusCode,
    canonicalUrl: statusCode === 404 ? null : buildCanonicalUrl(overrides.canonicalPath),
    keywords: CORE_KEYWORDS,
    robots,
    indexable: robots.startsWith('index'),
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE_URL,
    ogImageAlt: DEFAULT_OG_IMAGE_ALT,
    ogImageType: DEFAULT_OG_IMAGE_TYPE,
    structuredData: null,
    ...overrides,
  };
}

function inferImageMime(imagePath: string): 'image/png' | 'image/jpeg' | 'image/webp' {
  if (imagePath.endsWith('.jpg') || imagePath.endsWith('.jpeg')) return 'image/jpeg';
  if (imagePath.endsWith('.webp')) return 'image/webp';
  return 'image/png';
}

function buildBlogArticleSeo(post: BlogPostSummary): RouteSeoMetadata {
  const path = `/blog/${post.slug}`;
  return makeSeo({
    kind: 'blog-article',
    canonicalPath: path,
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: undefined,
    robots: 'index, follow',
    ogType: 'article',
    ogImage: `${CANONICAL_ORIGIN}${post.ogImage}`,
    ogImageAlt: post.coverImageAlt,
    ogImageType: inferImageMime(post.ogImage),
    articleAuthor: post.author,
    articlePublishedAt: post.publishedAt,
    articleModifiedAt: post.updatedAt || post.publishedAt,
    articleSection: post.category,
    structuredData: buildJsonLdGraph([
      buildOrganizationSchema(),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path },
      ]),
      buildBlogPostingSchema(post),
    ]),
    blogPost: post,
  });
}

function buildPatternSeo(entry: PatternCatalogEntry): RouteSeoMetadata {
  const { template, slug, shortTitle, isPublicFree } = entry;
  const path = `/learn/${slug}`;
  const groupLabel = template.cheatSheetGroup === 'Special' ? 'Price Action' : template.cheatSheetGroup;
  const bias = template.expectedDirection === 'BUY' ? 'bullish' : 'bearish';
  const description = isPublicFree
    ? truncateSentence(`Learn the ${shortTitle} ${bias} chart pattern on ${BRAND_NAME}. ${template.explanation}`)
    : truncateSentence(`${shortTitle} is a ${template.difficulty.toLowerCase()} ${bias} ${groupLabel.toLowerCase()} chart pattern in the ${BRAND_NAME} interactive library.`);
  return makeSeo({
    kind: 'learn-pattern',
    canonicalPath: path,
    title: `${shortTitle} Chart Pattern – ${groupLabel} Guide | ${BRAND_NAME}`,
    description,
    keywords: `${shortTitle} chart pattern, ${shortTitle.toLowerCase()} trading rules, learn chart patterns, ${groupLabel.toLowerCase()} candlestick pattern, ${BRAND_NAME}`,
    robots: isPublicFree ? 'index, follow' : 'noindex, follow',
    ogType: 'article',
    ogImageAlt: `${shortTitle} chart pattern lesson on ${BRAND_NAME}`,
    structuredData: isPublicFree
      ? buildJsonLdGraph([
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Learn Chart Patterns', path: '/learn' },
            { name: shortTitle, path },
          ]),
          buildPatternLearningResourceSchema(entry),
        ])
      : null,
    patternEntry: entry,
  });
}

export function resolveRouteSeo(rawPathname: string): RouteSeoMetadata {
  const path = canonicalPath(rawPathname || '/');
  const homeCrumb = { name: 'Home', path: '/' };

  if (path === '/') {
    return makeSeo({
      kind: 'home',
      canonicalPath: '/',
      ...PUBLIC_PAGE_COPY.home,
      structuredData: buildJsonLdGraph([buildOrganizationSchema(), buildWebSiteSchema(), buildWebApplicationSchema()]),
    });
  }

  const featureContent = getFeatureLandingContent(path);
  if (featureContent) {
    const meta = FEATURE_LANDING_META[featureContent.route];
    const isScreenerChild =
      featureContent.route === '/swing-trading-stock-screener' ||
      featureContent.route === '/intraday-stock-screener' ||
      featureContent.route === '/stock-technical-analysis';
    const breadcrumbs = isScreenerChild
      ? [
          homeCrumb,
          { name: 'Stock Screener', path: '/stock-screener' },
          { name: meta.label, path: featureContent.route },
        ]
      : [homeCrumb, { name: meta.label, path: featureContent.route }];
    return makeSeo({
      kind: 'feature-landing',
      canonicalPath: featureContent.route,
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      ogImageAlt: meta.ogImageAlt,
      structuredData: buildJsonLdGraph([
        buildOrganizationSchema(),
        buildWebApplicationSchema(),
        buildBreadcrumbSchema(breadcrumbs),
        buildFaqPageSchema(featureContent.faqs),
      ]),
      featureRoute: featureContent.route,
    });
  }

  if (path === '/learn') {
    return makeSeo({
      kind: 'learn-hub',
      canonicalPath: '/learn',
      ...PUBLIC_PAGE_COPY.learnHub,
      structuredData: buildJsonLdGraph([buildOrganizationSchema(), buildBreadcrumbSchema([homeCrumb, { name: 'Learn Chart Patterns', path: '/learn' }])]),
    });
  }

  if (path.startsWith('/learn/')) {
    const matched = resolvePatternBySlug(getLearnPatternSlugFromPath(path));
    if (matched) return buildPatternSeo(matched);
  }

  if (path === CHART_PATTERNS_PDF_ROUTE) {
    return makeSeo({
      kind: 'educational-resource',
      canonicalPath: CHART_PATTERNS_PDF_ROUTE,
      ...PUBLIC_PAGE_COPY.chartPatternsPdf,
      ogImage: `${CANONICAL_ORIGIN}${CHART_PATTERNS_PDF_OG_IMAGE}`,
      ogImageType: inferImageMime(CHART_PATTERNS_PDF_OG_IMAGE),
      structuredData: buildJsonLdGraph([
        buildOrganizationSchema(),
        buildBreadcrumbSchema([
          homeCrumb,
          { name: 'Learn Chart Patterns', path: '/learn' },
          { name: 'Chart Patterns PDF', path: CHART_PATTERNS_PDF_ROUTE },
        ]),
        buildChartPatternsPdfSchema({
          pagePath: CHART_PATTERNS_PDF_ROUTE,
          pdfPath: CHART_PATTERNS_PDF_FILE,
          imagePath: CHART_PATTERNS_PDF_OG_IMAGE,
          dateModified: CHART_PATTERNS_PDF_UPDATED_ISO,
        }),
        buildFaqPageSchema(CHART_PATTERNS_PDF_CONTENT.faqs),
      ]),
    });
  }

  if (path === '/blog') {
    const posts = getPublishedBlogPosts();
    return makeSeo({
      kind: 'blog-index',
      canonicalPath: '/blog',
      title: `${BRAND_NAME} Blog – Paper Trading, Stock Screener & Chart Guides`,
      description:
        'Explore practical guides on paper trading, AI stock screening, technical analysis and chart patterns for Indian stock market learners on Tradedia.',
      keywords: undefined,
      ogImageAlt: `${BRAND_NAME} Blog – Indian Stock Market Education & Guides`,
      structuredData: buildJsonLdGraph([
        buildOrganizationSchema(),
        buildWebSiteSchema(),
        buildBreadcrumbSchema([homeCrumb, { name: 'Blog', path: '/blog' }]),
        buildBlogCollectionSchema(posts),
      ]),
    });
  }

  if (path.startsWith('/blog/')) {
    const matched = getBlogPostSummaryBySlug(getBlogSlugFromPath(path));
    if (matched) return buildBlogArticleSeo(matched);
  }

  if (path === '/study') {
    return makeSeo({
      kind: 'study-hub',
      canonicalPath: '/study',
      ...PUBLIC_PAGE_COPY.studyHub,
      structuredData: buildJsonLdGraph([
        buildOrganizationSchema(),
        buildWebSiteSchema(),
        buildBreadcrumbSchema([homeCrumb, { name: 'Study Library', path: '/study' }]),
        buildStudyHubSchema(STUDY_BOOKS_CATALOG),
        buildFaqPageSchema(STUDY_HUB_FAQS),
      ]),
    });
  }

  if (path.startsWith('/study/')) {
    const studyParams = getStudyRouteParams(path);
    if (studyParams) {
      if (studyParams.chapterSlug) {
        const matched = getStudyChapterMeta(studyParams.bookSlug, studyParams.chapterSlug);
        if (matched) {
          const { book, chapter } = matched;
          const chapterPath = `/study/${book.slug}/${chapter.slug}`;
          const isFreeChapter = isStudyChapterPublicFree(book, chapter);
          return makeSeo({
            kind: 'study-chapter',
            canonicalPath: chapterPath,
            title: chapter.seoTitle,
            description: chapter.seoDescription,
            keywords: chapter.keywords,
            robots: isFreeChapter ? 'index, follow' : 'noindex, follow',
            ogType: 'article',
            ogImageAlt: `${book.title} – Chapter ${chapter.number}: ${chapter.title} | ${BRAND_NAME}`,
            articleModifiedAt: book.updatedAt,
            articleSection: book.title,
            structuredData: isFreeChapter
              ? buildJsonLdGraph([
                  buildOrganizationSchema(),
                  buildBreadcrumbSchema([
                    homeCrumb,
                    { name: 'Study Library', path: '/study' },
                    { name: book.title, path: `/study/${book.slug}` },
                    { name: `Chapter ${chapter.number}: ${chapter.shortTitle}`, path: chapterPath },
                  ]),
                  buildStudyChapterSchema(book, chapter),
                ])
              : null,
            studyBook: book,
            studyChapter: chapter,
          });
        }
      } else {
        const book = getStudyBookSummary(studyParams.bookSlug);
        if (book) {
          const bookPath = `/study/${book.slug}`;
          const bookGraph = [
            buildOrganizationSchema(),
            buildBreadcrumbSchema([
              homeCrumb,
              { name: 'Study Library', path: '/study' },
              { name: book.title, path: bookPath },
            ]),
            buildStudyBookSchema(book),
            ...(book.faqs.length > 0 ? [buildFaqPageSchema(book.faqs)] : []),
          ];
          return makeSeo({
            kind: 'study-book',
            canonicalPath: bookPath,
            title: book.seoTitle,
            description: book.seoDescription,
            keywords: book.keywords,
            ogType: 'article',
            ogImageAlt: `${book.seriesCode}: ${book.title} Interactive Workbook | ${BRAND_NAME}`,
            articleModifiedAt: book.updatedAt,
            articleSection: 'Stock Market Study Library',
            structuredData: buildJsonLdGraph(bookGraph),
            studyBook: book,
          });
        }
      }
    }
  }

  if (path === '/help') {
    return makeSeo({
      kind: 'help-hub',
      canonicalPath: '/help',
      ...PUBLIC_PAGE_COPY.helpHub,
      structuredData: buildJsonLdGraph([
        buildOrganizationSchema(),
        buildWebSiteSchema(),
        buildBreadcrumbSchema([homeCrumb, { name: 'Help Center', path: '/help' }]),
      ]),
    });
  }

  if (path.startsWith('/help/')) {
    const article = getHelpArticleBySlug(getHelpSlugFromPath(path));
    if (article) {
      const articlePath = `/help/${article.slug}`;
      return makeSeo({
        kind: 'help-article',
        canonicalPath: articlePath,
        title: article.seoTitle,
        description: article.seoDescription,
        keywords: article.keywords,
        ogType: 'article',
        articleModifiedAt: article.updatedAt,
        articleSection: article.category,
        structuredData: buildJsonLdGraph([
          buildOrganizationSchema(),
          buildBreadcrumbSchema([
            homeCrumb,
            { name: 'Help Center', path: '/help' },
            { name: article.shortLabel, path: articlePath },
          ]),
          buildHelpArticleSchema(article),
        ]),
        helpArticle: article,
      });
    }
  }

  if (path === '/tools/stock-profit-calculator') {
    return makeSeo({
      kind: 'tool',
      canonicalPath: '/tools/stock-profit-calculator',
      ...PUBLIC_PAGE_COPY.stockProfitCalculator,
      structuredData: buildJsonLdGraph([
        buildOrganizationSchema(),
        buildBreadcrumbSchema([
          homeCrumb,
          { name: 'Paper Trading India', path: '/paper-trading-india' },
          { name: 'Stock Profit Calculator', path: '/tools/stock-profit-calculator' },
        ]),
        buildToolWebApplicationSchema({
          path: '/tools/stock-profit-calculator',
          name: `${BRAND_NAME} Stock Profit & Loss Calculator India`,
          description: PUBLIC_PAGE_COPY.stockProfitCalculator.description,
        }),
      ]),
    });
  }

  if (path === '/pricing') {
    return makeSeo({
      kind: 'pricing',
      canonicalPath: '/pricing',
      ...PUBLIC_PAGE_COPY.pricing,
      structuredData: buildJsonLdGraph([buildOrganizationSchema(), buildWebApplicationSchema(), buildBreadcrumbSchema([homeCrumb, { name: 'Pricing & Plans', path: '/pricing' }])]),
    });
  }

  const legalKey = path.slice(1) as LegalRouteKey;
  if (legalKey in LEGAL_META && path === `/${legalKey}`) {
    const meta = LEGAL_META[legalKey];
    return makeSeo({
      kind: 'legal',
      canonicalPath: path,
      title: meta.title,
      description: meta.description,
      keywords: `${meta.label}, ${BRAND_NAME}, paper trading India, educational platform`,
      ogImageAlt: `${meta.label} – ${BRAND_NAME}`,
      structuredData: buildJsonLdGraph([buildOrganizationSchema(), buildBreadcrumbSchema([homeCrumb, { name: meta.label, path }])]),
      legalKind: legalKey,
    });
  }

  if (path === '/admin' || path.startsWith('/admin/')) {
    return makeSeo({
      kind: 'auth-gated',
      canonicalPath: path,
      canonicalUrl: null,
      ...AUTH_GATED_META['/admin'],
    });
  }

  const authMeta = path.startsWith('/trade/') ? AUTH_GATED_META['/trade'] : AUTH_GATED_META[path];
  if (authMeta) return makeSeo({ kind: 'auth-gated', canonicalPath: path, ...authMeta });

  return makeSeo({
    statusCode: 404,
    kind: 'not-found',
    canonicalPath: path,
    title: `Page Not Found | ${BRAND_NAME}`,
    description: `The page you requested could not be found on ${BRAND_NAME}.`,
    robots: 'noindex, nofollow',
  });
}
