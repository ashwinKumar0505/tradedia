import {
  CHART_PATTERNS_PDF_CONTENT as C,
  CHART_PATTERNS_PDF_FILE,
} from '../../features/resources/data/chartPatternsPdfContent';

export function renderChartPatternsPdfBody(escapeHtml: (value: string) => string): string {
  const bullets = C.heroBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('');
  const intro = C.introParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  const included = C.included
    .map(
      (item) =>
        `<li><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></li>`
    )
    .join('');
  const steps = C.howTo
    .map(
      (s) =>
        `<li><h3>${escapeHtml(s.step)}. ${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p></li>`
    )
    .join('');
  const faqs = C.faqs
    .map(
      (f) =>
        `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`
    )
    .join('');
  const related = C.relatedLinks
    .map(
      (r) =>
        `<li><a href="${escapeHtml(r.href)}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.description)}</li>`
    )
    .join('');

  return [
    '<main>',
    `<section><p>${escapeHtml(C.eyebrow)}</p><h1>${escapeHtml(C.h1)}</h1><p>${escapeHtml(C.heroDescription)}</p><ul>${bullets}</ul><p><a href="${escapeHtml(CHART_PATTERNS_PDF_FILE)}" download>${escapeHtml(C.downloadLabel)}</a> · <a href="/learn">Open Learn Charts</a></p></section>`,
    `<section><h2>${escapeHtml(C.introTitle)}</h2>${intro}</section>`,
    `<section><h2>${escapeHtml(C.includedTitle)}</h2><p>${escapeHtml(C.includedSubtitle)}</p><ul>${included}</ul></section>`,
    `<section><h2>${escapeHtml(C.howToTitle)}</h2><p>${escapeHtml(C.howToSubtitle)}</p><ol>${steps}</ol></section>`,
    `<section><h2>${escapeHtml(C.faqsTitle)}</h2>${faqs}</section>`,
    `<section><h2>${escapeHtml(C.relatedTitle)}</h2><ul>${related}</ul></section>`,
    `<section><h2>${escapeHtml(C.finalCta.title)}</h2><p>${escapeHtml(C.finalCta.description)}</p><p><a href="${escapeHtml(C.finalCta.primary.href)}">${escapeHtml(C.finalCta.primary.label)}</a></p><p>${escapeHtml(C.finalCta.disclaimer)}</p></section>`,
    '</main>',
  ].join('');
}
