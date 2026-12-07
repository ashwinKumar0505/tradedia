import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { AppLink } from '../../../lib/navigation';
import { btnPrimary } from '../../pricing/pricingStyles';

interface PaperDemoSuccessBannerProps {
  isAuthenticated: boolean;
  onCtaClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

const ACCOUNT_BENEFITS = [
  'Practise paper trading on Indian stocks.',
  'Build and track your virtual portfolio.',
  'Explore AI-powered swing and intraday stock screeners.',
  'Learn chart patterns and test your knowledge.',
] as const;

export const PaperDemoSuccessBanner: React.FC<PaperDemoSuccessBannerProps> = ({
  isAuthenticated,
  onCtaClick,
}) => (
  <div
    className="rounded-2xl border border-[#00D09C]/35 bg-[#0D231B] p-5 sm:p-6 text-white transition-all duration-200 motion-reduce:transition-none"
    role="region"
    aria-labelledby="demo-success-heading"
  >
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-3 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#00D09C]/35 bg-[#00D09C]/12 px-3 py-1 text-[11px] font-bold text-[#00D09C]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>First Demo Trade Complete</span>
        </div>

        <div className="space-y-1.5">
          <h3 id="demo-success-heading" className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
            You&apos;ve placed your first demo trade!
          </h3>
          <p className="text-sm leading-relaxed text-[#C2D7CD]">
            Ready to explore the Indian stock market with virtual money? Create your free Tradedia
            account and continue learning.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {ACCOUNT_BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2 text-xs sm:text-sm text-[#D9EAE2]">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#00D09C]" aria-hidden="true" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-2 shrink-0">
        <AppLink
          href="/trade"
          onClick={onCtaClick}
          className={`${btnPrimary} px-6 py-3.5 text-sm shadow-md w-full sm:w-auto`}
        >
          <span>{isAuthenticated ? 'Go to Paper Trading Dashboard' : 'Create Your Free Account'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </AppLink>
        <p className="text-xs text-[#9AB8AA] text-center sm:text-left lg:text-right">
          No real money required to practise.
        </p>
      </div>
    </div>
  </div>
);
