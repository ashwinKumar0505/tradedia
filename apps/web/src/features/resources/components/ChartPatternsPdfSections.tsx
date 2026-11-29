import React from 'react';
import { ArrowRight, Download, ShieldAlert } from 'lucide-react';
import {
  accentText,
  btnPrimary,
  focusRing,
  sectionHeading,
  surface,
  textMuted,
  textStrong,
} from '../../pricing/pricingStyles';
import { trackFeatureCtaClick, trackProductNavigation } from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import {
  CHART_PATTERNS_PDF_CONTENT as C,
  CHART_PATTERNS_PDF_FILE,
  CHART_PATTERNS_PDF_ROUTE,
} from '../data/chartPatternsPdfContent';

export const PDF_DOWNLOAD_NAME = 'tradedia-chart-patterns-cheat-sheet.pdf';

interface DownloadProps {
  onDownload: (placement: 'hero' | 'preview' | 'final_cta') => void;
}

export const PdfPreviewGallery: React.FC<DownloadProps> = ({ onDownload }) => (
  <section aria-labelledby="pdf-preview-heading" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
    <div className="max-w-[1880px] mx-auto space-y-8 text-left">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-2">
          <h2 id="pdf-preview-heading" className={sectionHeading}>
            {C.previewTitle}
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>{C.previewSubtitle}</p>
        </div>
        <a
          href={CHART_PATTERNS_PDF_FILE}
          download={PDF_DOWNLOAD_NAME}
          onClick={() => onDownload('preview')}
          className={`${btnPrimary} shrink-0`}
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>{C.downloadLabel}</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {C.previews.map((item) => (
          <figure key={item.src} className={`rounded-2xl overflow-hidden p-4 space-y-3 shadow-xs ${surface}`}>
            <div className="rounded-xl overflow-hidden border border-[#E2EAE6] dark:border-[#20332A] bg-[#F3F6F4] dark:bg-[#0B1310]">
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            <figcaption className={`text-xs sm:text-sm font-bold text-center ${textStrong}`}>
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const PdfRelatedAndFinalCta: React.FC<DownloadProps> = ({ onDownload }) => (
  <>
    <section
      aria-labelledby="pdf-related-heading"
      className="py-14 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0E1713] border-t border-emerald-900/10 dark:border-[#20332A]"
    >
      <div className="max-w-[1880px] mx-auto space-y-6 text-left">
        <div className="space-y-1">
          <h2 id="pdf-related-heading" className={`text-xl sm:text-2xl font-extrabold tracking-tight ${textStrong}`}>
            {C.relatedTitle}
          </h2>
          <p className={`text-sm ${textMuted}`}>
            Combine this printable reference with interactive chart lessons, quizzes, and beginner guides.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {C.relatedLinks.map((item) => (
            <div key={item.href} className={`rounded-2xl p-5 flex flex-col justify-between gap-4 ${surface}`}>
              <div className="space-y-1.5">
                <h3 className={`text-base font-extrabold ${textStrong}`}>{item.title}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>{item.description}</p>
              </div>
              <AppLink
                href={item.href}
                onClick={() =>
                  trackProductNavigation({
                    sourcePage: CHART_PATTERNS_PDF_ROUTE,
                    targetPage: item.href,
                    navLocation: 'resource',
                  })
                }
                className={`inline-flex w-fit items-center gap-1.5 text-sm font-bold hover:underline rounded-md ${accentText} ${focusRing}`}
              >
                <span>{item.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1880px] mx-auto space-y-5">
        <div className="rounded-3xl border border-[#1D3A2D] bg-gradient-to-r from-[#0F2A1F] via-[#133628] to-[#0D241B] p-8 sm:p-12 text-center text-white space-y-6 shadow-xl">
          <div className="max-w-2xl mx-auto space-y-2.5">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{C.finalCta.title}</h2>
            <p className="text-sm text-[#9AB0A5] leading-relaxed">{C.finalCta.description}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <AppLink
              href={C.finalCta.primary.href}
              onClick={() =>
                trackFeatureCtaClick({
                  sourcePage: CHART_PATTERNS_PDF_ROUTE,
                  ctaId: C.finalCta.primary.ctaId,
                  destinationPath: C.finalCta.primary.href,
                  placement: 'final_cta',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#00D09C] hover:bg-[#00B386] px-7 py-3.5 text-sm font-extrabold text-[#04261C] shadow-md transition-colors"
            >
              <span>{C.finalCta.primary.label}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
            <a
              href={CHART_PATTERNS_PDF_FILE}
              download={PDF_DOWNLOAD_NAME}
              onClick={() => onDownload('final_cta')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-bold text-white transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{C.downloadLabel}</span>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 px-4 py-3.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200 flex items-start gap-2.5 text-left">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-300" aria-hidden="true" />
          <p>{C.finalCta.disclaimer}</p>
        </div>
      </div>
    </section>
  </>
);
