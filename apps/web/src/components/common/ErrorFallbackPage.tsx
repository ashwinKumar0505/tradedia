import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Home,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import {
  btnPrimary,
  btnSecondary,
  focusRing,
  surface,
  textMuted,
  textStrong,
} from '../../features/pricing/pricingStyles';
import { BrandLogo } from '../BrandLogo';

export interface ErrorFallbackPageProps {
  isChunkError?: boolean;
  variant?: 'page' | 'section';
  showBrandHeader?: boolean;
  onRetry?: () => void;
  onReload?: () => void;
}

const RECOVERY_LINKS = [
  { href: '/paper-trading-india', label: 'Paper Trading' },
  { href: '/ai-stock-screener', label: 'AI Stock Screener' },
  { href: '/learn', label: 'Learn Charts' },
  { href: '/contact', label: 'Contact Support' },
] as const;

export const ErrorFallbackPage: React.FC<ErrorFallbackPageProps> = ({
  isChunkError = false,
  variant = 'page',
  showBrandHeader = false,
  onRetry,
  onReload,
}) => {
  const handleReload = () => {
    if (onReload) {
      onReload();
      return;
    }
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  const title = isChunkError
    ? 'A newer version of Tradedia is ready'
    : 'Something went wrong on this page';

  const description = isChunkError
    ? 'Tradedia was just updated while your tab was open. Reload this page to load the latest version cleanly.'
    : 'An unexpected display error occurred. Your Tradedia account, virtual portfolio, and saved progress remain completely safe.';

  if (variant === 'section') {
    return (
      <div
        role="alert"
        className={`rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xs ${surface}`}
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00B386]/30 bg-[#00B386]/10 text-[#008F6B] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/10 dark:text-[#00D09C]">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="max-w-lg mx-auto space-y-1.5">
          <h3 className={`text-lg font-extrabold tracking-tight ${textStrong}`}>{title}</h3>
          <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>{description}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button type="button" onClick={handleReload} className={btnPrimary}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Reload Page</span>
          </button>
          {onRetry && !isChunkError && (
            <button type="button" onClick={onRetry} className={btnSecondary}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-var(--workspace-header-height,65px))] flex-col bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE] font-sans">
      {showBrandHeader && (
        <header className="border-b border-emerald-900/10 bg-white/90 px-4 py-3.5 dark:border-[#20332A] dark:bg-[#0E1713]/90 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1880px] items-center justify-between">
            <a href="/" className={`rounded-lg ${focusRing}`} aria-label="Tradedia Home">
              <BrandLogo />
            </a>
            <a
              href="/"
              className="text-xs font-bold text-[#008F6B] hover:underline dark:text-[#00D09C]"
            >
              Return Home
            </a>
          </div>
        </header>
      )}

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-20">
        <div
          role="alert"
          className={`w-full rounded-3xl p-7 sm:p-10 shadow-sm space-y-6 ${surface}`}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00B386]/30 bg-[#00B386]/10 text-[#008F6B] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/10 dark:text-[#00D09C]">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            <span className="inline-block rounded-full border border-[#00B386]/25 bg-[#00B386]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#008F6B] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/10 dark:text-[#00D09C]">
              {isChunkError ? 'App Update Detected' : 'Unexpected Error'}
            </span>
            <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${textStrong}`}>
              {title}
            </h1>
            <p className={`mx-auto max-w-lg text-sm sm:text-base leading-relaxed ${textMuted}`}>
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button type="button" onClick={handleReload} className={`${btnPrimary} px-6 py-3`}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Reload Page</span>
            </button>
            {onRetry && !isChunkError && (
              <button type="button" onClick={onRetry} className={`${btnSecondary} px-5 py-3`}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>
            )}
            <a href="/" className={`${btnSecondary} px-5 py-3`}>
              <Home className="h-4 w-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
              <span>Go to Home</span>
            </a>
          </div>

          <div className="border-t border-[#E2EAE6] pt-5 dark:border-[#20332A]">
            <p className={`mb-3 text-xs font-semibold ${textMuted}`}>
              Or jump directly to a Tradedia module:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold">
              {RECOVERY_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1 text-[#008F6B] hover:underline dark:text-[#00D09C] rounded ${focusRing}`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
