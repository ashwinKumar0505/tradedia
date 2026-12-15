import React from 'react';
import { Info } from 'lucide-react';
import { AppLink } from '../../lib/navigation';
import { isSebiRegisteredMode } from '../../lib/sebiCompliance';

export type EducationalDisclaimerVariant =
  | 'general'
  | 'footer'
  | 'stock-analysis'
  | 'swing-screener'
  | 'intraday-screener'
  | 'paper-trading'
  | 'calculator';

export interface EducationalDisclaimerProps {
  /** Contextual preset tailored to the adjacent feature or result section. */
  variant?: EducationalDisclaimerVariant;
  /** Optional custom concise label prefix. */
  title?: string;
  /** Optional custom disclosure text; retains SEBI link unless showLink is false. */
  message?: string;
  /** Use 'dark' when placed inside an always-dark container (e.g. #0C1D16). */
  surface?: 'default' | 'dark';
  /** Tighter spacing for dense workspaces such as screener or trading desk. */
  compact?: boolean;
  /** Render the link to /disclaimer (defaults to true). */
  showLink?: boolean;
  className?: string;
}

interface DisclaimerPreset {
  ariaLabel: string;
  title: string;
  message: string;
  secondaryMessage?: string;
}

const PRESETS: Record<EducationalDisclaimerVariant, DisclaimerPreset> = {
  general: {
    ariaLabel: 'Educational purpose and SEBI registration disclosure',
    title: 'Educational Purpose Only · Not SEBI Registered',
    message:
      'Tradedia is an educational stock market learning, paper trading, and technical analysis platform. Tradedia is not registered with SEBI as a stock broker, research analyst, portfolio manager, or investment adviser, and nothing here constitutes investment advice.',
  },
  footer: {
    ariaLabel: 'Tradedia educational and SEBI disclaimer',
    title: 'Disclaimer',
    message:
      'Tradedia is an educational stock screening, rule-based technical chart analysis, pattern learning, and paper trading platform created strictly for informational and strategy backtesting purposes. Historical backtesting and quantitative insights do not guarantee future profits. No real securities, equities, derivatives, commodities, or currencies are purchased or sold. All financial balances, portfolio holdings, orders, and gains or losses displayed are 100% simulated virtual money.',
    secondaryMessage:
      'This platform is not registered with the Securities and Exchange Board of India (SEBI) as a stock broker, sub-broker, portfolio manager, or investment adviser. Nothing on this website constitutes investment advice, financial guidance, tax advisory, or a recommendation to buy or sell any financial instrument.',
  },
  'stock-analysis': {
    ariaLabel: 'Stock analysis educational disclosure',
    title: 'Educational Analysis Only · Not SEBI Registered',
    message:
      'Technical scores, indicator readings, reference levels, and 2-year historical backtests are automated studies for educational research only—not investment advice or buy/sell recommendations. Tradedia is not registered with SEBI as a research analyst, investment adviser, or stock broker; past performance does not guarantee future results.',
  },
  'swing-screener': {
    ariaLabel: 'Swing screener educational disclosure',
    title: 'Educational Swing Screener · Not SEBI Registered',
    message:
      'Swing setups, confidence scores, and reference entry, target, and stop-loss levels are rule-based studies derived from historical EOD data—not investment advice or guaranteed outcomes. Tradedia is not registered with SEBI as a research analyst, investment adviser, or stock broker.',
  },
  'intraday-screener': {
    ariaLabel: 'Intraday screener educational disclosure',
    title: 'Educational Intraday Study · Not SEBI Registered',
    message:
      '15-minute intraday setups and status tags are automated technical studies for educational learning only, not SEBI-registered intraday calls or tips. Tradedia is not registered with SEBI as a research analyst, investment adviser, or stock broker.',
  },
  'paper-trading': {
    ariaLabel: 'Paper trading simulator educational disclosure',
    title: 'Simulated Paper Trading · Not SEBI Registered',
    message:
      'All virtual balances, orders, charges, and P&L are 100% simulated for educational practice with no real money or securities traded. Tradedia is not registered with SEBI as a stock broker, investment adviser, or research analyst, and simulated results do not guarantee live-market performance.',
  },
  calculator: {
    ariaLabel: 'Stock calculator educational disclosure',
    title: 'Educational Estimate Only · Not SEBI Registered',
    message:
      'Calculated profit, loss, ROI, and breakeven figures are illustrative educational estimates based on your inputs and do not constitute financial, brokerage, or tax advice. Tradedia is not registered with SEBI as a stock broker or investment adviser.',
  },
};

