import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { AppLink } from '../../../lib/navigation';

export const ContactInfoSidebar: React.FC = () => {
  return (
    <aside className="space-y-4">
      <div className="bg-white dark:bg-[#111C17] border border-emerald-900/10 dark:border-[#20332A] rounded-2xl p-5 shadow-xs flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-[#00B386] dark:text-[#00D09C] flex items-center justify-center shrink-0">
          <Mail className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 space-y-0.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#7F9C8E]">
            Email
          </p>
          <a
            href="mailto:support@tradedia.in"
            className="block text-sm font-bold text-[#15241D] dark:text-white hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors break-all"
          >
            support@tradedia.in
          </a>
          <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5]">
            For general enquiries, billing, and support
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111C17] border border-emerald-900/10 dark:border-[#20332A] rounded-2xl p-5 shadow-xs flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#F3F6F4] dark:bg-[#16241E] text-[#5B7066] dark:text-[#9AB0A5] flex items-center justify-center shrink-0">
          <MapPin className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B7066] dark:text-[#7F9C8E]">
            Location &amp; Support Hours
          </p>
          <p className="text-sm font-bold text-[#15241D] dark:text-white leading-snug">
            Tradedia (India)
          </p>
          <p className="text-xs leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
            Bengaluru, Karnataka, India. Support hours: Mon–Sat, 9:30 AM – 6:30 PM IST (24–48 hour
            response window).
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-500/20 bg-[#EDF8F4] dark:bg-emerald-950/30 p-5 space-y-1.5">
        <p className="text-sm font-bold text-[#008F6B] dark:text-[#00D09C]">Before you write</p>
        <p className="text-xs leading-relaxed text-[#33463D] dark:text-[#C5D4CC]">
          For quick answers, check our{' '}
          <AppLink
            href="/help"
            className="font-semibold text-[#008F6B] dark:text-[#00D09C] underline underline-offset-2 hover:opacity-80"
          >
            Help Center
          </AppLink>{' '}
          or browse our{' '}
          <AppLink
            href="/blog"
            className="font-semibold text-[#008F6B] dark:text-[#00D09C] underline underline-offset-2 hover:opacity-80"
          >
            blog
          </AppLink>
          . Most platform questions are answered there.
        </p>
      </div>
    </aside>
  );
};
