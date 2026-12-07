import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  EducationalDisclaimer,
  type EducationalDisclaimerVariant,
} from '../components/common/EducationalDisclaimer';
import { LegalPage } from '../components/LegalPages';
import { LandingFooter } from '../components/landing/LandingFooter';
import { LandingScreener } from '../components/landing/LandingScreener';
import { GuessChartLandingPage } from '../features/feature-landing/pages/GuessChartLandingPage';
import { PaperTradingLandingPage } from '../features/feature-landing/pages/PaperTradingLandingPage';
import { ScreenerLandingPage } from '../features/feature-landing/pages/ScreenerLandingPage';
import { ScreenerPillarLandingPage } from '../features/feature-landing/pages/ScreenerPillarLandingPage';
import { ChartPatternsPdfPage } from '../features/resources/pages/ChartPatternsPdfPage';
import ScreenerLayout from '../features/screener/components/ScreenerLayout.jsx';
import { StockProfitCalculatorPage } from '../features/tools/pages/StockProfitCalculatorPage';

const ScreenerLayoutCmp = ScreenerLayout as unknown as React.ComponentType<Record<string, unknown>>;

test('EducationalDisclaimer renders compact dark-green theme, info icon, SEBI disclosure, and disclaimer link for every variant', () => {
  const variants: EducationalDisclaimerVariant[] = [
    'general',
    'footer',
    'stock-analysis',
    'swing-screener',
    'intraday-screener',
    'paper-trading',
    'calculator',
  ];

  for (const variant of variants) {
    const html = renderToStaticMarkup(React.createElement(EducationalDisclaimer, { variant }));
    assert.match(html, /role="note"/);
    assert.ok(html.includes(`data-disclaimer-variant="${variant}"`));
    assert.ok(html.includes('lucide-info'), `Variant ${variant} must use Info icon`);
    assert.ok(!html.includes('amber-'), `Variant ${variant} must not use amber/yellow styling`);
    assert.ok(!html.includes('triangle-alert'), `Variant ${variant} must not use warning triangle icon`);
    assert.match(html, /not (SEBI registered|registered with (the Securities and Exchange Board of India \(SEBI\)|SEBI))/i);
    assert.ok(html.includes('href="/disclaimer"'), `Variant ${variant} must link to /disclaimer`);
  }

  const darkHtml = renderToStaticMarkup(
    React.createElement(EducationalDisclaimer, { variant: 'paper-trading', surface: 'dark', compact: true })
  );
  assert.ok(darkHtml.includes('bg-[#10221A]/90'));
  assert.ok(darkHtml.includes('border-[#1E3A2D]'));
});

test('LandingFooter replaces yellow banner and uses EducationalDisclaimer for the detailed SEBI footer disclaimer', () => {
  const footerHtml = renderToStaticMarkup(React.createElement(LandingFooter));
  assert.ok(!footerHtml.includes('bg-amber-50'));
  assert.ok(!footerHtml.includes('triangle-alert'));
  assert.ok(footerHtml.includes('data-disclaimer-variant="footer"'));
  assert.ok(footerHtml.includes('lucide-info'));
  assert.ok(footerHtml.includes('Disclaimer:</strong>'));
  assert.ok(footerHtml.includes('not registered with the Securities and Exchange Board of India (SEBI)'));
  assert.ok(footerHtml.includes('href="/disclaimer"'));
  assert.ok(footerHtml.includes('>SEBI Disclaimer</a>'));
});

test('Full SEBI Disclaimer page remains intact with statutory disclosures and navigation links', () => {
  const html = renderToStaticMarkup(React.createElement(LegalPage, { kind: 'disclaimer' }));
  assert.ok(html.includes('SEBI &amp; Market Risk Disclaimer'));
  assert.ok(html.includes('1. No Investment Advice or Recommendations'));
  assert.ok(html.includes('2. Virtual Paper Trading Simulation'));
  assert.ok(html.includes('3. Market Risk'));
  assert.ok(html.includes('NOT a SEBI-registered Research Analyst, Investment Adviser, or Stock Broker'));
});

test('Public feature, screener, simulator, calculator, and homepage sections display a single non-repetitive EducationalDisclaimer close to content', () => {
  const pages: Array<{ name: string; html: string }> = [
    { name: '/paper-trading-india', html: renderToStaticMarkup(React.createElement(PaperTradingLandingPage)) },
    { name: '/stock-screener', html: renderToStaticMarkup(React.createElement(ScreenerLandingPage)) },
    {
      name: '/swing-trading-stock-screener',
      html: renderToStaticMarkup(React.createElement(ScreenerPillarLandingPage, { kind: 'swing' })),
    },
    {
      name: '/intraday-stock-screener',
      html: renderToStaticMarkup(React.createElement(ScreenerPillarLandingPage, { kind: 'intraday' })),
    },
    {
      name: '/stock-technical-analysis',
      html: renderToStaticMarkup(React.createElement(ScreenerPillarLandingPage, { kind: 'analysis' })),
    },
    { name: '/tools/stock-profit-calculator', html: renderToStaticMarkup(React.createElement(StockProfitCalculatorPage)) },
    { name: '/guess-the-chart', html: renderToStaticMarkup(React.createElement(GuessChartLandingPage)) },
    { name: '/chart-patterns-pdf', html: renderToStaticMarkup(React.createElement(ChartPatternsPdfPage)) },
  ];

  for (const page of pages) {
    const inlineDisclaimerCount =
      (page.html.match(/data-disclaimer-variant="(?!footer")[^"]+"/g) || []).length;
    assert.equal(
      inlineDisclaimerCount,
      1,
      `Expected exactly 1 inline EducationalDisclaimer on ${page.name}, found ${inlineDisclaimerCount}`
    );
    assert.equal(
      (page.html.match(/data-disclaimer-variant="footer"/g) || []).length,
      1,
      `Expected exactly 1 footer EducationalDisclaimer on ${page.name}`
    );
    assert.ok(!page.html.includes('border-amber-500/25 bg-amber-500/10'), `No yellow disclaimer box on ${page.name}`);
  }

  // Homepage screener showcase includes a single compact disclosure
  const homeScreenerHtml = renderToStaticMarkup(
    React.createElement(LandingScreener, {
      stocks: [],
      handleLaunchTradeStock: () => {},
    })
  );
  assert.equal((homeScreenerHtml.match(/data-disclaimer-variant="/g) || []).length, 1);

  // ScreenerLayout no longer appends a duplicate bottom ResearchDisclaimer
  const layoutHtml = renderToStaticMarkup(
    React.createElement(ScreenerLayoutCmp, {
      children: React.createElement(EducationalDisclaimer, { variant: 'swing-screener', compact: true }),
    })
  );
  assert.equal((layoutHtml.match(/data-disclaimer-variant="/g) || []).length, 1);
  assert.ok(!layoutHtml.includes('sc-disclaimer'));
});
