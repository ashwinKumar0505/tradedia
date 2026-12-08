import crypto from 'crypto';
import { sanitizeErrorMessage } from '../middleware/security';
import type { AdminScannerHealth } from './adminTypes';

const INTERNAL_OPS_PATH = '/api/v1/internal/operations-status';

export function emptyScannerHealth(kind: 'swing' | 'intraday', error: string | null): AdminScannerHealth {
  return {
    kind,
    status: 'UNAVAILABLE',
    freshness: 'UNAVAILABLE',
    lastSuccessfulScanAtIst: null,
    lastSuccessfulSessionDate: null,
    latestAttemptedScanAtIst: null,
    latestAttemptStatus: null,
    stocksAnalyzed: null,
    stocksAttempted: null,
    eligibleUniverseSize: null,
    coveragePct: null,
    signalsCount: null,
    latestError: error,
  };
}

export function mapScannerHealth(
  kind: 'swing' | 'intraday',
  raw: Record<string, unknown> | undefined
): AdminScannerHealth {
  if (!raw || typeof raw !== 'object') return emptyScannerHealth(kind, null);
  const numOrNull = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  const strOrNull = (v: unknown) => (typeof v === 'string' && v.trim() ? v : null);
  return {
    kind,
    status: strOrNull(raw.status) ?? 'UNKNOWN',
    freshness: strOrNull(raw.freshness) ?? 'UNKNOWN',
    lastSuccessfulScanAtIst: strOrNull(raw.last_successful_scan_at_ist),
    lastSuccessfulSessionDate: strOrNull(raw.last_successful_session_date),
    latestAttemptedScanAtIst: strOrNull(raw.latest_attempted_scan_at_ist),
    latestAttemptStatus: strOrNull(raw.latest_attempt_status),
    stocksAnalyzed: numOrNull(raw.stocks_analyzed),
    stocksAttempted: numOrNull(raw.stocks_attempted),
    eligibleUniverseSize: numOrNull(raw.eligible_universe_size),
    coveragePct: numOrNull(raw.coverage_pct),
    signalsCount: numOrNull(raw.signals_count),
    latestError: strOrNull(raw.latest_error),
  };
}

function buildInternalServiceHeaders(
  actorUid: string,
  env: Record<string, string | undefined>
): Record<string, string> {
  const secret = (env.SERVICE_AUTH_SECRET || env.SCREENER_SERVICE_SECRET || '').trim();
  if (!secret) return {};
  const tsStr = String(Math.floor(Date.now() / 1000));
  const rawCtxB64 = Buffer.from(
    JSON.stringify({ user_id: actorUid, subscription_tier: 'ADMIN', roles: ['admin', 'service'] })
  ).toString('base64url');
  const ctxB64 = rawCtxB64 + '='.repeat((4 - (rawCtxB64.length % 4)) % 4);
  const sig = crypto
    .createHmac('sha256', secret)
    .update(`${tsStr}.GET.${INTERNAL_OPS_PATH}.${ctxB64}`)
    .digest('hex');
  return {
    'X-Service-Timestamp': tsStr,
    'X-User-Context': ctxB64,
    'X-Service-Signature': sig,
  };
}

export async function fetchAnalyticsOpsPayload(
  actorUid: string,
  env: Record<string, string | undefined>,
  fetchFn: typeof fetch
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; error: string }> {
  const isProd = (env.NODE_ENV || '').toLowerCase() === 'production';
  const configuredBase = env.SCREENER_BACKEND_URL?.trim();
  const bases = isProd
    ? [configuredBase].filter((b): b is string => Boolean(b))
    : [configuredBase, 'http://127.0.0.1:8001/api/v1', 'http://127.0.0.1:8000/api/v1'].filter(
        (b): b is string => Boolean(b)
      );

  if (bases.length === 0) {
    return { ok: false, error: 'Analytics service URL is not configured.' };
  }

  const headers = { Accept: 'application/json', ...buildInternalServiceHeaders(actorUid, env) };
  let lastError = 'Analytics service is unreachable.';

  for (const base of bases) {
    try {
      const target = `${base.replace(/\/$/, '')}/internal/operations-status`;
      const res = await fetchFn(target, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(5_000),
      });
      if (!res.ok) {
        lastError = `Analytics service returned HTTP ${res.status}.`;
        continue;
      }
      const json = (await res.json()) as Record<string, unknown>;
      return { ok: true, data: json };
    } catch (err) {
      lastError = sanitizeErrorMessage(err, 'Analytics service is unreachable.').slice(0, 180);
    }
  }
  return { ok: false, error: lastError };
}
