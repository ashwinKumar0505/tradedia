import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UserProfileDropdown } from '../components/navigation/UserProfileDropdown';
import {
  __resetAnalyticsRuntimeForTests,
  __setAnalyticsConfigForTests,
  trackPageView,
} from '../lib/analytics/ga4';
import { resolveRouteSeo } from '../lib/seo/routeMetadata';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';
import { buildAdminDashboardMetrics } from '../server/admin/adminDashboardService';
import { getAdminOperationsStatus } from '../server/admin/adminOperationsService';
import { parseAdminUsersQuery, queryAdminUsersPage } from '../server/admin/adminUsersService';
import { resolveOrCreateCanonicalUser } from '../server/auth/authService';
import { getSitemapEntries, renderRobotsTxt } from '../server/seo/sitemapAndRobots';
import { DurableStore } from '../server/storage/durableStore';

test('Admin routes are excluded from SEO indexing, sitemap, robots.txt, and GA4 page tracking', () => {
  for (const adminPath of ['/admin', '/admin/users', '/admin/users/u_123', '/admin/operations']) {
    const seo = resolveRouteSeo(adminPath);
    assert.equal(seo.statusCode, 200);
    assert.equal(seo.robots, 'noindex, nofollow');
    assert.equal(seo.indexable, false);
    assert.equal(seo.canonicalUrl, null);
  }

  const sitemapUrls = getSitemapEntries().map((e) => e.loc);
  assert.equal(sitemapUrls.some((u) => u.includes('/admin')), false);

  const robots = renderRobotsTxt({ host: 'www.tradedia.in' });
  assert.ok(robots.includes('Disallow: /admin'));

  __resetAnalyticsRuntimeForTests();
  __setAnalyticsConfigForTests({ measurementId: 'G-TEST12345', isProduction: true, enabled: true });
  assert.equal(trackPageView({ origin: 'https://www.tradedia.in', pathname: '/admin' }), false);
  assert.equal(trackPageView({ origin: 'https://www.tradedia.in', pathname: '/admin/users' }), false);
  __resetAnalyticsRuntimeForTests();
});

test('UserProfileDropdown hides Admin Panel from regular users and shows it only for admins', () => {
  const baseProps = {
    user: {
      name: 'Founder Admin',
      email: 'founder@tradedia.in',
      uid: 'u_admin',
      authProvider: 'google' as const,
      initialCash: 100000,
      createdAt: 1700000000000,
    },
    balance: 100000,
    planConfig: SUBSCRIPTION_PLANS.free,
    subscriptionTier: 'free' as const,
    tierBadgeClass: 'bg-slate-200',
    onClose: () => {},
    onOpenWallet: () => {},
    onLogOut: () => {},
  };

  const regularHtml = renderToStaticMarkup(React.createElement(UserProfileDropdown, baseProps));
  assert.equal(regularHtml.includes('Admin Panel'), false);

  const adminHtml = renderToStaticMarkup(
    React.createElement(UserProfileDropdown, { ...baseProps, isAdmin: true })
  );
  assert.equal(adminHtml.includes('Admin Panel'), true);
});

