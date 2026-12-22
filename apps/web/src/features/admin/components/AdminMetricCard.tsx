import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Card } from '../../../components/ui/card';
import { navigate } from '../../../lib/navigation';

interface AdminMetricCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  href?: string;
  accent?: 'default' | 'emerald' | 'amber' | 'rose' | 'violet';
}

const ACCENT_MAP = {
  default: 'text-[#15241D] dark:text-white',
  emerald: 'text-[#008F6B] dark:text-[#00D09C]',
  amber: 'text-amber-700 dark:text-amber-300',
  rose: 'text-rose-600 dark:text-rose-400',
  violet: 'text-violet-700 dark:text-violet-300',
} as const;

export const AdminMetricCard: React.FC<AdminMetricCardProps> = ({
  label,
  value,
  sublabel,
  href,
  accent = 'default',
}) => {
  const inner = (
    <Card
      className={`p-4 h-full transition-colors ${
        href
          ? 'hover:border-[#00B386] dark:hover:border-[#00D09C]/60 cursor-pointer group'
          : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-semibold text-[#5B7066] dark:text-[#9AB0A5]">{label}</span>
        {href && (
          <ArrowUpRight
            className="h-3.5 w-3.5 text-[#7A9086] group-hover:text-[#00B386] dark:group-hover:text-[#00D09C] shrink-0"
            aria-hidden="true"
          />
        )}
      </div>
      <div className={`mt-2 text-2xl font-extrabold tabular-nums ${ACCENT_MAP[accent]}`}>
        {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
      </div>
      {sublabel && (
        <p className="mt-1 text-[11px] text-[#6B8076] dark:text-[#869E92]">{sublabel}</p>
      )}
    </Card>
  );

  if (!href) return inner;
  return (
    <button
      type="button"
      onClick={() => navigate(href)}
      className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 rounded-2xl"
    >
      {inner}
    </button>
  );
};
