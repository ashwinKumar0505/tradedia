import { FUNDAMENTAL_ANALYSIS_BOOK } from '../../features/study/data/books/fundamentalAnalysis';
import { RISK_MANAGEMENT_PSYCHOLOGY_BOOK } from '../../features/study/data/books/riskManagementPsychology';
import { STOCK_MARKET_FUNDAMENTALS_BOOK } from '../../features/study/data/books/stockMarketFundamentals';
import { TECHNICAL_ANALYSIS_BOOK } from '../../features/study/data/books/technicalAnalysis';
import {
  getStudyBookSummary,
  getStudyChapterMeta,
  STUDY_BOOKS_CATALOG,
} from '../../features/study/data/studyCatalog';
import { STUDY_HUB_FAQS } from '../../features/study/data/studyFaqs';
import type { StudyBookDocument, StudyBookSlug, StudyPageBlock } from '../../features/study/types';

type EscFn = (value: string) => string;

const SERVER_BOOK_DOCUMENTS: Record<StudyBookSlug, StudyBookDocument> = {
  'stock-market-fundamentals': STOCK_MARKET_FUNDAMENTALS_BOOK,
  'technical-analysis': TECHNICAL_ANALYSIS_BOOK,
  'fundamental-analysis': FUNDAMENTAL_ANALYSIS_BOOK,
  'risk-management-and-psychology': RISK_MANAGEMENT_PSYCHOLOGY_BOOK,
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
  const booksHtml = STUDY_BOOKS_CATALOG.map((book) => {
    const chaptersHtml = book.chapters
      .map(
        (ch) =>
          `<li><a href="/study/${escapeHtml(book.slug)}/${escapeHtml(ch.slug)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a> — ${escapeHtml(ch.summary)}</li>`
      )
      .join('');
    return [
      '<article>',
      `<p>${escapeHtml(book.seriesCode)} · ${escapeHtml(book.level)} · ${book.totalPages} Pages · ${escapeHtml(book.estimatedHours)}</p>`,
      `<h2><a href="/study/${escapeHtml(book.slug)}">${escapeHtml(book.title)}</a></h2>`,
      `<p>${escapeHtml(book.subtitle)}</p>`,
      `<p>${escapeHtml(book.whoIsItFor)}</p>`,
      `<ol>${chaptersHtml}</ol>`,
      `<p><a href="/study/${escapeHtml(book.slug)}">Open Interactive Workbook</a></p>`,
      '</article>',
    ].join('');
  }).join('');

  const faqsHtml = STUDY_HUB_FAQS.map(
    (faq) => `<h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p>`
  ).join('');

  return [
    '<main>',
    '<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Study Library</span></nav>',
    '<h1>Free Indian Stock Market Study Library &amp; Interactive Workbooks</h1>',
    '<p>Read four original, textbook-grade Indian equity workbooks covering Stock Market Fundamentals, Technical Analysis, Fundamental Analysis, and Risk Management &amp; Trading Psychology.</p>',
    `<section><h2>All Study Workbooks</h2>${booksHtml}</section>`,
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

  return [
    '<main>',
    '<article>',
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study">Study Library</a> / <span>${escapeHtml(book.title)}</span></nav>`,
    `<p>${escapeHtml(book.seriesCode)} · ${escapeHtml(book.level)} · ${book.totalPages} Pages · ${escapeHtml(book.estimatedHours)}</p>`,
    `<h1>${escapeHtml(book.title)} – ${escapeHtml(book.subtitle)}</h1>`,
    `<p>${escapeHtml(book.whoIsItFor)}</p>`,
    `<section><h2>Workbook Table of Contents</h2><ol>${chaptersHtml}</ol></section>`,
    `<section><h2>Key Glossary Terms</h2><dl>${glossaryHtml}</dl></section>`,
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
  const chapterPages = doc.pages.filter((page) => page.chapterSlug === chapter.slug);
  const contentHtml = chapterPages
    .map((page) => page.blocks.map((block) => renderBlockHtml(block, escapeHtml)).join(''))
    .join('');

  const siblingLinks = book.chapters
    .map(
      (ch) =>
        `<li><a href="/study/${escapeHtml(book.slug)}/${escapeHtml(ch.slug)}">Chapter ${ch.number}: ${escapeHtml(ch.title)}</a></li>`
    )
    .join('');

  return [
    '<main>',
    '<article>',
    `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/study">Study Library</a> / <a href="/study/${escapeHtml(book.slug)}">${escapeHtml(book.title)}</a> / <span>Chapter ${chapter.number}</span></nav>`,
    `<p>${escapeHtml(book.seriesCode)}: ${escapeHtml(book.title)} · Pages ${chapter.startPage}–${chapter.endPage} · ${chapter.readingMinutes} min read</p>`,
    `<h1>Chapter ${chapter.number}: ${escapeHtml(chapter.title)}</h1>`,
    `<p>${escapeHtml(chapter.summary)}</p>`,
    contentHtml,
    '</article>',
    `<aside><h2>All Chapters in ${escapeHtml(book.title)}</h2><ol>${siblingLinks}</ol><p><a href="/study">Explore All Study Workbooks</a></p></aside>`,
    '</main>',
  ].join('');
}
