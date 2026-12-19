import type { HelpArticle } from '../../features/help/types';
import type { PatternCatalogEntry } from '../../features/quiz/utils/patternCatalog';
import {
  isStudyBookPublicFree,
  isStudyChapterPublicFree,
} from '../../features/study/data/studyCatalog';
import type { StudyBookSummary, StudyChapterMeta } from '../../features/study/types';
import type { BlogPostSummary } from '../blog/types';
import { SUBSCRIPTION_PLANS } from '../subscription';
import {
  BRAND_NAME,
  CANONICAL_ORIGIN,
  ORG_LOGO_HEIGHT,
  ORG_LOGO_URL,
  ORG_LOGO_WIDTH,
  SITE_TAGLINE,
  SUPPORT_EMAIL,
  buildCanonicalUrl,
} from './constants';

export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdObject
  | ReadonlyArray<JsonLdValue>;

export interface JsonLdObject {
  readonly [key: string]: JsonLdValue | undefined;
}

export interface JsonLdGraph {
  readonly '@context': 'https://schema.org';
  readonly '@graph': ReadonlyArray<JsonLdObject>;
}

const ORG_ID = `${CANONICAL_ORIGIN}/#organization`;
const WEBSITE_ID = `${CANONICAL_ORIGIN}/#website`;
const WEBAPP_ID = `${CANONICAL_ORIGIN}/#webapp`;

export function buildOrganizationSchema(): JsonLdObject {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND_NAME,
    url: `${CANONICAL_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: ORG_LOGO_URL,
      width: ORG_LOGO_WIDTH,
      height: ORG_LOGO_HEIGHT,
    },
    email: SUPPORT_EMAIL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SUPPORT_EMAIL,
        areaServed: 'IN',
        availableLanguage: ['en'],
      },
    ],
  };
}

export function buildWebSiteSchema(): JsonLdObject {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${CANONICAL_ORIGIN}/`,
    name: BRAND_NAME,
    alternateName: `${BRAND_NAME} – ${SITE_TAGLINE}`,
    description:
      'Educational stock market platform for paper trading in India, AI-powered Nifty 500 stock screening, and interactive chart pattern learning.',
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  };
}

