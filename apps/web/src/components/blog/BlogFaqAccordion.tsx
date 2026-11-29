import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { BlogFaqItem } from '../../lib/blog/types';

interface BlogFaqAccordionProps {
  faqs: readonly BlogFaqItem[];
}

export function BlogFaqAccordion({ faqs }: BlogFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby="blog-faq-heading" className="space-y-4">
      <div className="space-y-1">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:text-[#00D09C]">
          Common Questions
        </span>
        <h2
          id="blog-faq-heading"
          className="text-2xl font-extrabold tracking-tight text-[#15241D] dark:text-white"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-[#CFDCD5] bg-white dark:border-[#20332A] dark:bg-[#111C17]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
              >
                <span className="text-sm font-bold text-[#15241D] sm:text-base dark:text-white">
                  {faq.question}
                </span>
                <span className="shrink-0 text-[#5B7066] dark:text-[#9AB0A5]">
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[#E2EAE6] px-5 pb-5 pt-3 text-sm leading-relaxed text-[#5B7066] dark:border-[#20332A] dark:text-[#9AB0A5]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
