import React from 'react';
import { PlayCircle } from 'lucide-react';
import { ProductVideoPlayer } from '../../../components/common/ProductVideoPlayer';
import { PRODUCT_VIDEOS } from '../../../data/productVideos';
import { sectionHeading, surface, textMuted, textStrong } from '../../pricing/pricingStyles';

const VIDEO_CARDS = [
  PRODUCT_VIDEOS.paperTrading,
  PRODUCT_VIDEOS.stockScreener,
  PRODUCT_VIDEOS.stockAnalysis,
  PRODUCT_VIDEOS.chartPatterns,
  PRODUCT_VIDEOS.studyWorkbooks,
] as const;

export const HelpVideoGuidesSection: React.FC = () => (
  <section aria-labelledby="help-video-guides-heading" className="space-y-5">
    <div className="space-y-1.5">
      <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#008F6B] dark:text-[#00D09C]">
        <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>VIDEO WALKTHROUGHS · ENGLISH SUBTITLES</span>
      </p>
      <h2 id="help-video-guides-heading" className={sectionHeading}>
        Watch 2-Minute Getting Started Videos
      </h2>
      <p className={`text-sm sm:text-base ${textMuted}`}>
        Prefer watching over reading? Follow live walkthroughs of Paper Trading, the AI Stock Screener, Stock Analysis, Learn Charts &amp; Guess the Chart, and Interactive Study Workbooks.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {VIDEO_CARDS.map((video) => (
        <div
          key={video.id}
          className={`rounded-2xl ${surface} p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4`}
        >
          <div className="space-y-1.5">
            <h3 className={`text-base sm:text-lg font-extrabold ${textStrong}`}>
              {video.title}
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>
              {video.description}
            </p>
          </div>
          <ProductVideoPlayer video={video} compactFooter />
        </div>
      ))}
    </div>
  </section>
);
