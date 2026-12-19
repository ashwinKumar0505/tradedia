import React from 'react';
import { BookOpenCheck, ChartCandlestick, HelpCircle } from 'lucide-react';
import {
  STUDY_LEARNING_HIGHLIGHTS,
  type StudyLearningHighlight,
} from '../data/studyConstants';

function renderHighlightIcon(id: StudyLearningHighlight['id']): React.ReactNode {
  switch (id) {
    case 'workbooks':
      return <BookOpenCheck className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'qa':
      return <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />;
    case 'practice':
      return <ChartCandlestick className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
}

export const StudyLearningHighlights: React.FC = () => (
  <section aria-labelledby="study-highlights-heading">
    <h2 id="study-highlights-heading" className="sr-only">
      Interactive Learning Experience
    </h2>
    <div className="grid gap-3 md:grid-cols-3">
      {STUDY_LEARNING_HIGHLIGHTS.map((item) => (
        <div
          key={item.id}
          className="flex items-start gap-3 rounded-xl border border-[#D5E2DC] bg-white/95 px-4 py-3.5 shadow-2xs dark:border-[#20332A] dark:bg-[#111C17]"
        >
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00B386]/12 text-[#008F6B] dark:bg-[#00D09C]/15 dark:text-[#00D09C]">
            {renderHighlightIcon(item.id)}
          </div>
          <div className="min-w-0 space-y-0.5">
            <h3 className="text-xs font-extrabold text-[#15241D] dark:text-white">{item.title}</h3>
            <p className="text-[11.5px] leading-relaxed text-[#5B7066] dark:text-[#9AB0A5]">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);
