import { RotateCcw } from 'lucide-react';
import { formatINR } from '../../../utils/pricing';
import type { WalletViewModel } from '../hooks/useWalletView';

type Props = Pick<
  WalletViewModel,
  | 'planConfig'
  | 'activeTab'
  | 'showResetConfirm'
  | 'setShowResetConfirm'
  | 'isFreeTier'
  | 'tierMaxLimit'
  | 'handleConfirmReset'
  | 'resetPresets'
>;

export function WalletReset({
  planConfig,
  activeTab,
  showResetConfirm,
  setShowResetConfirm,
  isFreeTier,
  tierMaxLimit,
  handleConfirmReset,
  resetPresets,
}: Props) {
  if (activeTab !== 'reset' || isFreeTier) return null;

  return (
    <div className="space-y-5">
      <p className="text-[13px] text-[#52695E] dark:text-[#96ACA1] leading-relaxed">
        Clears all delivery holdings, open intraday/MTF positions, and pending orders, then sets
        fresh starting cash up to{' '}
        <span className="font-mono font-medium text-[#15241D] dark:text-white">
          {formatINR(tierMaxLimit)}
        </span>{' '}
        ({planConfig.name}).
      </p>

      {!showResetConfirm ? (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[#52695E] dark:text-[#96ACA1]">
              Choose Fresh Starting Capital
            </p>
            <div className="grid grid-cols-2 gap-3">
              {resetPresets.map((item) => (
                <button
                  key={item.amount}
                  type="button"
                  onClick={() => handleConfirmReset(item.amount)}
                  className="p-4 rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] hover:border-rose-500/45 bg-[#F7FAF8] dark:bg-[#111B16] text-left transition-colors cursor-pointer"
                >
                  <div className="font-mono tabular-nums font-semibold text-sm text-[#15241D] dark:text-white">
                    {item.label}
                  </div>
                  <div className="text-xs text-[#52695E] dark:text-[#8FA59A] mt-0.5">
                    {item.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="w-full h-11 rounded-xl font-semibold text-sm text-rose-600 dark:text-rose-300 bg-rose-500/8 hover:bg-rose-500/14 border border-rose-500/25 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Full Capital ({formatINR(tierMaxLimit)})</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] p-5 space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#15241D] dark:text-white">
              Confirm Portfolio Reset
            </p>
            <p className="text-[13px] text-[#52695E] dark:text-[#96ACA1] leading-relaxed">
              This will permanently clear all holdings, open positions, and orders and reset your
              virtual cash to{' '}
              <span className="font-mono font-medium text-[#15241D] dark:text-white">
                {formatINR(tierMaxLimit)}
              </span>
              .
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowResetConfirm(false)}
              className="h-10 px-4 rounded-xl border border-emerald-950/15 dark:border-[#24372F] bg-white dark:bg-[#13201A] hover:bg-[#F1F5F3] dark:hover:bg-[#192A22] text-sm font-medium text-[#15241D] dark:text-[#E3EFE9] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleConfirmReset(tierMaxLimit)}
              className="h-10 px-5 rounded-xl bg-rose-600 hover:bg-rose-500 text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              Confirm Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