const TECHNICAL_ONLY_OVERRIDES: Partial<Record<EducationalDisclaimerVariant, string>> = {
  'stock-analysis':
    'AI Confidence Scores, technical indicator readings, support/resistance zones, and 2-year historical backtests are automated studies for educational research only—not investment advice or buy/sell recommendations. Tradedia is not registered with SEBI as a research analyst, investment adviser, or stock broker; past performance does not guarantee future results.',
  'swing-screener':
    'Swing setups, AI Confidence Scores, and chart pattern studies are rule-based technical indicators derived from historical EOD data—not investment advice, entry/exit targets, or guaranteed outcomes. Tradedia is not registered with SEBI as a research analyst, investment adviser, or stock broker.',
  'intraday-screener':
    '15-minute intraday technical setups and AI Confidence Scores are automated studies for educational learning only, not SEBI-registered intraday calls, entry/exit targets, or tips. Tradedia is not registered with SEBI as a research analyst, investment adviser, or stock broker.',
};

export const EducationalDisclaimer: React.FC<EducationalDisclaimerProps> = ({
  variant = 'general',
  title,
  message,
  surface = 'default',
  compact = false,
  showLink = true,
  className = '',
}) => {
  const preset = PRESETS[variant];
  const resolvedTitle = title ?? preset.title;
  const complianceMessage = !isSebiRegisteredMode() ? TECHNICAL_ONLY_OVERRIDES[variant] : undefined;
  const resolvedMessage = message ?? complianceMessage ?? preset.message;
  const secondaryMessage = message ? undefined : preset.secondaryMessage;

  const containerClasses =
    surface === 'dark'
      ? 'border-[#1E3A2D] bg-[#10221A]/90 text-[#A8C0B4]'
      : 'border-[#D4E2DA] bg-[#F2F7F4] text-[#3F564B] dark:border-[#1E3329] dark:bg-[#0E1A15] dark:text-[#9EB5AA]';

  const titleClasses =
    surface === 'dark' ? 'text-[#DCEBE3]' : 'text-[#1B3328] dark:text-[#DCEBE3]';

  const iconClasses =
    surface === 'dark' ? 'text-[#00D09C]' : 'text-[#008563] dark:text-[#00D09C]';

  const linkClasses =
    surface === 'dark'
      ? 'text-[#00D09C] hover:text-[#2EE0B2]'
      : 'text-[#007A5B] hover:text-[#005E46] dark:text-[#00D09C] dark:hover:text-[#2EE0B2]';

  const paddingClasses = compact
    ? 'px-3 py-2 sm:px-3.5 sm:py-2.5'
    : 'px-3.5 py-2.5 sm:px-4 sm:py-3';

  return (
    <aside
      role="note"
      aria-label={preset.ariaLabel}
      data-disclaimer-variant={variant}
      className={`rounded-xl border text-left transition-colors ${containerClasses} ${paddingClasses} ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Info
          className={`h-4 w-4 shrink-0 mt-0.5 ${iconClasses}`}
          aria-hidden="true"
        />
        <div className="min-w-0 space-y-1.5 text-xs leading-relaxed">
          <p>
            {resolvedTitle && (
              <>
                <strong className={`font-semibold ${titleClasses}`}>{resolvedTitle}:</strong>{' '}
              </>
            )}
            <span>{resolvedMessage}</span>
            {!secondaryMessage && showLink && (
              <>
                {' '}
                <AppLink
                  href="/disclaimer"
                  className={`inline font-semibold underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B386] dark:focus-visible:ring-[#00D09C] rounded-xs ${linkClasses}`}
                >
                  SEBI Disclaimer
                </AppLink>
                .
              </>
            )}
          </p>
          {secondaryMessage && (
            <p>
              <span>{secondaryMessage}</span>
              {showLink && (
                <>
                  {' '}
                  <AppLink
                    href="/disclaimer"
                    className={`inline font-semibold underline underline-offset-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B386] dark:focus-visible:ring-[#00D09C] rounded-xs ${linkClasses}`}
                  >
                    Read full SEBI Disclaimer
                  </AppLink>
                  .
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
};
