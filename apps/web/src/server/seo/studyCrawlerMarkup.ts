import { ADVANCED_PRICE_ACTION_ORDER_FLOW_BOOK } from '../../features/study/data/books/advancedPriceActionOrderFlow';
import { CHART_AND_CANDLESTICK_PATTERNS_BOOK } from '../../features/study/data/books/chartAndCandlestickPatterns';
import { FUNDAMENTAL_ANALYSIS_BOOK } from '../../features/study/data/books/fundamentalAnalysis';
import { INTRADAY_TRADING_FOUNDATIONS_BOOK } from '../../features/study/data/books/intradayTradingFoundations';
import { PAPER_TRADING_BLUEPRINT_BOOK } from '../../features/study/data/books/paperTradingBlueprint';
import { RISK_MANAGEMENT_PSYCHOLOGY_BOOK } from '../../features/study/data/books/riskManagementPsychology';
import { SECTOR_ANALYSIS_MACRO_CYCLES_BOOK } from '../../features/study/data/books/sectorAnalysisMacroCycles';
import { STOCK_MARKET_FUNDAMENTALS_BOOK } from '../../features/study/data/books/stockMarketFundamentals';
import { SWING_TRADING_PLAYBOOK_BOOK } from '../../features/study/data/books/swingTradingPlaybook';
import { SYSTEMATIC_BACKTESTING_BOOK } from '../../features/study/data/books/systematicBacktesting';
import { TECHNICAL_ANALYSIS_BOOK } from '../../features/study/data/books/technicalAnalysis';
import {
  getStudyBooksByTrack,
  getStudyBookSummary,
  getStudyChapterMeta,
  isStudyChapterPublicFree,
  STUDY_LIBRARY_TOTALS,
  STUDY_TRACK_META,
  STUDY_TRACK_ORDER,
} from '../../features/study/data/studyCatalog';
import { STUDY_LEARNING_HIGHLIGHTS } from '../../features/study/data/studyConstants';
import { STUDY_HUB_FAQS } from '../../features/study/data/studyFaqs';
import type { StudyBookDocument, StudyBookSlug, StudyPageBlock } from '../../features/study/types';
import { SUBSCRIPTION_PLANS } from '../../lib/subscription';

type EscFn = (value: string) => string;

const SERVER_BOOK_DOCUMENTS: Record<StudyBookSlug, StudyBookDocument> = {
  'stock-market-fundamentals': STOCK_MARKET_FUNDAMENTALS_BOOK,
  'technical-analysis': TECHNICAL_ANALYSIS_BOOK,
  'fundamental-analysis': FUNDAMENTAL_ANALYSIS_BOOK,
  'risk-management-and-psychology': RISK_MANAGEMENT_PSYCHOLOGY_BOOK,
  'chart-and-candlestick-patterns': CHART_AND_CANDLESTICK_PATTERNS_BOOK,
  'swing-trading-playbook': SWING_TRADING_PLAYBOOK_BOOK,
  'intraday-trading-foundations': INTRADAY_TRADING_FOUNDATIONS_BOOK,
  'paper-trading-to-live-markets-blueprint': PAPER_TRADING_BLUEPRINT_BOOK,
  'systematic-strategy-design-and-backtesting': SYSTEMATIC_BACKTESTING_BOOK,
  'advanced-price-action-and-order-flow': ADVANCED_PRICE_ACTION_ORDER_FLOW_BOOK,
  'sector-analysis-and-macro-cycles': SECTOR_ANALYSIS_MACRO_CYCLES_BOOK,
};

