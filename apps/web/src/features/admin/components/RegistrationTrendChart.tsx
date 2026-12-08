import React from 'react';
import { Card } from '../../../components/ui/card';
import { formatShortIstDateKey } from '../utils/adminFormatters';

interface RegistrationTrendChartProps {
  data: Array<{ dateKey: string; count: number }>;
  rangeLabel: string;
}

export const RegistrationTrendChart: React.FC<RegistrationTrendChartProps> = ({
  data,
  rangeLabel,
}) => {
  const maxVal = Math.max(1, ...data.map((d) => d.count));
  const totalInWindow = data.reduce((sum, d) => sum + d.count, 0);
  const tickStep = data.length > 14 ? 5 : 1;

  return (
    <Card className="p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-[#15241D] dark:text-white">
            Daily Registration Trend (IST)
          </h2>
          <p className="text-xs text-[#5B7066] dark:text-[#9AB0A5]">
            {rangeLabel} · {totalInWindow.toLocaleString('en-IN')} registrations
          </p>
        </div>
        <span className="text-xs font-mono text-[#6B8076] dark:text-[#869E92]">
          Peak: {maxVal}
        </span>
      </div>

      {data.length === 0 ? (
        <p className="py-10 text-center text-xs text-[#5B7066] dark:text-[#9AB0A5]">
          No registration data available for this window.
        </p>
      ) : (
        <div className="mt-5">
          <div
            className="flex items-end gap-1 h-40 border-b border-emerald-900/10 dark:border-[#1E352B] pb-1"
            role="img"
            aria-label={`Daily registrations chart (${totalInWindow} total across ${data.length} IST days)`}
          >
            {data.map((point) => {
              const pct = point.count === 0 ? 3 : Math.max(8, Math.round((point.count / maxVal) * 100));
              return (
                <div
                  key={point.dateKey}
                  className="group relative flex-1 h-full flex flex-col justify-end items-center min-w-0"
                  title={`${formatShortIstDateKey(point.dateKey)} (${point.dateKey}): ${point.count} registration${point.count === 1 ? '' : 's'}`}
                >
                  <div
                    className={`w-full rounded-t transition-colors ${
                      point.count > 0
                        ? 'bg-[#00B386] dark:bg-[#00D09C] group-hover:bg-[#009A73] dark:group-hover:bg-[#00E6A8]'
                        : 'bg-slate-200 dark:bg-[#1E2E26]'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-[#6B8076] dark:text-[#869E92]">
            {data.map((point, idx) => {
              const show = idx === 0 || idx === data.length - 1 || idx % tickStep === 0;
              return (
                <span key={point.dateKey} className="truncate">
                  {show ? formatShortIstDateKey(point.dateKey) : ''}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </Card>
  );
};
