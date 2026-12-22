import React from 'react';
import { CheckCircle2, Clock, Mail, RotateCcw } from 'lucide-react';
import type { ContactSubmitResult } from '../types';

interface ContactSuccessCardProps {
  submission: ContactSubmitResult;
  onSendAnother: () => void;
}

export const ContactSuccessCard: React.FC<ContactSuccessCardProps> = ({
  submission,
  onSendAnother,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-white dark:bg-[#111C17] border border-emerald-900/10 dark:border-[#20332A] rounded-2xl p-8 sm:p-10 shadow-xs text-center flex flex-col items-center justify-center min-h-[420px]"
    >
      <div className="w-14 h-14 rounded-2xl bg-emerald-500/12 border border-emerald-500/25 flex items-center justify-center text-[#00B386] dark:text-[#00D09C]">
        <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
      </div>

      <h1 className="mt-5 text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#15241D] dark:text-white">
        Your message has been sent
      </h1>

      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
        Thank you for reaching out{submission.fullName ? `, ${submission.fullName}` : ''}. We have
        received your query and our team will get back to you within{' '}
        <span className="font-semibold text-[#15241D] dark:text-white">24 to 48 hours</span>.
      </p>

      <div className="mt-6 w-full max-w-md rounded-xl border border-emerald-900/10 dark:border-[#20332A] bg-[#F7FAF8] dark:bg-[#0D1713] p-4 text-left space-y-2 text-xs text-[#4C6358] dark:text-[#9AB0A5]">
        <div className="flex items-center gap-2">
          <Mail className="w-3.5 h-3.5 text-[#00B386] dark:text-[#00D09C] shrink-0" aria-hidden="true" />
          <span className="truncate">
            Reply email:{' '}
            <strong className="text-[#15241D] dark:text-white">{submission.email}</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-[#00B386] dark:text-[#00D09C] shrink-0" aria-hidden="true" />
          <span>
            Reference ID:{' '}
            <strong className="font-mono text-[#15241D] dark:text-white">{submission.id}</strong>
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSendAnother}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-900/15 dark:border-[#20332A] bg-white dark:bg-[#14231C] hover:border-[#00B386] dark:hover:border-[#00D09C] px-5 h-10 text-xs font-bold text-[#15241D] dark:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Send another message</span>
      </button>
    </div>
  );
};
