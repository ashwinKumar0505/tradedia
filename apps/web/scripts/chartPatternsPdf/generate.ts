/**
 * Build-time-by-hand generator for the static Chart Patterns Cheat Sheet.
 *
 * Usage (from apps/web):  npm run build:pdf
 *
 * Output is committed as static assets, so production builds and the Railway runtime never render PDFs:
 *   public/downloads/tradedia-chart-patterns-cheat-sheet.pdf
 *   public/images/resources/chart-patterns-pdf-*.webp / -og.jpg
 *
 * Requires Google Chrome (headless print-to-pdf) and `cwebp` locally. Neither is a project dependency.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PDF_CSS } from './styles';
import { buildDocumentHtml, PDF_TITLE } from './document';

const ROOT = path.resolve(import.meta.dirname, '../..');
const PDF_OUT = path.join(ROOT, 'public/downloads/tradedia-chart-patterns-cheat-sheet.pdf');
const IMAGE_DIR = path.join(ROOT, 'public/images/resources');
const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const PROFILE_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'tradedia-chrome-'));

function chrome(args: string[]): void {
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--disable-crash-reporter', '--disable-breakpad', '--hide-scrollbars', `--user-data-dir=${PROFILE_DIR}`, ...args], { stdio: 'pipe' });
}

function pageSections(html: string): string[] {
  return html.match(/<section class="page[\s\S]*?<\/section>(?=<section class="page|<\/body>)/g) ?? [];
}

function wrap(body: string, extra = ''): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><style>${PDF_CSS}${extra}</style></head><body>${body}</body></html>`;
}

function screenshot(htmlPath: string, pngPath: string, width: number, height: number): void {
  chrome([`--screenshot=${pngPath}`, `--window-size=${width},${height}`, '--force-device-scale-factor=2', `file://${htmlPath}`]);
}

function toWebp(png: string, webp: string, width: number): void {
  execFileSync('cwebp', ['-q', '82', '-resize', String(width), '0', png, '-o', webp], { stdio: 'pipe' });
}

function main(): void {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tradedia-pdf-'));
  const html = buildDocumentHtml();
  const htmlPath = path.join(tmp, 'sheet.html');
  fs.writeFileSync(htmlPath, html);

  fs.mkdirSync(path.dirname(PDF_OUT), { recursive: true });
  chrome(['--no-pdf-header-footer', '--generate-pdf-document-outline', `--print-to-pdf=${PDF_OUT}`, `file://${htmlPath}`]);
  console.log(`PDF: ${PDF_OUT} (${(fs.statSync(PDF_OUT).size / 1024).toFixed(0)} KB)`);

  fs.mkdirSync(IMAGE_DIR, { recursive: true });
  const sections = pageSections(html);
  const previews: Array<[string, number]> = [['cover', 0], ['candlesticks', 2], ['bullish', 5]];
  for (const [name, index] of previews) {
    const file = path.join(tmp, `${name}.html`);
    fs.writeFileSync(file, wrap(sections[index], 'body{margin:0}'));
    const png = path.join(tmp, `${name}.png`);
    screenshot(file, png, 794, 1123);
    toWebp(png, path.join(IMAGE_DIR, `chart-patterns-pdf-${name}.webp`), 560);
  }

  const og = wrap(
    `<section class="page cover" style="width:1200px;height:630px;padding:48px 64px;flex-direction:row;gap:40px">
      <div style="flex:1;display:flex;flex-direction:column;justify-content:center">
        <div class="cover-top" style="font-size:26px"><span>Tradedia</span></div>
        <p class="eyebrow" style="margin-top:36px;font-size:15px">Free PDF · Educational</p>
        <h1 style="font-size:64px;margin:10px 0 14px">Chart Patterns<br/>Cheat Sheet</h1>
        <p class="lead" style="font-size:20px">${PDF_TITLE}: candlestick, bullish, bearish, reversal and continuation patterns.</p>
      </div>
      <div class="cover-art" style="width:360px;height:auto;margin:0;padding:0" aria-hidden="true">${[30, 44, 36, 58, 50, 72, 64, 88, 78, 100].map((h, i) => `<i class="${i % 3 === 1 ? 'down' : 'up'}" style="height:${h}%"></i>`).join('')}</div>
    </section>`,
    'body{margin:0}'
  );
  const ogHtml = path.join(tmp, 'og.html');
  fs.writeFileSync(ogHtml, og);
  const ogPng = path.join(tmp, 'og.png');
  chrome([`--screenshot=${ogPng}`, '--window-size=1200,630', `file://${ogHtml}`]);
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', ogPng, '--out', path.join(IMAGE_DIR, 'chart-patterns-pdf-og.jpg')], { stdio: 'pipe' });
  console.log(`Previews written to ${IMAGE_DIR}`);
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.rmSync(PROFILE_DIR, { recursive: true, force: true });
}

main();
