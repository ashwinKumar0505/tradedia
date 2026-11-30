import { useEffect, useState } from 'react';

export const REFRESH_COOLDOWN_MS = 5 * 60 * 1000;

export function formatCooldownRemaining(seconds) {
  const safe = Math.max(0, Math.ceil(seconds));
  if (safe >= 60) {
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return secs === 0 ? `${mins} min` : `${mins}m ${String(secs).padStart(2, '0')}s`;
  }
  return `${safe}s`;
}

export function computeRefreshCooldownState(savedAt, nowMs = Date.now(), cooldownMs = REFRESH_COOLDOWN_MS) {
  if (!savedAt) {
    return { isCoolingDown: false, remainingSeconds: 0, helperText: '' };
  }
  const savedMs = new Date(savedAt).getTime();
  if (!Number.isFinite(savedMs) || savedMs <= 0) {
    return { isCoolingDown: false, remainingSeconds: 0, helperText: '' };
  }
  const elapsedMs = Math.max(0, nowMs - savedMs);
  const remainingMs = Math.max(0, cooldownMs - elapsedMs);
  if (remainingMs <= 0) {
    return { isCoolingDown: false, remainingSeconds: 0, helperText: '' };
  }
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const prefix = elapsedMs < 60_000 ? 'Refreshed just now' : 'Refreshed recently';
  return {
    isCoolingDown: true,
    remainingSeconds,
    helperText: `${prefix} · Try again in ${formatCooldownRemaining(remainingSeconds)}`,
  };
}

export function useRefreshCooldown(savedAt, { cooldownMs = REFRESH_COOLDOWN_MS, enabled = true } = {}) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  const state = enabled
    ? computeRefreshCooldownState(savedAt, nowMs, cooldownMs)
    : { isCoolingDown: false, remainingSeconds: 0, helperText: '' };

  useEffect(() => {
    setNowMs(Date.now());
  }, [savedAt, enabled]);

  useEffect(() => {
    if (!enabled || !state.isCoolingDown) return undefined;
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [enabled, state.isCoolingDown]);

  return state;
}
