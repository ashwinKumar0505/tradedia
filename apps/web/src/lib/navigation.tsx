import { useSyncExternalStore, useCallback, useMemo, type AnchorHTMLAttributes } from 'react';
import {
  buildLearnPatternPath,
  buildTradeStockPath,
  canonicalPath,
  getLearnPatternSlugFromPath,
  getTradeStockSymbolFromPath,
} from './routePaths';

export {
  buildLearnPatternPath,
  buildTradeStockPath,
  canonicalPath,
  getLearnPatternSlugFromPath,
  getTradeStockSymbolFromPath,
};

const subscribe = (listener: () => void) => {
  window.addEventListener('popstate', listener);
  return () => window.removeEventListener('popstate', listener);
};

export function usePathname() {
  return useSyncExternalStore(
    subscribe,
    () => canonicalPath(window.location.pathname),
    () => '/'
  );
}

export function useLocationSearch() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.search,
    () => ''
  );
}

export function useQueryParams(): [URLSearchParams, (params: Record<string, string>) => void] {
  const search = useLocationSearch();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const setParams = useCallback((nextObj: Record<string, string>) => {
    const sp = new URLSearchParams();
    Object.entries(nextObj).forEach(([k, v]) => {
      if (v) sp.set(k, v);
    });
    const qs = sp.toString();
    const nextUrl = window.location.pathname + (qs ? `?${qs}` : '');
    window.history.replaceState(null, '', nextUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }, []);
  return [params, setParams];
}

let cancelPendingHashScroll: (() => void) | null = null;

export function extractHashFromPath(path: string): string {
  const hashIndex = path.indexOf('#');
  return hashIndex >= 0 ? path.slice(hashIndex) : '';
}

export function parseHashTargetId(rawHash: string): string {
  const stripped = rawHash.replace(/^#/, '').trim();
  if (!stripped) return '';
  try {
    return decodeURIComponent(stripped).trim();
  } catch {
    return '';
  }
}

export function scrollToHashTarget(rawHash: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  cancelPendingHashScroll?.();
  cancelPendingHashScroll = null;

  const targetId = parseHashTargetId(rawHash);
  if (!targetId) return false;

  const scrollIntoTarget = (el: HTMLElement) => {
    const run = () => el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(run);
    } else {
      run();
    }
  };

  const immediate = document.getElementById(targetId);
  if (immediate) {
    scrollIntoTarget(immediate);
    return true;
  }

  if (typeof MutationObserver === 'undefined' || !document.body) return false;

  let finished = false;
  const cleanup = () => {
    if (finished) return;
    finished = true;
    observer.disconnect();
    clearTimeout(timeoutId);
    if (cancelPendingHashScroll === cleanup) {
      cancelPendingHashScroll = null;
    }
  };

  const observer = new MutationObserver(() => {
    const found = document.getElementById(targetId);
    if (found) {
      cleanup();
      scrollIntoTarget(found);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
  const timeoutId = setTimeout(cleanup, 3000);
  cancelPendingHashScroll = cleanup;
  return true;
}

export function navigate(path: string) {
  const current = window.location.pathname + window.location.search + window.location.hash;
  const hash = extractHashFromPath(path);

  if (current !== path) {
    window.history.pushState(null, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  if (hash) {
    scrollToHashTarget(hash);
  } else if (current !== path) {
    cancelPendingHashScroll?.();
    cancelPendingHashScroll = null;
    window.scrollTo(0, 0);
  }
}

/** Real links support new tabs; ordinary clicks retain the running app and portfolio. */
export function AppLink({ href = '/', onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          props.target === '_blank'
        ) {
          return;
        }
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}
