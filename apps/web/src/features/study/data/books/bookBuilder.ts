import type { StudyBookPage, StudyPageBlock } from '../../types';

export interface ChapterPagesInput {
  readonly chapterNumber: number;
  readonly chapterSlug: string;
  readonly chapterTitle: string;
  readonly startPage: number;
  readonly pages: readonly [
    readonly StudyPageBlock[],
    readonly StudyPageBlock[],
    readonly StudyPageBlock[],
    readonly StudyPageBlock[],
  ];
}

export function buildChapterPages(input: ChapterPagesInput): StudyBookPage[] {
  const header = `CHAPTER ${input.chapterNumber}: ${input.chapterTitle.toUpperCase()}`;
  return input.pages.map((blocks, idx) => ({
    pageNumber: input.startPage + idx,
    chapterSlug: input.chapterSlug,
    chapterNumber: input.chapterNumber,
    chapterTitle: input.chapterTitle,
    runningHeader: header,
    pageType: 'chapter',
    blocks,
  }));
}

export function buildFrontMatterPages(options: {
  seriesCode: string;
  bookTitle: string;
  subtitle: string;
  whoIsItFor: string;
  studyTips: readonly string[];
}): StudyBookPage[] {
  return [
    {
      pageNumber: 1,
      chapterSlug: null,
      runningHeader: `${options.seriesCode} · ${options.bookTitle}`,
      pageType: 'cover',
      blocks: [
        {
          kind: 'section',
          heading: options.bookTitle,
          paragraphs: [options.subtitle, options.whoIsItFor],
        },
      ],
    },
    {
      pageNumber: 2,
      chapterSlug: null,
      runningHeader: 'WORKBOOK OVERVIEW & CONTENTS',
      pageType: 'toc',
      blocks: [
        {
          kind: 'section',
          heading: 'How to Use This Workbook',
          paragraphs: [
            'This workbook is designed like a self-paced Indian capital markets textbook. Each chapter begins with clear Learning Objectives, builds concepts through worked ₹ examples and diagrams, and ends with a Self-Check question.',
          ],
          bullets: options.studyTips,
        },
      ],
    },
  ];
}

export function buildBackMatterPages(options: {
  bookTitle: string;
  formulaTitle: string;
  formulaRows: readonly (readonly string[])[];
  nextBookTitle: string;
  nextBookHref: string;
  nextBookNote: string;
}): StudyBookPage[] {
  return [
    {
      pageNumber: 27,
      chapterSlug: null,
      runningHeader: 'QUICK REFERENCE & KEY FORMULAS',
      pageType: 'summary',
      blocks: [
        {
          kind: 'table',
          caption: options.formulaTitle,
          headers: ['Concept / Formula', 'Expression or Rule'],
          rows: options.formulaRows,
        },
      ],
    },
    {
      pageNumber: 28,
      chapterSlug: null,
      runningHeader: 'BACK COVER & PRACTICE PATH',
      pageType: 'back-cover',
      blocks: [
        {
          kind: 'section',
          heading: `Completed: ${options.bookTitle}`,
          paragraphs: [
            'Reading builds clarity, while deliberate repetition builds skill. Apply the rules from this workbook inside a zero-risk virtual portfolio before committing real savings.',
            options.nextBookNote,
          ],
        },
        {
          kind: 'practice',
          title: `Continue to ${options.nextBookTitle}`,
          description: 'Move seamlessly to the next workbook in the Tradedia Study Series or test these ideas on simulated NSE markets.',
          href: options.nextBookHref,
          ctaLabel: 'Open Next Workbook',
        },
        {
          kind: 'callout',
          tone: 'caution',
          title: 'SEBI Educational Notice',
          body: [
            'All examples, rupee figures, and calculations in this workbook are purely illustrative for educational understanding. Tradedia is not registered with SEBI as a stock broker, investment adviser, or research analyst. Investments in securities markets are subject to market risks.',
          ],
        },
      ],
    },
  ];
}
