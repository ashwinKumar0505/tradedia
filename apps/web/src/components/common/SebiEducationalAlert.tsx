import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { AppLink } from '../../lib/navigation';

interface SebiEducationalAlertProps {
  compact?: boolean;
  className?: string;
}

export const SebiEducationalAlert: React.FC<SebiEducationalAlertProps> = ({
  compact = false,
  className = '',
}) => (
  <aside
    role="note"
    aria-label="SEBI and Educational Purpose Disclaimer"
    className={`rounded-2xl border border-amber-500/35 bg-amber-50/90 dark:border-amber-400/30 dark:bg-amber-950/30 text-[#4A2E05] dark:text-amber-100/95 text-left ${
      compact ? 'p-4' : 'p-4 sm:p-5'
    } ${className}`}
  >
    <div className="flex items-start gap-3">
      <AlertTriangle
        className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400"
        aria-hidden="true"
      />
      <div className="space-y-1 text-xs sm:text-[13px] leading-relaxed">
        <p className="font-extrabold text-amber-950 dark:text-amber-200">
          Educational Purpose Only · Not SEBI Registered
        </p>
        <p>
          Tradedia is an educational stock market learning, paper trading simulator, and technical
          analysis platform. <strong>Tradedia is NOT registered with SEBI</strong> as a stock
          broker, research analyst, portfolio manager, or investment adviser. All examples,
          calculators, simulated trades, setup scores, and historical studies on this page are
          strictly for <strong>educational and practice purposes only</strong> and do not constitute
          investment advice or recommendations to buy or sell any security.{' '}
          <AppLink
            href="/disclaimer"
            className="font-bold underline underline-offset-2 text-amber-900 dark:text-amber-300 hover:opacity-80"
          >
            Read full SEBI Disclaimer
          </AppLink>
          .
        </p>
      </div>
    </div>
  </aside>
);
