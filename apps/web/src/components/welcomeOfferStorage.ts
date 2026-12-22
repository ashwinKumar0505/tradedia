const WELCOME_TRIAL_KEY_PREFIX = 'tradedia_welcome_trial_seen_';
const OFFER_DEADLINE_KEY_PREFIX = 'tradedia_welcome_offer_deadline_';
const OFFER_WINDOW_MS = 24 * 60 * 60 * 1000;

export function hasSeenWelcomeTrial(uid?: string | null): boolean {
  if (!uid || typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(`${WELCOME_TRIAL_KEY_PREFIX}${uid}`) === '1';
  } catch {
    return false;
  }
}

export function markWelcomeTrialSeen(uid?: string | null): void {
  if (!uid || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${WELCOME_TRIAL_KEY_PREFIX}${uid}`, '1');
  } catch {}
}

export function getOrCreateOfferDeadline(uid?: string | null): number {
  const fallback = Date.now() + OFFER_WINDOW_MS;
  if (typeof window === 'undefined') return fallback;
  const key = `${OFFER_DEADLINE_KEY_PREFIX}${uid || 'guest'}`;
  try {
    const saved = Number(window.localStorage.getItem(key));
    if (Number.isFinite(saved) && saved > Date.now() + 60_000) return saved;
    window.localStorage.setItem(key, String(fallback));
    return fallback;
  } catch {
    return fallback;
  }
}

export function formatOfferCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}
