import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LearningSection } from '../components/LearningSection';
import { HomepageStudySection } from '../components/landing/HomepageStudySection';
import { LandingTrading } from '../components/landing/LandingTrading';
import { StudyBookOverviewFooter } from '../features/study/components/StudyBookOverviewFooter';
import { StudyBookSheet } from '../features/study/components/StudyBookSheet';
import { StudyDiagram } from '../features/study/components/StudyDiagram';
import { StudyFlipbookStage } from '../features/study/components/StudyFlipbookStage';
import { StudyReaderToolbar } from '../features/study/components/StudyReaderToolbar';
import {
  __getStudyBookCacheSizeForTests,
  __resetStudyBookCacheForTests,
  loadStudyBookDocument,
} from '../features/study/data/loadStudyBook';
import {
  FEATURED_STUDY_SLUGS,
  getAllStudyRoutes,
  getIndexableStudyRoutes,
  getStudyBooksByTrack,
  getStudyBookSummary,
  isStudyBookPublicFree,
  isStudyChapterPublicFree,
  STUDY_BOOKS_CATALOG,
  STUDY_LIBRARY_TOTALS,
} from '../features/study/data/studyCatalog';
import {
  getAdjacentAnchor,
  getBookSpreadSlots,
  normalizeBookAnchor,
} from '../features/study/hooks/useStudyReaderState';
import { StudyHubPage } from '../features/study/pages/StudyHubPage';
import type { StudyDiagramId } from '../features/study/types';
import { playPageFlipSound } from '../features/study/utils/pageFlipSound';
import { getStudyRouteParams } from '../lib/routePaths';
import { resolveRouteSeo } from '../lib/seo/routeMetadata';
import { buildStudyBookSchema, buildStudyChapterSchema } from '../lib/seo/structuredData';
import { renderSeoHtml } from '../server/seo/htmlRenderer';
import { getSitemapEntries, renderRobotsTxt } from '../server/seo/sitemapAndRobots';

test('all eleven study workbooks have 28 consecutive pages, aligned chapters, FAQs, and valid tracks', async () => {
  assert.equal(STUDY_BOOKS_CATALOG.length, 11);
  assert.equal(STUDY_LIBRARY_TOTALS.books, 11);
  assert.equal(STUDY_LIBRARY_TOTALS.chapters, 66);
  assert.equal(STUDY_LIBRARY_TOTALS.pages, 308);
  assert.equal(getAllStudyRoutes().length, 78);
  assert.equal(getIndexableStudyRoutes().length, 78);

  assert.equal(getStudyBooksByTrack('foundations').length, 4);
  assert.equal(getStudyBooksByTrack('beginner').length, 4);
  assert.equal(getStudyBooksByTrack('advanced').length, 3);
  assert.equal(getStudyBooksByTrack('beginner')[0]?.slug, 'paper-trading-to-live-markets-blueprint');
  assert.equal(FEATURED_STUDY_SLUGS[0], 'paper-trading-to-live-markets-blueprint');

  const blueprint = getStudyBookSummary('paper-trading-to-live-markets-blueprint');
  assert.equal(blueprint?.badge, 'Trending');
  assert.equal(blueprint?.seriesCode, 'Series VIII');

  const usedDiagrams = new Set<StudyDiagramId>();

  for (const book of STUDY_BOOKS_CATALOG) {
    assert.equal(book.requiredTier, 'free', `${book.slug} should start as free`);
    assert.equal(isStudyBookPublicFree(book), true);
    assert.ok(book.faqs.length >= 3, `${book.slug} should include at least 3 FAQs`);
    assert.equal(book.chapters[0]?.isFreePreview, true, `${book.slug} Ch 1 must be preview-ready`);

    const doc = await loadStudyBookDocument(book.slug);
    assert.equal(doc.slug, book.slug);
    assert.equal(doc.pages.length, book.totalPages, `${book.slug} page count mismatch`);
    assert.equal(doc.pages.length, 28, `${book.slug} should have 28 pages`);
    assert.ok(doc.glossary.length >= 6, `${book.slug} should include glossary entries`);

    doc.pages.forEach((pg, idx) => {
      assert.equal(pg.pageNumber, idx + 1, `${book.slug} page numbering broke at index ${idx}`);
      for (const block of pg.blocks) {
        if (block.kind === 'diagram') usedDiagrams.add(block.diagramId);
        if (block.kind === 'check') {
          assert.equal(block.options.length, 4, `${book.slug} p.${pg.pageNumber} check needs 4 options`);
          assert.ok(block.correctIndex >= 0 && block.correctIndex < 4);
        }
      }
    });

    for (const chapter of book.chapters) {
      const chPages = doc.pages.filter((p) => p.chapterSlug === chapter.slug);
      assert.equal(
        chPages.length,
        chapter.endPage - chapter.startPage + 1,
        `${book.slug}/${chapter.slug} page range mismatch`
      );
      assert.equal(chPages[0].pageNumber, chapter.startPage);
      assert.equal(chPages[chPages.length - 1].pageNumber, chapter.endPage);
      assert.ok(
        chPages.some((p) => p.blocks.some((b) => b.kind === 'objectives')),
        `${book.slug}/${chapter.slug} missing Learning Objectives`
      );
      assert.ok(
        chPages.some((p) => p.blocks.some((b) => b.kind === 'check')),
        `${book.slug}/${chapter.slug} missing Chapter Self-Check`
      );
      assert.ok(
        chPages.some((p) => p.blocks.some((b) => b.kind === 'practice')),
        `${book.slug}/${chapter.slug} missing Practice CTA`
      );
    }
  }

  for (const diagramId of usedDiagrams) {
    const svg = renderToStaticMarkup(
      React.createElement(StudyDiagram, { diagramId, caption: `Caption for ${diagramId}` })
    );
    assert.ok(svg.includes('<svg'), `Diagram ${diagramId} failed to render SVG`);
  }
});

