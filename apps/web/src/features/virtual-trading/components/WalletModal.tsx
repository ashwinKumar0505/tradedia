import React from 'react';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/dialog';
import { useWalletView } from '../hooks/useWalletView';
import { WalletCapital } from './WalletCapital';
import { WalletHistory } from './WalletHistory';
import { WalletReset } from './WalletReset';
import { WalletTopUp } from './WalletTopUp';

export const WalletModal: React.FC = () => {
  const model = useWalletView();
  const {
    isWalletModalOpen,
    setIsWalletModalOpen,
    walletTransactions,
    planConfig,
    activeTab,
    setActiveTab,
    isFreeTier,
    tierLabel,
    isWalletFull,
    showSuccessMessage,
  } = model;

  if (!isWalletModalOpen) return null;

  const showFooterClose =
    activeTab !== 'add-money' || isWalletFull || isFreeTier || Boolean(showSuccessMessage);

  return (
    <Dialog open={isWalletModalOpen} onOpenChange={(open) => setIsWalletModalOpen(open)}>
      <DialogContent
        overlayClassName="bg-black/65 backdrop-blur-xs"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden bg-white dark:bg-[#0C1411] border border-emerald-950/10 dark:border-[#1E2E27] shadow-[0_24px_70px_-16px_rgba(0,0,0,0.45)] dark:shadow-[0_28px_80px_-16px_rgba(0,0,0,0.85)] text-left max-h-[90vh] flex flex-col focus:outline-none"
      >
        {/* Header */}
        <div className="px-6 sm:px-7 pt-6 sm:pt-7 pb-5 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <DialogTitle className="text-xl font-semibold tracking-tight text-[#15241D] dark:text-white">
                Paper Wallet
              </DialogTitle>
              <span className="rounded-full bg-emerald-950/6 dark:bg-white/8 px-2.5 py-0.5 text-xs font-medium text-[#4E655A] dark:text-[#A3B8AE]">
                {planConfig.name}
              </span>
            </div>
            <DialogDescription className="text-sm text-[#52695E] dark:text-[#96ACA1]">
              {tierLabel} virtual capital limit · Auto monthly reset
            </DialogDescription>
          </div>

          <button
            type="button"
            onClick={() => setIsWalletModalOpen(false)}
            className="p-2 -mr-2 -mt-1.5 rounded-lg text-[#657C71] dark:text-[#869E92] hover:text-[#15241D] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
            aria-label="Close wallet modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Navigation */}
        <div className="px-6 sm:px-7 pb-5 shrink-0">
          <div
            role="tablist"
            aria-label="Paper wallet sections"
            className="flex items-center rounded-xl bg-[#F2F6F4] dark:bg-[#111B16] p-1 border border-emerald-950/8 dark:border-[#1C2B24] gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'add-money'}
              onClick={() => setActiveTab('add-money')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-[13px] transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'add-money'
                  ? 'bg-white dark:bg-[#1B2C24] text-[#15241D] dark:text-white font-semibold shadow-xs'
                  : 'text-[#52695E] dark:text-[#8FA59A] hover:text-[#15241D] dark:hover:text-white font-medium'
              }`}
            >
              {isFreeTier ? 'Add Capital' : 'Top Up'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'history'}
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-[13px] transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'history'
                  ? 'bg-white dark:bg-[#1B2C24] text-[#15241D] dark:text-white font-semibold shadow-xs'
                  : 'text-[#52695E] dark:text-[#8FA59A] hover:text-[#15241D] dark:hover:text-white font-medium'
              }`}
            >
              Ledger ({walletTransactions.length})
            </button>
            {!isFreeTier && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'reset'}
                onClick={() => setActiveTab('reset')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs sm:text-[13px] transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'reset'
                    ? 'bg-white dark:bg-[#1B2C24] text-rose-600 dark:text-rose-300 font-semibold shadow-xs'
                    : 'text-[#52695E] dark:text-[#8FA59A] hover:text-[#15241D] dark:hover:text-white font-medium'
                }`}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="px-6 sm:px-7 pb-6 overflow-y-auto flex-1 space-y-5">
          {activeTab === 'add-money' && <WalletCapital {...model} />}
          <WalletTopUp {...model} />
          <WalletHistory {...model} />
          <WalletReset {...model} />
        </div>

        {/* Footer */}
        {showFooterClose && (
          <div className="px-6 sm:px-7 py-4 border-t border-emerald-950/10 dark:border-[#1B2A23] bg-[#F8FAF9] dark:bg-[#0E1814] flex items-center justify-between gap-4 shrink-0">
            <span className="text-xs text-[#657C71] dark:text-[#7D9589]">
              Virtual funds only · Cannot be withdrawn
            </span>
            <button
              type="button"
              onClick={() => setIsWalletModalOpen(false)}
              className="h-10 px-5 rounded-xl border border-emerald-950/15 dark:border-[#24372F] bg-white dark:bg-[#13201A] hover:bg-[#F1F5F3] dark:hover:bg-[#192A22] text-sm font-medium text-[#15241D] dark:text-[#E3EFE9] transition-colors cursor-pointer shrink-0"
            >
              Done
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
