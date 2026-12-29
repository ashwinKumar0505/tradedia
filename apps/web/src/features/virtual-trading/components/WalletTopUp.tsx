import { CheckCircle2 } from 'lucide-react';
import type { WalletViewModel } from '../hooks/useWalletView';
import { WalletFreeTierPrompt } from './WalletFreeTierPrompt';
import { WalletLimitWarning } from './WalletLimitWarning';
import { WalletPresetAmounts } from './WalletPresetAmounts';

type Props = Pick<
  WalletViewModel,
  | 'balance'
  | 'setIsWalletModalOpen'
  | 'subscriptionTier'
  | 'openUpgradeModal'
  | 'activeTab'
  | 'selectedAddPreset'
  | 'setSelectedAddPreset'
  | 'customAmount'
  | 'setCustomAmount'
  | 'isCustom'
  | 'setIsCustom'
  | 'showSuccessMessage'
  | 'isFreeTier'
  | 'tierMaxLimit'
  | 'tierLabel'
  | 'lockedMargin'
  | 'maxAllowedToAdd'
  | 'isWalletFull'
  | 'standardPresets'
  | 'currentRequestedAmount'
  | 'customError'
  | 'isAddDisabled'
  | 'handleAddFunds'
>;

export function WalletTopUp({
  balance,
  setIsWalletModalOpen,
  subscriptionTier,
  openUpgradeModal,
  activeTab,
  selectedAddPreset,
  setSelectedAddPreset,
  customAmount,
  setCustomAmount,
  isCustom,
  setIsCustom,
  showSuccessMessage,
  isFreeTier,
  tierMaxLimit,
  tierLabel,
  lockedMargin,
  maxAllowedToAdd,
  isWalletFull,
  standardPresets,
  currentRequestedAmount,
  customError,
  isAddDisabled,
  handleAddFunds,
}: Props) {
  if (activeTab !== 'add-money') return null;

  return (
    <div className="space-y-5">
      {showSuccessMessage ? (
        <div className="p-6 rounded-xl bg-[#F7FAF8] dark:bg-[#111B16] border border-[#00B386]/30 dark:border-[#00D09C]/35 text-center space-y-2">
          <CheckCircle2 className="w-8 h-8 text-[#00B386] dark:text-[#00D09C] mx-auto" />
          <h4 className="font-semibold text-[#15241D] dark:text-white text-sm">Funds Credited</h4>
          <p className="text-[13px] text-[#52695E] dark:text-[#96ACA1]">{showSuccessMessage}</p>
        </div>
      ) : isFreeTier ? (
        <WalletFreeTierPrompt
          setIsWalletModalOpen={setIsWalletModalOpen}
          openUpgradeModal={openUpgradeModal}
        />
      ) : isWalletFull ? (
        <WalletLimitWarning
          tierMaxLimit={tierMaxLimit}
          tierLabel={tierLabel}
          balance={balance}
          lockedMargin={lockedMargin}
          subscriptionTier={subscriptionTier}
          setIsWalletModalOpen={setIsWalletModalOpen}
          openUpgradeModal={openUpgradeModal}
        />
      ) : (
        <form onSubmit={handleAddFunds} className="space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-[#52695E] dark:text-[#96ACA1]">
                Select Top-Up Amount
              </label>
              <span className="text-xs font-mono tabular-nums text-[#52695E] dark:text-[#8FA59A]">
                Up to ₹{maxAllowedToAdd.toLocaleString('en-IN')}
              </span>
            </div>

            <WalletPresetAmounts
              standardPresets={standardPresets}
              maxAllowedToAdd={maxAllowedToAdd}
              selectedAddPreset={selectedAddPreset}
              setSelectedAddPreset={setSelectedAddPreset}
              isCustom={isCustom}
              setIsCustom={setIsCustom}
              tierLabel={tierLabel}
            />
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setIsCustom(!isCustom)}
              className="text-xs text-[#008F6B] dark:text-[#00D09C] font-semibold hover:underline cursor-pointer"
            >
              {isCustom ? '← Use preset amount' : '+ Enter custom amount'}
            </button>

            {isCustom && (
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#52695E] dark:text-[#8FA59A] font-mono font-semibold">
                  ₹
                </span>
                <input
                  type="number"
                  min="100"
                  max={maxAllowedToAdd}
                  autoFocus
                  placeholder={`Up to ₹${maxAllowedToAdd.toLocaleString('en-IN')}`}
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className={`w-full h-11 pl-8 pr-4 bg-white dark:bg-[#111B16] border rounded-xl text-sm font-semibold font-mono text-[#15241D] dark:text-white focus:outline-hidden transition-colors ${
                    customError
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-emerald-950/15 dark:border-[#1E2E27] focus:border-[#00B386] dark:focus:border-[#00D09C]'
                  }`}
                />
              </div>
            )}

            {customError && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{customError}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isAddDisabled}
            className={`w-full h-11 rounded-xl font-semibold text-sm transition-colors inline-flex items-center justify-center ${
              isAddDisabled
                ? 'bg-emerald-950/8 dark:bg-[#16241E] text-[#7D9589] cursor-not-allowed'
                : 'bg-[#00B386] hover:bg-[#009B74] dark:bg-[#00D09C] dark:hover:bg-[#14E0AC] text-white dark:text-[#042218] cursor-pointer'
            }`}
          >
            Top Up ₹{currentRequestedAmount.toLocaleString('en-IN')} to Wallet
          </button>
        </form>
      )}
    </div>
  );
}
