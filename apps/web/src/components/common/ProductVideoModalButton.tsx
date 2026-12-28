import React, { useState } from 'react';
import { ExternalLink, PlayCircle, X } from 'lucide-react';
import { buildYoutubeEmbedUrl, type ProductVideoItem } from '../../data/productVideos';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';

interface ProductVideoModalButtonProps {
  video: ProductVideoItem;
  label?: string;
  className?: string;
}

export const ProductVideoModalButton: React.FC<ProductVideoModalButtonProps> = ({
  video,
  label,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const buttonLabel = label || `${video.shortLabel} (${video.durationLabel})`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={
            className ||
            'inline-flex items-center gap-2 rounded-xl border border-[#CFDCD5] dark:border-[#2C4538] bg-white dark:bg-[#111C17] px-5 py-3.5 text-xs sm:text-sm font-bold text-[#15241D] dark:text-white hover:border-[#00B386] dark:hover:border-[#00D09C] transition-colors cursor-pointer'
          }
        >
          <PlayCircle className="h-4 w-4 shrink-0 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>
      </DialogTrigger>

      <DialogContent
        overlayClassName="bg-black/80 backdrop-blur-xs"
        className="left-1/2 top-1/2 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-[#20332A] bg-[#0B1310] text-[#E9F2EE] shadow-2xl focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#20332A] bg-[#111C17] px-4 py-3.5 sm:px-6">
          <div className="min-w-0 space-y-0.5 text-left">
            <DialogTitle className="text-sm sm:text-base font-extrabold text-white truncate">
              {video.title}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#9AB0A5]">
              {video.eyebrow} · {video.durationLabel}
            </DialogDescription>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-[#20332A] bg-[#0B1310] px-2.5 py-1.5 text-xs font-bold text-[#00D09C] hover:border-[#00D09C]/60"
            >
              <span>YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <DialogClose asChild>
              <button
                type="button"
                aria-label="Close video player"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#20332A] bg-[#0B1310] text-[#D6E6DE] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </DialogClose>
          </div>
        </div>

        <div className="aspect-video w-full bg-black">
          {open && (
            <iframe
              src={buildYoutubeEmbedUrl(video.youtubeId, true)}
              title={video.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
