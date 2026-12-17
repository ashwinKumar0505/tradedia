import type { ClosedTradeRecord } from './performanceAnalytics';

export type OutcomeFilter = 'ALL' | 'WIN' | 'LOSS';
export type TradeSideFilter = 'ALL' | 'LONG' | 'SHORT';
export type TradeSortBy = 'NEWEST' | 'HIGHEST_PROFIT' | 'BIGGEST_LOSS' | 'BEST_RETURN';
export type PageSizeOption = 10 | 25 | 50;

export const PAGE_SIZE_OPTIONS: PageSizeOption[] = [10, 25, 50];

export interface TradeFilterCriteria {
  search: string;
  outcome: OutcomeFilter;
  side: TradeSideFilter;
  selectedDateKey: string | null;
  fromDate: string;
  toDate: string;
  sortBy: TradeSortBy;
}

export function filterAndSortClosedTrades(
  trades: ClosedTradeRecord[],
  criteria: TradeFilterCriteria
): ClosedTradeRecord[] {
  const q = criteria.search.trim().toLowerCase();
  const from = criteria.fromDate.trim();
  const to = criteria.toDate.trim();

  const filtered = trades.filter((t) => {
    if (criteria.selectedDateKey && t.dateKey !== criteria.selectedDateKey) return false;
    if (!criteria.selectedDateKey) {
      if (from && t.dateKey < from) return false;
      if (to && t.dateKey > to) return false;
    }
    if (criteria.outcome === 'WIN' && t.outcome !== 'WIN') return false;
    if (criteria.outcome === 'LOSS' && t.outcome !== 'LOSS') return false;
    if (criteria.side !== 'ALL' && t.side !== criteria.side) return false;
    if (q && !t.symbol.toLowerCase().includes(q) && !t.stockName.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (criteria.sortBy === 'HIGHEST_PROFIT') return b.netPnl - a.netPnl || b.executedAt - a.executedAt;
    if (criteria.sortBy === 'BIGGEST_LOSS') return a.netPnl - b.netPnl || b.executedAt - a.executedAt;
    if (criteria.sortBy === 'BEST_RETURN') return b.returnPct - a.returnPct || b.executedAt - a.executedAt;
    return b.executedAt - a.executedAt;
  });
}

export interface PaginationResult<T> {
  pageItems: T[];
  safePage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
}

export function paginateItems<T>(items: T[], page: number, pageSize: number): PaginationResult<T> {
  const totalItems = items.length;
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * safeSize;
  const pageItems = items.slice(start, start + safeSize);
  return {
    pageItems,
    safePage,
    totalPages,
    startIndex: totalItems === 0 ? 0 : start + 1,
    endIndex: Math.min(totalItems, start + pageItems.length),
    totalItems,
  };
}

export function buildPageNumberList(currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) pages.push('ellipsis');
  for (let p = left; p <= right; p += 1) pages.push(p);
  if (right < totalPages - 1) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}
