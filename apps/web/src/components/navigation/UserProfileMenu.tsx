import React, { useState } from 'react';
import { useTrading } from '../../context/TradingContext';
import { ChevronDown, Crown, X } from 'lucide-react';
import { navigate } from '../../lib/navigation';
import { DEFAULT_TRIAL_UPFRONT_INR } from '../../lib/subscription';
import { useAdminClaimStatus } from '../../lib/useAdminClaimStatus';
import { formatINR, isClientTrialEligible } from '../../utils/pricing';
import { useHeaderTrialDismissed } from './headerTrialDismiss';
import { UserProfileDropdown } from './UserProfileDropdown';

export const UserProfileMenu: React.FC = () => {
  const {
    user,
    balance,
    subscriptionTier,
    planConfig,
    openAuthModal,
    openUpgradeModal,
    openRazorpayCheckout,
    logOutUser,
    setCurrentTab,
    setIsWalletModalOpen,
  } = useTrading();
  const [isOpen, setIsOpen] = useState(false);
  const isAdmin = useAdminClaimStatus(Boolean(user));
  const { dismissed: headerTrialDismissed, dismiss: dismissHeaderTrial } = useHeaderTrialDismissed(user?.uid);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  if (!user) {
    return (
      <div className="flex items-center gap-1 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={() => openAuthModal('signin')}
          className="hidden min-[375px]:inline-flex min-h-[36px] items-center px-2 sm:px-3 py-1.5 text-xs font-bold whitespace-nowrap text-[#3A5247] dark:text-[#9AB0A5] hover:text-[#15241D] dark:hover:text-white rounded-full hover:bg-emerald-900/5 dark:hover:bg-[#16241E] transition-colors cursor-pointer"
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => openAuthModal('signup')}
          className="px-2.5 sm:px-3.5 py-1.5 h-9 text-[11px] sm:text-xs font-extrabold text-white dark:text-[#04261C] bg-[#00B386] hover:bg-[#009A73] dark:bg-[#00D09C] dark:hover:bg-[#00E6A8] rounded-full transition-all shadow-xs cursor-pointer active:scale-95 whitespace-nowrap"
        >
          <span className="xl:hidden">Start Free</span>
          <span className="hidden xl:inline">Start Free Account</span>
        </button>
      </div>
    );
  }

  const isTrialing = user.subscriptionStatus === 'trialing' && subscriptionTier === 'advanced';
  const trialEligible = isClientTrialEligible({
    isLoggedIn: true,
    subscriptionTier,
    trialUsedAt: user.trialUsedAt,
    trialStartedAt: user.trialStartedAt,
    trialConvertedAt: user.trialConvertedAt,
    razorpaySubscriptionId: user.razorpaySubscriptionId,
  });

  const tierBadgeClass = isTrialing
    ? 'bg-violet-500/20 text-violet-700 dark:text-violet-300 border-violet-500/40'
    : subscriptionTier === 'advanced'
      ? 'bg-amber-400/20 text-amber-700 dark:text-amber-300 border-amber-400/40'
      : subscriptionTier === 'beginner'
        ? 'bg-[#00D09C]/20 text-[#008F6B] dark:text-[#00D09C] border-[#00D09C]/40'
        : 'bg-slate-200 dark:bg-[#1C3027] text-slate-600 dark:text-[#9AB0A5] border-transparent';

  return (
    <div className="relative shrink-0 flex items-center gap-1.5 sm:gap-2">
      {subscriptionTier !== 'advanced' && trialEligible && !headerTrialDismissed && (
        <div className="hidden min-[360px]:inline-flex items-center rounded-full border border-amber-500/50 bg-amber-400/15 dark:border-amber-400/45 dark:bg-amber-400/12 shrink-0 overflow-hidden">
          <button
            type="button"
            onClick={() => openRazorpayCheckout('advanced', 'monthly', { startTrial: true })}
            className="inline-flex items-center gap-1 sm:gap-1.5 pl-2.5 pr-1.5 sm:pl-3 sm:pr-2 py-1 sm:py-1.5 font-bold text-[11px] text-amber-900 hover:bg-amber-400/20 dark:text-amber-300 dark:hover:bg-amber-400/20 transition-colors cursor-pointer whitespace-nowrap"
            title={`Start 7-Day Advanced Trial for ${formatINR(DEFAULT_TRIAL_UPFRONT_INR)}`}
          >
            <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
            <span className="min-[420px]:hidden">Try {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
            <span className="hidden min-[420px]:inline 2xl:hidden">
              Try Trial · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}
            </span>
            <span className="hidden 2xl:inline">
              Try 7-Day Trial · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}
            </span>
          </button>
          <button
            type="button"
            onClick={dismissHeaderTrial}
            aria-label="Dismiss trial offer"
            title="Dismiss"
            className="inline-flex items-center justify-center border-l border-amber-500/30 dark:border-amber-400/25 pl-1 pr-1.5 py-1 sm:py-1.5 text-amber-800/75 hover:bg-amber-400/25 hover:text-amber-950 dark:text-amber-300/75 dark:hover:bg-amber-400/25 dark:hover:text-amber-100 transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>
      )}

      {subscriptionTier !== 'advanced' && (!trialEligible || headerTrialDismissed) && (
        <button
          type="button"
          onClick={() =>
            openUpgradeModal({
              requiredTier: subscriptionTier === 'free' ? 'beginner' : 'advanced',
              featureName: 'Upgrade Your Tradedia Membership',
            })
          }
          className="hidden xl:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 bg-gradient-to-r from-[#00B386] to-[#00D09C] text-[#04261C] font-extrabold text-[11px] shadow-xs hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
        >
          <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{subscriptionTier === 'free' ? 'Upgrade' : 'Get Advanced'}</span>
        </button>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Account & Profile"
        className="flex min-h-[36px] items-center gap-1.5 sm:gap-2 pl-1 pr-2 sm:pl-1.5 sm:pr-2.5 py-1 rounded-full border border-emerald-900/15 dark:border-[#1E352B] bg-[#EEF5F1] dark:bg-[#111F19] hover:border-[#00B386] dark:hover:border-[#00D09C]/60 transition-all cursor-pointer"
        title="Account & Profile"
      >
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#00B386] to-[#00D09C] text-[#04261C] flex items-center justify-center font-extrabold text-xs shadow-xs shrink-0">
          {initials}
        </div>
        <div className="hidden lg:flex flex-col items-start leading-tight text-left">
          <div className="hidden xl:flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#15241D] dark:text-white max-w-[90px] truncate">
              {user.name}
            </span>
            <span className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded border ${tierBadgeClass}`}>
              {isTrialing ? 'trial' : subscriptionTier}
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold text-[#00B386] dark:text-[#00D09C] whitespace-nowrap">
            ₹{balance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-[#5B7066] dark:text-[#9AB0A5] shrink-0" aria-hidden="true" />
      </button>

      {isOpen && (
        <UserProfileDropdown
          user={user}
          balance={balance}
          planConfig={planConfig}
          subscriptionTier={subscriptionTier}
          tierBadgeClass={tierBadgeClass}
          trialEligible={trialEligible}
          isAdmin={isAdmin}
          onClose={() => setIsOpen(false)}
          onStartTrial={() => openRazorpayCheckout('advanced', 'monthly', { startTrial: true })}
          onOpenWallet={() => setIsWalletModalOpen(true)}
          onOpenReports={() => {
            setCurrentTab('reports');
            navigate('/trade');
          }}
          onLogOut={logOutUser}
        />
      )}
    </div>
  );
};
