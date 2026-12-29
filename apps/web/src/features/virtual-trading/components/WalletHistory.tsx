import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import type { WalletViewModel } from '../hooks/useWalletView';

type Props = Pick<WalletViewModel, 'walletTransactions' | 'activeTab'>;

export function WalletHistory({ walletTransactions, activeTab }: Props) {
  if (activeTab !== 'history') return null;

  if (walletTransactions.length === 0) {
    return (
      <div className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] px-6 py-10 text-center space-y-1">
        <p className="text-sm font-medium text-[#15241D] dark:text-white">
          No wallet transactions yet
        </p>
        <p className="text-xs text-[#52695E] dark:text-[#8FA59A]">
          Top-ups, plan boosts, and portfolio resets will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] divide-y divide-emerald-950/8 dark:divide-[#1C2B24] px-4 sm:px-5">
      {walletTransactions.map((tx) => (
        <div key={tx.id} className="py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                tx.type === 'DEPOSIT'
                  ? 'bg-[#00B386]/12 dark:bg-[#00D09C]/12 text-[#008F6B] dark:text-[#00D09C]'
                  : 'bg-rose-500/12 text-rose-600 dark:text-rose-400'
              }`}
            >
              {tx.type === 'DEPOSIT' ? (
                <ArrowDownLeft className="w-4 h-4" />
              ) : (
                <ArrowUpRight className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#15241D] dark:text-white truncate">
                {tx.description}
              </p>
              <p className="text-xs text-[#52695E] dark:text-[#8FA59A] mt-0.5 tabular-nums">
                {new Date(tx.timestamp).toLocaleString('en-IN', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>
          </div>

          <span
            className={`font-mono tabular-nums font-semibold text-sm shrink-0 ${
              tx.type === 'DEPOSIT'
                ? 'text-[#008F6B] dark:text-[#00D09C]'
                : 'text-[#15241D] dark:text-white'
            }`}
          >
            {tx.type === 'DEPOSIT' ? '+' : '−'}₹{tx.amount.toLocaleString('en-IN')}
          </span>
        </div>
      ))}
    </div>
  );
}
