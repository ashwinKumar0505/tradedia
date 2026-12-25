import React from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import {
  PAPER_PREVIEW_TABS,
  type PaperPreviewTab,
  type PaperPreviewTabId,
} from '../data/paperTradingPreviewTabs';

interface PaperPreviewInspectorProps {
  activeTab: PaperPreviewTab;
  activeIndex: number;
  onSelectTab: (id: PaperPreviewTabId) => void;
  onStepTab: (delta: number) => void;
  onExpand: () => void;
}

export const PaperPreviewInspector: React.FC<PaperPreviewInspectorProps> = ({
  activeTab,
  activeIndex,
  onSelectTab,
  onStepTab,
  onExpand,
}) => (
  <div className="rounded-2xl border border-[#1D3A2D] bg-[#0B1913] p-5 sm:p-6 flex flex-col justify-between gap-5">
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#193227]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono tabular-nums text-[11px] font-bold text-[#00D09C]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(PAPER_PREVIEW_TABS.length).padStart(2, '0')}
          </span>
          <span className="text-[#2C5242]" aria-hidden="true">
            ·
          </span>
          <span className="truncate text-[11px] font-bold uppercase tracking-[0.12em] text-[#D6E6DE]">
            {activeTab.label}
          </span>
        </div>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#6F8F80]">
          {activeTab.contextBadge}
        </span>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
          {activeTab.headline}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-[#A8BEB3]">{activeTab.caption}</p>
      </div>

      <ol className="border-y border-[#193227] divide-y divide-[#193227]/85">
        {activeTab.highlights.map((item, idx) => (
          <li key={item.title} className="grid grid-cols-[24px_minmax(0,1fr)] gap-3 py-4">
            <span
              className="font-mono tabular-nums text-[11px] font-semibold text-[#00D09C]/85 pt-0.5 select-none"
              aria-hidden="true"
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2.5 gap-y-0.5">
                <h4 className="text-[13px] sm:text-sm font-semibold text-[#EDF5F1] leading-snug">
                  {item.title}
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#6B8E7E]">
                  {item.tag}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#9AB0A5]">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="border-l-2 border-[#00D09C]/65 pl-3 py-0.5 text-xs leading-relaxed text-[#9AB0A5]">
        <span className="font-semibold text-[#D6E6DE]">{activeTab.note.label}: </span>
        <span>{activeTab.note.text}</span>
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#193227]">
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStepTab(-1)}
            aria-label="Previous workspace screen"
            className="inline-flex items-center justify-center rounded-lg border border-[#1D3A2D] bg-[#11241C] p-1.5 text-[#9AB0A5] hover:text-white hover:border-[#2C5644] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onStepTab(1)}
            aria-label="Next workspace screen"
            className="inline-flex items-center justify-center rounded-lg border border-[#1D3A2D] bg-[#11241C] p-1.5 text-[#9AB0A5] hover:text-white hover:border-[#2C5644] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1.5" aria-label="Workspace screen progress">
          {PAPER_PREVIEW_TABS.map((tab) => {
            const isCurrent = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-label={`View ${tab.label} screen`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isCurrent ? 'w-5 bg-[#00D09C]' : 'w-1.5 bg-[#244436] hover:bg-[#3A6853]'
                }`}
              />
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onExpand}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D09C] hover:text-[#33E0B5] transition-colors cursor-pointer"
      >
        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>View full size</span>
      </button>
    </div>
  </div>
);
