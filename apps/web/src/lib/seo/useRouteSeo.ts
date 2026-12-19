import { useEffect } from 'react';
import {
  BRAND_NAME,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_TYPE,
  DEFAULT_OG_IMAGE_WIDTH,
  TWITTER_CARD_TYPE,
} from './constants';
import { resolveRouteSeo } from './routeMetadata';

const JSON_LD_SCRIPT_ID = 'tradedia-seo-jsonld';
let lastAppliedSeoPath: string | null = null;

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  if (el.getAttribute('content') !== content) {
    el.setAttribute('content', content);
  }
}

function removeMeta(attr: 'name' | 'property', key: string): void {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function upsertCanonical(href: string | null): void {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) {
    if (existing.getAttribute('href') !== href) {
      existing.setAttribute('href', href);
    }
    return;
  }
  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
}

function upsertJsonLd(data: unknown): void {
  const existing = document.getElementById(JSON_LD_SCRIPT_ID);
  if (!data) {
    existing?.remove();
    return;
  }
  const serialized = JSON.stringify(data);
  if (existing) {
    if (existing.textContent !== serialized) {
      existing.textContent = serialized;
    }
    return;
  }
  const script = document.createElement('script');
  script.id = JSON_LD_SCRIPT_ID;
  script.type = 'application/ld+json';
  script.textContent = serialized;
  document.head.appendChild(script);
}

/**
 * Synchronizes document title, meta tags, canonical link, and JSON-LD for a pathname.
 * Safe to invoke directly after history.replaceState updates without triggering popstate resets.
 */
export function applyRouteSeo(pathname: string): void {
  if (typeof document === 'undefined' || !document.head) return;
  const seo = resolveRouteSeo(pathname);
  const cacheKey = `${seo.statusCode}:${seo.canonicalPath}`;
  if (lastAppliedSeoPath === cacheKey && document.title === seo.title) {
    return;
  }
  lastAppliedSeoPath = cacheKey;
  document.title = seo.title;

  upsertMeta('name', 'description', seo.description);
  if (seo.keywords) {
    upsertMeta('name', 'keywords', seo.keywords);
  } else {
    removeMeta('name', 'keywords');
  }
  upsertMeta('name', 'author', seo.articleAuthor || BRAND_NAME);
  upsertMeta('name', 'robots', seo.robots);
  upsertCanonical(seo.canonicalUrl);

  upsertMeta('property', 'og:type', seo.ogType);
  upsertMeta('property', 'og:site_name', BRAND_NAME);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:image', seo.ogImage);
  upsertMeta('property', 'og:image:alt', seo.ogImageAlt);
  upsertMeta('property', 'og:image:width', String(DEFAULT_OG_IMAGE_WIDTH));
  upsertMeta('property', 'og:image:height', String(DEFAULT_OG_IMAGE_HEIGHT));
  upsertMeta('property', 'og:image:type', seo.ogImageType || DEFAULT_OG_IMAGE_TYPE);
  upsertMeta('property', 'og:locale', 'en_IN');

  if (seo.articlePublishedAt) {
    upsertMeta('property', 'article:published_time', seo.articlePublishedAt);
  } else {
    removeMeta('property', 'article:published_time');
  }
  if (seo.articleModifiedAt) {
    upsertMeta('property', 'article:modified_time', seo.articleModifiedAt);
  } else {
    removeMeta('property', 'article:modified_time');
  }
  if (seo.articleSection) {
    upsertMeta('property', 'article:section', seo.articleSection);
  } else {
    removeMeta('property', 'article:section');
  }

  if (seo.canonicalUrl) {
    upsertMeta('property', 'og:url', seo.canonicalUrl);
  } else {
    removeMeta('property', 'og:url');
  }

  upsertMeta('name', 'twitter:card', TWITTER_CARD_TYPE);
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.ogImage);
  upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);

  upsertJsonLd(seo.structuredData);
}

export function useRouteSeo(pathname: string): void {
  useEffect(() => {
    applyRouteSeo(pathname);
  }, [pathname]);
}
