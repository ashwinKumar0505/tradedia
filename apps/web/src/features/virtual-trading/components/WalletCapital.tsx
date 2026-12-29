import { formatINR } from '../../../utils/pricing';
import type { WalletViewModel } from '../hooks/useWalletView';

type Props = Pick<
  WalletViewModel,
  | 'balance'
  | 'setIsWalletModalOpen'
  | 'portfolioSummary'
  | 'subscriptionTier'
  | 'openUpgradeModal'
  | 'isFreeTier'
  | 'tierMaxLimit'
  | 'tierLabel'
  | 'lockedMargin'
  | 'committedCapital'
  | 'maxAllowedToAdd'
  | 'isWalletFull'
  | 'capacityPercent'
>;

function formatPreciseINR(value: number): string {
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function WalletCapital({
  balance,
  setIsWalletModalOpen,
  portfolioSummary,
  subscriptionTier,
  openUpgradeModal,
  isFreeTier,
  tierMaxLimit,
  tierLabel,
  lockedMargin,
  committedCapital,
  maxAllowedToAdd,
  isWalletFull,
  capacityPercent,
}: Props) {
  return (
    <div className="rounded-xl border border-emerald-950/10 dark:border-[#1E2E27] bg-[#F7FAF8] dark:bg-[#111B16] p-5 space-y-5">
      {/* Primary Balance */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#52695E] dark:text-[#8FA59A]">Available Cash</p>
          <p className="mt-1 font-mono tabular-nums text-2xl sm:text-[28px] font-bold tracking-tight text-[#15241D] dark:text-white leading-none">
            {formatPreciseINR(balance)}
          </p>
        </div>

        <span className="rounded-full px-2.5 py-1 text-xs font-medium shrink-0 bg-[#00B386]/12 dark:bg-[#00D09C]/12 text-[#008262] dark:text-[#00D09C]">
          {isFreeTier
            ? 'Auto Monthly Reset'
            : maxAllowedToAdd > 0
              ? `${formatINR(maxAllowedToAdd)} headroom`
              : `${tierLabel} Cap Reached`}
        </span>
      </div>

      {/* Secondary Breakdown */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-950/8 dark:border-[#1C2B24]">
        <div>
          <p className="text-xs text-[#52695E] dark:text-[#8FA59A]">Locked Margin</p>
          <p
            className={`mt-1 font-mono tabular-nums text-base font-semibold ${
              lockedMargin > 0
                ? 'text-amber-600 dark:text-amber-300'
                : 'text-[#15241D] dark:text-[#D5E3DC]'
            }`}
          >
            {formatPreciseINR(lockedMargin)}
          </p>
        </div>

        <div className="border-l border-emerald-950/8 dark:border-[#1C2B24] pl-4">
          <p className="text-xs text-[#52695E] dark:text-[#8FA59A]">In Holdings</p>
          <p className="mt-1 font-mono tabular-nums text-base font-semibold text-[#15241D] dark:text-[#D5E3DC]">
            {formatPreciseINR(portfolioSummary.currentValue)}
          </p>
        </div>
      </div>

      {/* Capital Usage Progress */}
      <div className="pt-4 border-t border-emerald-950/8 dark:border-[#1C2B24] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#52695E] dark:text-[#8FA59A]">Total Capital Used</span>
          <span className="font-mono tabular-nums text-[#52695E] dark:text-[#8FA59A]">
            <strong className="font-semibold text-[#15241D] dark:text-white">
              {formatPreciseINR(committedCapital)}
            </strong>{' '}
            / {formatINR(tierMaxLimit)}
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-emerald-950/10 dark:bg-[#1C2B24] overflow-hidden">
          <div
            className="h-full transition-all duration-300 rounded-full bg-[#00B386] dark:bg-[#00D09C]"
            style={{ width: `${capacityPercent}%` }}
          />
        </div>

        {subscriptionTier !== 'advanced' && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span className="text-[#52695E] dark:text-[#8FA59A]">
              {subscriptionTier === 'free'
                ? 'Need ₹10L or ₹50L capital?'
                : 'Need up to ₹50L capital?'}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsWalletModalOpen(false);
                openUpgradeModal({
                  requiredTier: subscriptionTier === 'free' ? 'beginner' : 'advanced',
                  featureName: 'Higher Paper Trading Capital',
                  featureDescription:
                    'Upgrade to Beginner for ₹10,00,000 (10L) or Advanced for ₹50,00,000 (50L) with free top-ups.',
                });
              }}
              className="font-semibold text-[#008F6B] dark:text-[#00D09C] hover:underline cursor-pointer shrink-0"
            >
              {subscriptionTier === 'beginner' ? 'Upgrade to Advanced →' : 'Upgrade Plan →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
