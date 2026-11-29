import type { BlogPostFull, BlogTocItem } from './types';
import { parseFrontmatter, validateFrontmatter } from './frontmatter';

export const BLOG_CONTEXTUAL_CTA_MARKER = '<div data-blog-contextual-cta="true"></div>';
export const WORDS_PER_MINUTE = 220;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderInline(raw: string): string {
  const escaped = escapeHtml(raw);
  // Protect inline code spans first
  const codeSpans: string[] = [];
  let text = escaped.replace(/`([^`]+)`/g, (_m, code: string) => {
    const token = `@@CODE_${codeSpans.length}@@`;
    codeSpans.push(`<code>${code}</code>`);
    return token;
  });

  // Links: [label](url)
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, rawUrl: string) => {
    const url = rawUrl.replace(/&amp;/g, '&').trim();
    if (!isSafeUrl(url)) return label;
    const isExternal = url.startsWith('http://') || url.startsWith('https://');
    const attrs = isExternal
      ? `href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"`
      : `href="${escapeHtml(url)}" data-blog-link="internal"`;
    return `<a ${attrs}>${label}</a>`;
  });

  // Bold & Italic
  text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  text = text.replace(/(^|[\s(])\*([^*]+)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');

  return text.replace(/@@CODE_(\d+)@@/g, (_m, idx: string) => codeSpans[Number(idx)] ?? '');
}

export function sanitizeBlogHtml(html: string): string {
  return html
    .replace(/<\s*(script|iframe|object|embed|style|form|input|textarea|button)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|iframe|object|embed|style|link|meta|base)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data):[^"']*\2/gi, '$1="#"');
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

export function compileMarkdownBody(markdown: string): {
  html: string;
  toc: BlogTocItem[];
  wordCount: number;
} {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const htmlParts: string[] = [];
  const toc: BlogTocItem[] = [];
  const usedIds = new Map<string, number>();

  const nextHeadingId = (text: string): string => {
    const base = slugifyHeading(text);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^-{3,}$/.test(trimmed)) {
      htmlParts.push('<hr />');
      i += 1;
      continue;
    }

    // Explicit contextual CTA insertion marker
    if (/^<!--\s*contextual-cta\s*-->$/i.test(trimmed)) {
      htmlParts.push(BLOG_CONTEXTUAL_CTA_MARKER);
      i += 1;
      continue;
    }

    // Image figure on its own line: ![alt](src "caption")
    const imgMatch = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(trimmed);
    if (imgMatch) {
      const [, alt, src, caption] = imgMatch;
      if (isSafeUrl(src)) {
        const capHtml = caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : '';
        htmlParts.push(
          `<figure class="blog-figure"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" />${capHtml}</figure>`
        );
      }
      i += 1;
      continue;
    }

    // Headings (##, ###, ####)
    const headingMatch = /^(#{2,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const plainText = rawText.replace(/\*\*/g, '').replace(/`/g, '');
      const id = nextHeadingId(plainText);
      if (level === 2 || level === 3) {
        toc.push({ id, text: plainText, level });
      }
      htmlParts.push(
        `<h${level} id="${id}"><a class="blog-heading-anchor" href="#${id}" aria-label="Link to ${escapeHtml(plainText)}">#</a>${renderInline(rawText)}</h${level}>`
      );
      i += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      htmlParts.push(`<blockquote><p>${renderInline(quoteLines.join(' '))}</p></blockquote>`);
      continue;
    }

    // Table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(lines[i]);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      const headHtml = `<thead><tr>${headers.map((h) => `<th>${renderInline(h)}</th>`).join('')}</tr></thead>`;
      const bodyHtml = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      htmlParts.push(`<div class="blog-table-wrap"><table>${headHtml}${bodyHtml}</table></div>`);
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>`);
        i += 1;
      }
      htmlParts.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i += 1;
      }
      htmlParts.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph (coalesce contiguous non-special lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{2,4}\s+|[-*]\s+|\d+\.\s+|>|---+$|!\[)/.test(lines[i].trim()) &&
      !(lines[i].trim().includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }
    if (paraLines.length > 0) {
      htmlParts.push(`<p>${renderInline(paraLines.join(' '))}</p>`);
    }
  }

  const plainForWords = markdown
    .replace(/<!--\s*contextual-cta\s*-->/gi, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = plainForWords ? plainForWords.split(' ').length : 0;

  return {
    html: sanitizeBlogHtml(htmlParts.join('\n')),
    toc,
    wordCount,
  };
}

export function compileBlogMarkdownFile(rawMarkdown: string, sourceLabel: string): BlogPostFull {
  const { data, body } = parseFrontmatter(rawMarkdown);
  const meta = validateFrontmatter(data, sourceLabel);
  const { html, toc, wordCount } = compileMarkdownBody(body);
  const faqWords = meta.faqs.reduce(
    (sum, item) => sum + `${item.question} ${item.answer}`.split(/\s+/).length,
    0
  );
  const totalWords = wordCount + faqWords;
  const readingTime = Math.max(1, Math.ceil(totalWords / WORDS_PER_MINUTE));

  return {
    ...meta,
    wordCount: totalWords,
    readingTime,
    readingTimeLabel: `${readingTime} min read`,
    html,
    toc,
  };
}
