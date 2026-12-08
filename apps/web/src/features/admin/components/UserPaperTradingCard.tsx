import React from 'react';
import { Card } from '../../../components/ui/card';
import type { AdminUserDetailResponse } from '../types';
import { formatIstDateTime } from '../utils/adminFormatters';

interface UserPaperTradingCardProps {
  paperTrading: AdminUserDetailResponse['paperTrading'];
}

const MetricRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-2 border-b border-emerald-900/10 last:border-b-0 dark:border-[#1E352B]">
    <dt className="text-xs font-medium text-[#5B7066] dark:text-[#9AB0A5]">{label}</dt>
    <dd className="text-xs font-semibold text-[#15241D] dark:text-white sm:text-right">{value}</dd>
  </div>
);

export const UserPaperTradingCard: React.FC<UserPaperTradingCardProps> = ({ paperTrading }) => (
  <Card className="p-5 space-y-3">
    <h2 className="text-sm font-bold text-[#15241D] dark:text-white">Paper Trading Information</h2>
    <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
      <MetricRow
        label="First Recorded Paper Trade"
        value={formatIstDateTime(paperTrading.firstPaperTradeAt, 'Not tracked')}
      />
      <MetricRow
        label="Last Recorded Paper Trade"
        value={formatIstDateTime(paperTrading.lastPaperTradeAt, 'Not tracked')}
      />
      <MetricRow
        label="Recorded Ledger Executions"
        value={
          paperTrading.recordedExecutionCount !== null
            ? `${paperTrading.recordedExecutionCount.toLocaleString('en-IN')}${
                paperTrading.historyPossiblyTruncated ? ' (capped at 500)' : ''
              }`
            : 'Not tracked'
        }
      />
      <MetricRow
        label="Cumulative Tracked Executions"
        value={
          paperTrading.cumulativeExecutionCount !== null
            ? paperTrading.cumulativeExecutionCount.toLocaleString('en-IN')
            : 'Not tracked'
        }
      />
    </dl>
    <p className="text-[11px] text-[#5B7066] dark:text-[#9AB0A5]">{paperTrading.trackingNote}</p>
  </Card>
);
