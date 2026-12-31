import React from 'react';
import { Check, Info } from 'lucide-react';
import { formatINR } from '../../utils/pricing';

interface CheckoutTrialDetailsProps {
  trialDays: number;
  amountINR: number;
  renewalDateText: string;
  monthlyPriceINR: number;
}

const TRIAL_PERKS = [
  '₹50 Lakhs virtual capital & unlimited resets',
  'Full Nifty 500 swing + 15-min auto-refresh intraday',
  'Cancel anytime in 1 click from Profile',
];

export const CheckoutTrialDetails: React.FC<CheckoutTrialDetailsProps> = ({
  trialDays,
  amountINR,
  renewalDateText,
  monthlyPriceINR,
}) => (
  <>
    <div className="space-y-3.5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center pt-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#00D09C] ring-4 ring-[#00D09C]/15" />
            <span className="mt-1 h-7 w-px bg-[#1E342A]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-snug">Today</p>
            <p className="text-xs text-[#88A295] mt-0.5">
              Unlock full Advanced access for {trialDays} days
            </p>
          </div>
        </div>
        <span className="text-sm font-bold tabular-nums text-[#00D09C] shrink-0">
          {formatINR(amountINR)}
        </span>
      </div>

      <div className="flex items-start justify-between gap-4 -mt-1.5">
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center pt-1">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-[#4B685B] bg-[#0F1A15]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#D6E4DD] leading-snug">
              {renewalDateText}
            </p>
            <p className="text-xs text-[#88A295] mt-0.5">
              Auto-renews monthly · Cancel anytime before then
            </p>
          </div>
        </div>
        <span className="text-sm font-semibold tabular-nums text-white shrink-0">
          {formatINR(monthlyPriceINR)}/mo
        </span>
      </div>
    </div>

    <ul className="pt-3.5 border-t border-[#1C2F26] space-y-2">
      {TRIAL_PERKS.map((perk) => (
        <li key={perk} className="flex items-center gap-2 text-xs text-[#B9CEC3]">
          <Check className="h-3.5 w-3.5 text-[#00D09C] shrink-0" strokeWidth={2.5} />
          <span>{perk}</span>
        </li>
      ))}
    </ul>

    <div className="rounded-xl bg-[#0A1410] border border-[#1E352B] px-2.5 py-2 flex items-start gap-2 text-[11px] leading-snug text-[#9DB6AA]">
      <Info className="h-3.5 w-3.5 text-[#00D09C] shrink-0 mt-0.5" aria-hidden="true" />
      <p>
        UPI shows{' '}
        <span className="font-semibold text-white">{formatINR(monthlyPriceINR)}/mo</span> AutoPay —
        only <span className="font-semibold text-[#00D09C]">{formatINR(amountINR)}</span> charged
        today. Cancel anytime if you don&apos;t like it.
      </p>
    </div>
  </>
);
