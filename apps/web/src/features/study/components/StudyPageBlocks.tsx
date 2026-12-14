import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import type { StudyPageBlock } from '../types';
import { StudyDiagram } from './StudyDiagram';

interface StudyPageBlocksProps {
  blocks: readonly StudyPageBlock[];
  pageKey: string;
}

const CALLOUT_STYLES = {
  example: 'border-emerald-700/30 bg-emerald-500/[0.07]',
  formula: 'border-sky-700/30 bg-sky-500/[0.07]',
  tip: 'border-teal-700/30 bg-teal-500/[0.07]',
  caution: 'border-amber-700/35 bg-amber-500/[0.08]',
} as const;

const CALLOUT_LABELS = {
  example: 'WORKED EXAMPLE',
  formula: 'KEY FORMULA',
  tip: 'STUDY TIP',
  caution: 'IMPORTANT CAUTION',
} as const;

const InteractiveCheckBlock: React.FC<{
  question: string;
  options: readonly string[];
  correctIndex: number;
  explanation: string;
}> = ({ question, options, correctIndex, explanation }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const isAnswered = selected !== null;
  const isCorrect = selected === correctIndex;

  return (
    <div className="my-2.5 rounded-lg border border-current/20 bg-current/[0.03] p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#008F6B]">
        <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Chapter Self-Check</span>
      </div>
      <p className="mt-1.5 text-[12px] font-semibold leading-snug">{question}</p>
      <div className="mt-2 grid gap-1.5">
        {options.map((opt, idx) => {
          const picked = selected === idx;
          const correct = idx === correctIndex;
          let tone = 'border-current/15 hover:border-[#008F6B]/60 hover:bg-[#008F6B]/[0.05]';
          if (isAnswered && correct) {
            tone = 'border-emerald-600/60 bg-emerald-500/12 font-semibold';
          } else if (isAnswered && picked && !correct) {
            tone = 'border-rose-500/60 bg-rose-500/12';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setSelected(idx)}
              className={`flex w-full cursor-pointer items-start gap-2 rounded-md border px-2.5 py-1.5 text-left text-[11.5px] leading-snug transition-colors ${tone}`}
            >
              <span className="font-mono text-[10.5px] font-bold opacity-70">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span className="flex-1">{opt}</span>
              {isAnswered && correct && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              )}
              {isAnswered && picked && !correct && (
                <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
      {isAnswered && (
        <p className="mt-2 rounded-md bg-current/[0.04] px-2.5 py-1.5 text-[11px] leading-relaxed">
          <strong className={isCorrect ? 'text-emerald-700' : 'text-amber-700'}>
            {isCorrect ? 'Correct: ' : 'Review: '}
          </strong>
          {explanation}
        </p>
      )}
    </div>
  );
};

export const StudyPageBlocks: React.FC<StudyPageBlocksProps> = ({ blocks, pageKey }) => (
  <div className="space-y-3">
    {blocks.map((block, idx) => {
      const key = `${pageKey}-${block.kind}-${idx}`;
      switch (block.kind) {
        case 'objectives':
          return (
            <div key={key} className="rounded-sm border border-current/35 px-3.5 py-2.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wide">
                {block.heading || 'LEARNING OBJECTIVES:'}
              </div>
              <p className="mt-1 text-[11.5px] opacity-85">
                After studying this chapter, you should understand:
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11.5px] leading-snug">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );

        case 'section':
          return (
            <section key={key} className="space-y-1.5">
              <h3 className="text-[13px] font-extrabold leading-snug tracking-tight">
                {block.number ? <span className="mr-1.5 font-mono">{block.number}</span> : null}
                {block.heading}
              </h3>
              {block.paragraphs.map((para, pIdx) => (
                <p key={`${key}-p-${pIdx}`} className="text-[12px] leading-[1.62] opacity-90">
                  {para}
                </p>
              ))}
              {block.bullets && block.bullets.length > 0 && (
                <ul className="list-disc space-y-1 pl-4 pt-0.5 text-[11.75px] leading-[1.55] opacity-90">
                  {block.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          );

        case 'callout':
          return (
            <aside
              key={key}
              className={`rounded-md border px-3 py-2.5 ${CALLOUT_STYLES[block.tone]}`}
            >
              <div className="text-[9.5px] font-extrabold uppercase tracking-wider opacity-75">
                {CALLOUT_LABELS[block.tone]}
              </div>
              <div className="mt-0.5 text-[12px] font-bold">{block.title}</div>
              <div className="mt-1 space-y-1 text-[11.5px] leading-[1.55] opacity-90">
                {block.body.map((line, lIdx) => (
                  <p key={`${key}-b-${lIdx}`}>{line}</p>
                ))}
              </div>
            </aside>
          );

        case 'table':
          return (
            <div key={key} className="my-2 overflow-x-auto">
              {block.caption && (
                <div className="mb-1 text-[10.5px] font-bold opacity-80">{block.caption}</div>
              )}
              <table className="w-full border-collapse border border-current/20 text-left text-[11px]">
                <thead>
                  <tr className="bg-current/[0.06]">
                    {block.headers.map((header) => (
                      <th key={header} className="border border-current/15 px-2 py-1.5 font-bold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rIdx) => (
                    <tr key={`${key}-r-${rIdx}`} className={rIdx % 2 === 1 ? 'bg-current/[0.02]' : ''}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={`${key}-c-${rIdx}-${cIdx}`}
                          className={`border border-current/15 px-2 py-1.5 align-top leading-snug ${
                            cIdx === 0 ? 'font-semibold' : 'opacity-90'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );

        case 'diagram':
          return <StudyDiagram key={key} diagramId={block.diagramId} caption={block.caption} />;

        case 'check':
          return (
            <InteractiveCheckBlock
              key={key}
              question={block.question}
              options={block.options}
              correctIndex={block.correctIndex}
              explanation={block.explanation}
            />
          );

        case 'practice':
          return (
            <div
              key={key}
              className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#008F6B]/30 bg-[#008F6B]/[0.07] px-3 py-2.5"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[11.5px] font-extrabold">{block.title}</div>
                <p className="text-[11px] leading-snug opacity-80">{block.description}</p>
              </div>
              <AppLink
                href={block.href}
                className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#008F6B] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#007457]"
              >
                <span>{block.ctaLabel}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </AppLink>
            </div>
          );
      }
    })}
  </div>
);
