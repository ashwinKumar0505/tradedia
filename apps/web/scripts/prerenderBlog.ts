import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getPublishedBlogPosts } from '../src/lib/blog/generated/blogIndex';
import { resolveRouteSeo } from '../src/lib/seo/routeMetadata';
import { renderSeoHtml } from '../src/server/seo/htmlRenderer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(WEB_ROOT, 'dist');

export function prerenderBlogRoutes(distDir = DIST_DIR): { routesRendered: string[] } {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Built index.html not found at ${templatePath}. Run vite build first.`);
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const posts = getPublishedBlogPosts();
  const routes = ['/blog', ...posts.map((p) => `/blog/${p.slug}`)];

  // Clean previous blog prerender directory so removed/unpublished drafts never remain
  const blogOutRoot = path.join(distDir, 'blog');
  if (fs.existsSync(blogOutRoot)) {
    fs.rmSync(blogOutRoot, { recursive: true, force: true });
  }

  for (const route of routes) {
    const seo = resolveRouteSeo(route);
    if (seo.statusCode !== 200) {
      throw new Error(`Refusing to prerender non-200 blog route: ${route}`);
    }
    const html = renderSeoHtml(templateHtml, seo);
    const outDir = path.join(distDir, route.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  return { routesRendered: routes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const result = prerenderBlogRoutes();
  console.log(`Prerendered ${result.routesRendered.length} static blog route(s): ${result.routesRendered.join(', ')}`);
}
