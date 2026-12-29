import { HELP_ARTICLES, getHelpArticleBySlug, getRelatedHelpArticles } from '../../features/help/data';

export function renderHelpHubBody(escapeHtml: (value: string) => string): string {
  const articles = HELP_ARTICLES.map(
    (article) =>
      `<li><h2><a href="/help/${escapeHtml(article.slug)}">${escapeHtml(article.title)}</a></h2><p>${escapeHtml(article.summary)}</p></li>`
  ).join('');

  return [
    '<main>',
    '<nav aria-label="Breadcrumb"><a href="/">Home</a> / Help Center</nav>',
    '<h1>How to Use Tradedia — Help Center &amp; Feature Guides</h1>',
    '<p>Step-by-step guides and 2-minute video walkthroughs covering Paper Trading, the AI Stock Screener, Stock Analysis, Learn Charts, Study Workbooks, Delivery (CNC) versus 5x Intraday (MIS), order types, NSE timings, virtual capital resets, and simulated charges.</p>',
    `<section><h2>Tradedia Help Center Guides</h2><ul>${articles}</ul></section>`,
    '<section><h2>Popular Reading &amp; Free Tools</h2><ul><li><a href="/blog/paper-trading-vs-real-trading">Paper Trading vs Real Trading</a></li><li><a href="/tools/stock-profit-calculator">Free INR Stock Profit Calculator</a></li><li><a href="/stock-screener">Stock Screener Hub</a></li></ul></section>',
    '</main>',
  ].join('');
}

export function renderHelpArticleBody(
  slug: string,
  escapeHtml: (value: string) => string
): string {
  const article = getHelpArticleBySlug(slug);
  if (!article) return renderHelpHubBody(escapeHtml);

  const sections = article.sections
    .map((sec) => {
      const paras = sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const bullets = sec.bullets
        ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      const callout = sec.callout
        ? `<blockquote><strong>${escapeHtml(sec.callout.title)}:</strong> ${escapeHtml(sec.callout.body)}</blockquote>`
        : '';
      return `<section><h2>${escapeHtml(sec.heading)}</h2>${paras}${bullets}${callout}</section>`;
    })
    .join('');

  const comparison = article.comparison
    ? `<section><h2>${escapeHtml(article.comparison.heading)}</h2><table><thead><tr><th>Attribute</th><th>${escapeHtml(article.comparison.leftHeader)}</th><th>${escapeHtml(article.comparison.rightHeader)}</th></tr></thead><tbody>${article.comparison.rows
        .map(
          (row) =>
            `<tr><td>${escapeHtml(row.feature)}</td><td>${escapeHtml(row.left)}</td><td>${escapeHtml(row.right)}</td></tr>`
        )
        .join('')}</tbody></table></section>`
    : '';

  const faqs = article.faqs
    .map((f) => `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`)
    .join('');

  const related = getRelatedHelpArticles(article.relatedSlugs)
    .map((item) => `<li><a href="/help/${escapeHtml(item.slug)}">${escapeHtml(item.title)}</a></li>`)
    .join('');

  return [
    '<main>',
    `<article>`,
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/help">Help Center</a> / ${escapeHtml(article.shortLabel)}</nav>`,
    `<h1>${escapeHtml(article.title)}</h1>`,
    `<p>${escapeHtml(article.summary)}</p>`,
    `<p><strong>Plan availability:</strong> ${escapeHtml(article.planSummary)}</p>`,
    sections,
    comparison,
    `<section><h2>Frequently Asked Questions</h2>${faqs}</section>`,
    `<p><a href="${escapeHtml(article.primaryAction.href)}">${escapeHtml(article.primaryAction.label)}</a> · <a href="${escapeHtml(article.secondaryAction.href)}">${escapeHtml(article.secondaryAction.label)}</a></p>`,
    `</article>`,
    `<aside><h2>Related Help Guides</h2><ul>${related}</ul></aside>`,
    '</main>',
  ].join('');
}