test('study book loader enforces bounded LRU cache and deduplicates concurrent loads', async () => {
  __resetStudyBookCacheForTests();
  assert.equal(__getStudyBookCacheSizeForTests(), 0);

  const [first, duplicate] = await Promise.all([
    loadStudyBookDocument('stock-market-fundamentals'),
    loadStudyBookDocument('stock-market-fundamentals'),
  ]);
  assert.equal(first, duplicate);
  assert.equal(__getStudyBookCacheSizeForTests(), 1);

  for (const book of STUDY_BOOKS_CATALOG.slice(1, 7)) {
    await loadStudyBookDocument(book.slug);
    assert.ok(
      __getStudyBookCacheSizeForTests() <= 3,
      `Cache exceeded cap of 3 (size=${__getStudyBookCacheSizeForTests()})`
    );
  }
  __resetStudyBookCacheForTests();
});

test('/study route parser, SEO metadata, structured data, future-tier helpers, sitemap, and robots.txt are complete', () => {
  assert.deepEqual(getStudyRouteParams('/study/technical-analysis'), {
    bookSlug: 'technical-analysis',
    chapterSlug: null,
  });
  assert.deepEqual(getStudyRouteParams('/study/technical-analysis/core-technical-indicators'), {
    bookSlug: 'technical-analysis',
    chapterSlug: 'core-technical-indicators',
  });
  assert.equal(getStudyRouteParams('/study/a/b/c'), null);

  const hubSeo = resolveRouteSeo('/study');
  assert.equal(hubSeo.statusCode, 200);
  assert.equal(hubSeo.indexable, true);
  assert.equal(hubSeo.kind, 'study-hub');
  assert.equal(hubSeo.canonicalUrl, 'https://www.tradedia.in/study');
  assert.match(hubSeo.title, /Interactive Stock Market Courses/i);
  assert.ok(hubSeo.description.includes('questions and answers'));
  assert.ok(hubSeo.description.includes('virtual money'));
  assert.ok(JSON.stringify(hubSeo.structuredData).includes('"@type":"FAQPage"'));

  const bookSeo = resolveRouteSeo('/study/paper-trading-to-live-markets-blueprint');
  assert.equal(bookSeo.statusCode, 200);
  assert.equal(bookSeo.kind, 'study-book');
  const bookJson = JSON.stringify(bookSeo.structuredData);
  assert.ok(bookJson.includes('"Course"'));
  assert.ok(bookJson.includes('"Book"'));
  assert.ok(bookJson.includes('"@type":"FAQPage"'), 'Book pages must emit per-book FAQPage schema');
  assert.ok(bookJson.includes('"isAccessibleForFree":true'));

  const chapterSeo = resolveRouteSeo(
    '/study/systematic-strategy-design-and-backtesting/reading-real-backtest-metrics'
  );
  assert.equal(chapterSeo.statusCode, 200);
  assert.equal(chapterSeo.kind, 'study-chapter');
  assert.ok(JSON.stringify(chapterSeo.structuredData).includes('"@type":"LearningResource"'));

  // Future-ready tier gating helpers & Offer structured data
  const sampleBook = STUDY_BOOKS_CATALOG[4];
  const simulatedPaidBook = { ...sampleBook, requiredTier: 'beginner' as const };
  assert.equal(isStudyBookPublicFree(simulatedPaidBook), false);
  assert.equal(isStudyChapterPublicFree(simulatedPaidBook, simulatedPaidBook.chapters[0]), true);
  assert.equal(isStudyChapterPublicFree(simulatedPaidBook, simulatedPaidBook.chapters[1]), false);
  const paidBookSchema = buildStudyBookSchema(simulatedPaidBook);
  assert.equal(paidBookSchema.isAccessibleForFree, false);
  assert.ok(JSON.stringify(paidBookSchema).includes('"price":"249"'));
  assert.equal(
    buildStudyChapterSchema(simulatedPaidBook, simulatedPaidBook.chapters[0]).isAccessibleForFree,
    true
  );
  assert.equal(
    buildStudyChapterSchema(simulatedPaidBook, simulatedPaidBook.chapters[1]).isAccessibleForFree,
    false
  );

  // Softened non-SEBI phrasing on swing screener landing metadata
  const swingSeo = resolveRouteSeo('/swing-trading-stock-screener');
  assert.ok(!/reference trade plans/i.test(swingSeo.description));
  assert.ok(/rule-based setup criteria/i.test(swingSeo.description));

  assert.equal(resolveRouteSeo('/study/does-not-exist').statusCode, 404);
  assert.equal(resolveRouteSeo('/study/technical-analysis/not-a-chapter').statusCode, 404);

  const sitemapLocs = new Set(getSitemapEntries().map((e) => e.loc));
  for (const route of getIndexableStudyRoutes()) {
    assert.ok(sitemapLocs.has(`https://www.tradedia.in${route}`), `Missing ${route} in sitemap.xml`);
  }
  assert.ok(renderRobotsTxt({ host: 'www.tradedia.in' }).includes('Allow: /study'));
});

