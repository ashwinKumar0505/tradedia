import type { FeatureLandingContent } from '../../features/feature-landing/types';

export function renderFeatureLandingBody(
  content: FeatureLandingContent,
  escapeHtml: (value: string) => string
): string {
  const bullets = content.heroBullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('');
  const whatIs = content.whatIsParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  const features = content.features
    .map(
      (f) =>
        `<li><h3>${escapeHtml(f.title)}</h3><p>${escapeHtml(f.description)}</p></li>`
    )
    .join('');
  const methodologyHtml = content.aiConfidenceMethodology
    ? `<section><h2>${escapeHtml(content.aiConfidenceMethodology.title)}</h2><p>${escapeHtml(content.aiConfidenceMethodology.subtitle)}</p><p><strong>${escapeHtml(content.aiConfidenceMethodology.formulaLabel)}:</strong> ${escapeHtml(content.aiConfidenceMethodology.formulaExpression)}</p><ul>${content.aiConfidenceMethodology.pillars
        .map(
          (p) =>
            `<li><h3>${escapeHtml(p.title)} (${escapeHtml(p.weightLabel)})</h3><p>${escapeHtml(p.summary)}</p><ul>${p.criteria
              .map((c) => `<li>${escapeHtml(c)}</li>`)
              .join('')}</ul></li>`
        )
        .join('')}</ul><h3>${escapeHtml(content.aiConfidenceMethodology.penaltyTitle)}</h3><ul>${content.aiConfidenceMethodology.penaltyPoints
        .map((pt) => `<li>${escapeHtml(pt)}</li>`)
        .join('')}</ul><h3>${escapeHtml(content.aiConfidenceMethodology.bandsTitle)}</h3><ul>${content.aiConfidenceMethodology.bands
        .map(
          (b) =>
            `<li><strong>${escapeHtml(b.range)} (${escapeHtml(b.label)}):</strong> ${escapeHtml(b.meaning)}</li>`
        )
        .join('')}</ul><p><strong>${escapeHtml(content.aiConfidenceMethodology.boundaryTitle)}:</strong> ${escapeHtml(content.aiConfidenceMethodology.boundaryText)}</p></section>`
    : '';
  const steps = content.steps
    .map(
      (s) =>
        `<li><h3>${escapeHtml(s.step)}. ${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p></li>`
    )
    .join('');
  const audience = content.audience
    .map(
      (a) =>
        `<li><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.description)}</p></li>`
    )
    .join('');
  const insightsHtml = content.insightsSection
    ? `<section><h2>${escapeHtml(content.insightsSection.title)}</h2><p>${escapeHtml(content.insightsSection.subtitle)}</p><ul>${content.insightsSection.items
        .map(
          (i) => `<li><h3>${escapeHtml(i.title)}</h3><p>${escapeHtml(i.description)}</p></li>`
        )
        .join('')}</ul></section>`
    : '';
  const readingHtml = content.readingSection
    ? `<section><h2>${escapeHtml(content.readingSection.title)}</h2><p>${escapeHtml(content.readingSection.subtitle)}</p><ul>${content.readingSection.links
        .map(
          (r) =>
            `<li><a href="${escapeHtml(r.href)}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.description)}</li>`
        )
        .join('')}</ul></section>`
    : '';
  const faqs = content.faqs
    .map(
      (f) =>
        `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`
    )
    .join('');
  const related = content.relatedLinks
    .map(
      (r) =>
        `<li><a href="${escapeHtml(r.href)}">${escapeHtml(r.title)}</a> — ${escapeHtml(r.description)}</li>`
    )
    .join('');

  return [
    '<main>',
    `<section><p>${escapeHtml(content.eyebrow)}</p><h1>${escapeHtml(content.heroTitleStart)} ${escapeHtml(content.heroTitleAccent)}</h1><p>${escapeHtml(content.heroDescription)}</p><ul>${bullets}</ul><p><a href="${escapeHtml(content.primaryCta.href)}">${escapeHtml(content.primaryCta.label)}</a> · <a href="${escapeHtml(content.secondaryCta.href)}">${escapeHtml(content.secondaryCta.label)}</a></p></section>`,
    `<section><h2>${escapeHtml(content.whatIsTitle)}</h2>${whatIs}</section>`,
    `<section><h2>${escapeHtml(content.featuresTitle)}</h2><p>${escapeHtml(content.featuresSubtitle)}</p><ul>${features}</ul></section>`,
    methodologyHtml,
    `<section><h2>${escapeHtml(content.stepsTitle)}</h2><p>${escapeHtml(content.stepsSubtitle)}</p><ol>${steps}</ol></section>`,
    `<section><h2>${escapeHtml(content.audienceTitle)}</h2><p>${escapeHtml(content.audienceSubtitle)}</p><ul>${audience}</ul></section>`,
    insightsHtml,
    `<section><h2>${escapeHtml(content.faqsTitle)}</h2>${faqs}</section>`,
    readingHtml,
    `<section><h2>Explore More Tradedia Learning Tools</h2><ul>${related}</ul></section>`,
    `<section><h2>${escapeHtml(content.finalCta.title)}</h2><p>${escapeHtml(content.finalCta.description)}</p><p><a href="${escapeHtml(content.primaryCta.href)}">${escapeHtml(content.primaryCta.label)}</a></p><p>${escapeHtml(content.finalCta.disclaimer)}</p></section>`,
    '</main>',
  ].join('');
}
