import React, { useId, useState } from 'react';
import { Info } from 'lucide-react';

interface DemoInfoTooltipProps {
  label: string;
  content: string;
}

export const DemoInfoTooltip: React.FC<DemoInfoTooltipProps> = ({ label, content }) => {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-flex items-center align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#9AB8AA] hover:text-[#00D09C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D09C] transition-colors duration-150 motion-reduce:transition-none cursor-pointer"
      >
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-60 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-[#2B4E3E] bg-[#07130E] px-3 py-2 text-[11px] font-medium leading-relaxed text-[#E3EFE9] shadow-lg"
        >
          {content}
        </span>
      )}
    </span>
  );
};
