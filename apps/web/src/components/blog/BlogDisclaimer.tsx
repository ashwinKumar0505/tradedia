import { ShieldAlert } from 'lucide-react';
import { BLOG_DISCLAIMER_TEXT } from '../../lib/blog/types';
import { AppLink } from '../../lib/navigation';

export function BlogDisclaimer() {
  return (
    <aside
      aria-label="Financial education disclaimer"
      className="rounded-2xl border border-[#CFDCD5] bg-[#EEF5F1]/70 p-5 text-xs leading-relaxed text-[#465E53] dark:border-[#20332A] dark:bg-[#0E1914] dark:text-[#9AB0A5]"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-[#00B386] dark:text-[#00D09C]"
          aria-hidden="true"
        />
        <div className="space-y-1.5">
          <div className="font-extrabold uppercase tracking-wider text-[11px] text-[#15241D] dark:text-[#E9F2EE]">
            Financial Education Disclaimer
          </div>
          <p>{BLOG_DISCLAIMER_TEXT}</p>
          <p className="text-[11px] text-[#5B7066] dark:text-[#7F9C8E]">
            Tradedia is not registered with SEBI as a stock broker, research analyst, or investment
            adviser. Read our full{' '}
            <AppLink
              href="/disclaimer"
              className="font-semibold text-[#008C69] underline underline-offset-2 dark:text-[#00D09C]"
            >
              SEBI &amp; Market Risk Disclaimer
            </AppLink>
            .
          </p>
        </div>
      </div>
    </aside>
  );
}
