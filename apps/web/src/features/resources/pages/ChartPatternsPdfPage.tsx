import React from 'react';
import { BookOpen, CheckCircle2, Download, FileText } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import {
  FeatureCardsSection,
  FeatureFaqSection,
  FeatureStepsSection,
  FeatureWhatIsSection,
} from '../../feature-landing/components/FeatureSharedSections';
import {
  accentText,
  btnPrimary,
  btnSecondary,
  focusRing,
  textMuted,
  textStrong,
} from '../../pricing/pricingStyles';
import { trackProductNavigation, trackResourceDownload } from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import {
  PDF_DOWNLOAD_NAME,
  PdfPreviewGallery,
  PdfRelatedAndFinalCta,
} from '../components/ChartPatternsPdfSections';
import {
  CHART_PATTERNS_PDF_CONTENT as C,
  CHART_PATTERNS_PDF_FILE,
  CHART_PATTERNS_PDF_ID,
  CHART_PATTERNS_PDF_ROUTE,
} from '../data/chartPatternsPdfContent';

function handleDownload(placement: 'hero' | 'preview' | 'final_cta') {
  trackResourceDownload({
    resourceId: CHART_PATTERNS_PDF_ID,
    fileType: 'pdf',
    placement,
    sourcePage: CHART_PATTERNS_PDF_ROUTE,
  });
}

export const ChartPatternsPdfPage: React.FC = () => (
  <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] dark:bg-[#0B1310] text-[#15241D] dark:text-[#E9F2EE] font-sans">
    <main>
      <div className="max-w-[1880px] mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        <BreadcrumbsNav
          items={[
            { label: 'Home', href: '/' },
            { label: 'Learn Chart Patterns', href: '/learn' },
            { label: 'Chart Patterns PDF' },
          ]}
        />
      </div>
      <section className="pt-6 sm:pt-10 lg:pt-14 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-emerald-900/10 dark:border-[#20332A]">
        <div className="w-full max-w-[1880px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
          <div className="w-full lg:w-[54%] space-y-6 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CFDCD5] dark:border-[#20332A] bg-white/90 dark:bg-[#111C17] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{C.eyebrow}</span>
            </div>

            <h1 className={`text-3xl sm:text-5xl xl:text-[3.4rem] font-black tracking-tight leading-[1.08] ${textStrong}`}>
              <span className="text-[#00B386] dark:text-[#00D09C]">Free Trading</span> Chart Patterns PDF
            </h1>

            <p className={`text-base sm:text-lg leading-relaxed max-w-2xl ${textMuted}`}>{C.heroDescription}</p>

            <ul className="space-y-2 pt-1">
              {C.heroBullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm font-semibold text-[#15241D] dark:text-[#D6E6DE]"
                >
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CHART_PATTERNS_PDF_FILE}
                download={PDF_DOWNLOAD_NAME}
                onClick={() => handleDownload('hero')}
                className={`${btnPrimary} px-6 py-3.5 shadow-md`}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{C.downloadLabel}</span>
              </a>

              <AppLink
                href="/learn"
                onClick={() =>
                  trackProductNavigation({
                    sourcePage: CHART_PATTERNS_PDF_ROUTE,
                    targetPage: '/learn',
                    navLocation: 'resource',
                  })
                }
                className={`${btnSecondary} px-5 py-3.5 bg-white/80 dark:bg-[#111C17]`}
              >
                <BookOpen className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
                <span>Open Learn Charts</span>
              </AppLink>
            </div>
            <p className={`text-xs ${textMuted}`}>
              Instant download · No sign-up or email required · 10-page A4 PDF (~527 KB)
            </p>
          </div>

          <div className="w-full lg:w-[40%] flex justify-center lg:justify-end">
            <a
              href={CHART_PATTERNS_PDF_FILE}
              download={PDF_DOWNLOAD_NAME}
              onClick={() => handleDownload('hero')}
              aria-label="Download Tradedia Chart Patterns Cheat Sheet PDF"
              className={`group block w-full max-w-[360px] rounded-2xl overflow-hidden border border-[#CFDCD5] dark:border-[#20332A] bg-[#0B1310] shadow-xl transition-transform duration-200 hover:-translate-y-1 ${focusRing}`}
            >
              <img
                src={C.previews[0].src}
                alt={C.previews[0].alt}
                width={C.previews[0].width}
                height={C.previews[0].height}
                loading="eager"
                fetchPriority="high"
                className="w-full h-auto block"
              />
            </a>
          </div>
        </div>
      </section>

      <FeatureWhatIsSection title={C.introTitle} paragraphs={C.introParagraphs} />
      <PdfPreviewGallery onDownload={handleDownload} />
      <FeatureCardsSection
        id="pdf-included-patterns"
        title={C.includedTitle}
        subtitle={C.includedSubtitle}
        items={C.included}
      />
      <FeatureStepsSection title={C.howToTitle} subtitle={C.howToSubtitle} steps={C.howTo} />
      <FeatureFaqSection title={C.faqsTitle} faqs={C.faqs} />
      <PdfRelatedAndFinalCta onDownload={handleDownload} />
    </main>
    <LandingFooter />
  </div>
);

export default ChartPatternsPdfPage;
