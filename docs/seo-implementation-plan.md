# Tradedia — SEO Implementation Plan

## 1. Pre-Implementation Audit Findings

Before editing code, the existing `apps/web` implementation was audited across routing, metadata, crawler markup, prerendering, sitemap/robots, blog articles, analytics, and performance:

1. **Strong existing foundation to reuse**:
   - Canonical domain `https://www.tradedia.in` with `301` redirects from apex `tradedia.in`, trailing slashes, and legacy aliases in `src/server/seo/seoRoutes.ts`.
   - Centralized per-route SEO resolver (`src/lib/seo/routeMetadata.ts` + `useRouteSeo.ts`), server-side HTML injection (`src/server/seo/htmlRenderer.ts`), dynamic `sitemap.xml`, `robots.txt` (with Railway preview-host `Disallow: /`), and Consent Mode v2 + GA4 + Google Ads Enhanced Conversions (`src/lib/analytics/`).
   - Static build-time blog pipeline (`scripts/generateBlogArtifacts.ts` + `scripts/prerenderBlog.ts`) with exactly five published Indian stock market articles.
2. **Gaps & misalignments identified**:
   - **Titles, H1s, and meta descriptions** on `/paper-trading-india`, `/ai-stock-screener`, `/learn`, and `/guess-the-chart` did not align with the highest-opportunity OpenSEO keywords.
   - **Paper Trading landing page** lacked dedicated sections on *Paper Trading vs Real Trading*, *Simulation Limitations*, explicit browser-based web app positioning, and direct links to the two existing paper trading blog articles.
   - **AI Stock Screener landing page** lacked a dedicated *Screening Limitations & Risk Disclosures* section and direct links to the two existing swing/intraday screener blog articles.
   - **Learn Charts (`/learn`)** rendered the first pattern name (`Double Top`) as `<h1>` instead of a hub heading (`Learn Stock Market Chart Patterns`), lacked a crawlable taxonomy covering candlestick, bullish, bearish, reversal, continuation, breakout, and support/resistance concepts, and did not link to the candlestick guide or Paper Trading.
   - **No downloadable Chart Patterns PDF resource** existed to capture high-volume, low-difficulty PDF search intent (`22,200+` est. monthly searches).
   - **Prerendering scope**: Build-time prerendering only generated static HTML for `/blog` and `/blog/:slug`; other core public SEO routes were assembled on every request.
   - **Semantic HTML & minor metadata hygiene**: `LandingPage.tsx` omitted a `<main>` landmark wrapper; `staticRouteMeta.ts` pricing keywords contained `paper trading app India plans` (implying a native app); `robots.txt` did not explicitly list `Allow: /learn`, `Allow: /chart-patterns-pdf`, or `Allow: /downloads/`.
   - **Google Search Console verification**: No `google-site-verification` HTML meta tag exists in `index.html` (GSC verification is assumed handled externally via DNS TXT record; no placeholder token was added).

## 2. Execution Plan (Executed in Verified Batches)

### Batch 1 — Static Chart Patterns PDF & Resource Page (`/chart-patterns-pdf`)
- Author a deterministic local generator (`apps/web/scripts/chartPatternsPdf/`) that builds a 10-page original, vector-illustrated A4 PDF using verified Tradedia Learn Charts rules, support/resistance guidance, clickable UTM-tagged links, Tradedia branding, and a financial education disclaimer.
- Commit generated static assets (`public/downloads/tradedia-chart-patterns-cheat-sheet.pdf`, WebP previews, and `1200×630` OG JPEG) so Railway never runs headless Chrome or runtime PDF generation.
- Create `/chart-patterns-pdf` (`ChartPatternsPdfPage.tsx`, `ChartPatternsPdfSections.tsx`, `chartPatternsPdfContent.ts`) as a standalone public educational resource (excluded from `/blog`), with zero registration required for download.
- Add consent-gated GA4 `resource_download` engagement event (`trackResourceDownload`) that never triggers signup or Google Ads conversions.

### Batch 2 — Feature Landing Page Optimization
- Update `/paper-trading-india` metadata, H1 (`Free Paper Trading Platform in India`), browser web-app positioning, Paper Trading vs Real Trading & Simulation Limitations section, and direct links to `/blog/practise-stock-trading-without-real-money` and `/blog/paper-trading-vs-real-trading`.
- Update `/ai-stock-screener` metadata, H1 (`AI Stock Screener for Indian Stocks`), verified NIFTY 500 / 15-min intraday / indicator / pattern / methodology claims, Screening Limitations section, and direct links to `/blog/ai-stock-screener-for-swing-trading` and `/blog/intraday-stock-screener-guide`.
- Update `/guess-the-chart` metadata, H1 (`Guess the Chart – Test Your Chart Reading Skills`), ecosystem explanation linking Learn Charts -> PDF -> Guess the Chart -> Paper Trading, and direct links to `/chart-patterns-pdf` and `/blog/how-to-read-candlestick-charts`.
- Mirror all enriched sections in `featureCrawlerMarkup.ts`.

### Batch 3 — Learn Charts SEO & Internal Linking
- Fix heading hierarchy on `/learn` (`<h1>Learn Stock Market Chart Patterns</h1>` on `/learn`; pattern title `<h1>` on `/learn/:slug`, `<h2>` on `/learn`).
- Add `LearnChartsSeoGuide.tsx` + shared `learnChartsGuideData.ts` organizing existing educational concepts into Candlestick, Bullish, Bearish, Reversal, Continuation, Breakout, and Support & Resistance sections, with links to `/chart-patterns-pdf`, `/blog/how-to-read-candlestick-charts`, `/guess-the-chart`, and `/paper-trading-india`.
- Mirror the organized Learn hub markup in `crawlerMarkup.ts`.
- Add discoverable internal links to `/chart-patterns-pdf` from `LandingFooter.tsx`, `LandingLearn.tsx`, `crawlerMarkup.ts`, and one contextual sentence in `how-to-read-candlestick-charts.md` (preserving all five existing blog articles unchanged in scope).

### Batch 4 — Technical SEO, Sitemap, Robots & Prerendering
- Update `sitemapAndRobots.ts` to include `/chart-patterns-pdf` with `lastmod` (26 total indexable URLs, still 5 blog articles) and allow `/learn`, `/chart-patterns-pdf`, and `/downloads/`.
- Extend `scripts/prerenderBlog.ts` and `src/server/seo/seoRoutes.ts` to prerender and statically serve all 19 core public SEO routes (`/paper-trading-india`, `/ai-stock-screener`, `/guess-the-chart`, `/chart-patterns-pdf`, `/learn`, 8 free `/learn/:slug` guides, `/blog`, and 5 `/blog/:slug` articles) at build time.
- Add `LearningResource` + `DigitalDocument` + `FAQPage` JSON-LD on `/chart-patterns-pdf` with zero fabricated ratings/reviews.
- Wrap `LandingPage.tsx` primary content in `<main>` and sync `index.html` defaults with `PUBLIC_PAGE_COPY.home`.

### Batch 5 — Verification & Documentation
- Update and expand automated tests (`seo.test.ts`, `seoServer.test.ts`, `featureLandingPages.test.ts`).
- Run `npm run lint` (`tsc --noEmit`), `npm test`, `npm run build`, PDF structural inspection, and zero-broken-link audit across all prerendered HTML files.
- Publish `docs/seo-research-summary.md`, `docs/seo-implementation-plan.md`, and `docs/seo-implementation-summary.md`.
