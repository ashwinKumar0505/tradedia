import assert from 'node:assert/strict';
import test from 'node:test';
import type { Request, Response } from 'express';
import { api, onScreenerApiStatus } from '../features/screener/api/client.js';
import { isScanCappedBelowTier } from '../features/screener/utils/scanCache.js';
import { setStoredSessionToken } from '../lib/authSession';
import { auth } from '../lib/firebase';
import { issueSessionToken, resolveOrCreateCanonicalUser } from '../server/auth/authService';
import { createScreenerProxyHandler } from '../server/routes/screenerProxyRoute';
import { DurableStore } from '../server/storage/durableStore';
import { FirestoreStoreAdapter } from '../server/storage/firestoreStoreAdapter';
import type { FirestoreRestClient } from '../server/storage/firestoreRestClient';
import { encodeFirestoreFields } from '../server/storage/firestoreValueCodec';

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: unknown = null;
  const res = {
    status(code: number) {
      statusCode = code;
      return res;
    },
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
      return res;
    },
    json(payload: unknown) {
      body = payload;
      return res;
    },
    send(payload: unknown) {
      body = payload;
      return res;
    },
  } as unknown as Response;
  return {
    res,
    getStatus: () => statusCode,
    getBody: () => body,
    getHeaders: () => headers,
  };
}

test('screener proxy maps Beginner tier to PRO, resolves emailIndex fallback, rejects invalid tokens with 401, and keeps guest FREE', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const now = Date.now();
  const user = resolveOrCreateCanonicalUser(
    { preferredUid: 'usr_beg_1', email: 'beginner@example.com', name: 'Beginner Trader', authProvider: 'google' },
    store,
    now
  );
  user.subscriptionTier = 'beginner';
  user.subscriptionStatus = 'active';
  user.subscriptionExpiresAt = now + 30 * 86_400_000;

  const validToken = issueSessionToken(
    { uid: user.uid, email: user.email, name: user.name, authProvider: 'google' },
    now,
    300_000
  ).token;

  // Token whose uid differs from canonical uid but shares the same email
  const aliasToken = issueSessionToken(
    { uid: 'legacy_uid_not_in_users', email: user.email, name: user.name, authProvider: 'google' },
    now,
    300_000
  ).token;

  const expiredToken = issueSessionToken(
    { uid: user.uid, email: user.email, name: user.name, authProvider: 'google' },
    now - 600_000,
    60_000
  ).token;

  const prevSecret = process.env.SERVICE_AUTH_SECRET;
  const prevBackend = process.env.SCREENER_BACKEND_URL;
  const prevFetch = globalThis.fetch;
  const capturedContexts: Array<Record<string, unknown>> = [];

  process.env.SERVICE_AUTH_SECRET = 'test_service_secret_1234567890';
  process.env.SCREENER_BACKEND_URL = 'http://127.0.0.1:19999/api/v1';

  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    const hdrs = (init?.headers || {}) as Record<string, string>;
    const b64 = hdrs['X-User-Context'];
    if (b64) {
      const decoded = JSON.parse(Buffer.from(b64, 'base64url').toString('utf8')) as Record<string, unknown>;
      capturedContexts.push(decoded);
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  }) as typeof fetch;

  try {
    const handler = createScreenerProxyHandler(store);

    // 1. Valid Beginner token -> PRO
    const r1 = createMockRes();
    await handler(
      {
        originalUrl: '/api/v1/scanner/intraday?universe_limit=100',
        method: 'GET',
        headers: { authorization: `Bearer ${validToken}` },
      } as unknown as Request,
      r1.res
    );
    assert.equal(r1.getStatus(), 200);
    assert.equal(capturedContexts[0]?.subscription_tier, 'PRO');
    assert.equal(capturedContexts[0]?.user_id, user.uid);

    // 2. Alias UID token resolved via emailIndex -> PRO
    const r2 = createMockRes();
    await handler(
      {
        originalUrl: '/api/v1/scanner/swing?universe_limit=500',
        method: 'POST',
        headers: { authorization: `Bearer ${aliasToken}` },
      } as unknown as Request,
      r2.res
    );
    assert.equal(r2.getStatus(), 200);
    assert.equal(capturedContexts[1]?.subscription_tier, 'PRO');
    assert.equal(capturedContexts[1]?.user_id, user.uid);

    // 3. Expired token -> 401 UNAUTHORIZED (never silently downgraded to FREE)
    const r3 = createMockRes();
    await handler(
      {
        originalUrl: '/api/v1/scanner/intraday?universe_limit=100',
        method: 'GET',
        headers: { authorization: `Bearer ${expiredToken}` },
      } as unknown as Request,
      r3.res
    );
    assert.equal(r3.getStatus(), 401);
    assert.equal((r3.getBody() as { error_code?: string })?.error_code, 'UNAUTHORIZED');
    assert.equal(capturedContexts.length, 2);

    // 4. Guest without Authorization header -> FREE
    const r4 = createMockRes();
    await handler(
      {
        originalUrl: '/api/v1/scanner/swing?universe_limit=500',
        method: 'POST',
        headers: {},
      } as unknown as Request,
      r4.res
    );
    assert.equal(r4.getStatus(), 200);
    assert.equal(capturedContexts[2]?.subscription_tier, 'FREE');
    assert.equal(capturedContexts[2]?.user_id, 'anonymous');
  } finally {
    globalThis.fetch = prevFetch;
    if (prevSecret === undefined) delete process.env.SERVICE_AUTH_SECRET;
    else process.env.SERVICE_AUTH_SECRET = prevSecret;
    if (prevBackend === undefined) delete process.env.SCREENER_BACKEND_URL;
    else process.env.SCREENER_BACKEND_URL = prevBackend;
  }
});

