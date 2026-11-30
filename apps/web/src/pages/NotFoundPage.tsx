import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  FileText,
  Home,
  Radar,
} from 'lucide-react';
import { LandingFooter } from '../components/landing/LandingFooter';
import {
  accentText,
  btnPrimary,
  btnSecondary,
  focusRing,
  surface,
  textMuted,
  textStrong,
} from '../features/pricing/pricingStyles';
import { AppLink } from '../lib/navigation';

const QUICK_DESTINATIONS = [
  {
    href: '/paper-trading-india',
    title: 'Paper Trading India',
    description: 'Practice NSE stock trading risk-free with ₹1,00,000 in free virtual capital.',
    icon: ChartCandlestick,
  },
  {
    href: '/ai-stock-screener',
    title: 'AI Stock Screener',
    description: 'Explore intraday and swing setups across Indian stocks with technical indicators.',
    icon: Radar,
  },
  {
    href: '/learn',
    title: 'Learn Chart Patterns',
    description: 'Study candlestick, reversal, continuation, and breakout setups interactively.',
    icon: BookOpen,
  },
  {
    href: '/chart-patterns-pdf',
    title: 'Chart Patterns PDF',
    description: 'Download the free printable Tradedia Chart Patterns Cheat Sheet.',
    icon: FileText,
  },
] as const;

const CANDLES: ReadonlyArray<{
  x: number;
  wickTop: number;
  wickBottom: number;
  bodyY: number;
  bodyH: number;
  bullish: boolean;
}> = [
  { x: 26, wickTop: 62, wickBottom: 94, bodyY: 70, bodyH: 16, bullish: true },
  { x: 58, wickTop: 50, wickBottom: 82, bodyY: 56, bodyH: 18, bullish: true },
  { x: 90, wickTop: 54, wickBottom: 86, bodyY: 62, bodyH: 15, bullish: false },
  { x: 122, wickTop: 38, wickBottom: 74, bodyY: 46, bodyH: 20, bullish: true },
  { x: 154, wickTop: 42, wickBottom: 76, bodyY: 50, bodyH: 16, bullish: false },
  { x: 186, wickTop: 30, wickBottom: 68, bodyY: 38, bodyH: 20, bullish: true },
  { x: 218, wickTop: 44, wickBottom: 82, bodyY: 54, bodyH: 18, bullish: false },
  { x: 250, wickTop: 56, wickBottom: 90, bodyY: 64, bodyH: 16, bullish: false },
  { x: 282, wickTop: 34, wickBottom: 72, bodyY: 42, bodyH: 20, bullish: true },
  { x: 314, wickTop: 22, wickBottom: 58, bodyY: 28, bodyH: 20, bullish: true },
];

const Candlestick404Graphic: React.FC = () => (
  <div className="relative mx-auto flex w-full max-w-[360px] items-center justify-center py-2 select-none">
    <svg
      viewBox="0 0 340 108"
      aria-hidden="true"
      className="pointer-events-none w-full h-auto text-[#15241D] dark:text-[#E9F2EE]"
    >
      <line x1="8" y1="24" x2="332" y2="24" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="8" y1="54" x2="332" y2="54" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="8" y1="84" x2="332" y2="84" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
      <polyline
        points="26,78 58,64 90,70 122,54 154,58 186,46 218,64 250,72 282,50 314,36"
        fill="none"
        stroke="#00B386"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {CANDLES.map((c) => {
        const fill = c.bullish ? '#00B386' : '#E5533D';
        const opacity = c.bullish ? 0.3 : 0.22;
        return (
          <g key={c.x} opacity={opacity}>
            <line
              x1={c.x}
              y1={c.wickTop}
              x2={c.x}
              y2={c.wickBottom}
              stroke={fill}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <rect x={c.x - 5} y={c.bodyY} width="10" height={c.bodyH} rx="2" fill={fill} />
          </g>
        );
      })}
    </svg>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-[5.25rem] sm:text-[6.5rem] font-black leading-none tracking-tighter bg-gradient-to-b from-[#00B386] via-[#00B386]/80 to-[#00B386]/25 dark:from-[#00D09C] dark:via-[#00D09C]/75 dark:to-[#00D09C]/20 bg-clip-text text-transparent"
    >
      404
    </span>
  </div>
);

export const NotFoundPage: React.FC = () => {
  const handleGoBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else if (typeof window !== 'undefined') {
      window.location.assign('/');
    }
  };

  return (
    <div className="flex min-h-[calc(100dvh-var(--workspace-header-height,65px))] flex-col justify-between bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE] font-sans">
      <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center space-y-4">
          <Candlestick404Graphic />

          <div className="space-y-2">
            <h1 className={`text-2xl sm:text-4xl font-black tracking-tight ${textStrong}`}>
              Page Not Found
            </h1>
            <p className={`mx-auto max-w-lg text-sm sm:text-base leading-relaxed ${textMuted}`}>
              The page you&apos;re looking for may have moved or no longer exists. Let&apos;s get
              you back on track.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <AppLink href="/" className={`${btnPrimary} px-6 py-2.5 shadow-sm`}>
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </AppLink>
            <button
              type="button"
              onClick={handleGoBack}
              className={`${btnSecondary} px-5 py-2.5 bg-white/80 dark:bg-[#111C17]`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Go Back</span>
            </button>
          </div>
        </div>

        <section aria-labelledby="not-found-destinations" className="mt-9 sm:mt-11 space-y-3.5">
          <h2
            id="not-found-destinations"
            className={`text-center text-xs font-extrabold uppercase tracking-widest ${textMuted}`}
          >
            Explore Tradedia
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {QUICK_DESTINATIONS.map(({ href, title, description, icon: Icon }) => (
              <AppLink
                key={href}
                href={href}
                className={`group rounded-2xl p-4 sm:p-5 text-left transition-colors hover:border-[#00B386] dark:hover:border-[#00D09C] flex flex-col justify-between gap-2.5 shadow-2xs ${surface} ${focusRing}`}
              >
                <div className="space-y-1">
                  <div className={`flex items-center gap-2 text-sm font-extrabold ${textStrong}`}>
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#00B386] dark:text-[#00D09C]"
                      aria-hidden="true"
                    />
                    <span>{title}</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>{description}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold group-hover:underline ${accentText}`}
                >
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
};

export default NotFoundPage;
