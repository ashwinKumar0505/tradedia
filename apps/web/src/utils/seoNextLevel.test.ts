import assert from 'node:assert/strict';
import fs from 'node:fs';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Socket } from 'node:net';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Express } from 'express';
import { PaperTradingLandingPage } from '../features/feature-landing/pages/PaperTradingLandingPage';
import { ScreenerPillarLandingPage } from '../features/feature-landing/pages/ScreenerPillarLandingPage';
import { estimateDemoOrderCharges } from '../features/feature-landing/utils/paperDemoSimulation';
import { HELP_ARTICLES } from '../features/help/data';
import { HelpArticlePage } from '../features/help/pages/HelpArticlePage';
import { HelpCenterHubPage } from '../features/help/pages/HelpCenterHubPage';
import { StockProfitCalculatorPage } from '../features/tools/pages/StockProfitCalculatorPage';
import { calculateStockProfit } from '../features/tools/utils/profitCalculatorMath';
import { OrderConfirmationModal } from '../features/virtual-trading/components/OrderConfirmationModal';
import { shouldFetchTradingMarketData } from '../features/virtual-trading/hooks/useMarketQuotes';
import { getSanitizedPageTitle, sanitizePagePath } from '../lib/analytics/sanitize';
import { extractHashFromPath, parseHashTargetId, scrollToHashTarget } from '../lib/navigation';
import { CANONICAL_ORIGIN } from '../lib/seo/constants';
import { resolveRouteSeo } from '../lib/seo/routeMetadata';
import { createExpressApp } from '../server/app';
import { createProductionPageMiddleware } from '../server/seo/seoRoutes';
import { DurableStore } from '../server/storage/durableStore';

function invokeExpress(
  app: Express,
  urlPath: string,
  headers: Record<string, string> = {}
): Promise<{ status: number; headers: Record<string, string>; body: string }> {
  return new Promise((resolve, reject) => {
    const socket = new Socket();
    const chunks: Buffer[] = [];
    const req = new IncomingMessage(socket);
    req.url = urlPath;
    req.method = 'GET';
    req.headers = Object.fromEntries(
      Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])
    );

    const res = new ServerResponse(req);
    res.assignSocket(socket);
    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);

    res.write = ((chunk: unknown) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      return true;
    }) as typeof origWrite;

    res.end = ((chunk?: unknown) => {
      if (chunk && typeof chunk !== 'function') {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
      }
      const rawHeaders = res.getHeaders();
      const outHeaders: Record<string, string> = {};
      for (const [k, v] of Object.entries(rawHeaders)) {
        if (v !== undefined) outHeaders[k.toLowerCase()] = Array.isArray(v) ? v.join(', ') : String(v);
      }
      res.emit('finish');
      resolve({ status: res.statusCode, headers: outHeaders, body: Buffer.concat(chunks).toString('utf8') });
      return res;
    }) as typeof origEnd;

    const handler = app as unknown as (
      request: IncomingMessage,
      response: ServerResponse,
      next: (err?: unknown) => void
    ) => void;
    handler(req, res, (err?: unknown) => {
      if (err) reject(err);
    });
  });
}

