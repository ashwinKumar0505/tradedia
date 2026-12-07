import React from 'react';
import { ChevronRight } from 'lucide-react';
import { trackProductNavigation } from '../../lib/analytics';
import { AppLink, usePathname } from '../../lib/navigation';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsNavProps {
  items: ReadonlyArray<BreadcrumbItem>;
  className?: string;
}

export const BreadcrumbsNav: React.FC<BreadcrumbsNavProps> = ({ items, className = '' }) => {
  const pathname = usePathname();

  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-semibold ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[#5B7066] dark:text-[#9AB0A5]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 shrink-0 text-[#8CA398] dark:text-[#5F7A6D]"
                  aria-hidden="true"
                />
              )}
              {item.href && !isLast ? (
                <AppLink
                  href={item.href}
                  onClick={() =>
                    trackProductNavigation({
                      sourcePage: pathname,
                      targetPage: item.href!,
                      navLocation: 'breadcrumb',
                    })
                  }
                  className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
                >
                  {item.label}
                </AppLink>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="text-[#15241D] dark:text-[#E9F2EE] font-bold"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
