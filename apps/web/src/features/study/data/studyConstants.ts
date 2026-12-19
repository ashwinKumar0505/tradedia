import type { StudyTrack } from '../types';

export const STUDY_LIBRARY_UPDATED_ISO = '2026-12-19';

export interface StudyTrackMeta {
  readonly id: StudyTrack;
  readonly label: string;
  readonly eyebrow: string;
  readonly heading: string;
  readonly description: string;
}

export interface StudyLearningHighlight {
  readonly id: 'workbooks' | 'qa' | 'practice';
  readonly title: string;
  readonly description: string;
}

export const STUDY_LEARNING_HIGHLIGHTS: readonly StudyLearningHighlight[] = [
  {
    id: 'workbooks',
    title: 'Interactive Workbooks',
    description:
      'Explore structured chapters with detailed explanations, examples and practical market concepts.',
  },
  {
    id: 'qa',
    title: 'Interactive Questions & Answers',
    description:
      'Test your understanding with chapter-wise questions, instant answer feedback and explanations.',
  },
  {
    id: 'practice',
    title: 'Learn & Practise',
    description:
      'Connect theoretical knowledge with practical simulated trading using virtual money.',
  },
];

export const STUDY_TRACK_ORDER: readonly StudyTrack[] = ['foundations', 'beginner', 'advanced'];

export const STUDY_TRACK_META: Record<StudyTrack, StudyTrackMeta> = {
  foundations: {
    id: 'foundations',
    label: 'Core Basics',
    eyebrow: 'Track 01 · Series I – IV',
    heading: 'Core Stock Market Basics',
    description:
      'Structured stock market learning for beginners in India—covering NSE/BSE basics, technical analysis learning, financial statements, and risk management in sequence.',
  },
  beginner: {
    id: 'beginner',
    label: 'Trading Playbooks',
    eyebrow: 'Track 02 · Series V – VIII',
    heading: 'Practical Trading Playbooks',
    description:
      'Apply market concepts through interactive trading workbooks—starting with our trending 90-day paper trading practice blueprint, plus chart patterns, swing workflows, and intraday trading education.',
  },
  advanced: {
    id: 'advanced',
    label: 'Advanced',
    eyebrow: 'Track 03 · Series IX – XI',
    heading: 'Advanced Analysis & Systems',
    description:
      'Go deeper into deterministic backtesting, Level 2 market depth and order flow, macro cycles, and sector-specific equity evaluation.',
  },
};
