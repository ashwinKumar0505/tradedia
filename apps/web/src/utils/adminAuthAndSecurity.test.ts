import assert from 'node:assert/strict';
import test from 'node:test';
import { createExpressApp } from '../server/app';
import { issueSessionToken, resolveOrCreateCanonicalUser } from '../server/auth/authService';
import type { FirebaseAccountLookupFn } from '../server/admin/adminTypes';
import { DurableStore } from '../server/storage/durableStore';
import {
  invokeExpressApp,
  signFakeFirebaseIdToken,
  TEST_KID,
  TEST_PEM_PUB,
  TEST_PROJECT,
} from './adminTestHelpers';

function buildTestApp(store: DurableStore, accountLookup: FirebaseAccountLookupFn) {
  return createExpressApp(store, {
    admin: {
      authOptions: {
        env: { NODE_ENV: 'test', FIREBASE_PROJECT_ID: TEST_PROJECT },
        fetchPublicCerts: async () => ({ [TEST_KID]: TEST_PEM_PUB }),
        accountLookup,
      },
    },
  });
}

test('Admin endpoints enforce Firebase ID token, custom claims, revocation, disablement, and zero side effects', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const nowSec = Math.floor(Date.now() / 1000);
  const baseClaims = {
    sub: 'admin_uid_1', user_id: 'admin_uid_1', email: 'founder@tradedia.in',
    email_verified: true, name: 'Founder', aud: TEST_PROJECT,
    iss: `https://securetoken.google.com/${TEST_PROJECT}`,
    firebase: { sign_in_provider: 'google.com' },
    iat: nowSec - 60, auth_time: nowSec - 60, exp: nowSec + 3600, admin: true,
  };

  let mockAccount = {
    localId: 'admin_uid_1', email: 'founder@tradedia.in', emailVerified: true,
    disabled: false, validSince: String(nowSec - 120),
    customAttributes: JSON.stringify({ admin: true }),
  };

  const app = buildTestApp(store, async () => mockAccount);

  // 1. Missing token -> 401 with no-store & noindex headers
  const noAuth = await invokeExpressApp(app, 'GET', '/api/admin/dashboard');
  assert.equal(noAuth.status, 401);
  assert.equal(noAuth.headers['cache-control'], 'no-store');
  assert.equal(noAuth.headers['x-robots-tag'], 'noindex, nofollow');

  // 2. Regular app NL_JWT session token -> 401
  const appSession = issueSessionToken({
    uid: 'usr_reg', email: 'regular@example.com', name: 'Regular', authProvider: 'email',
  });
  const appTokRes = await invokeExpressApp(app, 'GET', '/api/admin/users', {
    Authorization: `Bearer ${appSession.token}`,
  });
  assert.equal(appTokRes.status, 401);

  // 3. Regular Firebase user without admin claim -> 403
  const regularFbToken = signFakeFirebaseIdToken({ ...baseClaims, admin: undefined });
  const regRes = await invokeExpressApp(app, 'GET', '/api/admin/session', {
    Authorization: `Bearer ${regularFbToken}`,
  });
  assert.equal(regRes.status, 403);

  // 4. Wrong project ID -> 401
  const wrongProjToken = signFakeFirebaseIdToken({ ...baseClaims, aud: 'wrong-proj' });
  const projRes = await invokeExpressApp(app, 'GET', '/api/admin/session', {
    Authorization: `Bearer ${wrongProjToken}`,
  });
  assert.equal(projRes.status, 401);

  // 4b. Custom-token (Email OTP) provider rejected -> 403
  const customProvToken = signFakeFirebaseIdToken({
    ...baseClaims,
    firebase: { sign_in_provider: 'custom' },
  });
  const customProvRes = await invokeExpressApp(app, 'GET', '/api/admin/session', {
    Authorization: `Bearer ${customProvToken}`,
  });
  assert.equal(customProvRes.status, 403);
  assert.equal((JSON.parse(customProvRes.body) as { code: string }).code, 'ADMIN_PROVIDER_NOT_ALLOWED');

  // 5. Valid admin token succeeds AND creates zero user records (side-effect-free)
  const validAdminToken = signFakeFirebaseIdToken(baseClaims);
  const okRes = await invokeExpressApp(app, 'GET', '/api/admin/session', {
    Authorization: `Bearer ${validAdminToken}`,
  });
  assert.equal(okRes.status, 200);
  assert.equal(Object.keys(store.getState().users).length, 0);

  // 6. Revoked token (validSince > auth_time) -> 401
  mockAccount = { ...mockAccount, validSince: String(nowSec) };
  const revokedRes = await invokeExpressApp(app, 'GET', '/api/admin/dashboard', {
    Authorization: `Bearer ${validAdminToken}`,
  });
  assert.equal(revokedRes.status, 401);
  assert.equal((JSON.parse(revokedRes.body) as { code: string }).code, 'ADMIN_TOKEN_REVOKED');

  // 7. Disabled admin account -> 403
  mockAccount = { ...mockAccount, validSince: String(nowSec - 120), disabled: true };
  const disabledRes = await invokeExpressApp(app, 'GET', '/api/admin/users', {
    Authorization: `Bearer ${validAdminToken}`,
  });
  assert.equal(disabledRes.status, 403);
  assert.equal((JSON.parse(disabledRes.body) as { code: string }).code, 'ADMIN_ACCOUNT_DISABLED');

  // 8. Live custom claim revoked -> 403
  mockAccount = { ...mockAccount, disabled: false, customAttributes: JSON.stringify({}) };
  const claimRevokedRes = await invokeExpressApp(app, 'GET', '/api/admin/operations', {
    Authorization: `Bearer ${validAdminToken}`,
  });
  assert.equal(claimRevokedRes.status, 403);
  assert.equal((JSON.parse(claimRevokedRes.body) as { code: string }).code, 'ADMIN_CLAIM_REVOKED');

  // 9. Public screener proxy blocks /api/v1/internal/* -> 403
  const proxyRes = await invokeExpressApp(app, 'GET', '/api/v1/internal/operations-status');
  assert.equal(proxyRes.status, 403);
});