test('new Help Center, Screener Pillars, Interactive Demo, and Profit Calculator render cleanly with footer and contextual SEBI disclosures', () => {
  const renderedPages: Array<{
    name: string;
    html: string;
    expectedText: string;
    expectedDisclaimerVariant?: string;
  }> = [
    {
      name: '/help',
      html: renderToStaticMarkup(React.createElement(HelpCenterHubPage)),
      expectedText: 'How to Use',
    },
    ...HELP_ARTICLES.map((article) => ({
      name: `/help/${article.slug}`,
      html: renderToStaticMarkup(React.createElement(HelpArticlePage, { slug: article.slug })),
      expectedText: article.title.replace(/&/g, '&amp;'),
    })),
    {
      name: '/paper-trading-india',
      html: renderToStaticMarkup(React.createElement(PaperTradingLandingPage)),
      expectedText: 'Watch How Paper Trading Works on Tradedia',
      expectedDisclaimerVariant: 'paper-trading',
    },
    {
      name: '/swing-trading-stock-screener',
      html: renderToStaticMarkup(React.createElement(ScreenerPillarLandingPage, { kind: 'swing' })),
      expectedText: 'Swing Trading Stock Screener',
      expectedDisclaimerVariant: 'swing-screener',
    },
    {
      name: '/intraday-stock-screener',
      html: renderToStaticMarkup(React.createElement(ScreenerPillarLandingPage, { kind: 'intraday' })),
      expectedText: 'Intraday Stock Screener',
      expectedDisclaimerVariant: 'intraday-screener',
    },
    {
      name: '/stock-technical-analysis',
      html: renderToStaticMarkup(React.createElement(ScreenerPillarLandingPage, { kind: 'analysis' })),
      expectedText: 'How the AI Confidence Score (0–100) Is Measured',
      expectedDisclaimerVariant: 'stock-analysis',
    },
    {
      name: '/tools/stock-profit-calculator',
      html: renderToStaticMarkup(React.createElement(StockProfitCalculatorPage)),
      expectedText: 'Stock Profit',
      expectedDisclaimerVariant: 'calculator',
    },
  ];

  for (const page of renderedPages) {
    assert.ok(page.html.includes('<h1'), `Missing H1 on ${page.name}`);
    assert.ok(page.html.includes(page.expectedText), `Missing expected content on ${page.name}`);
    assert.ok(
      page.html.includes('not registered with the Securities and Exchange Board of India (SEBI)'),
      `Missing detailed footer SEBI disclaimer on ${page.name}`
    );
    assert.ok(page.html.includes('href="/disclaimer"'), `Missing full SEBI Disclaimer link on ${page.name}`);
    assert.ok(!page.html.includes('bg-amber-50/90'), `Legacy yellow footer banner must not render on ${page.name}`);
    if (page.expectedDisclaimerVariant) {
      const inlineMatches =
        (page.html.match(/data-disclaimer-variant="(?!footer")[^"]+"/g) || []);
      assert.equal(inlineMatches.length, 1, `Expected exactly 1 contextual EducationalDisclaimer on ${page.name}`);
      assert.ok(
        page.html.includes(`data-disclaimer-variant="${page.expectedDisclaimerVariant}"`),
        `Expected variant ${page.expectedDisclaimerVariant} on ${page.name}`
      );
      assert.ok(page.html.includes('lucide-info'), `Expected info icon in EducationalDisclaimer on ${page.name}`);
    }
    assert.ok(
      page.html.includes('data-disclaimer-variant="footer"'),
      `Expected EducationalDisclaimer footer variant on ${page.name}`
    );
    assert.ok(page.html.includes('aria-label="Breadcrumb"'), `Missing visible breadcrumbs on ${page.name}`);
    assert.ok(!page.html.includes('TradeDia'), `Unexpected TradeDia casing on ${page.name}`);
  }
});