function renderBlockHtml(block: StudyPageBlock, escapeHtml: EscFn): string {
  switch (block.kind) {
    case 'objectives':
      return `<section><h3>${escapeHtml(block.heading || 'Learning Objectives')}</h3><ul>${block.items
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')}</ul></section>`;

    case 'section': {
      const heading = block.number ? `${block.number} ${block.heading}` : block.heading;
      const paras = block.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const bullets = block.bullets?.length
        ? `<ul>${block.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      return `<section><h3>${escapeHtml(heading)}</h3>${paras}${bullets}</section>`;
    }

    case 'callout':
      return `<aside><h4>${escapeHtml(block.title)}</h4>${block.body
        .map((line) => `<p>${escapeHtml(line)}</p>`)
        .join('')}</aside>`;

    case 'table': {
      const caption = block.caption ? `<caption>${escapeHtml(block.caption)}</caption>` : '';
      const head = `<thead><tr>${block.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`;
      const body = `<tbody>${block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      return `<table>${caption}${head}${body}</table>`;
    }

    case 'diagram':
      return `<figure><figcaption>${escapeHtml(block.caption)}</figcaption></figure>`;

    case 'check':
      return `<section><h4>Chapter Self-Check</h4><p>${escapeHtml(block.question)}</p><ul>${block.options
        .map((opt) => `<li>${escapeHtml(opt)}</li>`)
        .join('')}</ul><p><strong>Explanation:</strong> ${escapeHtml(block.explanation)}</p></section>`;

    case 'practice':
      return `<aside><h4>${escapeHtml(block.title)}</h4><p>${escapeHtml(block.description)} <a href="${escapeHtml(block.href)}">${escapeHtml(block.ctaLabel)}</a></p></aside>`;
  }
}

export function renderStudyHubBody(escapeHtml: EscFn): string {
  const tracksHtml = STUDY_TRACK_ORDER.map((trackId) => {
    const meta = STUDY_TRACK_META[trackId];
    const booksHtml = getStudyBooksByTrack(trackId)
      .map((book) => {
        const chaptersHtml = book.chapters
          .map(
            (ch) =>
              `<li><a href="/study/${escapeHtml(book.slug)}/${escapeHtml(ch.slug)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a> — ${escapeHtml(ch.summary)}</li>`
          )
          .join('');
        const badgeText = book.badge ? ` · ${book.badge}` : '';
        return [
          '<article>',
          `<p>${escapeHtml(book.seriesCode)} · ${escapeHtml(book.level)}${escapeHtml(badgeText)} · ${book.totalPages} Pages · ${escapeHtml(book.estimatedHours)}</p>`,
          `<h3><a href="/study/${escapeHtml(book.slug)}">${escapeHtml(book.title)}</a></h3>`,
          `<p>${escapeHtml(book.subtitle)}</p>`,
          `<p>${escapeHtml(book.whoIsItFor)}</p>`,
          `<ol>${chaptersHtml}</ol>`,
          `<p><a href="/study/${escapeHtml(book.slug)}">Open Interactive Workbook</a></p>`,
          '</article>',
        ].join('');
      })
      .join('');
    return `<section><h2>${escapeHtml(meta.heading)}</h2><p>${escapeHtml(meta.description)}</p>${booksHtml}</section>`;
  }).join('');

  const highlightsHtml = STUDY_LEARNING_HIGHLIGHTS.map(
    (item) => `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`
  ).join('');

  const faqsHtml = STUDY_HUB_FAQS.map(
    (faq) => `<h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p>`
  ).join('');

  return [
    '<main>',
    '<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Study Library</span></nav>',
    '<h1>Learn the Stock Market Through Interactive Workbooks</h1>',
    `<p>Explore ${STUDY_LIBRARY_TOTALS.books} structured, interactive stock market workbooks. Learn through detailed chapters, test your knowledge with interactive questions and answers, and apply what you learn through simulated paper trading.</p>`,
    '<p>Self-paced learning · Interactive knowledge checks · Practical trading experience</p>',
    `<section><h2>Interactive Learning Experience</h2><ul>${highlightsHtml}</ul></section>`,
    tracksHtml,
    `<section><h2>Frequently Asked Questions</h2>${faqsHtml}</section>`,
    '</main>',
  ].join('');
}

export function renderStudyBookBody(bookSlug: StudyBookSlug, escapeHtml: EscFn): string {
  const book = getStudyBookSummary(bookSlug);
  const doc = SERVER_BOOK_DOCUMENTS[bookSlug];
  if (!book || !doc) return '';

  const chaptersHtml = book.chapters
    .map(
      (ch) =>
        `<li><h2><a href="/study/${escapeHtml(book.slug)}/${escapeHtml(ch.slug)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a></h2><p>${escapeHtml(ch.summary)}</p><ul>${ch.objectives
          .map((o) => `<li>${escapeHtml(o)}</li>`)
          .join('')}</ul></li>`
    )
    .join('');

  const glossaryHtml = doc.glossary
    .map((g) => `<dt>${escapeHtml(g.term)}</dt><dd>${escapeHtml(g.definition)}</dd>`)
    .join('');

  const faqsHtml = book.faqs.length
    ? `<section><h2>Frequently Asked Questions</h2>${book.faqs
        .map((faq) => `<h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p>`)
        .join('')}</section>`
    : '';

  return [
    '<main>',
    '<article>',
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study">Study Library</a> / <span>${escapeHtml(book.title)}</span></nav>`,
    `<p>${escapeHtml(book.seriesCode)} · ${escapeHtml(book.level)} · ${book.totalPages} Pages · ${escapeHtml(book.estimatedHours)}</p>`,
    `<h1>${escapeHtml(book.title)} – ${escapeHtml(book.subtitle)}</h1>`,
    `<p>${escapeHtml(book.whoIsItFor)}</p>`,
    `<section><h2>Workbook Table of Contents</h2><ol>${chaptersHtml}</ol></section>`,
    `<section><h2>Key Glossary Terms</h2><dl>${glossaryHtml}</dl></section>`,
    faqsHtml,
    '</article>',
    '</main>',
  ].join('');
}

export function renderStudyChapterBody(
  bookSlug: StudyBookSlug,
  chapterSlug: string,
  escapeHtml: EscFn
): string {
  const resolved = getStudyChapterMeta(bookSlug, chapterSlug);
  const doc = SERVER_BOOK_DOCUMENTS[bookSlug];
  if (!resolved || !doc) return '';

  const { book, chapter } = resolved;
  const siblingLinks = book.chapters
    .map(
      (ch) =>
        `<li><a href="/study/${escapeHtml(book.slug)}/${escapeHtml(ch.slug)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a></li>`
    )
    .join('');

  const isFree = isStudyChapterPublicFree(book, chapter);
  const plan = SUBSCRIPTION_PLANS[book.requiredTier];
  const bodyHtml = isFree
    ? doc.pages
        .filter((page) => page.chapterSlug === chapter.slug)
        .map((page) => page.blocks.map((block) => renderBlockHtml(block, escapeHtml)).join(''))
        .join('')
    : `<section><h2>Learning Objectives</h2><ul>${chapter.objectives
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')}</ul><p>Full chapter content is included with the ${escapeHtml(plan.name)}. <a href="/study/${escapeHtml(book.slug)}">View workbook overview</a> or <a href="/pricing">compare plans</a>.</p></section>`;

  return [
    '<main>',
    '<article>',
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study">Study Library</a> / <a href="/study/${escapeHtml(book.slug)}">${escapeHtml(book.title)}</a> / <span>Chapter ${chapter.number}</span></nav>`,
    `<p>${escapeHtml(book.seriesCode)}: ${escapeHtml(book.title)} · Pages ${chapter.startPage}–${chapter.endPage} · ${chapter.readingMinutes} min read</p>`,
    `<h1>Chapter ${chapter.number}: ${escapeHtml(chapter.title)}</h1>`,
    `<p>${escapeHtml(chapter.summary)}</p>`,
    bodyHtml,
    '</article>',
    `<aside><h2>All Chapters in ${escapeHtml(book.title)}</h2><ol>${siblingLinks}</ol><p><a href="/study">Explore All Study Workbooks</a></p></aside>`,
    '</main>',
  ].join('');
}
