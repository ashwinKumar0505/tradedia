import type { ComponentType } from 'react';
import { ArrowRight, ChevronRight, Crown, X } from 'lucide-react';
import { AppLink } from '../../lib/navigation';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
} from '../../lib/subscription';
import { formatINR } from '../../utils/pricing';

export interface WorkspaceNavMode {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  active: boolean;
  select?: () => void;
}

interface WorkspaceMobileMenuProps {
  modes: WorkspaceNavMode[];
  isSignedIn: boolean;
  trialEligible: boolean;
  onClose: () => void;
  onStartTrial: () => void;
  onDismissTrial?: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export function WorkspaceMobileMenu({
  modes,
  isSignedIn,
  trialEligible,
  onClose,
  onStartTrial,
  onDismissTrial,
  onOpenAuth,
}: WorkspaceMobileMenuProps) {
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <nav aria-label="Mobile primary navigation" className="flex flex-col gap-1.5">
        {modes.map(({ href, label, icon: Icon, active, select }) => (
          <AppLink
            key={href}
            href={href}
            onClick={() => {
              select?.();
              onClose();
            }}
            aria-current={active ? 'page' : undefined}
            className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
              active
                ? 'bg-[#00B386] text-white shadow-xs dark:bg-[#00D09C] dark:text-[#04261C]'
                : 'text-[#15241D] hover:bg-[#EEF5F1] dark:text-[#E9F2EE] dark:hover:bg-[#16241E]'
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? 'text-current' : 'text-[#00B386] dark:text-[#00D09C]'
                }`}
                aria-hidden={true}
              />
              <span>{label}</span>
            </span>
            <ChevronRight
              className={`h-4 w-4 shrink-0 ${
                active ? 'text-current opacity-85' : 'text-[#5B7066] dark:text-[#7F9C8E]'
              }`}
              aria-hidden={true}
            />
          </AppLink>
        ))}
      </nav>

      {trialEligible && (
        <div className="relative rounded-2xl border border-amber-500/35 bg-amber-50/70 p-3.5 dark:border-amber-400/30 dark:bg-[#191A11]">
          {onDismissTrial && (
            <button
              type="button"
              onClick={onDismissTrial}
              aria-label="Dismiss trial offer"
              className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-lg text-amber-800/70 hover:bg-amber-400/20 hover:text-amber-950 dark:text-amber-300/70 dark:hover:bg-amber-400/20 dark:hover:text-amber-100 transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          <div className="flex items-center justify-between gap-3 pr-5">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
                <Crown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Try {DEFAULT_TRIAL_DURATION_DAYS}-Day Trial · {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#4C6459] dark:text-[#9AB0A5]">
                Full Advanced (₹50L capital &amp; Nifty 500 scans) · then {formatINR(SUBSCRIPTION_PLANS.advanced.monthlyPrice)}/mo
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartTrial();
              }}
              className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-amber-500/50 bg-amber-400/20 px-3 py-1.5 text-xs font-extrabold text-amber-950 transition-colors hover:bg-amber-400/30 dark:border-amber-400/45 dark:bg-amber-400/18 dark:text-amber-200 dark:hover:bg-amber-400/28"
            >
              <span>Try {formatINR(DEFAULT_TRIAL_UPFRONT_INR)}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {!isSignedIn && (
        <div className="grid grid-cols-2 gap-2 border-t border-emerald-900/10 pt-3 dark:border-[#20332A] min-[375px]:hidden">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAuth('signin');
            }}
            className="min-h-[44px] cursor-pointer rounded-xl border border-emerald-900/15 bg-[#EEF5F1] px-3 py-2 text-xs font-bold text-[#15241D] transition-colors hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#111F19] dark:text-[#E9F2EE]"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAuth('signup');
            }}
            className="min-h-[44px] cursor-pointer rounded-xl bg-[#00B386] px-3 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#009A73] dark:bg-[#00D09C] dark:text-[#04261C]"
          >
            Start Free
          </button>
        </div>
      )}
    </div>
  );
}
