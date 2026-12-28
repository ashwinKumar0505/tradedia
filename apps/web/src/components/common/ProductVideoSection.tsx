import React from 'react';
import { CheckCircle2, PlayCircle } from 'lucide-react';
import type { ProductVideoItem } from '../../data/productVideos';
import { sectionHeading, textMuted } from '../../features/pricing/pricingStyles';
import { ProductVideoPlayer } from './ProductVideoPlayer';

interface ProductVideoSectionProps {
  video: ProductVideoItem;
  headingId?: string;
  surfaceTint?: boolean;
}

export const ProductVideoSection: React.FC<ProductVideoSectionProps> = ({
  video,
  headingId,
  surfaceTint = true,
}) => {
  const resolvedHeadingId = headingId || `${video.id}-video-heading`;

  return (
    <section
      aria-labelledby={resolvedHeadingId}
      className={`py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-y border-emerald-900/10 dark:border-[#20332A] ${
        surfaceTint ? 'bg-white dark:bg-[#0E1713]' : ''
      }`}
    >
      <div className="max-w-[1880px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-5 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00D09C]/30 bg-[#00D09C]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
            <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{video.eyebrow}</span>
          </div>

          <h2 id={resolvedHeadingId} className={sectionHeading}>
            {video.title}
          </h2>

          <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
            {video.description}
          </p>

          <div className="space-y-2.5 pt-1">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#5B7066] dark:text-[#7F9C8E]">
              Inside this {video.durationLabel} video
            </div>
            <ul className="space-y-2">
              {video.chapters.map((chapter) => (
                <li
                  key={chapter.time}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3A5247] dark:text-[#C5D8CE]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00B386] dark:text-[#00D09C]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="mr-1.5 font-mono text-[11px] font-bold text-[#008F6B] dark:text-[#00D09C]">
                      {chapter.time}
                    </span>
                    <span>{chapter.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ProductVideoPlayer video={video} />
        </div>
      </div>
    </section>
  );
};
