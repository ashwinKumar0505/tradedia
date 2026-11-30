import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MobilePageHeader } from '../components/common/MobilePageHeader';
import { HeaderFrame } from '../components/navigation/HeaderFrame';
import { UserProfileDropdown } from '../components/navigation/UserProfileDropdown';
import { SUBSCRIPTION_PLANS } from '../lib/subscription';

const NAV_LINKS = [
  { href: '/trade', label: 'Paper Trading' },
  { href: '/screener', label: 'Stock Screener' },
  { href: '/learn', label: 'Learn' },
  { href: '/blog', label: 'Blog' },
  { href: '/pricing', label: 'Pricing' },
] as const;

function buildSampleNav(activeHref: string) {
  return React.createElement(
    'nav',
    { 'aria-label': 'Primary navigation' },
    NAV_LINKS.map((item) =>
      React.createElement(
        'a',
        {
          key: item.href,
          href: item.href,
          'aria-current': item.href === activeHref ? 'page' : undefined,
        },
        item.label
      )
    )
  );
}

test('HeaderFrame renders single-row centered desktop grid, crawlable SEO anchors, and accessible mobile hamburger button', () => {
  const closedHtml = renderToStaticMarkup(
    React.createElement(HeaderFrame, {
      label: 'Workspace header',
      navigation: buildSampleNav('/blog'),
      renderMobileMenu: () => buildSampleNav('/blog'),
      mobileMenuOpen: false,
      utilities: React.createElement('div', null, 'Utilities'),
    })
  );

  // Single-row layout — no legacy second-row horizontal scroll strip
  assert.ok(!closedHtml.includes('overflow-x-auto no-scrollbar'));
  // Centered 3-column grid on desktop (lg+)
  assert.ok(closedHtml.includes('lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]'));
  assert.ok(closedHtml.includes('lg:justify-self-center'));
  assert.ok(closedHtml.includes('lg:justify-self-end'));
  // Accessible hamburger menu button on < lg
  assert.ok(closedHtml.includes('aria-label="Open navigation menu"'));
  assert.ok(closedHtml.includes('aria-expanded="false"'));
  assert.ok(closedHtml.includes('aria-controls='));
  assert.ok(closedHtml.includes('h-10 w-10'));
  // All five routes remain crawlable HTML anchors even while mobile drawer is closed
  for (const item of NAV_LINKS) {
    assert.ok(closedHtml.includes(`href="${item.href}"`), `Missing crawlable anchor for ${item.href}`);
    assert.ok(closedHtml.includes(item.label), `Missing nav label ${item.label}`);
  }
  assert.ok(!closedHtml.includes('aria-label="Mobile navigation"'));

  const openHtml = renderToStaticMarkup(
    React.createElement(HeaderFrame, {
      label: 'Workspace header',
      navigation: buildSampleNav('/blog'),
      renderMobileMenu: () => buildSampleNav('/blog'),
      mobileMenuOpen: true,
      utilities: React.createElement('div', null, 'Utilities'),
    })
  );

  assert.ok(openHtml.includes('aria-label="Close navigation menu"'));
  assert.ok(openHtml.includes('aria-expanded="true"'));
  assert.ok(openHtml.includes('role="region"'));
  assert.ok(openHtml.includes('aria-label="Mobile navigation"'));
  assert.ok(openHtml.includes('aria-current="page"'));
});

test('UserProfileDropdown renders virtual cash balance and accessible menu semantics', () => {
  const html = renderToStaticMarkup(
    React.createElement(UserProfileDropdown, {
      user: {
        name: 'Aarav Sharma',
        email: 'aarav@example.com',
        uid: 'u1',
        authProvider: 'email',
        initialCash: 100000,
        createdAt: 1700000000000,
      },
      balance: 100000,
      planConfig: SUBSCRIPTION_PLANS.free,
      subscriptionTier: 'free',
      tierBadgeClass: 'bg-slate-200',
      onClose: () => {},
      onOpenWallet: () => {},
      onLogOut: () => {},
    })
  );

  assert.ok(html.includes('role="menu"'));
  assert.ok(html.includes('Aarav Sharma'));
  assert.ok(html.includes('Virtual Cash'));
  assert.ok(html.includes('₹1,00,000'));
  assert.ok(html.includes('My Profile'));
  assert.ok(html.includes('Upgrade Plan'));
  assert.ok(html.includes('Paper Wallet'));
  assert.ok(html.includes('Sign Out'));
});

test('App mounts a single shared WorkspaceHeader across LandingPage and workspace routes with stable scrollbar gutter', () => {
  const srcRoot = path.resolve(process.cwd(), 'src');
  const appSource = fs.readFileSync(path.join(srcRoot, 'App.tsx'), 'utf-8');
  const landingSource = fs.readFileSync(path.join(srcRoot, 'components', 'LandingPage.tsx'), 'utf-8');
  const indexCss = fs.readFileSync(path.join(srcRoot, 'index.css'), 'utf-8');

  assert.equal((appSource.match(/<WorkspaceHeader\s*\/>/g) || []).length, 1);
  assert.ok(
    !landingSource.includes('WorkspaceHeader'),
    'LandingPage must not mount its own duplicate WorkspaceHeader wrapper'
  );
  assert.ok(
    indexCss.includes('scrollbar-gutter: stable;'),
    'index.css should reserve a stable scrollbar gutter to prevent horizontal header shifts across routes'
  );
});

test('MobilePageHeader renders mobile-only sticky title bars for Paper Trading and Learn pages', () => {
  const tradeHeaderHtml = renderToStaticMarkup(
    React.createElement(MobilePageHeader, {
      title: 'Paper Trading',
      as: 'h1',
      icon: React.createElement('span', { 'data-icon': 'trade' }),
    })
  );
  assert.ok(tradeHeaderHtml.includes('lg:hidden'));
  assert.ok(tradeHeaderHtml.includes('sticky top-[var(--workspace-header-height,65px)]'));
  assert.ok(tradeHeaderHtml.includes('<h1'));
  assert.ok(tradeHeaderHtml.includes('Paper Trading'));
  assert.ok(tradeHeaderHtml.includes('data-icon="trade"'));

  const learnHeaderHtml = renderToStaticMarkup(
    React.createElement(MobilePageHeader, {
      title: 'Learn Chart Patterns',
      onMenuClick: () => {},
      menuLabel: 'Open pattern library (21 patterns)',
    })
  );
  assert.ok(learnHeaderHtml.includes('lg:hidden'));
  assert.ok(!learnHeaderHtml.includes('<h1'));
  assert.ok(learnHeaderHtml.includes('Learn Chart Patterns'));
  assert.ok(learnHeaderHtml.includes('aria-label="Open pattern library (21 patterns)"'));

  const srcRoot = path.resolve(process.cwd(), 'src');
  const tradingWorkspace = fs.readFileSync(
    path.join(srcRoot, 'features', 'virtual-trading', 'components', 'TradingWorkspace.tsx'),
    'utf-8'
  );
  const learnPage = fs.readFileSync(
    path.join(srcRoot, 'features', 'quiz', 'components', 'LearnChartsPage.tsx'),
    'utf-8'
  );
  assert.ok(tradingWorkspace.includes('title="Paper Trading"'));
  assert.ok(tradingWorkspace.includes('overflow-x-clip'));
  assert.ok(learnPage.includes('title="Learn Chart Patterns"'));
});
