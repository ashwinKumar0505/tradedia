import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HELP_ARTICLES } from '../src/features/help/data';
import { getPublicPatternEntries } from '../src/features/quiz/utils/patternCatalog';
import { getIndexableStudyRoutes } from '../src/features/study/data/studyCatalog';
import { getPublishedBlogPosts } from '../src/lib/blog/generated/blogIndex';
import { resolveRouteSeo } from '../src/lib/seo/routeMetadata';
import { renderSeoHtml } from '../src/server/seo/htmlRenderer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(WEB_ROOT, 'dist');

const CORE_PUBLIC_ROUTES = [
  '/paper-trading-india',
  '/stock-screener',
  '/swing-trading-stock-screener',
  '/intraday-stock-screener',
  '/stock-technical-analysis',
  '/guess-the-chart',
  '/chart-patterns-pdf',
  '/learn',
] as const;

export function prerenderPublicSeoRoutes(distDir = DIST_DIR): { routesRendered: string[] } {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Built index.html not found at ${templatePath}. Run vite build first.`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const posts = getPublishedBlogPosts();
  const publicPatterns = getPublicPatternEntries();
  const routes = [
    ...CORE_PUBLIC_ROUTES,
    ...publicPatterns.map((p) => `/learn/${p.slug}`),
    ...getIndexableStudyRoutes(),
    '/help',
    ...HELP_ARTICLES.map((article) => `/help/${article.slug}`),
    '/tools/stock-profit-calculator',
    '/blog',
    ...posts.map((p) => `/blog/${p.slug}`),
  ];

  // Clean previous blog, learn, help, tools, and study prerender directories so removed/unpublished routes never linger
  for (const dirName of ['blog', 'learn', 'help', 'tools', 'study']) {
    const outRoot = path.join(distDir, dirName);
    if (fs.existsSync(outRoot)) {
      fs.rmSync(outRoot, { recursive: true, force: true });
    }
  }

  for (const route of routes) {
    const seo = resolveRouteSeo(route);
    if (seo.statusCode !== 200 || !seo.indexable) {
      throw new Error(`Refusing to prerender non-indexable route: ${route}`);
    }
    const html = renderSeoHtml(templateHtml, seo);
    const outDir = path.join(distDir, route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  return { routesRendered: routes };
}

export function prerenderBlogRoutes(distDir = DIST_DIR): { routesRendered: string[] } {
  return prerenderPublicSeoRoutes(distDir);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const result = prerenderPublicSeoRoutes();
  console.log(
    `Prerendered ${result.routesRendered.length} static SEO route(s): ${result.routesRendered.join(', ')}`
  );
}
