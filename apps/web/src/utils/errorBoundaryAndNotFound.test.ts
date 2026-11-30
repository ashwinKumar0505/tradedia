import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { ErrorFallbackPage } from '../components/common/ErrorFallbackPage';
import {
  attemptChunkRecoveryReload,
  isChunkLoadError,
} from '../lib/chunkErrorRecovery';
import { NotFoundPage } from '../pages/NotFoundPage';

test('chunkErrorRecovery detects Vite dynamic import failures and prevents reload loops via cooldown', () => {
  assert.equal(
    isChunkLoadError(
      new TypeError(
        'Failed to fetch dynamically imported module: https://www.tradedia.in/assets/LandingChallengePreview-B4NdxwOw.js'
      )
    ),
    true
  );
  assert.equal(isChunkLoadError(new Error('Importing a module script failed.')), true);
  assert.equal(isChunkLoadError(new Error('Unable to preload CSS for /assets/index.css')), true);
  assert.equal(isChunkLoadError(new Error('Cannot read properties of undefined')), false);
  assert.equal(isChunkLoadError(null), false);

  const backing = new Map<string, string>();
  const fakeStorage = {
    getItem: (k: string) => backing.get(k) ?? null,
    setItem: (k: string, v: string) => {
      backing.set(k, v);
    },
  };
  let reloads = 0;
  const reload = () => {
    reloads += 1;
  };

  assert.equal(attemptChunkRecoveryReload({ storage: fakeStorage, reload, now: 100_000 }), true);
  assert.equal(reloads, 1);

  // Within 15s cooldown: must NOT reload again
  assert.equal(attemptChunkRecoveryReload({ storage: fakeStorage, reload, now: 105_000 }), false);
  assert.equal(reloads, 1);

  // After cooldown expires: allowed once more
  assert.equal(attemptChunkRecoveryReload({ storage: fakeStorage, reload, now: 120_000 }), true);
  assert.equal(reloads, 2);
});

test('ErrorBoundary derives error state accurately and ErrorFallbackPage renders branded page and section variants', () => {
  const chunkState = ErrorBoundary.getDerivedStateFromError(
    new TypeError('Failed to fetch dynamically imported module: /assets/Foo.js')
  );
  assert.deepEqual(chunkState, { hasError: true, isChunkError: true });

  const genericState = ErrorBoundary.getDerivedStateFromError(new Error('Render crash'));
  assert.deepEqual(genericState, { hasError: true, isChunkError: false });

  const pageHtml = renderToStaticMarkup(
    React.createElement(ErrorFallbackPage, {
      isChunkError: false,
      showBrandHeader: true,
      onRetry: () => {},
    })
  );
  assert.match(pageHtml, /Something went wrong on this page/);
  assert.match(pageHtml, /Reload Page/);
  assert.match(pageHtml, /Try Again/);
  assert.match(pageHtml, /href="\/"/);
  assert.match(pageHtml, /href="\/paper-trading-india"/);
  assert.match(pageHtml, /#00B386|#00D09C/);
  assert.doesNotMatch(pageHtml, /TradeDia/);

  const chunkHtml = renderToStaticMarkup(
    React.createElement(ErrorFallbackPage, {
      isChunkError: true,
      variant: 'section',
    })
  );
  assert.match(chunkHtml, /A newer version of Tradedia is ready/);
  assert.match(chunkHtml, /Reload Page/);
  assert.doesNotMatch(chunkHtml, /Try Again/);
});

test('NotFoundPage renders branded 404 UI with candlestick graphic, core destination links, and footer', () => {
  const html = renderToStaticMarkup(React.createElement(NotFoundPage));
  assert.doesNotMatch(html, /ERROR 404/);
  assert.match(html, />404<\/span>/);
  assert.match(html, /<svg[^>]*viewBox="0 0 340 108"/);
  assert.match(html, /<h1[^>]*>Page Not Found<\/h1>/);
  assert.match(html, /Let&#x27;s get you back on track\./);
  assert.match(html, /Back to Home/);
  assert.match(html, /Go Back/);
  assert.match(html, /Explore Tradedia/);
  assert.match(html, /href="\/paper-trading-india"/);
  assert.match(html, /href="\/ai-stock-screener"/);
  assert.match(html, /href="\/learn"/);
  assert.match(html, /href="\/chart-patterns-pdf"/);
  assert.match(html, /not registered with the Securities and Exchange Board of India/i);
  assert.doesNotMatch(html, /TradeDia/);
});
