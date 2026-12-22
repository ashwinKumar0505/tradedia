import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LegalPage } from '../components/LegalPages';
import { ContactQueriesList } from '../features/admin/components/ContactQueriesList';
import { ContactSuccessCard } from '../features/contact/components/ContactSuccessCard';
import { resolveRouteSeo } from '../lib/seo/routeMetadata';
import { createExpressApp } from '../server/app';
import { issueSessionToken } from '../server/auth/authService';
import type { AdminContactQueriesListResponse } from '../server/admin/adminTypes';
import { submitContactQuery } from '../server/contact/contactService';
import { DurableStore } from '../server/storage/durableStore';
import { FirestoreRestClient, resolveFirestoreConfig } from '../server/storage/firestoreRestClient';
import { FirestoreStoreAdapter } from '../server/storage/firestoreStoreAdapter';
import type { FirestoreDocument } from '../server/storage/firestoreValueCodec';
import {
  invokeExpressApp,
  signFakeFirebaseIdToken,
  TEST_KID,
  TEST_PEM_PUB,
  TEST_PROJECT,
} from './adminTestHelpers';

function createMockFirestoreFetch() {
  const db = new Map<string, FirestoreDocument>();
  const fetchFn: typeof fetch = async (input, init) => {
    const url = String(input);
    if (url.startsWith('https://oauth2.googleapis.com/token')) {
      return new Response(JSON.stringify({ access_token: 'mock-access-token', expires_in: 3600 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (url.endsWith(':commit') && init?.method === 'POST') {
      const body = JSON.parse(String(init.body || '{}')) as {
        writes?: Array<{ update?: FirestoreDocument; delete?: string }>;
      };
      for (const w of body.writes || []) {
        if (w.update?.name) db.set(w.update.name, w.update);
        if (w.delete) db.delete(w.delete);
      }
      return new Response(JSON.stringify({ writeResults: (body.writes || []).map(() => ({})) }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (init?.method === 'GET' && url.includes('/documents/')) {
      const colPath = url.split('/documents/')[1].split('?')[0];
      const prefix = `/documents/${colPath}/`;
      const documents: FirestoreDocument[] = [];
      for (const [name, doc] of db.entries()) {
        if (name.includes(prefix)) documents.push(doc);
      }
      return new Response(JSON.stringify({ documents }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response('Not found', { status: 404 });
  };
  return { fetchFn, db };
}

function buildAdminAuthToken() {
  const nowSec = Math.floor(Date.now() / 1000);
  return {
    token: signFakeFirebaseIdToken({
      sub: 'admin_contact_1',
      user_id: 'admin_contact_1',
      email: 'founder@tradedia.in',
      email_verified: true,
      name: 'Founder',
      aud: TEST_PROJECT,
      iss: `https://securetoken.google.com/${TEST_PROJECT}`,
      firebase: { sign_in_provider: 'google.com' },
      iat: nowSec - 60,
      auth_time: nowSec - 60,
      exp: nowSec + 3600,
      admin: true,
    }),
    account: {
      localId: 'admin_contact_1',
      email: 'founder@tradedia.in',
      emailVerified: true,
      disabled: false,
      validSince: String(nowSec - 120),
      customAttributes: JSON.stringify({ admin: true }),
    },
  };
}

test('POST /api/contact validates fields, stores guest and signed-in queries, and enforces admin access on /api/admin/contact-queries', async () => {
  const store = new DurableStore({ inMemoryOnly: true });
  const adminAuth = buildAdminAuthToken();
  let fakeNow = 1_760_000_000_000;

  const app = createExpressApp(store, {
    contact: { now: () => (fakeNow += 1000), rateLimitMax: 20 },
    admin: {
      now: () => fakeNow,
      authOptions: {
        env: { NODE_ENV: 'test', FIREBASE_PROJECT_ID: TEST_PROJECT },
        fetchPublicCerts: async () => ({ [TEST_KID]: TEST_PEM_PUB }),
        accountLookup: async () => adminAuth.account,
      },
    },
  });

  // Invalid submission returns 400 with fieldErrors
  const badRes = await invokeExpressApp(app, 'POST', '/api/contact', {}, {
    fullName: 'A',
    email: 'not-an-email',
    subject: '',
    message: 'Hi',
  });
  assert.equal(badRes.status, 400);
  const badBody = JSON.parse(badRes.body) as { code: string; fieldErrors: Record<string, string> };
  assert.equal(badBody.code, 'INVALID_CONTACT_INPUT');
  assert.ok(badBody.fieldErrors.fullName);
  assert.ok(badBody.fieldErrors.email);
  assert.ok(badBody.fieldErrors.subject);
  assert.ok(badBody.fieldErrors.message);

  // Guest submission succeeds with 201
  const guestRes = await invokeExpressApp(app, 'POST', '/api/contact', {}, {
    fullName: 'Priya Sharma',
    email: 'Priya@Example.com',
    subject: 'Billing invoice help',
    message: 'Could you please resend my invoice for the Beginner plan?',
  });
  assert.equal(guestRes.status, 201);
  const guestBody = JSON.parse(guestRes.body) as {
    success: boolean;
    message: string;
    query: { id: string; createdAt: number };
  };
  assert.equal(guestBody.success, true);
  assert.match(guestBody.message, /24 to 48 hours/i);
  assert.ok(guestBody.query.id.startsWith('qry_'));

  // Signed-in user submission links userId
  const userSession = issueSessionToken({
    uid: 'usr_trader_42',
    email: 'arjun@example.com',
    name: 'Arjun Mehta',
    authProvider: 'email',
  });
  const authRes = await invokeExpressApp(
    app,
    'POST',
    '/api/contact',
    { Authorization: `Bearer ${userSession.token}` },
    {
      fullName: 'Arjun Mehta',
      email: 'arjun@example.com',
      subject: 'Screener question',
      message: 'How often does the intraday screener refresh during NSE hours?',
    }
  );
  assert.equal(authRes.status, 201);
  const authBody = JSON.parse(authRes.body) as { query: { id: string } };

  // Unauthenticated admin list fails with 401
  const unauthAdmin = await invokeExpressApp(app, 'GET', '/api/admin/contact-queries');
  assert.equal(unauthAdmin.status, 401);

  // Authorized admin lists all queries newest-first
  const listRes = await invokeExpressApp(app, 'GET', '/api/admin/contact-queries', {
    Authorization: `Bearer ${adminAuth.token}`,
  });
  assert.equal(listRes.status, 200);
  const listBody = JSON.parse(listRes.body) as AdminContactQueriesListResponse;
  assert.equal(listBody.summary.all, 2);
  assert.equal(listBody.summary.newCount, 2);
  assert.equal(listBody.items.length, 2);
  assert.equal(listBody.items[0].id, authBody.query.id);
  assert.equal(listBody.items[0].userId, 'usr_trader_42');
  assert.equal(listBody.items[1].id, guestBody.query.id);
  assert.equal(listBody.items[1].email, 'priya@example.com');
  assert.equal(listBody.items[1].userId, null);

  // Admin updates status -> replied
  const statusRes = await invokeExpressApp(
    app,
    'PUT',
    `/api/admin/contact-queries/${guestBody.query.id}/status`,
    { Authorization: `Bearer ${adminAuth.token}` },
    { status: 'replied' }
  );
  assert.equal(statusRes.status, 200);

  // Filter by status=replied and search
  const filteredRes = await invokeExpressApp(
    app,
    'GET',
    '/api/admin/contact-queries?status=replied&q=invoice',
    { Authorization: `Bearer ${adminAuth.token}` }
  );
  assert.equal(filteredRes.status, 200);
  const filteredBody = JSON.parse(filteredRes.body) as AdminContactQueriesListResponse;
  assert.equal(filteredBody.summary.replied, 1);
  assert.equal(filteredBody.summary.newCount, 1);
  assert.equal(filteredBody.totalMatching, 1);
  assert.equal(filteredBody.items[0].id, guestBody.query.id);

  // Invalid status -> 400; missing query -> 404
  const badStatus = await invokeExpressApp(
    app,
    'PUT',
    `/api/admin/contact-queries/${guestBody.query.id}/status`,
    { Authorization: `Bearer ${adminAuth.token}` },
    { status: 'archived' }
  );
  assert.equal(badStatus.status, 400);

  const missingQuery = await invokeExpressApp(
    app,
    'PUT',
    '/api/admin/contact-queries/qry_missing_999/status',
    { Authorization: `Bearer ${adminAuth.token}` },
    { status: 'resolved' }
  );
  assert.equal(missingQuery.status, 404);
});

test('Contact queries persist to Firebase Firestore, reload across restarts, and sync across instances', async () => {
  const { privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    publicKeyEncoding: { type: 'spki', format: 'pem' },
  });
  const cfg = resolveFirestoreConfig({
    FIREBASE_PROJECT_ID: 'tradedia-b6cb0',
    FIREBASE_SERVICE_ACCOUNT_CLIENT_EMAIL: 'firebase-adminsdk@tradedia-b6cb0.iam.gserviceaccount.com',
    FIREBASE_SERVICE_ACCOUNT_PRIVATE_KEY: privateKey.replace(/\n/g, '\\n'),
  });
  assert.ok(cfg);

  const mock = createMockFirestoreFetch();
  const storeA = new DurableStore({
    inMemoryOnly: true,
    firestoreAdapter: new FirestoreStoreAdapter(new FirestoreRestClient(cfg, mock.fetchFn)),
  });
  const storeB = new DurableStore({
    inMemoryOnly: true,
    firestoreAdapter: new FirestoreStoreAdapter(new FirestoreRestClient(cfg, mock.fetchFn)),
  });
  await storeA.init();
  await storeB.init();

  const saved = await submitContactQuery({
    input: {
      fullName: 'Rohan Verma',
      email: 'rohan@example.com',
      subject: 'Trial cancellation',
      message: 'Please confirm my trial will not auto-renew after I cancel.',
    },
    store: storeA,
    now: 1_760_000_050_000,
  });

  // Verify Firestore doc was written under contact_queries/
  const docKeys = Array.from(mock.db.keys());
  assert.ok(docKeys.some((k) => k.endsWith(`/documents/contact_queries/${saved.id}`)));

  // Running instance B refreshes from Firestore and immediately sees the new query
  const refreshed = await storeB.refreshContactQueriesFromRemote();
  assert.equal(refreshed, true);
  assert.equal(storeB.getState().contactQueries[saved.id]?.email, 'rohan@example.com');

  // Fresh instance C loads all queries on boot
  const storeC = new DurableStore({
    inMemoryOnly: true,
    firestoreAdapter: new FirestoreStoreAdapter(new FirestoreRestClient(cfg, mock.fetchFn)),
  });
  await storeC.init();
  assert.equal(storeC.getState().contactQueries[saved.id]?.subject, 'Trial cancellation');

  // Firestore rules explicitly protect contact_queries from direct client access
  const monorepoRules = path.resolve(process.cwd(), '../../firebase/firestore.rules');
  const rules = fs.readFileSync(monorepoRules, 'utf8');
  assert.ok(rules.includes('match /contact_queries/{queryId}'));
});

test('Contact page, success state, admin queries list, and SEO metadata render cleanly', () => {
  const contactHtml = renderToStaticMarkup(React.createElement(LegalPage, { kind: 'contact' }));
  assert.ok(contactHtml.includes('Send us a message'));
  assert.ok(contactHtml.includes('Full Name'));
  assert.ok(contactHtml.includes('Email Address'));
  assert.ok(contactHtml.includes('Subject'));
  assert.ok(contactHtml.includes('Message'));
  assert.ok(contactHtml.includes('Send Message'));
  assert.ok(contactHtml.includes('support@tradedia.in'));
  assert.ok(contactHtml.includes('Before you write'));

  const successHtml = renderToStaticMarkup(
    React.createElement(ContactSuccessCard, {
      submission: {
        id: 'qry_1760000000_abcd',
        createdAt: 1_760_000_000_000,
        fullName: 'Priya Sharma',
        email: 'priya@example.com',
        message: 'Your message has been sent.',
      },
      onSendAnother: () => {},
    })
  );
  assert.ok(successHtml.includes('Your message has been sent'));
  assert.ok(successHtml.includes('24 to 48 hours'));
  assert.ok(successHtml.includes('priya@example.com'));
  assert.ok(successHtml.includes('qry_1760000000_abcd'));
  assert.ok(successHtml.includes('Send another message'));

  const listHtml = renderToStaticMarkup(
    React.createElement(ContactQueriesList, {
      items: [
        {
          id: 'qry_1',
          fullName: 'Arjun Mehta',
          email: 'arjun@example.com',
          subject: 'Paper trading ledger question',
          message: 'How is intraday 5x margin calculated?',
          status: 'new',
          userId: 'usr_42',
          createdAt: 1_760_000_000_000,
          updatedAt: 1_760_000_000_000,
        },
      ],
      page: 1,
      pageSize: 25,
      totalPages: 1,
      totalMatching: 1,
      loading: false,
      updatingId: null,
      onStatusChange: () => {},
      onPageChange: () => {},
    })
  );
  assert.ok(listHtml.includes('Paper trading ledger question'));
  assert.ok(listHtml.includes('Arjun Mehta'));
  assert.ok(listHtml.includes('arjun@example.com'));
  assert.ok(listHtml.includes('How is intraday 5x margin calculated?'));
  assert.ok(listHtml.includes('/admin/users/usr_42'));

  const adminQueriesSeo = resolveRouteSeo('/admin/queries');
  assert.equal(adminQueriesSeo.robots, 'noindex, nofollow');
  assert.equal(adminQueriesSeo.indexable, false);
});
