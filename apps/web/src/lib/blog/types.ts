export const BLOG_CATEGORIES = [
  'Paper Trading',
  'AI Stock Screener',
  'Technical Analysis',
  'Chart Patterns',
  'Stock Market Basics',
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogCtaConfig {
  label: string;
  href: string;
  ctaType: string;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogReferenceItem {
  label: string;
  url: string;
  note?: string;
}

export interface BlogTocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostSummary {
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  category: BlogCategory;
  tags: readonly string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  readingTimeLabel: string;
  wordCount: number;
  coverImage: string;
  coverImageAlt: string;
  coverImageWidth: number;
  coverImageHeight: number;
  ogImage: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  featured: boolean;
  published: boolean;
  relatedArticles: readonly string[];
}

export interface BlogPostFull extends BlogPostSummary {
  html: string;
  toc: readonly BlogTocItem[];
  keyTakeaways: readonly string[];
  faqs: readonly BlogFaqItem[];
  references: readonly BlogReferenceItem[];
  primaryCta: BlogCtaConfig;
  secondaryCta?: BlogCtaConfig;
  inlineCta?: BlogCtaConfig;
}

export const BLOG_DISCLAIMER_TEXT =
  'The content is provided for educational and informational purposes only and does not constitute investment advice or a recommendation to buy or sell securities. Paper trading involves virtual funds, and simulated results do not guarantee actual trading performance. Stock market investments involve risk.';
