import React from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import type { ContactFieldErrors, ContactFormValues } from '../types';

interface ContactFormCardProps {
  values: ContactFormValues;
  fieldErrors: ContactFieldErrors;
  submitError: string | null;
  submitting: boolean;
  onChange: (field: keyof ContactFormValues, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

const INPUT_BASE =
  'w-full rounded-xl border bg-[#F5F7F6] dark:bg-[#0D1713] px-3.5 text-sm text-[#15241D] dark:text-white placeholder:text-[#7B8E85] dark:placeholder:text-[#668075] transition-colors focus:outline-none focus:ring-2 focus:ring-[#00B386]/30 focus:border-[#00B386] dark:focus:border-[#00D09C] disabled:opacity-60';

function getFieldClass(hasError: boolean, extra: string): string {
  const borderClass = hasError
    ? 'border-rose-500/70 dark:border-rose-400/70'
    : 'border-emerald-900/12 dark:border-[#20332A]';
  return `${INPUT_BASE} ${borderClass} ${extra}`;
}

export const ContactFormCard: React.FC<ContactFormCardProps> = ({
  values,
  fieldErrors,
  submitError,
  submitting,
  onChange,
  onSubmit,
}) => {
  return (
    <div className="bg-white dark:bg-[#111C17] border border-emerald-900/10 dark:border-[#20332A] rounded-2xl p-6 sm:p-8 shadow-xs">
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#15241D] dark:text-white">
          Send us a message
        </h1>
        <p className="text-sm text-[#5B7066] dark:text-[#9AB0A5]">
          We read every message and respond within 24 to 48 hours.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-50/80 px-3.5 py-3 text-xs text-rose-800 dark:bg-rose-950/30 dark:text-rose-200"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-full-name"
              className="block text-xs font-bold text-[#15241D] dark:text-[#E2E8F0]"
            >
              Full Name
            </label>
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              disabled={submitting}
              value={values.fullName}
              onChange={(e) => onChange('fullName', e.target.value)}
              placeholder="Your name"
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? 'contact-full-name-error' : undefined}
              className={getFieldClass(Boolean(fieldErrors.fullName), 'h-11')}
            />
            {fieldErrors.fullName && (
              <p id="contact-full-name-error" className="text-xs text-rose-600 dark:text-rose-400">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold text-[#15241D] dark:text-[#E2E8F0]"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={180}
              disabled={submitting}
              value={values.email}
              onChange={(e) => onChange('email', e.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
              className={getFieldClass(Boolean(fieldErrors.email), 'h-11')}
            />
            {fieldErrors.email && (
              <p id="contact-email-error" className="text-xs text-rose-600 dark:text-rose-400">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block text-xs font-bold text-[#15241D] dark:text-[#E2E8F0]"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={200}
            disabled={submitting}
            value={values.subject}
            onChange={(e) => onChange('subject', e.target.value)}
            placeholder="What is this about?"
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
            className={getFieldClass(Boolean(fieldErrors.subject), 'h-11')}
          />
          {fieldErrors.subject && (
            <p id="contact-subject-error" className="text-xs text-rose-600 dark:text-rose-400">
              {fieldErrors.subject}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold text-[#15241D] dark:text-[#E2E8F0]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            maxLength={4000}
            disabled={submitting}
            value={values.message}
            onChange={(e) => onChange('message', e.target.value)}
            placeholder="Tell us how we can help..."
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
            className={getFieldClass(Boolean(fieldErrors.message), 'py-3 resize-y min-h-[140px]')}
          />
          {fieldErrors.message && (
            <p id="contact-message-error" className="text-xs text-rose-600 dark:text-rose-400">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00B386] hover:bg-[#009B74] dark:bg-[#00D09C] dark:hover:bg-[#00B889] text-white dark:text-[#04261C] text-sm font-bold px-6 h-11 shadow-xs transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>{submitting ? 'Sending…' : 'Send Message'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
