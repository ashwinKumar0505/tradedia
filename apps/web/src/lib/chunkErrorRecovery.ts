const CHUNK_RELOAD_STORAGE_KEY = 'tradedia_chunk_reload_at';
const CHUNK_RELOAD_COOLDOWN_MS = 15_000;

const CHUNK_ERROR_PATTERNS = [
  /failed to fetch dynamically imported module/i,
  /importing a module script failed/i,
  /error loading dynamically imported module/i,
  /loading chunk [\w-]+ failed/i,
  /loading css chunk [\w-]+ failed/i,
  /unable to preload css/i,
  /chunkloaderror/i,
];

export function isChunkLoadError(error: unknown): boolean {
  if (!error) return false;
  const name =
    typeof error === 'object' && 'name' in error && typeof error.name === 'string'
      ? error.name
      : '';
  const message =
    typeof error === 'string'
      ? error
      : typeof error === 'object' && 'message' in error && typeof error.message === 'string'
        ? error.message
        : '';
  const combined = `${name} ${message}`.trim();
  if (!combined) return false;
  return CHUNK_ERROR_PATTERNS.some((pattern) => pattern.test(combined));
}

export function canAttemptChunkReload(
  storage?: Pick<Storage, 'getItem' | 'setItem'> | null,
  now = Date.now()
): boolean {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.sessionStorage : null);
    if (!store) return false;
    const raw = store.getItem(CHUNK_RELOAD_STORAGE_KEY);
    if (raw) {
      const lastAttempt = Number(raw);
      if (Number.isFinite(lastAttempt) && now - lastAttempt < CHUNK_RELOAD_COOLDOWN_MS) {
        return false;
      }
    }
    store.setItem(CHUNK_RELOAD_STORAGE_KEY, String(now));
    return true;
  } catch {
    return false;
  }
}

export function attemptChunkRecoveryReload(
  options?: {
    storage?: Pick<Storage, 'getItem' | 'setItem'> | null;
    reload?: () => void;
    now?: number;
  }
): boolean {
  if (!canAttemptChunkReload(options?.storage, options?.now)) {
    return false;
  }
  const doReload =
    options?.reload ??
    (typeof window !== 'undefined' ? () => window.location.reload() : null);
  if (!doReload) return false;
  doReload();
  return true;
}

export function installGlobalPreloadErrorHandler(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    attemptChunkRecoveryReload();
  });
}
