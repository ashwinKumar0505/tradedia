import crypto from 'crypto';
import { resolveFirestoreConfig, type FirestoreConfig } from '../storage/firestoreConfig';
import { pruneMapEntries, setBoundedMapEntry } from '../utils/boundedCache';
import type { FirebaseAccountLookupFn, FirebaseAuthAccountRecord } from './adminTypes';

const OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const IDENTITY_SCOPE = 'https://www.googleapis.com/auth/identitytoolkit';
const IDENTITY_API_BASE = 'https://identitytoolkit.googleapis.com/v1';
const ADMIN_VERIFY_CACHE_TTL_MS = 30_000;
const ADMIN_VERIFY_CACHE_MAX = 64;

interface CachedToken {
  token: string;
  expiresAtMs: number;
}

let cachedIdentityToken: CachedToken | null = null;
let tokenInFlight: Promise<string> | null = null;

const accountVerifyCache = new Map<
  string,
  { record: FirebaseAuthAccountRecord | null; expiresAt: number }
>();

export function clearFirebaseIdentityCachesForTests(): void {
  cachedIdentityToken = null;
  tokenInFlight = null;
  accountVerifyCache.clear();
}

export function pruneFirebaseIdentityCache(now = Date.now()): number {
  return pruneMapEntries(accountVerifyCache, (entry) => entry.expiresAt <= now, ADMIN_VERIFY_CACHE_MAX);
}

function createSignedJwtAssertion(config: FirestoreConfig, nowSec: number): string {
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: config.clientEmail,
      sub: config.clientEmail,
      scope: IDENTITY_SCOPE,
      aud: OAUTH_TOKEN_URL,
      iat: nowSec,
      exp: nowSec + 3600,
    })
  ).toString('base64url');
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${payload}`);
  const signature = signer.sign(config.privateKey, 'base64url');
  return `${header}.${payload}.${signature}`;
}

async function getIdentityAccessToken(
  config: FirestoreConfig,
  fetchFn: typeof fetch = fetch,
  nowMs = Date.now()
): Promise<string> {
  if (cachedIdentityToken && nowMs < cachedIdentityToken.expiresAtMs - 120_000) {
    return cachedIdentityToken.token;
  }
  if (tokenInFlight) return tokenInFlight;

  tokenInFlight = (async () => {
    const assertion = createSignedJwtAssertion(config, Math.floor(nowMs / 1000));
    const body = new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    });
    const res = await fetchFn(OAUTH_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      throw new Error(`Firebase Identity OAuth exchange failed (HTTP ${res.status})`);
    }
    const data = (await res.json()) as { access_token?: string; expires_in?: number };
    if (!data.access_token) {
      throw new Error('Firebase Identity OAuth response missing access_token');
    }
    const ttlMs = Math.max(300, Number(data.expires_in || 3600)) * 1000;
    cachedIdentityToken = { token: data.access_token, expiresAtMs: Date.now() + ttlMs };
    return data.access_token;
  })().finally(() => {
    tokenInFlight = null;
  });

  return tokenInFlight;
}

export async function lookupFirebaseAuthAccount(
  params: { uid?: string; email?: string },
  options?: {
    env?: Record<string, string | undefined>;
    fetchFn?: typeof fetch;
    useCache?: boolean;
    nowMs?: number;
  }
): Promise<{ status: 'ok' | 'unconfigured' | 'error'; record: FirebaseAuthAccountRecord | null }> {
  const env = options?.env ?? process.env;
  const cfg = resolveFirestoreConfig(env);
  if (!cfg) {
    return { status: 'unconfigured', record: null };
  }

  const nowMs = options?.nowMs ?? Date.now();
  const cacheKey = params.uid ? `uid:${params.uid}` : params.email ? `email:${params.email}` : '';
  if (options?.useCache && cacheKey) {
    const cached = accountVerifyCache.get(cacheKey);
    if (cached && cached.expiresAt > nowMs) {
      return { status: 'ok', record: cached.record };
    }
  }

  const bodyPayload: Record<string, unknown> = {};
  if (params.uid) bodyPayload.localId = [params.uid];
  else if (params.email) bodyPayload.email = [params.email];
  else return { status: 'ok', record: null };

  try {
    const fetchFn = options?.fetchFn ?? fetch;
    const accessToken = await getIdentityAccessToken(cfg, fetchFn, nowMs);
    const url = `${IDENTITY_API_BASE}/projects/${encodeURIComponent(cfg.projectId)}/accounts:lookup`;
    const res = await fetchFn(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bodyPayload),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      return { status: 'error', record: null };
    }
    const json = (await res.json()) as { users?: FirebaseAuthAccountRecord[] };
    const record = Array.isArray(json.users) && json.users.length > 0 ? json.users[0] : null;
    if (options?.useCache && cacheKey) {
      setBoundedMapEntry(
        accountVerifyCache,
        cacheKey,
        { record, expiresAt: nowMs + ADMIN_VERIFY_CACHE_TTL_MS },
        ADMIN_VERIFY_CACHE_MAX
      );
    }
    return { status: 'ok', record };
  } catch {
    return { status: 'error', record: null };
  }
}

export function createDefaultFirebaseAccountLookup(
  env: Record<string, string | undefined> = process.env
): FirebaseAccountLookupFn | undefined {
  if (!resolveFirestoreConfig(env)) return undefined;
  return async (params) => {
    const res = await lookupFirebaseAuthAccount(params, { env, useCache: true });
    if (res.status !== 'ok') {
      throw new Error('Firebase Auth account verification lookup failed');
    }
    return res.record;
  };
}

export function parseFirebaseCustomClaims(raw: string | undefined): Record<string, unknown> {
  if (!raw || typeof raw !== 'string') return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}
