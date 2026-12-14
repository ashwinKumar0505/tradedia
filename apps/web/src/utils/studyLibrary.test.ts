import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StudyBookSheet } from '../features/study/components/StudyBookSheet';
import { StudyFlipbookStage } from '../features/study/components/StudyFlipbookStage';
import { StudyReaderToolbar } from '../features/study/components/StudyReaderToolbar';
import { loadStudyBookDocument } from '../features/study/data/loadStudyBook';
import {
  getAllStudyRoutes,
  STUDY_BOOKS_CATALOG,
} from '../features/study/data/studyCatalog';
import {
  getAdjacentAnchor,
  getBookSpreadSlots,
  normalizeBookAnchor,
} from '../features/study/hooks/useStudyReaderState';
import { StudyHubPage } from '../features/study/pages/StudyHubPage';
import { playPageFlipSound } from '../features/study/utils/pageFlipSound';
import { getStudyRouteParams } from '../lib/routePaths';
import { resolveRouteSeo } from '../lib/seo/routeMetadata';
import { renderSeoHtml } from '../server/seo/htmlRenderer';
import { getSitemapEntries, renderRobotsTxt } from '../server/seo/sitemapAndRobots';

test('all four study workbooks have 28 consecutive pages and aligned chapter ranges', async () => {
  assert.equal(STUDY_BOOKS_CATALOG.length, 4);
  assert.equal(getAllStudyRoutes().length, 29);

  for (const book of STUDY_BOOKS_CATALOG) {
    const doc = await loadStudyBookDocument(book.slug);
    assert.equal(doc.slug, book.slug);
    assert.equal(doc.pages.length, book.totalPages, `${book.slug} page count mismatch`);
    assert.equal(doc.pages.length, 28, `${book.slug} should have 28 pages`);
    assert.ok(doc.glossary.length >= 6, `${book.slug} should include glossary entries`);

    doc.pages.forEach((pg, idx) => {
      assert.equal(pg.pageNumber, idx + 1, `${book.slug} page numbering broke at index ${idx}`);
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
    }
  }
});

test('/study route parser, SEO metadata, structured data, sitemap, and robots.txt are complete', () => {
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
  assert.ok(JSON.stringify(hubSeo.structuredData).includes('"@type":"FAQPage"'));

  const bookSeo = resolveRouteSeo('/study/stock-market-fundamentals');
  assert.equal(bookSeo.statusCode, 200);
  assert.equal(bookSeo.kind, 'study-book');
  assert.ok(JSON.stringify(bookSeo.structuredData).includes('"Course"'));
  assert.ok(JSON.stringify(bookSeo.structuredData).includes('"Book"'));

  const chapterSeo = resolveRouteSeo('/study/fundamental-analysis/key-financial-ratios-and-valuation');
  assert.equal(chapterSeo.statusCode, 200);
  assert.equal(chapterSeo.kind, 'study-chapter');
  assert.ok(JSON.stringify(chapterSeo.structuredData).includes('"@type":"LearningResource"'));

  const missingBook = resolveRouteSeo('/study/does-not-exist');
  assert.equal(missingBook.statusCode, 404);
  assert.equal(missingBook.indexable, false);

  const missingChapter = resolveRouteSeo('/study/technical-analysis/not-a-chapter');
  assert.equal(missingChapter.statusCode, 404);
  assert.equal(missingChapter.indexable, false);

  const sitemapLocs = new Set(getSitemapEntries().map((e) => e.loc));
  for (const route of getAllStudyRoutes()) {
    assert.ok(
      sitemapLocs.has(`https://www.tradedia.in${route}`),
      `Missing ${route} in sitemap.xml`
    );
  }
  assert.ok(renderRobotsTxt({ host: 'www.tradedia.in' }).includes('Allow: /study'));
});

test('prerendered crawler HTML and React components render semantic textbook markup', async () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  const chapterSeo = resolveRouteSeo('/study/risk-management-and-psychology/position-sizing-and-capital-preservation');
  const renderedHtml = renderSeoHtml(indexHtml, chapterSeo);

  assert.ok(renderedHtml.includes('<link rel="canonical" href="https://www.tradedia.in/study/risk-management-and-psychology/position-sizing-and-capital-preservation" />'));
  assert.ok(renderedHtml.includes('Chapter 1: Position Sizing &amp; Capital Preservation Math'));
  assert.ok(renderedHtml.includes('Universal Position Sizing Formula'));

  const hubMarkup = renderToStaticMarkup(React.createElement(StudyHubPage));
  assert.ok(hubMarkup.includes('Stock Market Fundamentals'));
  assert.ok(hubMarkup.includes('Technical Analysis &amp; Price Action'));
  assert.ok(hubMarkup.includes('Fundamental Analysis &amp; Valuation'));
  assert.ok(hubMarkup.includes('Risk Management, Psychology &amp; F&amp;O Basics'));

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
  assert.ok(sheetMarkup.includes('1.1'));

  // Closed front cover start, even-left/odd-right spreads, and closed back cover geometry
  assert.deepEqual(getBookSpreadSlots(1, true, 28), { leftPage: null, rightPage: 1, shiftPercent: -25 });
  assert.deepEqual(getBookSpreadSlots(2, true, 28), { leftPage: 2, rightPage: 3, shiftPercent: 0 });
  assert.deepEqual(getBookSpreadSlots(28, true, 28), { leftPage: 28, rightPage: null, shiftPercent: 25 });
  assert.equal(normalizeBookAnchor(3, true, 28), 2);
  assert.equal(getAdjacentAnchor(1, 'next', true, 28), 2);
  assert.equal(getAdjacentAnchor(2, 'prev', true, 28), 1);

  const closedCoverMarkup = renderToStaticMarkup(
    React.createElement(StudyFlipbookStage, {
      book: firstBook,
      documentData: doc,
      currentAnchor: 1,
      displayAnchor: 1,
      flipState: null,
      isDesktopSpread: true,
      paperTheme: 'white',
      soundEnabled: true,
      zoomPercent: 100,
      canGoPrev: false,
      canGoNext: true,
      isFullscreen: false,
      onPrev: () => {},
      onNext: () => {},
      onJumpToPage: () => {},
      onCommitDragTurn: () => {},
      onToggleFullscreen: () => {},
    })
  );
  assert.ok(closedCoverMarkup.includes('translateX(-25%)'));
  assert.ok(closedCoverMarkup.includes('study-peel-tr'));
  assert.ok(closedCoverMarkup.includes('1 / 28'));

  const backCoverMarkup = renderToStaticMarkup(
    React.createElement(StudyBookSheet, {
      book: firstBook,
      page: doc.pages[27],
      paperTheme: 'white',
      side: 'left',
      onJumpToPage: () => {},
    })
  );
  assert.ok(backCoverMarkup.includes('Back Cover'));
  assert.ok(backCoverMarkup.includes('/images/landing/logo-96.png'));
  assert.ok(backCoverMarkup.includes('Start Free NSE Paper Trading'));
  assert.ok(backCoverMarkup.includes('/paper-trading-india'));
  assert.ok(backCoverMarkup.includes('/stock-screener'));

  // 3D double-sided hinged leaf renders during an active flip + sound toggle in toolbar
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
  assert.ok(stageMarkup.includes('study-leaf-back-next'));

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
