import { useCallback, useEffect, useState } from 'react';

const KEY_PREFIX = 'tradedia_header_trial_dismissed_';
const SYNC_EVENT = 'tradedia:header-trial-dismissed';
export const HEADER_TRIAL_DISMISS_TTL_MS = 48 * 60 * 60 * 1000;

function getStorageKey(uid?: string | null): string {
  return `${KEY_PREFIX}${uid || 'guest'}`;
}

export function isHeaderTrialDismissedValue(raw: string | null, now = Date.now()): boolean {
  if (!raw) return false;
  const expiresAt = Number(raw);
  // Treat legacy permanent '1' flag as expired so users are not permanently hidden from upgrades.
  if (!Number.isFinite(expiresAt) || expiresAt <= 1) return false;
  return expiresAt > now;
}

export function isHeaderTrialDismissed(uid?: string | null, now = Date.now()): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return isHeaderTrialDismissedValue(window.localStorage.getItem(getStorageKey(uid)), now);
  } catch {
    return false;
  }
}

export function dismissHeaderTrial(uid?: string | null, now = Date.now()): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getStorageKey(uid), String(now + HEADER_TRIAL_DISMISS_TTL_MS));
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
