import React from 'react';
import type { SubscriptionTier } from '../../../lib/subscription';
import { Card } from '../../../components/ui/card';

interface UsersSummaryCardsProps {
  summary: { all: number; free: number; beginner: number; advanced: number };
  activePackage: 'all' | SubscriptionTier;
  onSelectPackage: (pkg: 'all' | SubscriptionTier) => void;
}

export const UsersSummaryCards: React.FC<UsersSummaryCardsProps> = ({
  summary,
  activePackage,
  onSelectPackage,
}) => {
  const items: Array<{ key: 'all' | SubscriptionTier; label: string; count: number; accent: string }> = [
    { key: 'all', label: 'All Users', count: summary.all, accent: 'text-[#15241D] dark:text-white' },
    { key: 'free', label: 'Free Users', count: summary.free, accent: 'text-slate-700 dark:text-slate-200' },
    { key: 'beginner', label: 'Beginner Users', count: summary.beginner, accent: 'text-[#008F6B] dark:text-[#00D09C]' },
    { key: 'advanced', label: 'Advanced Users', count: summary.advanced, accent: 'text-amber-700 dark:text-amber-300' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => {
        const selected = activePackage === item.key;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelectPackage(item.key)}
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
              <p className="text-xs font-semibold text-[#5B7066] dark:text-[#9AB0A5]">{item.label}</p>
              <p className={`mt-1.5 text-2xl font-extrabold tabular-nums ${item.accent}`}>
                {item.count.toLocaleString('en-IN')}
              </p>
            </Card>
          </button>
        );
      })}
    </div>
  );
};
