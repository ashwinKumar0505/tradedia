# Tradedia Blog SEO & Editorial Verification Checklist

Use this checklist before publishing new blog articles or deploying updates to production (`https://www.tradedia.in`).

## 1. Technical SEO Checklist (Automated + Manual)

- [x] **Canonical hostname**: All canonical links, `og:url`, JSON-LD `@id`, and sitemap entries use `https://www.tradedia.in` (apex `tradedia.in` redirects `301` to `www.tradedia.in`).
- [x] **No duplicate URLs**: Trailing slashes (`/blog/`, `/blog/<slug>/`) redirect `301` to canonical paths without trailing slashes.
- [x] **Proper 404 handling**: Invalid or unpublished `/blog/<unknown>` routes return HTTP `404`, `X-Robots-Tag: noindex, nofollow`, and omit `<link rel="canonical">`.
- [x] **Complete prerendered HTML**: Initial server HTML for `/blog` and every published `/blog/<slug>` includes full article body, single `<h1>`, TOC, FAQs, disclaimer, internal links, metadata, and JSON-LD (verified in `dist/blog/**/index.html`).
- [x] **Unique metadata per route**: Every blog article has a unique `seoTitle` (55–58 chars) and `seoDescription` (145–151 chars).
- [x] **No obsolete meta keywords**: Blog listing and blog article pages omit `<meta name="keywords">`.
- [x] **Open Graph & Twitter Cards**: Per-article `1200×630` JPEG OG images (`og:image:type="image/jpeg"`), `og:type="article"`, `article:published_time`, `article:modified_time`, `article:section`, and `twitter:card="summary_large_image"`.
- [x] **Structured Data (JSON-LD)**:
  - `/blog`: `Organization`, `WebSite`, `BreadcrumbList`, `Blog` / `CollectionPage`.
  - `/blog/<slug>`: `Organization`, `BreadcrumbList`, `BlogPosting` with accurate `headline`, `description`, `image`, `author`, `publisher`, `datePublished`, `dateModified`, `mainEntityOfPage`, `wordCount`.
  - No fabricated `aggregateRating` or `review` entities.
  - No `FAQPage` rich-result schema on financial blog articles.
- [x] **XML Sitemap & robots.txt**: `/sitemap.xml` automatically includes `/blog` and all 5 published articles with accurate `lastmod`; drafts excluded; `robots.txt` permits `/blog` and `/images/blog/` while disallowing `/api/`, `/trade`, `/screener`, `/quiz`, `/profile`, and preview Railway hosts.
- [x] **Image optimization & LCP**: Cover WebP images are `1200×630` at `74–86 KB` (`loading="eager"` + `fetchPriority="high"` on featured/article hero; `loading="lazy"` below the fold).
- [x] **Analytics & Consent**: All 7 blog GA4 events respect Consent Mode v2, sanitize paths/search strings against PII, deduplicate view & 50%/90% read progress events, and never fire Google Ads signup conversions.

## 2. Five Launch Articles — Keyword & Metadata Matrix

| Article Slug | Primary Keyword | SEO Title (Chars) | Meta Description (Chars) |
| --- | --- | --- | --- |
| `practise-stock-trading-without-real-money` | How to practise trading without real money | `Practise Stock Trading Without Real Money India \| Tradedia` (58) | `Learn how to practise stock trading without real money in India using virtual capital, a 7-day plan, trading journal tips, and NSE simulation basics.` (149) |
| `paper-trading-vs-real-trading` | Paper trading vs real trading | `Paper Trading vs Real Trading: Beginner's Guide \| Tradedia` (58) | `Compare paper trading vs real trading in India across capital, risk, emotions, slippage, and brokerage charges to build disciplined market habits.` (146) |
| `ai-stock-screener-for-swing-trading` | Stock screener for swing trading | `AI Stock Screener for Swing Trading in India \| Tradedia` (55) | `Understand how an AI-assisted stock screener filters NSE stocks for swing trading using moving averages, RSI, volume, patterns, and historical tests.` (149) |
| `intraday-stock-screener-guide` | How to use intraday stock screener | `How to Use an Intraday Stock Screener in India \| Tradedia` (57) | `Learn how an intraday stock screener scans liquid NSE stocks on 15-minute candles using VWAP, volume, and ORB setups, plus risk and timing rules.` (145) |
| `how-to-read-candlestick-charts` | How to read candlestick charts | `How to Read Candlestick Charts for Beginners \| Tradedia` (55) | `A beginner guide to reading candlestick charts in India: OHLC anatomy, Doji, Hammer, Engulfing, Morning Star patterns, support, resistance, and volume.` (151) |

## 3. Human Editorial & Regulatory Review Checklist (Required Before Production Launch)

Complete these human checks before approving production deployment:

- [ ] **SEBI market-data compliance check**: Review SEBI circulars on educational/virtual trading platforms and lagged market price data (including the mandatory time-lag framework for unregistered educational platforms) with legal counsel, and confirm your live production market-data feed configuration (`UPSTOX_COMMERCIAL_REDISTRIBUTION_APPROVED`, delayed/educational mode flags) matches every statement on the site.
- [ ] **No advisory or tip framing**: Confirm no heading, CTA, cover image badge, or paragraph implies personalized investment advice, stock tips, guaranteed returns, or SEBI registration.
- [ ] **Cover image visual check**:
  - Note on `paper-trading-vs-real-trading.webp`: the provided artwork shows `$100,000.00` / `$10,000.00` inside the illustrative laptop screens (the article copy itself uses Indian `₹` figures throughout). Confirm whether you want to keep that provided visual as-is or later replace the laptop balance text with `₹` amounts for strict India localization.
  - Note on `ai-stock-screener-for-swing-trading.webp`: the provided artwork shows illustrative `"Buy Setup"` pills on `RELIANCE`, `HDFCBANK`, `LT` inside the mockup screen. Confirm with legal/compliance whether those illustrative mockup labels are acceptable alongside the on-page educational disclaimer, or if you prefer neutral labels like `"Uptrend Setup"` in a future revision.
- [ ] **Statutory charge rates check**: Verify illustrative Indian equity charge figures (brokerage, STT, stamp duty, exchange fees, DP charges, 18% GST) in Articles 1 and 2 against current SEBI/NSE/government rates at launch time.
- [ ] **External reference link check**: Confirm `https://www.sebi.gov.in/`, `https://investor.sebi.gov.in/`, `https://www.nseindia.com/`, `https://www.bseindia.com/`, and `https://www.nism.ac.in/` load cleanly from Indian networks.
- [ ] **Post-deploy Search Console & Bing Webmaster checks**:
  - Submit updated `https://www.tradedia.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
  - Run Rich Results Test / Schema Markup Validator on `/blog` and one `/blog/<slug>` URL.
  - Run Open Graph / Twitter Card Debugger checks on each article URL.
  - Run live Lighthouse & Core Web Vitals checks (LCP, INP, CLS) on mobile and desktop for `/`, `/blog`, and `/blog/practise-stock-trading-without-real-money`.
  - Verify real browser signup flow from `/blog/<slug>` → `/paper-trading-india` → registration (ensuring Google Ads signup conversion triggers only on genuine verified signup).
