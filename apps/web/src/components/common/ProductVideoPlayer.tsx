import React, { useState } from 'react';
import { Captions, Clock, ExternalLink, Play } from 'lucide-react';
import { buildYoutubeEmbedUrl, type ProductVideoItem } from '../../data/productVideos';

interface ProductVideoPlayerProps {
  video: ProductVideoItem;
  autoPlayOnMount?: boolean;
  compactFooter?: boolean;
  className?: string;
}

export const ProductVideoPlayer: React.FC<ProductVideoPlayerProps> = ({
  video,
  autoPlayOnMount = false,
  compactFooter = false,
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(autoPlayOnMount);

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#CFDCD5] dark:border-[#20332A] bg-[#0B1310] shadow-lg">
        {isPlaying ? (
          <iframe
            src={buildYoutubeEmbedUrl(video.youtubeId, true)}
            title={video.title}
            className="h-full w-full border-0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play video: ${video.title} (${video.durationLabel})`}
            className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1310]"
          >
            <img
              src={video.posterSrc}
              alt={video.posterAlt}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07110D]/80 via-[#07110D]/20 to-transparent transition-opacity group-hover:from-[#07110D]/70"
            />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 flex h-16 w-16 sm:h-[72px] sm:w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#00D09C] text-[#04261C] shadow-[0_0_32px_rgba(0,208,156,0.55)] transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
            >
              <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8 fill-current" />
            </span>
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B1310]/85 px-2.5 py-1 text-[11px] font-bold text-[#E9F2EE] backdrop-blur-xs">
                <Captions className="h-3.5 w-3.5 text-[#00D09C]" aria-hidden="true" />
                <span>English Subtitles</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0B1310]/85 px-2.5 py-1 font-mono text-[11px] font-extrabold text-white backdrop-blur-xs">
                <Clock className="h-3 w-3 text-[#00D09C]" aria-hidden="true" />
                <span>{video.durationLabel}</span>
              </span>
            </div>
          </button>
        )}
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B7066] dark:text-[#9AB0A5] ${
          compactFooter ? 'px-0.5' : 'px-1'
        }`}
      >
        <span>Privacy-enhanced player · Loads only when you click play</span>
        <a
          href={video.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-bold text-[#008F6B] dark:text-[#00D09C] hover:underline"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
