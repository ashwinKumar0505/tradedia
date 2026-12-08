import React from 'react';
import { Card } from '../../../components/ui/card';
import type { AdminUserDetailResponse } from '../types';
import { formatIstDateTime, formatStatusLabel } from '../utils/adminFormatters';

interface UserBillingHistoryCardProps {
  billingHistory: AdminUserDetailResponse['subscription']['billingHistory'];
  sourceOfTruthNote: string;
}

export const UserBillingHistoryCard: React.FC<UserBillingHistoryCardProps> = ({
  billingHistory,
  sourceOfTruthNote,
}) => (
  <Card className="p-5 space-y-3">
    <div>
      <h2 className="text-sm font-bold text-[#15241D] dark:text-white">Recorded Billing History</h2>
      <p className="mt-0.5 text-xs text-[#5B7066] dark:text-[#9AB0A5]">{sourceOfTruthNote}</p>
    </div>

    {billingHistory.length === 0 ? (
      <p className="py-4 text-xs text-[#5B7066] dark:text-[#9AB0A5]">
        No billing records stored in application history for this account.
      </p>
    ) : (
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-emerald-900/10 text-[11px] uppercase tracking-wider text-[#5B7066] dark:border-[#1E352B] dark:text-[#9AB0A5]">
              <th className="py-2 pr-3">Date (IST)</th>
              <th className="py-2 pr-3">Plan</th>
              <th className="py-2 pr-3">Cycle</th>
              <th className="py-2 pr-3">Amount</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-900/10 dark:divide-[#1E352B]">
            {billingHistory.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 whitespace-nowrap text-[#4C6358] dark:text-[#9AB0A5]">
                  {formatIstDateTime(item.createdAt)}
                </td>
                <td className="py-2.5 pr-3 font-semibold text-[#15241D] dark:text-white">
                  {item.planName}
                </td>
                <td className="py-2.5 pr-3 capitalize text-[#4C6358] dark:text-[#9AB0A5]">
                  {item.billingCycle}
                </td>
                <td className="py-2.5 pr-3 font-mono font-semibold text-[#15241D] dark:text-white">
                  {item.currency === 'INR' ? '₹' : `${item.currency} `}
                  {item.amountINR.toLocaleString('en-IN')}
                </td>
                <td className="py-2.5 font-semibold text-[#4C6358] dark:text-[#9AB0A5]">
                  {formatStatusLabel(item.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </Card>
);
