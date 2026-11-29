import { BLOG_CATEGORIES, type BlogCategory, type BlogCtaConfig, type BlogFaqItem, type BlogReferenceItem } from './types';

export interface ParsedFrontmatter {
  data: Record<string, unknown>;
  body: string;
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const VALID_CATEGORIES = new Set<string>(BLOG_CATEGORIES);

function parseScalar(raw: string): string | boolean | number {
  const trimmed = raw.trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) return Number(trimmed);
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    const inner = trimmed.slice(1, -1);
    return trimmed.startsWith('"')
      ? inner.replace(/\\"/g, '"').replace(/\\n/g, '\n').replace(/\\\\/g, '\\')
      : inner.replace(/''/g, "'");
  }
  return trimmed;
}

export function parseFrontmatter(markdown: string): ParsedFrontmatter {
  const normalized = markdown.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    throw new Error('Markdown file must start with YAML frontmatter delimited by ---');
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    throw new Error('Closing --- frontmatter delimiter not found');
  }
  const fmBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const lines = fmBlock.split('\n');
  const data: Record<string, unknown> = {};

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      i += 1;
      continue;
    }
    const keyMatch = /^([A-Za-z][A-Za-z0-9_]*):(?:\s*(.*))?$/.exec(line);
    if (!keyMatch) {
      throw new Error(`Invalid frontmatter line: ${line}`);
    }
    const key = keyMatch[1];
    const inlineVal = (keyMatch[2] ?? '').trim();

    if (inlineVal === '[]') {
      data[key] = [];
      i += 1;
      continue;
    }
    if (inlineVal !== '') {
      data[key] = parseScalar(inlineVal);
      i += 1;
      continue;
    }

    // Block value: either an indented object or a list of scalars / objects
    i += 1;
    const blockLines: string[] = [];
    while (i < lines.length && (/^\s+/.test(lines[i]) || lines[i].trim() === '')) {
      if (lines[i].trim() !== '') blockLines.push(lines[i]);
      i += 1;
    }
    if (blockLines.length === 0) {
      data[key] = '';
      continue;
    }

    if (blockLines[0].trimStart().startsWith('- ')) {
      const items: unknown[] = [];
      let b = 0;
      while (b < blockLines.length) {
        const stripped = blockLines[b].trimStart();
        if (!stripped.startsWith('- ')) {
          b += 1;
          continue;
        }
        const afterDash = stripped.slice(2).trim();
        const nestedKv = /^([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/.exec(afterDash);
        if (nestedKv) {
          const obj: Record<string, unknown> = { [nestedKv[1]]: parseScalar(nestedKv[2]) };
          b += 1;
          while (b < blockLines.length && !blockLines[b].trimStart().startsWith('- ')) {
            const subKv = /^\s+([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/.exec(blockLines[b]);
            if (subKv) obj[subKv[1]] = parseScalar(subKv[2]);
            b += 1;
          }
          items.push(obj);
        } else {
          items.push(parseScalar(afterDash));
          b += 1;
        }
      }
      data[key] = items;
    } else {
      const obj: Record<string, unknown> = {};
      for (const bl of blockLines) {
        const subKv = /^\s+([A-Za-z][A-Za-z0-9_]*):\s*(.*)$/.exec(bl);
        if (subKv) obj[subKv[1]] = parseScalar(subKv[2]);
      }
      data[key] = obj;
    }
  }

  return { data, body };
}

function reqString(data: Record<string, unknown>, field: string, ctx: string): string {
  const val = data[field];
  if (typeof val !== 'string' || !val.trim()) {
    throw new Error(`[${ctx}] Missing required string field "${field}"`);
  }
  return val.trim();
}

function reqStringArray(data: Record<string, unknown>, field: string, ctx: string): string[] {
  const val = data[field];
  if (!Array.isArray(val) || val.some((v) => typeof v !== 'string' || !v.trim())) {
    throw new Error(`[${ctx}] Field "${field}" must be an array of non-empty strings`);
  }
  return val.map((v) => v.trim());
}

function parseCta(raw: unknown, field: string, ctx: string, required: boolean): BlogCtaConfig | undefined {
  if (raw === undefined) {
    if (required) throw new Error(`[${ctx}] Missing required CTA "${field}"`);
    return undefined;
  }
  if (!raw || typeof raw !== 'object') {
    throw new Error(`[${ctx}] Invalid CTA object "${field}"`);
  }
  const obj = raw as Record<string, unknown>;
  const label = reqString(obj, 'label', `${ctx}.${field}`);
  const href = reqString(obj, 'href', `${ctx}.${field}`);
  const ctaType = reqString(obj, 'ctaType', `${ctx}.${field}`);
  if (!href.startsWith('/')) {
    throw new Error(`[${ctx}.${field}] CTA href must be an internal path starting with "/"`);
  }
  return { label, href, ctaType };
}

export interface ValidatedFrontmatter {
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage: string;
  coverImageAlt: string;
  coverImageWidth: number;
  coverImageHeight: number;
  ogImage: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  featured: boolean;
  published: boolean;
  relatedArticles: string[];
  keyTakeaways: string[];
  faqs: BlogFaqItem[];
  references: BlogReferenceItem[];
  primaryCta: BlogCtaConfig;
  secondaryCta?: BlogCtaConfig;
  inlineCta?: BlogCtaConfig;
}

export function validateFrontmatter(data: Record<string, unknown>, ctx: string): ValidatedFrontmatter {
  const title = reqString(data, 'title', ctx);
  const slug = reqString(data, 'slug', ctx);
  if (!SLUG_RE.test(slug)) throw new Error(`[${ctx}] Invalid slug "${slug}"`);

  const category = reqString(data, 'category', ctx);
  if (!VALID_CATEGORIES.has(category)) {
    throw new Error(`[${ctx}] Unsupported category "${category}"`);
  }

  const publishedAt = reqString(data, 'publishedAt', ctx);
  if (!ISO_DATE_RE.test(publishedAt)) {
    throw new Error(`[${ctx}] publishedAt must be YYYY-MM-DD`);
  }

  const rawUpdated = data.updatedAt;
  let updatedAt: string | undefined;
  if (typeof rawUpdated === 'string' && rawUpdated.trim()) {
    if (!ISO_DATE_RE.test(rawUpdated.trim())) {
      throw new Error(`[${ctx}] updatedAt must be YYYY-MM-DD`);
    }
    updatedAt = rawUpdated.trim();
  }

  const seoTitle = reqString(data, 'seoTitle', ctx);
  const seoDescription = reqString(data, 'seoDescription', ctx);
  const author = reqString(data, 'author', ctx);
  if (
    seoTitle.includes('TradeDia') ||
    title.includes('TradeDia') ||
    seoDescription.includes('TradeDia') ||
    author.includes('TradeDia')
  ) {
    throw new Error(`[${ctx}] Brand capitalization must be "Tradedia", not "TradeDia"`);
  }

  const faqsRaw = Array.isArray(data.faqs) ? data.faqs : [];
  const faqs: BlogFaqItem[] = faqsRaw.map((item, idx) => {
    const obj = (item || {}) as Record<string, unknown>;
    return {
      question: reqString(obj, 'question', `${ctx}.faqs[${idx}]`),
      answer: reqString(obj, 'answer', `${ctx}.faqs[${idx}]`),
    };
  });

  const refsRaw = Array.isArray(data.references) ? data.references : [];
  const references: BlogReferenceItem[] = refsRaw.map((item, idx) => {
    const obj = (item || {}) as Record<string, unknown>;
    const url = reqString(obj, 'url', `${ctx}.references[${idx}]`);
    if (!url.startsWith('https://')) {
      throw new Error(`[${ctx}.references[${idx}]] Reference URL must use https://`);
    }
    return {
      label: reqString(obj, 'label', `${ctx}.references[${idx}]`),
      url,
      note: typeof obj.note === 'string' && obj.note.trim() ? obj.note.trim() : undefined,
    };
  });

  const coverImage = reqString(data, 'coverImage', ctx);
  const ogImage = reqString(data, 'ogImage', ctx);
  if (!coverImage.startsWith('/') || !ogImage.startsWith('/')) {
    throw new Error(`[${ctx}] coverImage and ogImage must be root-relative paths`);
  }

  return {
    title,
    slug,
    description: reqString(data, 'description', ctx),
    excerpt: reqString(data, 'excerpt', ctx),
    category: category as BlogCategory,
    tags: reqStringArray(data, 'tags', ctx),
    author: reqString(data, 'author', ctx),
    publishedAt,
    updatedAt,
    coverImage,
    coverImageAlt: reqString(data, 'coverImageAlt', ctx),
    coverImageWidth: typeof data.coverImageWidth === 'number' ? data.coverImageWidth : 1200,
    coverImageHeight: typeof data.coverImageHeight === 'number' ? data.coverImageHeight : 630,
    ogImage,
    seoTitle,
    seoDescription,
    primaryKeyword: reqString(data, 'primaryKeyword', ctx),
    secondaryKeywords: reqStringArray(data, 'secondaryKeywords', ctx),
    featured: Boolean(data.featured),
    published: data.published !== false,
    relatedArticles: Array.isArray(data.relatedArticles)
      ? reqStringArray(data, 'relatedArticles', ctx)
      : [],
    keyTakeaways: Array.isArray(data.keyTakeaways)
      ? reqStringArray(data, 'keyTakeaways', ctx)
      : [],
    faqs,
    references,
    primaryCta: parseCta(data.primaryCta, 'primaryCta', ctx, true)!,
    secondaryCta: parseCta(data.secondaryCta, 'secondaryCta', ctx, false),
    inlineCta: parseCta(data.inlineCta, 'inlineCta', ctx, false),
  };
}
