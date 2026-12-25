import React from 'react';
import { ArrowRight } from 'lucide-react';
import { trackFeatureCtaClick } from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import { TIER_LIMITS, WORKSPACE_VIEWS } from '../data/paperTradingPreviewTabs';

export const PaperPreviewTierStrip: React.FC = () => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {WORKSPACE_VIEWS.map(({ icon: Icon, label, detail }) => (
        <div key={label} className="rounded-2xl border border-[#1D3A2D] bg-[#11241C] p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-[#00D09C]">
            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </div>
          <p className="text-xs leading-relaxed text-[#B6C9C0]">{detail}</p>
        </div>
      ))}
    </div>

    <div className="rounded-2xl border border-[#1D3A2D] bg-[#091510] p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#9AB0A5]">
          Virtual Capital &amp; Order Access by Tier
        </span>
        <AppLink
          href="/trade"
          onClick={() =>
            trackFeatureCtaClick({
              sourcePage: '/paper-trading-india',
              ctaId: 'preview_open_desk',
              destinationPath: '/trade',
              placement: 'section',
            })
          }
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00D09C] hover:underline"
        >
          <span>Start Paper Trading</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </AppLink>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {TIER_LIMITS.map((row) => (
          <div key={row.tier} className="rounded-xl border border-[#1D3A2D] bg-[#102119] p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#9AB0A5]">{row.tier}</span>
              <span className="font-mono tabular-nums text-sm font-extrabold text-white">{row.capital}</span>
            </div>
            <p className="text-xs text-[#D6E6DE]">{row.orders}</p>
            <p className="text-[11px] text-[#7F9C8E]">{row.resets}</p>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#7F9C8E]">
        *Level-2 Market Depth is displayed on Advanced when provided by the active market data feed during NSE hours.
      </p>
    </div>
  </>
);
