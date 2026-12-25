import React, { useState } from 'react';
import { Maximize2, ShieldCheck } from 'lucide-react';
import { sectionHeading, textMuted } from '../../pricing/pricingStyles';
import {
  PAPER_PREVIEW_TABS,
  type PaperPreviewTabId,
} from '../data/paperTradingPreviewTabs';
import { PaperPreviewInspector } from './PaperPreviewInspector';
import { PaperPreviewLightbox } from './PaperPreviewLightbox';
import { PaperPreviewTierStrip } from './PaperPreviewTierStrip';

export const PaperTradingPreview: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<PaperPreviewTabId>('explore');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeIndex = Math.max(0, PAPER_PREVIEW_TABS.findIndex((tab) => tab.id === activeTabId));
  const activeTab = PAPER_PREVIEW_TABS[activeIndex];
  const stepTab = (delta: number) =>
    setActiveTabId(
      PAPER_PREVIEW_TABS[(activeIndex + delta + PAPER_PREVIEW_TABS.length) % PAPER_PREVIEW_TABS.length].id,
    );

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    setActiveTabId(
      PAPER_PREVIEW_TABS[(index + delta + PAPER_PREVIEW_TABS.length) % PAPER_PREVIEW_TABS.length].id,
    );
  };

  return (
    <section aria-labelledby="paper-preview-heading" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1880px] mx-auto space-y-6 text-left">
        <div className="max-w-3xl space-y-2">
          <h2 id="paper-preview-heading" className={sectionHeading}>
            Inside the Paper Trading Interface
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
            A clean workspace mirroring real NSE equity tabs, order modes, statutory fee calculation,
            performance analytics, and transparent plan-based virtual capital caps.
          </p>
        </div>

        <div className="rounded-3xl border border-[#1D3A2D] bg-[#0C1D16] text-white p-4 sm:p-6 shadow-xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1D3A2D]">
            <div
              role="tablist"
              aria-label="Paper trading workspace screens"
              className="flex flex-wrap items-center gap-2 text-xs font-bold"
            >
              {PAPER_PREVIEW_TABS.map((tab, index) => {
                const Icon = tab.icon;
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`paper-preview-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`paper-preview-panel-${tab.id}`}
                    onClick={() => setActiveTabId(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D09C] ${
                      isSelected
                        ? 'bg-[#00D09C] text-[#04261C] shadow-xs'
                        : 'bg-[#12281F] text-[#9AB0A5] border border-[#1D3A2D] hover:text-white hover:border-[#2C5644]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D09C]/30 bg-[#00D09C]/10 px-3 py-1 text-[11px] font-bold text-[#00D09C]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>100% Virtual Capital · No Real Money</span>
            </span>
          </div>

          <div
            role="tabpanel"
            id={`paper-preview-panel-${activeTab.id}`}
            aria-labelledby={`paper-preview-tab-${activeTab.id}`}
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,1fr)] xl:grid-cols-[minmax(0,1.45fr)_minmax(420px,1fr)] gap-4 sm:gap-5 items-stretch"
          >
            <div className="rounded-2xl border border-[#1D3A2D] bg-[#08130E] overflow-hidden shadow-lg flex flex-col">
              <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-[#0F221A] border-b border-[#1D3A2D]">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#2A4A3C]" />
                    <span className="w-2 h-2 rounded-full bg-[#2A4A3C]" />
                    <span className="w-2 h-2 rounded-full bg-[#2A4A3C]" />
                  </div>
                  <span className="ml-1.5 truncate rounded-md bg-[#091610] border border-[#1D3A2D] px-2 py-0.5 font-mono text-[11px] text-[#9AB0A5]">
                    {activeTab.routeHint}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1D3A2D] bg-[#12281F] px-2.5 py-1 text-[11px] font-bold text-[#D6E6DE] hover:border-[#00D09C]/50 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-3 h-3 text-[#00D09C]" aria-hidden="true" />
                  <span>Expand</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand ${activeTab.label} screenshot`}
                className="group relative flex-1 flex items-center bg-[#0B1310] overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#00D09C]"
              >
                <img
                  key={activeTab.id}
                  src={activeTab.imageSrc}
                  alt={activeTab.imageAlt}
                  width={1680}
                  height={1050}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[16/10] object-cover object-top transition-transform duration-300 group-hover:scale-[1.008]"
                />
              </button>
            </div>

            <PaperPreviewInspector
              activeTab={activeTab}
              activeIndex={activeIndex}
              onSelectTab={setActiveTabId}
              onStepTab={stepTab}
              onExpand={() => setLightboxOpen(true)}
            />
          </div>

          <PaperPreviewTierStrip />
        </div>
      </div>

      <PaperPreviewLightbox
        open={lightboxOpen}
        activeTab={activeTab}
        onSelectTab={setActiveTabId}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
};