export function buildWebApplicationSchema(): JsonLdObject {
  const { free, beginner, advanced } = SUBSCRIPTION_PLANS;
  const pricingUrl = buildCanonicalUrl('/pricing');
  return {
    '@type': 'WebApplication',
    '@id': WEBAPP_ID,
    name: BRAND_NAME,
    url: `${CANONICAL_ORIGIN}/`,
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'Paper Trading Simulator & Stock Market Education',
    operatingSystem: 'Web',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'en-IN',
    description:
      'Practice risk-free virtual paper trading in India, scan Nifty 500 stocks with an AI-powered stock screener, and learn 21 candlestick and chart patterns interactively.',
    featureList: [
      'Risk-free NSE paper trading with virtual capital (Delivery CNC and 5x Intraday MIS)',
      'AI-powered Nifty 500 swing and intraday stock screener with historical backtests',
      'Interactive 21-pattern chart library and Guess the Chart practice quiz',
    ],
    provider: { '@id': ORG_ID },
    offers: [
      {
        '@type': 'Offer',
        name: free.name,
        price: String(free.monthlyPrice),
        priceCurrency: 'INR',
        url: pricingUrl,
      },
      {
        '@type': 'Offer',
        name: `${beginner.name} (Monthly)`,
        price: String(beginner.monthlyPrice),
        priceCurrency: 'INR',
        url: pricingUrl,
      },
      {
        '@type': 'Offer',
        name: `${advanced.name} (Monthly)`,
        price: String(advanced.monthlyPrice),
        priceCurrency: 'INR',
        url: pricingUrl,
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: ReadonlyArray<{ name: string; path: string }>
): JsonLdObject {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildPatternLearningResourceSchema(entry: PatternCatalogEntry): JsonLdObject {
  const { template, slug, shortTitle } = entry;
  const url = buildCanonicalUrl(`/learn/${slug}`);
  const groupLabel =
    template.cheatSheetGroup === 'Special'
      ? 'Candlestick & Price Action'
      : `${template.cheatSheetGroup} Chart Pattern`;
  return {
    '@type': 'LearningResource',
    '@id': `${url}#resource`,
    name: `${shortTitle} Chart Pattern`,
    url,
    description: template.explanation,
    inLanguage: 'en-IN',
    educationalLevel: template.difficulty,
    learningResourceType: 'Chart Pattern Lesson',
    about: `${groupLabel} (${template.expectedDirection === 'BUY' ? 'Bullish' : 'Bearish'})`,
    isAccessibleForFree: entry.isPublicFree,
    isPartOf: {
      '@type': 'WebPage',
      url: buildCanonicalUrl('/learn'),
      name: `Learn Chart Patterns | ${BRAND_NAME}`,
    },
    provider: { '@id': ORG_ID },
  };
}

export function buildChartPatternsPdfSchema(options: {
  pagePath: string;
  pdfPath: string;
  imagePath: string;
  dateModified: string;
}): JsonLdObject {
  const pageUrl = buildCanonicalUrl(options.pagePath);
  return {
    '@type': ['LearningResource', 'DigitalDocument'],
    '@id': `${pageUrl}#document`,
    name: `${BRAND_NAME} Chart Patterns Cheat Sheet (PDF)`,
    description:
      'Download a free trading chart patterns PDF from Tradedia featuring candlestick, bullish, bearish, reversal and continuation patterns with visual examples.',
    url: pageUrl,
    encodingFormat: 'application/pdf',
    contentUrl: `${CANONICAL_ORIGIN}${options.pdfPath}`,
    image: `${CANONICAL_ORIGIN}${options.imagePath}`,
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
    learningResourceType: 'Cheat Sheet',
    educationalLevel: 'Beginner to Intermediate',
    dateModified: options.dateModified,
    publisher: { '@id': ORG_ID },
    provider: { '@id': ORG_ID },
  };
}

export function buildFaqPageSchema(
  faqs: ReadonlyArray<{ q: string; a: string }>
): JsonLdObject {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function buildBlogCollectionSchema(
  posts: ReadonlyArray<BlogPostSummary>
): JsonLdObject {
  const url = buildCanonicalUrl('/blog');
  return {
    '@type': ['Blog', 'CollectionPage'],
    '@id': `${url}#blog`,
    name: `${BRAND_NAME} Blog`,
    url,
    description:
      'Educational guides on paper trading in India, AI-assisted stock screening, technical analysis, and candlestick chart patterns.',
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: buildCanonicalUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      image: `${CANONICAL_ORIGIN}${post.ogImage}`,
    })),
  };
}

export function buildBlogPostingSchema(post: BlogPostSummary): JsonLdObject {
  const url = buildCanonicalUrl(`/blog/${post.slug}`);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.seoDescription,
    url,
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
    articleSection: post.category,
    wordCount: post.wordCount,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    image: {
      '@type': 'ImageObject',
      url: `${CANONICAL_ORIGIN}${post.ogImage}`,
      width: 1200,
      height: 630,
    },
    author: {
      '@type': 'Organization',
      name: post.author,
      url: `${CANONICAL_ORIGIN}/`,
    },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': `${buildCanonicalUrl('/blog')}#blog`,
      name: `${BRAND_NAME} Blog`,
      url: buildCanonicalUrl('/blog'),
    },
  };
}

export function buildHelpArticleSchema(article: HelpArticle): JsonLdObject {
  const url = buildCanonicalUrl(`/help/${article.slug}`);
  return {
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.seoDescription,
    url,
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
    articleSection: article.category,
    dateModified: article.updatedAt,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    isPartOf: {
      '@type': 'CollectionPage',
      url: buildCanonicalUrl('/help'),
      name: `${BRAND_NAME} Help Center`,
    },
  };
}