test('Operations service aggregates FastAPI scanner health and degrades gracefully when unreachable', async () => {
  const store = new DurableStore({ inMemoryOnly: true });

  const healthyOps = await getAdminOperationsStatus({
    actorUid: 'admin_1',
    store,
    deduplicate: false,
    env: { NODE_ENV: 'production', SCREENER_BACKEND_URL: 'http://analytics.internal:8000/api/v1', SERVICE_AUTH_SECRET: 'test-secret-1234567890' },
    fetchFn: (async () =>
      new Response(
        JSON.stringify({
          status: 'ok',
          version: '2.0.0',
          provider: 'upstox',
          memory: { rss_mb: 142.5 },
          scheduler: { enabled: true, running: true, last_tick_at_ist: '2026-12-08 10:30:00 IST', last_action: 'intraday_scan', last_error: null },
          swing_scanner: { status: 'HEALTHY', freshness: 'FRESH', stocks_analyzed: 498, stocks_attempted: 500, coverage_pct: 99.6, signals_count: 0 },
          intraday_scanner: { status: 'MARKET_CLOSED', freshness: 'CURRENT_SESSION_CLOSED', stocks_analyzed: 100, stocks_attempted: 100, coverage_pct: 100.0, signals_count: 4 },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )) as typeof fetch,
  });

  assert.equal(healthyOps.webService.status, 'ok');
  assert.equal(healthyOps.analyticsService.status, 'ok');
  assert.equal(healthyOps.swingScanner.status, 'HEALTHY');
  assert.equal(healthyOps.swingScanner.signalsCount, 0);
  assert.equal(healthyOps.intradayScanner.status, 'MARKET_CLOSED');
  assert.equal(healthyOps.firestore.status, 'in_memory');

  const degradedOps = await getAdminOperationsStatus({
    actorUid: 'admin_1',
    store,
    deduplicate: false,
    env: { NODE_ENV: 'production', SCREENER_BACKEND_URL: 'http://analytics.internal:8000/api/v1' },
    fetchFn: (async () => {
      throw new Error('ECONNREFUSED');
    }) as typeof fetch,
  });
  assert.equal(degradedOps.analyticsService.status, 'unreachable');
  assert.equal(degradedOps.swingScanner.status, 'UNAVAILABLE');
  assert.ok(degradedOps.analyticsService.error);
});

test('Performance benchmark: 1,000-user dashboard and paginated user queries stay fast and compact', () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const now = Date.UTC(2026, 11, 8, 6, 30, 0);
  const dayMs = 24 * 60 * 60 * 1000;

  for (let i = 0; i < 1000; i += 1) {
    const u = resolveOrCreateCanonicalUser(
      { preferredUid: `u_bench_${i}`, email: `trader${i}@example.com`, name: `Trader ${i}`, authProvider: i % 2 === 0 ? 'google' : 'email' },
      store,
      now - (i % 45) * dayMs
    );
    if (i % 10 === 0) {
      u.subscriptionTier = 'advanced';
      u.subscriptionExpiresAt = now + 30 * dayMs;
    } else if (i % 4 === 0) {
      u.subscriptionTier = 'beginner';
      u.subscriptionExpiresAt = now + 15 * dayMs;
    }
    if (i % 3 === 0) {
      u.firstPaperTradeAt = now - 2 * dayMs;
      u.lastPaperTradeAt = now - dayMs;
      u.paperTradeExecutionCount = 4;
    }
  }

  const t0 = performance.now();
  const dash = buildAdminDashboardMetrics(store, '30d', now);
  const dashMs = performance.now() - t0;
  const dashBytes = Buffer.byteLength(JSON.stringify(dash), 'utf8');

  const t1 = performance.now();
  const usersPage = queryAdminUsersPage(store, parseAdminUsersQuery({ q: 'trader1', pageSize: '25' }), now);
  const usersMs = performance.now() - t1;
  const usersBytes = Buffer.byteLength(JSON.stringify(usersPage), 'utf8');

  assert.equal(dash.userGrowth.totalUsers, 1000);
  assert.ok(dashMs < 250, `Expected dashboard < 250ms, got ${dashMs.toFixed(2)}ms`);
  assert.ok(dashBytes < 10_000, `Expected compact dashboard payload < 10KB, got ${dashBytes}B`);
  assert.ok(usersMs < 250, `Expected users query < 250ms, got ${usersMs.toFixed(2)}ms`);
  assert.ok(usersBytes < 15_000, `Expected compact users page < 15KB, got ${usersBytes}B`);
  console.info(
    `[admin-perf-bench] 1000 users: dashboard=${dashMs.toFixed(2)}ms (${dashBytes}B), users_page=${usersMs.toFixed(2)}ms (${usersBytes}B)`
  );
});
