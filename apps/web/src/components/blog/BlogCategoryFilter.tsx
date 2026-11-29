import type { BlogCategory } from '../../lib/blog/types';

export type BlogCategoryFilterValue = 'All Articles' | BlogCategory;

interface BlogCategoryFilterProps {
  categories: readonly BlogCategory[];
  activeCategory: BlogCategoryFilterValue;
  counts: Record<string, number>;
  totalCount: number;
  onSelect: (category: BlogCategoryFilterValue) => void;
}

export function BlogCategoryFilter({
  categories,
  activeCategory,
  counts,
  totalCount,
  onSelect,
}: BlogCategoryFilterProps) {
  const options: BlogCategoryFilterValue[] = ['All Articles', ...categories];

  return (
    <div
      role="group"
      aria-label="Filter articles by category"
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((category) => {
        const isActive = activeCategory === category;
        const count = category === 'All Articles' ? totalCount : counts[category] ?? 0;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            aria-pressed={isActive}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D09C] ${
              isActive
                ? 'border-transparent bg-[#00B386] text-white shadow-xs dark:bg-[#00D09C] dark:text-[#04261C]'
                : 'border-[#CFDCD5] bg-white text-[#3A5247] hover:border-[#00B386]/60 hover:text-[#00B386] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#9AB0A5] dark:hover:border-[#00D09C]/60 dark:hover:text-[#00D09C]'
            }`}
          >
            <span>{category}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                isActive
                  ? 'bg-black/15 text-current'
                  : 'bg-[#EEF5F1] text-[#5B7066] dark:bg-[#172821] dark:text-[#8EA69A]'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