test('Customer /api/payments/subscription-status rejects cross-account subscription queries even for Free users', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const freeUser = resolveOrCreateCanonicalUser(
    { email: 'free.user@example.com', name: 'Free User', authProvider: 'email' },
    store
  );
  const paidUser = resolveOrCreateCanonicalUser(
    { email: 'paid.user@example.com', name: 'Paid User', authProvider: 'google' },
    store
  );
  paidUser.razorpaySubscriptionId = 'sub_paid_owner_123';

  const freeToken = issueSessionToken({
    uid: freeUser.uid, email: freeUser.email, name: freeUser.name, authProvider: 'email',
  }).token;
  const paidToken = issueSessionToken({
    uid: paidUser.uid, email: paidUser.email, name: paidUser.name, authProvider: 'google',
  }).token;

  const app = buildTestApp(store, async () => null);

  const crossRes = await invokeExpressApp(
    app, 'POST', '/api/payments/subscription-status',
    { Authorization: `Bearer ${freeToken}` },
    { subscriptionId: 'sub_paid_owner_123' }
  );
  assert.equal(crossRes.status, 403);

  const ownFreeRes = await invokeExpressApp(
    app, 'POST', '/api/payments/subscription-status',
    { Authorization: `Bearer ${freeToken}` },
    {}
  );
  assert.equal(ownFreeRes.status, 200);

  const mismatchRes = await invokeExpressApp(
    app, 'POST', '/api/payments/subscription-status',
    { Authorization: `Bearer ${paidToken}` },
    { subscriptionId: 'sub_someone_else_999' }
  );
  assert.equal(mismatchRes.status, 403);
});
