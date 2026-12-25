import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  PAPER_PREVIEW_TABS,
  type PaperPreviewTab,
  type PaperPreviewTabId,
} from '../data/paperTradingPreviewTabs';

interface PaperPreviewLightboxProps {
  open: boolean;
  activeTab: PaperPreviewTab;
  onSelectTab: (id: PaperPreviewTabId) => void;
  onClose: () => void;
}

export const PaperPreviewLightbox: React.FC<PaperPreviewLightboxProps> = ({
  open,
  activeTab,
  onSelectTab,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activeTab.label} workspace screenshot`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl rounded-2xl border border-[#1D3A2D] bg-[#0B1310] overflow-hidden shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#0F221A] border-b border-[#1D3A2D]">
          <div className="flex flex-wrap items-center gap-1.5">
            {PAPER_PREVIEW_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  tab.id === activeTab.id
                    ? 'bg-[#00D09C] text-[#04261C]'
                    : 'bg-[#12281F] text-[#9AB0A5] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="inline-flex items-center justify-center rounded-lg border border-[#1D3A2D] bg-[#12281F] p-1.5 text-[#D6E6DE] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <img
          src={activeTab.imageSrc}
          alt={activeTab.imageAlt}
          width={1680}
          height={1050}
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
};
