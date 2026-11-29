import { useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { trackBlogShare } from '../../lib/analytics';

interface BlogShareBarProps {
  slug: string;
  title: string;
  description: string;
  category: string;
  canonicalUrl: string;
  sourcePage: string;
}

export function BlogShareBar({
  slug,
  title,
  description,
  category,
  canonicalUrl,
  sourcePage,
}: BlogShareBarProps) {
  const [copied, setCopied] = useState(false);
  const supportsNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopyLink = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : canonicalUrl;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopied(true);
      trackBlogShare({
        articleSlug: slug,
        articleTitle: title,
        category,
        shareMethod: 'copy_link',
        sourcePage,
      });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : canonicalUrl;
    try {
      await navigator.share({ title, text: description, url: shareUrl });
      trackBlogShare({
        articleSlug: slug,
        articleTitle: title,
        category,
        shareMethod: 'native',
        sourcePage,
      });
    } catch {
      // User dismissed native share sheet — ignore cleanly.
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#CFDCD5] bg-white px-5 py-4 dark:border-[#20332A] dark:bg-[#111C17]">
      <div className="text-xs sm:text-sm">
        <div className="font-bold text-[#15241D] dark:text-white">Found this guide helpful?</div>
        <div className="text-[#5B7066] dark:text-[#9AB0A5]">
          Share it with someone learning Indian stock markets.
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {supportsNativeShare && (
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#CFDCD5] bg-[#F3F6F4] px-3.5 py-2 text-xs font-bold text-[#15241D] transition-colors hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#15241E] dark:text-[#E9F2EE] dark:hover:border-[#00D09C]"
          >
            <Share2 className="h-3.5 w-3.5 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            <span>Share</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#00B386]/30 bg-[#00B386]/10 px-3.5 py-2 text-xs font-bold text-[#008C69] transition-colors hover:bg-[#00B386]/20 dark:border-[#00D09C]/35 dark:bg-[#00D09C]/12 dark:text-[#00D09C] dark:hover:bg-[#00D09C]/20"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