test('screener API client falls back to Firebase ID token, retries on 401, and formats 403 without marking offline', async () => {
  const storageMap = new Map<string, string>();
  const prevStorage = globalThis.localStorage;
  const prevFetch = globalThis.fetch;
  const prevCurrentUserDesc = Object.getOwnPropertyDescriptor(auth, 'currentUser');
  const statusEvents: Array<{ ok: boolean; path: string }> = [];
  const unsub = onScreenerApiStatus((ev: { ok: boolean; path: string }) => statusEvents.push(ev));

  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (k: string) => storageMap.get(k) ?? null,
      setItem: (k: string, v: string) => storageMap.set(k, v),
      removeItem: (k: string) => storageMap.delete(k),
      key: (i: number) => Array.from(storageMap.keys())[i] ?? null,
      get length() {
        return storageMap.size;
      },
    },
  });

  let tokenCalls = 0;
  Object.defineProperty(auth, 'currentUser', {
    configurable: true,
    get: () => ({
      getIdToken: async (forceRefresh?: boolean) => {
        tokenCalls += 1;
        return forceRefresh ? 'fresh_fb_id_token' : 'initial_fb_id_token';
      },
    }),
  });

  const sentAuthHeaders: Array<string | undefined> = [];
  let attempt = 0;

  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    const hdrs = (init?.headers || {}) as Record<string, string>;
    sentAuthHeaders.push(hdrs.Authorization);
    attempt += 1;

    // First call simulates stale stored token rejected with 401 -> client must refresh & retry
    if (attempt === 1) {
      return new Response(
        JSON.stringify({ status: 'ERROR', error_code: 'UNAUTHORIZED', message: 'Expired token' }),
        { status: 401, headers: { 'content-type': 'application/json' } }
      );
    }
    if (attempt === 2) {
      return new Response(
        JSON.stringify({
          total_scanned: 100,
          active_signals_count: 5,
          completed_trades_count: 0,
          locked_signals_count: 2,
          applied_tier_signal_limit: 5,
          signals: [],
        }),
        { status: 200, headers: { 'content-type': 'application/json' } }
      );
    }
    // Third call simulates a genuine 403 entitlement denial
    return new Response(
      JSON.stringify({
        detail: {
          error_code: 'ENTITLEMENT_DENIED',
          message: "Operation requires 'PRO' tier or higher (verified caller tier: 'FREE').",
        },
      }),
      { status: 403, headers: { 'content-type': 'application/json' } }
    );
  }) as typeof fetch;

  try {
    // Store an unexpired non-expired dummy token that server rejects with 401
    const futureExp = Date.now() + 600_000;
    const payloadB64 = Buffer.from(JSON.stringify({ exp: futureExp })).toString('base64url');
    setStoredSessionToken(`hdr.${payloadB64}.stale_sig`);

    const intradayRes = await api.runIntradayScanner({ universeLimit: 100 });
    assert.equal(intradayRes.applied_tier_signal_limit, 5);
    assert.equal(sentAuthHeaders[0], `Bearer hdr.${payloadB64}.stale_sig`);
    assert.equal(sentAuthHeaders[1], 'Bearer fresh_fb_id_token');
    assert.equal(storageMap.get('tradedia_auth_token_v1'), undefined);
    assert.ok(tokenCalls >= 1);

    // Genuine 403 should NOT report service unavailable or emit offline=true
    statusEvents.length = 0;
    await assert.rejects(
      () => api.runIntradayScanner({ universeLimit: 100 }),
      (err: Error) => {
        assert.match(err.message, /Beginner Package/i);
        assert.doesNotMatch(err.message, /currently unavailable/i);
        return true;
      }
    );
    assert.ok(statusEvents.every((e) => e.ok === true));
  } finally {
    unsub();
    globalThis.fetch = prevFetch;
    if (prevStorage === undefined) delete (globalThis as Record<string, unknown>).localStorage;
    else Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: prevStorage });
    if (prevCurrentUserDesc) Object.defineProperty(auth, 'currentUser', prevCurrentUserDesc);
    else delete (auth as unknown as Record<string, unknown>).currentUser;
  }
});

