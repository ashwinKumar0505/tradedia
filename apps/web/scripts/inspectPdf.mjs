/**
 * Lightweight PDF sanity check (no dependencies): reports page count, tagged-PDF markers, language,
 * title, outline and link annotations. Usage: node scripts/inspectPdf.mjs <file.pdf>
 */
import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/inspectPdf.mjs <file.pdf>');
  process.exit(1);
}
const text = fs.readFileSync(file).toString('latin1');
const count = (re) => (text.match(re) || []).length;

const report = {
  bytes: fs.statSync(file).size,
  header: text.slice(0, 8),
  pages: count(/\/Type\s*\/Page[^s]/g),
  taggedMarkInfo: count(/\/MarkInfo/g) > 0,
  structTreeRoot: count(/\/StructTreeRoot/g) > 0,
  language: (text.match(/\/Lang\s*\(([^)]*)\)/) || [])[1] ?? null,
  title: count(/\/Title/g) > 0,
  outlines: count(/\/Outlines/g) > 0,
  linkAnnotations: count(/\/Subtype\s*\/Link/g),
  uriActions: count(/\/URI\s*\(/g),
};
console.log(JSON.stringify(report, null, 2));
