import { useCallback, useEffect, useState } from 'react';

const KEY_PREFIX = 'tradedia_header_trial_dismissed_';
const SYNC_EVENT = 'tradedia:header-trial-dismissed';

function getStorageKey(uid?: string | null): string {
  return `${KEY_PREFIX}${uid || 'guest'}`;
}

export function isHeaderTrialDismissed(uid?: string | null): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(getStorageKey(uid)) === '1';
  } catch {
    return false;
  }
}

export function dismissHeaderTrial(uid?: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getStorageKey(uid), '1');
  } catch {}
  try {
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {}
}

export function useHeaderTrialDismissed(uid?: string | null) {
  const [dismissed, setDismissed] = useState<boolean>(() => isHeaderTrialDismissed(uid));

  useEffect(() => {
    setDismissed(isHeaderTrialDismissed(uid));
    const onSync = () => setDismissed(isHeaderTrialDismissed(uid));
    window.addEventListener(SYNC_EVENT, onSync);
    return () => window.removeEventListener(SYNC_EVENT, onSync);
  }, [uid]);

  const dismiss = useCallback(() => {
    setDismissed(true);
    dismissHeaderTrial(uid);
  }, [uid]);

  return { dismissed, dismiss };
}
