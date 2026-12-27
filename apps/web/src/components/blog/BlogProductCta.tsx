import { ArrowRight, ChartCandlestick, Radar, Sparkles } from 'lucide-react';
import { useOptionalTrading } from '../../context/TradingContext';
import { trackBlogCtaClick } from '../../lib/analytics';
import type { BlogCtaConfig } from '../../lib/blog/types';
import { AppLink } from '../../lib/navigation';
import { DEFAULT_TRIAL_DURATION_DAYS, DEFAULT_TRIAL_UPFRONT_INR } from '../../lib/subscription';
import { formatINR } from '../../utils/pricing';

interface BlogProductCtaProps {
  heading: string;
  description: string;
  primaryCta: BlogCtaConfig;
  secondaryCta?: BlogCtaConfig;
  articleSlug?: string;
  category?: string;
  sourcePage: string;
}

export function BlogProductCta({
  heading,
  description,
  primaryCta,
  secondaryCta,
  articleSlug,
  category,
  sourcePage,
}: BlogProductCtaProps) {
  const trading = useOptionalTrading();
  const isLoggedIn = Boolean(trading?.user);

  const handleTrack = (cta: BlogCtaConfig) => {
    trackBlogCtaClick({
      articleSlug,
      category,
      ctaType: cta.ctaType,
      destinationPath: cta.href,
      sourcePage,
    });
  };

  return (
    <section className="rounded-3xl border border-[#1D3A2D] bg-gradient-to-r from-[#0F2A1F] via-[#133628] to-[#0D241B] p-6 text-white shadow-xl sm:p-10">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{heading}</h2>
        <p className="text-sm leading-relaxed text-[#A8C0B4] sm:text-base">{description}</p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <AppLink
            href={primaryCta.href}
            onClick={() => handleTrack(primaryCta)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00D09C] px-6 py-3 text-sm font-extrabold text-[#04261C] shadow-md transition-all hover:bg-[#00B386] active:scale-[0.98]"
          >
            <ChartCandlestick className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{primaryCta.label}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </AppLink>

          {secondaryCta && (
            <AppLink
              href={secondaryCta.href}
              onClick={() => handleTrack(secondaryCta)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-all hover:bg-white/15 active:scale-[0.98]"
            >
              <Radar className="h-4 w-4 shrink-0 text-[#00D09C]" aria-hidden="true" />
              <span>{secondaryCta.label}</span>
            </AppLink>
          )}
        </div>

        {!isLoggedIn && (
          <div className="pt-1">
            <AppLink
              href="/pricing"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/12 px-3.5 py-1.5 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-400/20"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
              <span>
                {`Want ₹50L capital, 5x Intraday & full Nifty 500 scans? Try ${DEFAULT_TRIAL_DURATION_DAYS} days for ${formatINR(DEFAULT_TRIAL_UPFRONT_INR)}`}
              </span>
              <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
            </AppLink>
          </div>
        )}
      </div>
    </section>
  );
}