test('prerendered crawler HTML, Study UI, and landing page updates render accurately', async () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const chapterSeo = resolveRouteSeo(
    '/study/risk-management-and-psychology/position-sizing-and-capital-preservation'
  );
  const renderedHtml = renderSeoHtml(indexHtml, chapterSeo);
  assert.ok(
    renderedHtml.includes(
      '<link rel="canonical" href="https://www.tradedia.in/study/risk-management-and-psychology/position-sizing-and-capital-preservation" />'
    )
  );
  assert.ok(renderedHtml.includes('Chapter 1: Position Sizing &amp; Capital Preservation Math'));

  const bookRendered = renderSeoHtml(
    indexHtml,
    resolveRouteSeo('/study/paper-trading-to-live-markets-blueprint')
  );
  assert.ok(bookRendered.includes('Frequently Asked Questions'));
  assert.ok(bookRendered.includes('Why is 90 days recommended'));

  const homeRendered = renderSeoHtml(indexHtml, resolveRouteSeo('/'));
  assert.ok(homeRendered.includes('Free Indian Stock Market Course &amp; Study Library'));
  assert.ok(homeRendered.includes('/study/paper-trading-to-live-markets-blueprint'));

  const hubMarkup = renderToStaticMarkup(React.createElement(StudyHubPage));
  for (const book of STUDY_BOOKS_CATALOG) {
    assert.ok(
      hubMarkup.includes(book.title.replace(/&/g, '&amp;')),
      `StudyHubPage missing ${book.title}`
    );
  }
  assert.ok(hubMarkup.includes('Learn the Stock Market Through'));
  assert.ok(!hubMarkup.includes('NSE / BSE / SEBI Context'));
  assert.ok(hubMarkup.includes('Self-paced learning · Interactive knowledge checks · Practical trading experience'));
  assert.ok(hubMarkup.includes('Interactive Questions &amp; Answers'));
  assert.ok(hubMarkup.includes('Learn &amp; Practise'));
  assert.ok(hubMarkup.includes('Interactive Workbook'));
  assert.ok(hubMarkup.includes('Knowledge Checks'));
  assert.ok(hubMarkup.includes('Chapter-wise Learning'));
  assert.ok(hubMarkup.includes('Trending Workbook'));
  assert.ok(hubMarkup.includes('30-60-90 day milestones, chapter knowledge checks'));
  assert.ok(hubMarkup.includes('Core Stock Market Basics'));
  assert.ok(hubMarkup.includes('Practical Trading Playbooks'));
  assert.ok(hubMarkup.includes('Advanced Analysis &amp; Systems'));

  const hubCrawlerRendered = renderSeoHtml(indexHtml, resolveRouteSeo('/study'));
  assert.ok(hubCrawlerRendered.includes('Interactive Questions &amp; Answers'));
  assert.ok(hubCrawlerRendered.includes('Self-paced learning · Interactive knowledge checks'));

  const blueprint = getStudyBookSummary('paper-trading-to-live-markets-blueprint')!;
  const footerMarkup = renderToStaticMarkup(
    React.createElement(StudyBookOverviewFooter, {
      book: blueprint,
      activeChapter: blueprint.chapters[0],
      onJumpToPage: () => {},
    })
  );
  assert.ok(footerMarkup.includes('Frequently Asked Questions'));
  assert.ok(footerMarkup.includes('Recommended Next'));

  const homeStudyMarkup = renderToStaticMarkup(React.createElement(HomepageStudySection));
  assert.ok(homeStudyMarkup.includes('Explore All 11 Workbooks'));
  assert.ok(homeStudyMarkup.includes('Trending'));

  // Landing page ₹50,00,000 virtual capital updates
  const tradingMarkup = renderToStaticMarkup(
    React.createElement(LandingTrading, { stocks: [], handleGetStarted: () => {} })
  );
  assert.ok(tradingMarkup.includes('scalable up to ₹50,00,000'));
  assert.ok(tradingMarkup.includes('₹50 Lakhs'));
  assert.ok(tradingMarkup.includes('₹1,00,000 – ₹50,00,000'));
  assert.ok(!tradingMarkup.includes('₹10,00,000'));

  const appsMarkup = renderToStaticMarkup(
    React.createElement(LearningSection, { onStartTrading: () => {} })
  );
  assert.ok(appsMarkup.includes('₹50,00,000'));
  assert.ok(appsMarkup.includes('Up to ₹50L Virtual Cash'));

  const gateSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/AuthGatePlaceholder.tsx'),
    'utf-8'
  );
  assert.ok(gateSource.includes('up to ₹50,00,000 in virtual capital'));
  assert.ok(gateSource.includes('Up to ₹50L virtual cash'));
  assert.ok(!gateSource.includes('₹10,00,000'));

  const firstBook = STUDY_BOOKS_CATALOG[0];
  const doc = await loadStudyBookDocument(firstBook.slug);
  const sheetMarkup = renderToStaticMarkup(
    React.createElement(StudyBookSheet, {
      book: firstBook,
      page: doc.pages[2],
      paperTheme: 'white',
      side: 'left',
      onJumpToPage: () => {},
    })
  );
  assert.ok(sheetMarkup.includes('LEARNING OBJECTIVES:'));

  const blueprintDoc = await loadStudyBookDocument(blueprint.slug);
  const coverMarkup = renderToStaticMarkup(
    React.createElement(StudyBookSheet, {
      book: blueprint,
      page: blueprintDoc.pages[0],
      paperTheme: 'white',
      side: 'right',
      onJumpToPage: () => {},
    })
  );
  assert.ok(coverMarkup.includes('Trending'));

  assert.deepEqual(getBookSpreadSlots(1, true, 28), { leftPage: null, rightPage: 1, shiftPercent: -25 });
  assert.deepEqual(getBookSpreadSlots(2, true, 28), { leftPage: 2, rightPage: 3, shiftPercent: 0 });
  assert.deepEqual(getBookSpreadSlots(28, true, 28), { leftPage: 28, rightPage: null, shiftPercent: 25 });
  assert.equal(normalizeBookAnchor(3, true, 28), 2);
  assert.equal(getAdjacentAnchor(1, 'next', true, 28), 2);
  assert.equal(getAdjacentAnchor(2, 'prev', true, 28), 1);

  playPageFlipSound('next');
  const stageMarkup = renderToStaticMarkup(
    React.createElement(StudyFlipbookStage, {
      book: firstBook,
      documentData: doc,
      currentAnchor: 2,
      displayAnchor: 4,
      flipState: { id: 1, fromAnchor: 2, toAnchor: 4, direction: 'next' },
      isDesktopSpread: true,
      paperTheme: 'white',
      soundEnabled: true,
      zoomPercent: 100,
      canGoPrev: true,
      canGoNext: true,
      isFullscreen: false,
      onPrev: () => {},
      onNext: () => {},
      onJumpToPage: () => {},
      onCommitDragTurn: () => {},
      onToggleFullscreen: () => {},
    })
  );
  assert.ok(stageMarkup.includes('study-book-perspective'));
  assert.ok(stageMarkup.includes('study-leaf-turn-next'));

  const toolbarMarkup = renderToStaticMarkup(
    React.createElement(StudyReaderToolbar, {
      book: firstBook,
      viewMode: 'book',
      onViewModeChange: () => {},
      paperTheme: 'white',
      onPaperThemeChange: () => {},
      zoomPercent: 100,
      onZoomOut: () => {},
      onZoomIn: () => {},
      onOpenDrawer: () => {},
      onPrint: () => {},
      soundEnabled: true,
      onToggleSound: () => {},
      isFullscreen: false,
      onToggleFullscreen: () => {},
    })
  );
  assert.ok(toolbarMarkup.includes('Mute page flip sound'));
});
