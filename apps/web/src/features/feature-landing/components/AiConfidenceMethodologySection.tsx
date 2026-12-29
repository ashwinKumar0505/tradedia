import React from 'react';
import { CheckCircle2, Gauge, Info, ShieldAlert } from 'lucide-react';
import { sectionHeading, surface, textMuted, textStrong } from '../../pricing/pricingStyles';
import type { AiConfidenceMethodologyContent, ScoreBandItem } from '../types';

interface AiConfidenceMethodologySectionProps {
  methodology: AiConfidenceMethodologyContent;
}

const PILLAR_BAR_COLORS = [
  'bg-[#00B386] dark:bg-[#00D09C]',
  'bg-sky-500 dark:bg-sky-400',
  'bg-violet-500 dark:bg-violet-400',
  'bg-amber-500 dark:bg-amber-400',
] as const;

const BAND_STYLES: Record<ScoreBandItem['tone'], { badge: string; border: string }> = {
  high: {
    badge: 'bg-[#00B386]/15 text-[#007F5F] border-[#00B386]/30 dark:bg-[#00D09C]/15 dark:text-[#00D09C] dark:border-[#00D09C]/35',
    border: 'border-l-[#00B386] dark:border-l-[#00D09C]',
  },
  good: {
    badge: 'bg-sky-500/12 text-sky-700 border-sky-500/30 dark:bg-sky-400/15 dark:text-sky-300 dark:border-sky-400/35',
    border: 'border-l-sky-500 dark:border-l-sky-400',
  },
  fair: {
    badge: 'bg-amber-500/15 text-amber-800 border-amber-500/35 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/35',
    border: 'border-l-amber-500 dark:border-l-amber-400',
  },
  low: {
    badge: 'bg-rose-500/12 text-rose-700 border-rose-500/30 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/35',
    border: 'border-l-rose-500 dark:border-l-rose-400',
  },
};

export const AiConfidenceMethodologySection: React.FC<AiConfidenceMethodologySectionProps> = ({ methodology }) => {
  const headingId = `${methodology.id}-heading`;

  return (
    <section id={methodology.id} aria-labelledby={headingId} className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-t border-emerald-900/10 dark:border-[#20332A]">
      <div className="max-w-[1880px] mx-auto space-y-8 text-left">
        <div className="max-w-3xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00B386]/25 dark:border-[#00D09C]/30 bg-[#00B386]/10 dark:bg-[#00D09C]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
            <Gauge className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{methodology.eyebrow}</span>
          </span>
          <h2 id={headingId} className={sectionHeading}>{methodology.title}</h2>
          <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>{methodology.subtitle}</p>
        </div>

        {/* Formula summary & proportional 100-pt allocation bar */}
        <div className="rounded-3xl border border-[#1D3A2D] bg-[#0C1D16] text-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#00D09C]">
              {methodology.formulaLabel}
            </span>
            <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#D6E6DE]">
              100 Raw Points · Strictly Clipped to 0–95
            </span>
          </div>
          <p className="font-mono text-xs sm:text-sm font-semibold text-[#E9F2EE] bg-[#091510] border border-[#1D3A2D] rounded-2xl px-4 py-3 leading-relaxed">
            {methodology.formulaExpression}
          </p>
          <div
            className="flex h-3 w-full overflow-hidden rounded-full bg-[#162C22]"
            aria-label="Raw 100-point allocation across the four scoring pillars"
          >
            {methodology.pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                style={{ width: `${pillar.maxPoints}%` }}
                className={`${PILLAR_BAR_COLORS[idx % PILLAR_BAR_COLORS.length]} h-full`}
                title={`${pillar.title}: ${pillar.weightLabel}`}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs text-[#B6C9C0]">
            {methodology.pillars.map((pillar, idx) => (
              <span key={pillar.id} className="inline-flex items-center gap-1.5 font-semibold">
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${PILLAR_BAR_COLORS[idx % PILLAR_BAR_COLORS.length]}`}
                  aria-hidden="true"
                />
                <span>
                  {pillar.title.replace(/^\d+\.\s*/, '')} ({pillar.maxPoints} pts)
                </span>
              </span>
            ))}
          </div>
          <p className="text-xs text-[#9AB0A5]">{methodology.formulaNote}</p>
        </div>

        {/* 4 weighted pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {methodology.pillars.map((pillar, idx) => (
            <article
              key={pillar.id}
              className={`rounded-2xl p-6 space-y-3 shadow-2xs ${surface}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={`text-base sm:text-lg font-extrabold ${textStrong}`}>
                  {pillar.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00B386]/25 dark:border-[#00D09C]/30 bg-[#00B386]/10 dark:bg-[#00D09C]/10 px-3 py-0.5 text-xs font-extrabold text-[#008F6B] dark:text-[#00D09C]">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${PILLAR_BAR_COLORS[idx % PILLAR_BAR_COLORS.length]}`}
                    aria-hidden="true"
                  />
                  {pillar.weightLabel}
                </span>
              </div>
              <p className={`text-sm leading-relaxed ${textMuted}`}>{pillar.summary}</p>
              <ul className="space-y-2 pt-1">
                {pillar.criteria.map((criterion) => (
                  <li
                    key={criterion}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#1F332A] dark:text-[#D6E6DE]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5 text-[#00936E] dark:text-[#00D09C]"
                      aria-hidden="true"
                    />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Penalties + Score interpretation bands */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <article className={`lg:col-span-5 rounded-2xl p-6 space-y-3.5 ${surface}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className={`inline-flex items-center gap-2 text-base sm:text-lg font-extrabold ${textStrong}`}>
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                <span>{methodology.penaltyTitle}</span>
              </h3>
              <span className="inline-block rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                {methodology.penaltyBadge}
              </span>
            </div>
            <ul className="space-y-2.5">
              {methodology.penaltyPoints.map((point) => (
                <li
                  key={point}
                  className={`flex items-start gap-2 text-xs sm:text-sm leading-relaxed ${textMuted}`}
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500 dark:bg-rose-400" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={`lg:col-span-7 rounded-2xl p-6 space-y-4 ${surface}`}>
            <h3 className={`text-base sm:text-lg font-extrabold ${textStrong}`}>
              {methodology.bandsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {methodology.bands.map((band) => {
                const style = BAND_STYLES[band.tone];
                return (
                  <div
                    key={band.range}
                    className={`rounded-xl border border-[#D9E4DE] dark:border-[#1E3128] border-l-4 ${style.border} bg-[#F7FAF8] dark:bg-[#0D1612] p-3.5 space-y-1.5`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-sm font-black ${textStrong}`}>
                        {band.range}
                      </span>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${style.badge}`}>
                        {band.label}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed ${textMuted}`}>{band.meaning}</p>
                  </div>
                );
              })}
            </div>
          </article>
        </div>

        {/* Non-probability boundary notice */}
        <div className="rounded-2xl border border-[#CFDCD5] dark:border-[#20332A] bg-[#F3F6F4] dark:bg-[#111C17] p-4 sm:p-5 flex items-start gap-3">
          <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#008F6B] dark:text-[#00D09C]" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className={`text-sm font-extrabold ${textStrong}`}>{methodology.boundaryTitle}</h3>
            <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>
              {methodology.boundaryText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
