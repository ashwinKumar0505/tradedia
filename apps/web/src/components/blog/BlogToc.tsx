import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, List } from 'lucide-react';
import type { BlogTocItem } from '../../lib/blog/types';

interface BlogTocProps {
  items: readonly BlogTocItem[];
  variant: 'desktop' | 'mobile';
}

export function BlogToc({ items, variant }: BlogTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (variant !== 'desktop' || items.length === 0 || typeof window === 'undefined') return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;

    const handleScroll = () => {
      const threshold = 150;
      let current = headings[0].id;
      for (const el of headings) {
        if (el.getBoundingClientRect().top <= threshold) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [items, variant]);

  if (items.length === 0) return null;

  if (variant === 'mobile') {
    return (
      <div className="rounded-2xl border border-[#CFDCD5] bg-white dark:border-[#20332A] dark:bg-[#111C17] lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-xs font-extrabold uppercase tracking-wider text-[#15241D] dark:text-[#E9F2EE]"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[#00B386] dark:text-[#00D09C]" aria-hidden="true" />
            Table of Contents
          </span>
          {mobileOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {mobileOpen && (
          <nav
            aria-label="Table of contents"
            className="border-t border-[#E2EAE6] px-4 py-3 dark:border-[#20332A]"
          >
            <ul className="space-y-2 text-xs">
              {items.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-3.5' : ''}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block py-0.5 text-[#5B7066] transition-colors hover:text-[#00B386] dark:text-[#9AB0A5] dark:hover:text-[#00D09C]"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    );
  }

  return (
    <aside aria-label="Table of contents" className="hidden lg:block">
      <div className="sticky top-24 max-h-[calc(100dvh-7.5rem)] overflow-y-auto rounded-2xl border border-[#CFDCD5] bg-white p-5 dark:border-[#20332A] dark:bg-[#111C17]">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00B386] dark:text-[#00D09C]">
          <List className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>On This Page</span>
        </div>
        <nav className="mt-4">
          <ul className="space-y-2 border-l border-[#E2EAE6] text-xs dark:border-[#20332A]">
            {items.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`-ml-px block border-l-2 py-1 transition-colors ${
                      item.level === 3 ? 'pl-6' : 'pl-3.5'
                    } ${
                      active
                        ? 'border-[#00B386] font-bold text-[#008C69] dark:border-[#00D09C] dark:text-[#00D09C]'
                        : 'border-transparent text-[#5B7066] hover:border-[#00B386]/40 hover:text-[#15241D] dark:text-[#9AB0A5] dark:hover:border-[#00D09C]/40 dark:hover:text-white'
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
