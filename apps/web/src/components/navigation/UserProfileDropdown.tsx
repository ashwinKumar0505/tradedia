import React, { useEffect } from 'react';
import { BarChart3, Crown, HelpCircle, LogOut, ShieldCheck, User, Wallet } from 'lucide-react';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  type SubscriptionPlanConfig,
  type SubscriptionTier,
} from '../../lib/subscription';
import { navigate } from '../../lib/navigation';
import type { UserProfile } from '../../types/market';
import { formatINR } from '../../utils/pricing';

interface UserProfileDropdownProps {
  user: UserProfile;
  balance: number;
  planConfig: SubscriptionPlanConfig;
  subscriptionTier: SubscriptionTier;
  tierBadgeClass: string;
  trialEligible?: boolean;
  isAdmin?: boolean;
  onClose: () => void;
  onStartTrial?: () => void;
  onOpenWallet: () => void;
  onOpenReports?: () => void;
  onLogOut: () => void;
}

export const UserProfileDropdown: React.FC<UserProfileDropdownProps> = ({
  user,
  balance,
  planConfig,
  subscriptionTier,
  tierBadgeClass,
  trialEligible = false,
  isAdmin = false,
  onClose,
  onStartTrial,
  onOpenWallet,
  onOpenReports,
  onLogOut,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const upgradeLabel =
    subscriptionTier === 'advanced'
      ? 'Manage Subscription'
      : subscriptionTier === 'beginner'
      ? 'Upgrade to Advanced'
      : 'Upgrade Plan';

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        role="menu"
        aria-label="Account menu"
        className="absolute right-0 top-full mt-2 w-64 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-[#111C17] rounded-2xl shadow-2xl border border-emerald-900/15 dark:border-[#20332A] py-2 z-50 text-left"
      >
        {/* Account Header */}
        <div className="px-4 py-3 border-b border-emerald-900/10 dark:border-[#20332A] space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sm text-[#15241D] dark:text-white truncate">
              {user.name || 'Tradedia Trader'}
            </span>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${tierBadgeClass}`}>
              {user.subscriptionStatus === 'trialing' && subscriptionTier === 'advanced'
                ? 'trial'
                : subscriptionTier}
            </span>
          </div>
          <div className="text-xs text-[#5B7066] dark:text-[#9AB0A5] truncate">
            {user.email || (user.phone ? `+91 ${user.phone}` : 'Tradedia Account')}
          </div>
          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="text-[#5B7066] dark:text-[#8EA69A]">Virtual Cash</span>
            <span className="font-mono font-bold text-[#00B386] dark:text-[#00D09C]">
              ₹{balance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>

        {/* Focused Actions */}
        <div className="p-1.5 space-y-0.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/profile');
            }}
            className="w-full px-3 py-2 text-sm font-medium text-[#15241D] dark:text-[#E9F2EE] hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
          >
            <User className="w-4 h-4 text-[#10B981]" />
            <span>My Profile</span>
          </button>

          {trialEligible && onStartTrial ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartTrial();
              }}
              className="w-full px-3 py-2 text-sm font-semibold text-amber-900 dark:text-amber-300 bg-amber-400/15 dark:bg-amber-400/12 hover:bg-amber-400/25 dark:hover:bg-amber-400/20 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Crown className="w-4 h-4 shrink-0" />
                <span>Try {DEFAULT_TRIAL_DURATION_DAYS}-Day Trial</span>
              </span>
              <span className="rounded-full bg-amber-400/25 border border-amber-500/40 px-2 py-0.5 text-[10px] font-extrabold text-amber-950 dark:text-amber-200">
                {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate(subscriptionTier === 'advanced' ? '/profile' : '/pricing');
              }}
              className="w-full px-3 py-2 text-sm font-medium text-[#15241D] dark:text-[#E9F2EE] hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <Crown className="w-4 h-4 text-[#10B981]" />
              <span>{upgradeLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenReports) onOpenReports();
              else navigate('/trade');
            }}
            className="w-full px-3 py-2 text-sm font-medium text-[#15241D] dark:text-[#E9F2EE] hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
          >
            <BarChart3 className="w-4 h-4 text-[#10B981]" />
            <span>Reports &amp; Performance</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWallet();
            }}
            className="w-full px-3 py-2 text-sm font-medium text-[#15241D] dark:text-[#E9F2EE] hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] rounded-xl transition-colors flex items-center justify-between cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <Wallet className="w-4 h-4 text-[#10B981]" />
              <span>Paper Wallet</span>
            </span>
            <span className="text-xs font-mono text-[#5B7066] dark:text-[#9AB0A5]">
              Max ₹{(planConfig.maxWalletLimit / 100000).toFixed(0)}L
            </span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/admin');
              }}
              className="w-full px-3 py-2 text-sm font-medium text-[#15241D] dark:text-[#E9F2EE] hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#00B386] dark:text-[#00D09C]" />
              <span>Admin Panel</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/help');
            }}
            className="w-full px-3 py-2 text-sm font-medium text-[#15241D] dark:text-[#E9F2EE] hover:bg-[#EEF5F1] dark:hover:bg-[#16241E] rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-[#10B981]" />
            <span>Help Center</span>
          </button>

          <div className="my-1 border-t border-emerald-900/10 dark:border-[#20332A]" />

          <button
            type="button"
            onClick={() => {
              onClose();
              onLogOut();
            }}
            className="w-full px-3 py-2 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-colors flex items-center gap-2.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
};
