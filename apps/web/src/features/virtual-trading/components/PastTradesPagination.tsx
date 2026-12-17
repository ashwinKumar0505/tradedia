import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react';
import {
  buildPageNumberList,
  PAGE_SIZE_OPTIONS,
  type PageSizeOption,
} from '../utils/performanceFilters';

interface PastTradesPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: PageSizeOption;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: PageSizeOption) => void;
  itemSingular?: string;
  itemPlural?: string;
  navAriaLabel?: string;
}

export const PastTradesPagination: React.FC<PastTradesPaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  startIndex,
  endIndex,
  totalItems,
  onPageChange,
  onPageSizeChange,
  itemSingular = 'trade',
  itemPlural = 'trades',
  navAriaLabel = 'Past trades pagination',
}) => {
  if (totalItems === 0) return null;
  const pageList = buildPageNumberList(currentPage, totalPages);

  return (
    <div className="px-4 sm:px-6 py-3.5 border-t border-gray-100 dark:border-[#242834] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
      <div className="flex flex-wrap items-center gap-3 text-gray-500 dark:text-gray-400">
        <span>
          Showing <strong className="text-gray-900 dark:text-white font-mono">{startIndex}–{endIndex}</strong> of{' '}
          <strong className="text-gray-900 dark:text-white font-mono">{totalItems}</strong>{' '}
          {totalItems === 1 ? itemSingular : itemPlural}
        </span>

        <label className="inline-flex items-center gap-1.5">
          <span>Rows:</span>
          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value) as PageSizeOption)}
            className="rounded-lg bg-gray-100 dark:bg-[#20242F] border border-transparent focus:border-[#00B386] px-2 py-1 text-xs font-bold text-gray-800 dark:text-gray-100 outline-none cursor-pointer"
          >
            {PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      {totalPages > 1 && (
        <nav aria-label={navAriaLabel} className="flex items-center gap-1 self-start sm:self-auto">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-[#2C3340] bg-white dark:bg-[#14171E] font-bold text-gray-700 dark:text-gray-200 hover:border-[#00B386] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Prev</span>
          </button>

          {pageList.map((item, idx) =>
            item === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-1.5 text-gray-400 select-none">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                aria-current={item === currentPage ? 'page' : undefined}
                onClick={() => onPageChange(item)}
                className={`min-w-[30px] h-8 px-2 rounded-lg font-mono font-bold transition-colors cursor-pointer ${
                  item === currentPage
                    ? 'bg-[#00B386] dark:bg-[#00D09C] text-white dark:text-[#04261C]'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#20242F]'
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-[#2C3340] bg-white dark:bg-[#14171E] font-bold text-gray-700 dark:text-gray-200 hover:border-[#00B386] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
};