export function buildToolWebApplicationSchema(options: {
  path: string;
  name: string;
  description: string;
}): JsonLdObject {
  const url = buildCanonicalUrl(options.path);
  return {
    '@type': 'WebApplication',
    '@id': `${url}#tool`,
    name: options.name,
    url,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
    description: options.description,
    provider: { '@id': ORG_ID },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      url,
    },
  };
}

export function buildStudyHubSchema(books: ReadonlyArray<StudyBookSummary>): JsonLdObject {
  const url = buildCanonicalUrl('/study');
  const totalChapters = books.reduce((sum, item) => sum + item.chapters.length, 0);
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#library`,
    name: `${BRAND_NAME} Indian Stock Market Course & Study Library`,
    url,
    description: `Free interactive stock market courses in India featuring ${books.length} structured trading workbooks across ${totalChapters} chapters with chapter-wise questions and answers and simulated paper trading practice.`,
    inLanguage: 'en-IN',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': ORG_ID },
    hasPart: books.map((book) => ({
      '@type': 'Course',
      name: book.title,
      description: book.subtitle,
      url: buildCanonicalUrl(`/study/${book.slug}`),
      isAccessibleForFree: isStudyBookPublicFree(book),
      provider: { '@id': ORG_ID },
    })),
  };
}

export function buildStudyBookSchema(book: StudyBookSummary): JsonLdObject {
  const url = buildCanonicalUrl(`/study/${book.slug}`);
  const isFree = isStudyBookPublicFree(book);
  const plan = SUBSCRIPTION_PLANS[book.requiredTier];
  return {
    '@type': ['Course', 'Book'],
    '@id': `${url}#book`,
    name: `${book.seriesCode}: ${book.title}`,
    description: book.seoDescription,
    url,
    inLanguage: 'en-IN',
    educationalLevel: book.level,
    numberOfPages: book.totalPages,
    bookFormat: 'https://schema.org/EBook',
    isAccessibleForFree: isFree,
    dateModified: book.updatedAt,
    provider: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    ...(!isFree
      ? {
          offers: {
            '@type': 'Offer',
            name: `${plan.name} (Monthly)`,
            price: String(plan.monthlyPrice),
            priceCurrency: 'INR',
            url: buildCanonicalUrl('/pricing'),
          },
        }
      : {}),
    hasPart: book.chapters.map((chapter) => ({
      '@type': 'LearningResource',
      name: `Chapter ${chapter.number}: ${chapter.title}`,
      url: buildCanonicalUrl(`/study/${book.slug}/${chapter.slug}`),
      isAccessibleForFree: isStudyChapterPublicFree(book, chapter),
    })),
  };
}

export function buildStudyChapterSchema(
  book: StudyBookSummary,
  chapter: StudyChapterMeta
): JsonLdObject {
  const url = buildCanonicalUrl(`/study/${book.slug}/${chapter.slug}`);
  const bookUrl = buildCanonicalUrl(`/study/${book.slug}`);
  return {
    '@type': 'LearningResource',
    '@id': `${url}#chapter`,
    name: `Chapter ${chapter.number}: ${chapter.title}`,
    description: chapter.seoDescription,
    url,
    inLanguage: 'en-IN',
    educationalLevel: book.level,
    learningResourceType: 'Textbook Chapter',
    isAccessibleForFree: isStudyChapterPublicFree(book, chapter),
    dateModified: book.updatedAt,
    timeRequired: `PT${chapter.readingMinutes}M`,
    isPartOf: {
      '@type': 'Book',
      '@id': `${bookUrl}#book`,
      name: `${book.seriesCode}: ${book.title}`,
      url: bookUrl,
    },
    provider: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function buildJsonLdGraph(nodes: ReadonlyArray<JsonLdObject>): JsonLdGraph {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