test('Express serves SSR HTML, exact canonicals, JSON-LD, and 404s for all new public SEO routes', async () => {
  const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
  assert.ok(indexHtml.includes('<html lang="en-IN"'), 'index.html must declare lang="en-IN"');

  const app = createExpressApp(new DurableStore({ inMemoryOnly: true }));
  app.use(
    createProductionPageMiddleware(process.cwd(), {
      templateHtml: indexHtml,
      env: { NODE_ENV: 'production' },
    })
  );

  const newRoutes = [
    '/help',
    '/help/first-paper-trade',
    '/help/cnc-vs-mis',
    '/help/virtual-capital',
    '/help/paper-trading-charges',
    '/help/is-paper-trading-legal-in-india',
    '/help/is-tradedia-free',
    '/help/order-types-explained',
    '/help/nse-market-timings-and-amo',
    '/help/paper-trading-on-mobile',
    '/swing-trading-stock-screener',
    '/intraday-stock-screener',
    '/stock-technical-analysis',
    '/tools/stock-profit-calculator',
  ];

  for (const route of newRoutes) {
    const res = await invokeExpress(app, route, { Host: 'www.tradedia.in' });
    assert.equal(res.status, 200, `Expected 200 for ${route}`);
    assert.equal(res.headers['x-robots-tag'], undefined, `Public route ${route} must not have X-Robots-Tag`);
    assert.ok(
      res.body.includes(`<link rel="canonical" href="${CANONICAL_ORIGIN}${route}" />`),
      `Missing canonical on ${route}`
    );
    assert.ok(res.body.includes('"@type":"BreadcrumbList"'), `Missing BreadcrumbList JSON-LD on ${route}`);
    assert.ok(res.body.includes('<h1>'), `Missing crawler H1 on ${route}`);
    if (route === '/stock-technical-analysis') {
      assert.ok(
        res.body.includes('How the AI Confidence Score (0–100) Is Measured'),
        'SSR HTML for /stock-technical-analysis must include AI Confidence Score methodology'
      );
      assert.ok(
        res.body.includes('Up to 25 pts') && res.body.includes('Up to 32 pts'),
        'SSR HTML for /stock-technical-analysis must include scoring pillar weights'
      );
    }
    assert.equal(sanitizePagePath(route), route, `GA4 sanitizer must allow ${route}`);
    assert.ok(getSanitizedPageTitle(route).includes('Tradedia'), `GA4 title must include Tradedia for ${route}`);
  }

  const badHelp = await invokeExpress(app, '/help/non-existent-guide', { Host: 'www.tradedia.in' });
  assert.equal(badHelp.status, 404);
  assert.equal(sanitizePagePath('/help/non-existent-guide'), '/not-found');

  // Verify 3-level breadcrumb hierarchy for screener child pages
  const swingSeo = resolveRouteSeo('/swing-trading-stock-screener');
  const crumbNode = swingSeo.structuredData?.['@graph'].find((n) => n['@type'] === 'BreadcrumbList');
  assert.ok(crumbNode);
  assert.equal((crumbNode.itemListElement as unknown[]).length, 3);
});

test('synthetic demo charge estimator and INR stock profit calculator compute accurate figures', () => {
  const deliveryEstimate = estimateDemoOrderCharges({
    price: 442,
    quantity: 10,
    mode: 'delivery',
    side: 'buy',
  });
  assert.equal(deliveryEstimate.turnover, 4420);
  assert.equal(deliveryEstimate.marginRequired, 4420);
  assert.ok(deliveryEstimate.totalCharges > 0);

  const intradayEstimate = estimateDemoOrderCharges({
    price: 1000,
    quantity: 10,
    mode: 'intraday',
    side: 'buy',
  });
  assert.equal(intradayEstimate.turnover, 10000);
  assert.equal(intradayEstimate.marginRequired, 2000);
  assert.equal(intradayEstimate.stt, 0);

  // Worked delivery swing example: 50 shares, buy ₹440, sell ₹466.40, fees ₹105
  const longCalc = calculateStockProfit({
    direction: 'long',
    buyPrice: 440,
    sellPrice: 466.4,
    quantity: 50,
    totalFees: 105,
  });
  assert.equal(longCalc.valid, true);
  assert.equal(longCalc.buyValue, 22000);
  assert.equal(longCalc.sellValue, 23320);
  assert.equal(longCalc.grossPnl, 1320);
  assert.equal(longCalc.netPnl, 1215);
  assert.equal(longCalc.grossReturnPct, 6);
  assert.equal(longCalc.netReturnPct, 5.52);
  assert.equal(longCalc.breakevenExitPrice, 442.1);

  // Worked short intraday example: sell ₹1000, buy back ₹980, 50 shares, fees ₹70
  const shortCalc = calculateStockProfit({
    direction: 'short',
    buyPrice: 980,
    sellPrice: 1000,
    quantity: 50,
    totalFees: 70,
  });
  assert.equal(shortCalc.valid, true);
  assert.equal(shortCalc.grossPnl, 1000);
  assert.equal(shortCalc.netPnl, 930);
  assert.equal(shortCalc.breakevenExitPrice, 998.6);

  // Fractional share quantities (e.g. 1.9) must be flagged rather than silently floored to 1
  const fractionalCalc = calculateStockProfit({
    direction: 'long',
    buyPrice: 440,
    sellPrice: 466.4,
    quantity: 1.9,
    totalFees: 0,
  });
  assert.equal(fractionalCalc.valid, false);
  assert.ok(fractionalCalc.quantityError?.includes('whole number'));
});

