import React from 'react';
import { Card } from '../../../components/ui/card';
import type { AdminContactQueryStatusFilter } from '../types';

interface ContactQueriesSummaryCardsProps {
  summary: {
    all: number;
    newCount: number;
    replied: number;
    resolved: number;
  };
  activeStatus: AdminContactQueryStatusFilter;
  onSelectStatus: (status: AdminContactQueryStatusFilter) => void;
}

export const ContactQueriesSummaryCards: React.FC<ContactQueriesSummaryCardsProps> = ({
  summary,
  activeStatus,
  onSelectStatus,
}) => {
  const cards: Array<{
    key: AdminContactQueryStatusFilter;
    label: string;
    count: number;
    accent: string;
  }> = [
    {
      key: 'all',
      label: 'All Queries',
      count: summary.all,
      accent: 'text-[#15241D] dark:text-white',
    },
    {
      key: 'new',
      label: 'New',
      count: summary.newCount,
      accent: 'text-amber-700 dark:text-amber-300',
    },
    {
      key: 'replied',
      label: 'Replied',
      count: summary.replied,
      accent: 'text-sky-700 dark:text-sky-300',
    },
    {
      key: 'resolved',
      label: 'Resolved',
      count: summary.resolved,
      accent: 'text-[#008F6B] dark:text-[#00D09C]',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {cards.map((card) => {
        const selected = activeStatus === card.key;
        return (
          <button
            key={card.key}
            type="button"
            onClick={() => onSelectStatus(card.key)}
            aria-pressed={selected}
            className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 rounded-2xl cursor-pointer"
          >
            <Card
              className={`p-4 transition-colors ${
                selected
                  ? 'border-[#00B386] bg-emerald-50/70 dark:border-[#00D09C] dark:bg-[#11241C]'
                  : 'hover:border-[#00B386]/60 dark:hover:border-[#00D09C]/40'
              }`}
            >
              <p className="text-xs font-semibold text-[#5B7066] dark:text-[#9AB0A5]">{card.label}</p>
              <p className={`mt-1.5 text-2xl font-extrabold tabular-nums ${card.accent}`}>
                {card.count.toLocaleString('en-IN')}
              </p>
            </Card>
          </button>
        );
      })}
    </div>
  );
};
