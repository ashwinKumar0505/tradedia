# Tradedia Blog Publishing Guide

This guide explains how to draft, validate, preview, and publish new articles on the Tradedia blog without editing routing, sitemaps, or page components.

## 1. Quick Start: Adding a New Article

1. Copy the template file:
   ```bash
   cp apps/web/src/content/blog/_template.md apps/web/src/content/blog/your-new-slug.md
   ```
2. Add cover and Open Graph images under `apps/web/public/images/blog/`:
   - Cover WebP: `your-new-slug.webp` (`1200×630`, target `< 120 KB`, e.g., `cwebp -q 88 -m 6 -sharp_yuv -resize 1200 630 input.png -o your-new-slug.webp`)
   - OG JPEG: `your-new-slug-og.jpg` (`1200×630`, e.g., `sips -z 630 1200 -s format jpeg -s formatOptions 88 input.png --out your-new-slug-og.jpg`)
3. Fill in all required YAML frontmatter fields and write the Markdown body.
4. Run the build-time compiler and test suite:
   ```bash
   cd apps/web
   npm run build:blog
   npm run lint
   npm test
   npm run build
   ```

Once `published: true` is set and rebuilt, the new article automatically appears in:
- `/blog` listing and category filters (any newly populated category appears automatically)
- `/blog/<slug>` route and prerendered `dist/blog/<slug>/index.html`
- Related articles on sibling guides
- Homepage "Learn the Stock Market with Tradedia" preview (top 3 most recent by `publishedAt`)
- `/sitemap.xml` with accurate `lastmod` (`updatedAt || publishedAt`)

## 2. Frontmatter Schema Reference

| Field | Required | Rules & Notes |
| --- | --- | --- |
| `title` | Yes | H1 article headline. Always capitalize brand as `Tradedia`. |
| `slug` | Yes | Lowercase kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`). Must be unique. |
| `description` | Yes | 1–2 sentence intro summary shown under the H1. |
| `excerpt` | Yes | Concise card summary (~120–160 chars) used on `/blog` and homepage cards. |
| `category` | Yes | One of: `Paper Trading`, `AI Stock Screener`, `Technical Analysis`, `Chart Patterns`, `Stock Market Basics`. |
| `tags` | Yes | Non-empty list of lowercase tags used for local search. |
| `author` | Yes | Genuine author identity or `Tradedia Editorial Team`. Never fabricate experts. |
| `publishedAt` | Yes | ISO date `YYYY-MM-DD`. |
| `updatedAt` | No | ISO date `YYYY-MM-DD`. Set **only** when content is genuinely updated. |
| `coverImage` | Yes | Root-relative path (`/images/blog/<slug>.webp`). |
| `coverImageAlt` | Yes | Clear descriptive alt text. |
| `coverImageWidth` | No | Defaults to `1200`. |
| `coverImageHeight` | No | Defaults to `630`. |
| `ogImage` | Yes | Root-relative `1200×630` social image (`/images/blog/<slug>-og.jpg`). |
| `seoTitle` | Yes | Unique title (~50–60 characters), ending with `| Tradedia`. |
| `seoDescription` | Yes | Unique meta description (~140–160 characters). |
| `primaryKeyword` | Yes | Editorial planning metadata only (not rendered as `<meta name="keywords">`). |
| `secondaryKeywords` | Yes | Editorial planning list only. |
| `featured` | Yes | `true` or `false`. First featured post appears in the `/blog` hero slot. |
| `published` | Yes | Set `false` for drafts. Drafts are excluded from listings, related posts, sitemap, and prerendered output, and return HTTP `404`. |
| `relatedArticles` | No | List of published article slugs (auto-filled by category/recency up to 3). |
| `keyTakeaways` | No | 3–5 concise bullet takeaways displayed above the body. |
| `primaryCta` | Yes | `{ label, href, ctaType }` pointing to a verified internal route starting with `/`. |
| `secondaryCta` | No | Optional secondary product CTA. |
| `inlineCta` | No | Optional contextual CTA shown after the article body. |
| `faqs` | No | List of `{ question, answer }` items (target 4–5 practical FAQs). |
| `references` | No | List of `{ label, url, note }` using verified `https://` official sources (SEBI, NSE, BSE, NISM). |

## 3. Supported Markdown Features

- Headings: `##` (H2) and `###` (H3) automatically receive anchor IDs (`#slug`) and populate the sticky desktop / collapsible mobile Table of Contents. Do not use `#` (H1) inside the Markdown body — the page renders `title` as the sole H1.
- Inline formatting: `**bold**`, `*italic*`, `` `code` ``, `[internal link](/paper-trading-india)`, `[external link](https://www.nseindia.com/)`.
- Figures: `![Alt text](/images/blog/illustrations/example.svg "Optional figure caption")` renders a responsive `<figure>` with lazy loading.
- Tables: Standard GitHub Flavored Markdown tables wrap automatically in an accessible horizontal scroll container.
- Callouts: Blockquotes (`> ...`) render as green-accented callout boxes.
- Mid-article contextual CTA: Place `<!-- contextual-cta -->` on its own line wherever you want the frontmatter `inlineCta` card rendered naturally inside the article body (defaults to after the body if omitted).
- Reading time: Calculated automatically at build time using `220` words per minute.
- Security: All compiled HTML passes through `sanitizeBlogHtml`, stripping `<script>`, `<iframe>`, inline `on*` handlers, and `javascript:` URLs.

## 4. Working with Drafts

To keep an unfinished article in Git without exposing it in production:

1. Set `published: false` in the frontmatter.
2. Run `npm run build:blog` — the script still validates frontmatter integrity, logs the excluded draft count, and omits the draft from `blogIndex.ts`, `articleLoaders.ts`, `articleServerMap.ts`, `/sitemap.xml`, and `dist/blog/`.
3. Visiting `/blog/<draft-slug>` returns HTTP `404`.

## 5. Updating Existing Articles

When making meaningful factual or regulatory updates:

1. Edit the `.md` file in `apps/web/src/content/blog/`.
2. Update `updatedAt: "YYYY-MM-DD"` in frontmatter.
3. Rebuild (`npm run build`) and verify `npm test` passes.
4. Both the visible "Updated ..." date, `<meta property="article:modified_time">`, JSON-LD `dateModified`, and `<lastmod>` in `/sitemap.xml` update automatically.
