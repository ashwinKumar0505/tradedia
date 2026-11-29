# Tradedia Blog Implementation Summary

## 1. Overview

Tradedia now includes a complete, static, file-based educational blog system integrated directly into `apps/web` with zero new backend services, zero new databases, zero CMS dependencies, and zero runtime Markdown parsing overhead.

Key capabilities implemented:

- **Build-time Markdown pipeline**: Compiles `apps/web/src/content/blog/*.md` into validated metadata (`blogIndex.ts`), per-article lazy client chunks (`articleLoaders.ts` + `articles/<slug>.ts`), and a server-only full-content map (`articleServerMap.ts`).
- **Static prerendering**: Generates complete HTML responses at build time (`dist/blog/index.html` and `dist/blog/<slug>/index.html`) served by the existing Railway Express server on direct navigation and refresh, with strict HTTP `404` and `X-Robots-Tag: noindex, nofollow` for invalid or unpublished slugs.
- **Native Tradedia UI/UX**: Preserves Tradedia's green-accented (`#00B386` / `#00D09C`) dark and light themes, typography (`Plus Jakarta Sans` + `JetBrains Mono`), shared `WorkspaceHeader`, `LandingFooter`, responsive grids, and accessible focus states.
- **Five complete Indian stock market educational articles**: Full original long-form guides with tables, Indian rupee examples, key takeaways, FAQs, verified official references (SEBI, NSE, BSE, NISM), and original candlestick SVG illustrations.
- **Technical SEO & Analytics**: Per-route canonical URLs (`https://www.tradedia.in`), Open Graph (`1200×630`) & Twitter cards, JSON-LD (`BlogPosting`, `BreadcrumbList`, `Blog`/`CollectionPage`), automatic XML sitemap inclusion, `robots.txt` updates, and consent-gated GA4 blog analytics events.

## 2. Blog Routes & Five Published Articles

| # | Article Title | Route | Category | Words | Read Time (220 WPM) |
| --- | --- | --- | --- | ---: | --- |
| 1 | How to Practise Stock Trading Without Real Money in India *(Featured)* | `/blog/practise-stock-trading-without-real-money` | Paper Trading | 1,721 | 8 min read |
| 2 | Paper Trading vs Real Trading: A Complete Beginner's Guide | `/blog/paper-trading-vs-real-trading` | Paper Trading | 1,385 | 7 min read |
| 3 | How to Use an AI Stock Screener for Swing Trading in India | `/blog/ai-stock-screener-for-swing-trading` | AI Stock Screener | 1,278 | 6 min read |
| 4 | How to Use an Intraday Stock Screener in India | `/blog/intraday-stock-screener-guide` | AI Stock Screener | 1,359 | 7 min read |
| 5 | How to Read Candlestick Charts for Beginners: A Complete Guide | `/blog/how-to-read-candlestick-charts` | Chart Patterns | 1,209 | 6 min read |

Listing route: `/blog`

## 3. Architecture & Key Design Decisions

1. **Zero-dependency build-time compilation (`src/lib/blog/`)**:
   - `frontmatter.ts` parses and strictly validates all required metadata fields, slug format, categories, ISO dates, `Tradedia` brand capitalization, HTTPS references, and internal CTA paths.
   - `markdownCompiler.ts` converts Markdown to sanitized HTML at build time (`sanitizeBlogHtml` strips `<script>`, `<iframe>`, event handlers, and `javascript:`/`data:` URLs), extracts H2/H3 anchor IDs and TOC entries, supports natural mid-article `<!-- contextual-cta -->` placement, and computes word count and reading time (`220 wpm`).
   - Draft articles (`published: false`) are validated for syntax safety but strictly excluded from `blogIndex.ts`, related articles, client loaders, sitemap, and prerendered HTML.
2. **Code splitting & bundle efficiency**:
   - The homepage imports only `getRecentBlogPosts(3)` from the lightweight metadata-only `blogIndex.ts`.
   - `BlogListPage` (`9.79 kB` / `3.28 kB` gzip) and `BlogArticlePage` (`18.54 kB` / `5.26 kB` gzip) are route-level lazy loaded.
   - Every article body compiles into its own lazy chunk (`7.3–8.6 kB` gzip), so visitors only download the article they read.
3. **Prerendering + Express compatibility**:
   - `npm run build` runs `build:blog` → `vite build` → `prerender:blog` → `build:server`.
   - `prerenderBlog.ts` writes static HTML files to `dist/blog/index.html` and `dist/blog/<slug>/index.html`.
   - `createProductionPageMiddleware` serves those prerendered HTML files on `/blog` and published `/blog/:slug`, falls back seamlessly to `renderSeoHtml`, redirects apex/trailing-slash URLs (`301`), and returns HTTP `404` for invalid slugs.
4. **No new infrastructure**:
   - Existing `Dockerfile`, `railway.json`, Express static asset caching, auth flows, paper trading, screener, and Google Ads signup conversion flows remain intact.

## 4. Visual Assets Created & Optimized

- Five article cover images converted from `1731×909` PNGs (~1.6 MB each) into:
  - `apps/web/public/images/blog/<slug>.webp` (`1200×630`, `74–86 KB`, ~95% reduction, PSNR > 46 dB)
  - `apps/web/public/images/blog/<slug>-og.jpg` (`1200×630`, `203–215 KB`) for universal Open Graph / Twitter card compatibility.
- Four original dark-theme educational SVG illustrations in `apps/web/public/images/blog/illustrations/`:
  - `candlestick-anatomy.svg`
  - `single-candle-patterns.svg`
  - `multi-candle-patterns.svg`
  - `support-resistance-context.svg`

## 5. Analytics Events Implemented (Consent-Gated GA4)

All events reuse Tradedia's existing Consent Mode v2 + GA4 runtime (`src/lib/analytics/`):

- `blog_list_view` (`source_page`)
- `blog_article_view` (`article_slug`, `article_title`, `category`, `source_page`)
- `blog_search` (`source_page`, `search_term` [PII-sanitized], `result_count`)
- `blog_category_filter` (`category`, `source_page`)
- `blog_cta_click` (`article_slug`, `category`, `cta_type`, `destination_path`, `source_page`)
- `blog_share` (`article_slug`, `article_title`, `category`, `share_method`, `source_page`)
- `blog_read_progress` (`article_slug`, `article_title`, `category`, `scroll_percentage`: `50` | `90`, `source_page`, deduplicated per article view)

No blog event triggers Google Ads signup conversions or sends plain-text PII.

## 6. Performance & Estimated Railway Compute Impact

- **Additional Railway services / databases / cron workers**: None (0).
- **Additional runtime API requests for blog content**: None (0).
- **Runtime server overhead**: Negligible — serving prebuilt 11–31 KB static HTML files from `dist/blog/` plus immutable hashed JS/CSS chunks and ~80 KB WebP covers.
- **Measured build output**:
  - `BlogListPage` chunk: `9.79 kB` (`3.28 kB` gzip)
  - `BlogArticlePage` chunk: `18.54 kB` (`5.26 kB` gzip)
  - Individual article chunks: `22.75–24.61 kB` (`7.33–8.62 kB` gzip)
  - Prerendered HTML files: `11 KB` (`/blog`), `30–31 KB` (each article)

## 7. Editorial & Regulatory Verification Before Publication

See `docs/blog-seo-checklist.md` for the full pre-publication human verification checklist, including SEBI compliance review on market data lag disclosures, Upstox commercial redistribution licensing, and educational disclaimers.
