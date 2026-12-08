import crypto from 'crypto';
import dotenv from 'dotenv';
import { resolveFirestoreConfig } from '../src/server/storage/firestoreConfig';

dotenv.config({ quiet: true });

const OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const IDENTITY_SCOPE = 'https://www.googleapis.com/auth/identitytoolkit';
const IDENTITY_API_BASE = 'https://identitytoolkit.googleapis.com/v1';

async function getAccessToken(clientEmail: string, privateKey: string): Promise<string> {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      iss: clientEmail,
      sub: clientEmail,
      scope: IDENTITY_SCOPE,
      aud: OAUTH_TOKEN_URL,
      iat: nowSec,
      exp: nowSec + 3600,
    })
  ).toString('base64url');
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${header}.${payload}`);
  const assertion = `${header}.${payload}.${signer.sign(privateKey, 'base64url')}`;

  const res = await fetch(OAUTH_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
  });
  if (!res.ok) throw new Error(`OAuth exchange failed (HTTP ${res.status})`);
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error('OAuth response missing access_token');
  return json.access_token;
}

async function main() {
  const args = process.argv.slice(2);
  const emailArg = args.find((a) => a.startsWith('--email='))?.slice('--email='.length).trim();
  const uidArg = args.find((a) => a.startsWith('--uid='))?.slice('--uid='.length).trim();
  const revoke = args.includes('--revoke');

  if (!emailArg && !uidArg) {
    console.error('Usage: npx tsx scripts/setAdminClaim.ts --email=<user@example.com> [--revoke]');
    console.error('   or: npx tsx scripts/setAdminClaim.ts --uid=<firebase-uid> [--revoke]');
    process.exit(1);
  }

  const cfg = resolveFirestoreConfig(process.env);
  if (!cfg) {
    console.error('Missing FIREBASE_SERVICE_ACCOUNT_CLIENT_EMAIL / FIREBASE_SERVICE_ACCOUNT_PRIVATE_KEY.');
    process.exit(1);
  }

  const token = await getAccessToken(cfg.clientEmail, cfg.privateKey);
  const projectBase = `${IDENTITY_API_BASE}/projects/${encodeURIComponent(cfg.projectId)}`;
  const lookupRes = await fetch(`${projectBase}/accounts:lookup`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(uidArg ? { localId: [uidArg] } : { email: [emailArg] }),
  });
  if (!lookupRes.ok) throw new Error(`Account lookup failed (HTTP ${lookupRes.status})`);
  const lookupJson = (await lookupRes.json()) as {
    users?: Array<{ localId: string; email?: string; customAttributes?: string }>;
  };
  const target = lookupJson.users?.[0];
  if (!target?.localId) {
    console.error('No Firebase Auth account found for the specified identifier.');
    process.exit(1);
  }

  let claims: Record<string, unknown> = {};
  if (target.customAttributes) {
    try {
      claims = JSON.parse(target.customAttributes) as Record<string, unknown>;
    } catch {
      claims = {};
    }
  }
  if (revoke) delete claims.admin;
  else claims.admin = true;

  const updateRes = await fetch(`${projectBase}/accounts:update`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ localId: target.localId, customAttributes: JSON.stringify(claims) }),
  });
  if (!updateRes.ok) throw new Error(`Claim update failed (HTTP ${updateRes.status})`);

  console.log(
    `${revoke ? 'Revoked' : 'Granted'} admin custom claim for uid=${target.localId} (${target.email || 'no-email'}).`
  );
  console.log('The user must sign out and sign back in (or refresh their Firebase ID token) for claims to take effect.');
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