test('public and signed-out SEO routes never initiate trading market-data fetches', () => {
  for (const publicRoute of [
    '/',
    '/paper-trading-india',
    '/stock-screener',
    '/swing-trading-stock-screener',
    '/intraday-stock-screener',
    '/stock-technical-analysis',
    '/help',
    '/help/first-paper-trade',
    '/tools/stock-profit-calculator',
    '/learn',
    '/blog',
    '/pricing',
  ]) {
    assert.equal(shouldFetchTradingMarketData(publicRoute, false), false);
    assert.equal(shouldFetchTradingMarketData(publicRoute, true), false);
  }
  assert.equal(shouldFetchTradingMarketData('/trade', false), false);
  assert.equal(shouldFetchTradingMarketData('/trade/RELIANCE', false), false);
  assert.equal(shouldFetchTradingMarketData('/trade', true), true);
  assert.equal(shouldFetchTradingMarketData('/trade/RELIANCE', true), true);
  assert.equal(extractHashFromPath('/paper-trading-india#demo'), '#demo');
  assert.equal(extractHashFromPath('/help/first-paper-trade'), '');
  assert.equal(parseHashTargetId('#demo'), 'demo');
  assert.equal(parseHashTargetId('#%'), '');
  assert.equal(parseHashTargetId('#%E0%A4%A'), '');
  assert.doesNotThrow(() => scrollToHashTarget('#%'));
});

test('optimized WebP hero illustrations exist for all three screener pillar pages', () => {
  for (const filename of ['swing-screener.webp', 'intraday-screener.webp', 'stock-analysis.webp']) {
    const filePath = path.resolve(process.cwd(), 'public/images/landing', filename);
    assert.equal(fs.existsSync(filePath), true, `Missing hero WebP asset: ${filename}`);
    const stat = fs.statSync(filePath);
    assert.ok(stat.size > 50_000 && stat.size < 450_000, `Unexpected WebP size (${stat.size}) for ${filename}`);
  }
});

test('OrderConfirmationModal renders accessible review dialog for Buy and Schedule Buy flows', () => {
  const scheduledHtml = renderToStaticMarkup(
    React.createElement(OrderConfirmationModal, {
      open: true,
      stock: {
        symbol: 'TATAMOTORS',
        name: 'Tata Motors Passenger Vehicles Ltd.',
        sector: 'Auto',
        exchange: 'NSE',
        price: 260.65,
        previousClose: 259,
        change: 1.65,
        changePercent: 0.64,
        open: 259,
        high: 260.75,
        low: 256.75,
        close: 260.65,
        volume: 5448262,
        week52High: 320,
        week52Low: 220,
        fundamentals: {
          available: false,
          source: 'unavailable',
          marketCap: null,
          peRatio: null,
          pbRatio: null,
          industryPe: null,
          debtToEquity: null,
          roe: null,
          divYield: null,
          eps: null,
          bookValue: null,
        },
        sparkline: [259, 260.65],
        about: 'Sample',
      },
      action: 'BUY',
      product: 'DELIVERY',
      exchange: 'NSE',
      orderType: 'MARKET',
      qty: 20,
      effPrice: 260.65,
      limitPrice: 260.65,
      triggerPrice: 0,
      value: 5213,
      chargesTotal: 12,
      required: 5225,
      balance: 4999467,
      tradable: false,
      accent: '#00D09C',
      submitLabel: 'Schedule Buy',
      onCancel: () => {},
      onConfirm: () => {},
    })
  );
  assert.ok(scheduledHtml.includes('role="dialog"'));
  assert.ok(scheduledHtml.includes('Confirm Schedule Buy'));
  assert.ok(scheduledHtml.includes('TATAMOTORS'));
  assert.ok(scheduledHtml.includes('Delivery'));
  assert.ok(scheduledHtml.includes('Queued for next NSE session (9:15 AM IST)'));
  assert.ok(!scheduledHtml.includes('Market (Market'));
  assert.ok(scheduledHtml.includes('Cancel'));
});