test('isScanCappedBelowTier invalidates FREE-capped caches stored under Beginner or Advanced tiers', () => {
  // Poisoned Beginner swing cache (server saw FREE -> cap 3, 54 locked)
  assert.equal(
    isScanCappedBelowTier(
      { applied_tier_signal_limit: 3, locked_signals_count: 54, signals: [{}, {}, {}] },
      'swing',
      'beginner'
    ),
    true
  );
  // Valid Beginner swing cache on a quiet market day (cap 15, 0 locked, 2 signals)
  assert.equal(
    isScanCappedBelowTier(
      { applied_tier_signal_limit: 15, locked_signals_count: 0, signals: [{}, {}] },
      'swing',
      'beginner'
    ),
    false
  );
  // Valid Beginner swing cache with 15 visible and 42 locked
  assert.equal(
    isScanCappedBelowTier(
      { applied_tier_signal_limit: 15, locked_signals_count: 42, signals: new Array(15).fill({}) },
      'swing',
      'beginner'
    ),
    false
  );
  // Poisoned Advanced swing cache (still capped at 15)
  assert.equal(
    isScanCappedBelowTier(
      { applied_tier_signal_limit: 15, locked_signals_count: 42, signals: new Array(15).fill({}) },
      'swing',
      'advanced'
    ),
    true
  );
  // Poisoned Beginner intraday cache (cap 0)
  assert.equal(
    isScanCappedBelowTier(
      { applied_tier_signal_limit: 0, locked_signals_count: 8, signals: [] },
      'intraday',
      'beginner'
    ),
    true
  );
  // Valid Beginner intraday cache (cap 5)
  assert.equal(
    isScanCappedBelowTier(
      { applied_tier_signal_limit: 5, locked_signals_count: 3, signals: new Array(5).fill({}) },
      'intraday',
      'beginner'
    ),
    false
  );
});

test('FirestoreStoreAdapter prefers active paid tier when duplicate user documents share an email', async () => {
  const now = Date.now();
  const fakeClient = {
    listCollection: async (col: string) => {
      if (col !== 'users') return [];
      return [
        {
          name: 'projects/p/databases/(default)/documents/users/usr_paid',
          fields: encodeFirestoreFields({
            uid: 'usr_paid',
            email: 'ashwin@example.com',
            name: 'Ashwin',
            subscriptionTier: 'beginner',
            subscriptionStatus: 'active',
            subscriptionExpiresAt: now + 30 * 86_400_000,
            updatedAt: now - 10_000,
          }),
        },
        {
          name: 'projects/p/databases/(default)/documents/users/usr_free_dup',
          fields: encodeFirestoreFields({
            uid: 'usr_free_dup',
            email: 'ashwin@example.com',
            name: 'Ashwin',
            subscriptionTier: 'free',
            subscriptionStatus: 'active',
            updatedAt: now,
          }),
        },
      ];
    },
  } as unknown as FirestoreRestClient;

  const adapter = new FirestoreStoreAdapter(fakeClient);
  const state = await adapter.loadAll(now);
  assert.equal(state.emailIndex['ashwin@example.com'], 'usr_paid');
  assert.equal(state.users[state.emailIndex['ashwin@example.com']].subscriptionTier, 'beginner');
});
