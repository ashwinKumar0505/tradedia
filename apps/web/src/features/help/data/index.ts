import { HELP_ARTICLES_CORE } from './helpArticlesCore';
import { HELP_ARTICLES_EXTRA } from './helpArticlesExtra';
import { HELP_ARTICLES_ONBOARDING } from './helpArticlesOnboarding';
import { HELP_ARTICLES_ORDERS } from './helpArticlesOrders';
import type { HelpArticle, HelpArticleSlug } from '../types';

export const HELP_CENTER_UPDATED_ISO = '2026-12-07';

export const HELP_ARTICLES: readonly HelpArticle[] = [
  ...HELP_ARTICLES_CORE,
  ...HELP_ARTICLES_EXTRA,
  ...HELP_ARTICLES_ONBOARDING,
  ...HELP_ARTICLES_ORDERS,
];

const HELP_ARTICLE_BY_SLUG = new Map<string, HelpArticle>(
  HELP_ARTICLES.map((article) => [article.slug, article])
);

export function getHelpArticleBySlug(slug: string | null | undefined): HelpArticle | null {
  if (!slug) return null;
  return HELP_ARTICLE_BY_SLUG.get(slug.trim().toLowerCase()) ?? null;
}

export function getRelatedHelpArticles(slugs: readonly HelpArticleSlug[]): HelpArticle[] {
  return slugs
    .map((slug) => HELP_ARTICLE_BY_SLUG.get(slug))
    .filter((item): item is HelpArticle => Boolean(item));
}
