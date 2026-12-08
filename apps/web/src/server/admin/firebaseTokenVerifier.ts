import crypto from 'crypto';

let cachedCerts: { certs: Record<string, string>; expiresAt: number } | null = null;

export async function fetchGoogleSecureTokenCerts(): Promise<Record<string, string>> {
  if (cachedCerts && Date.now() < cachedCerts.expiresAt) {
    return cachedCerts.certs;
  }
  const res = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com',
    { signal: AbortSignal.timeout(8_000) }
  );
  if (!res.ok) throw new Error('Unable to fetch Google SecureToken public certificates');
  const certs = (await res.json()) as Record<string, string>;
  cachedCerts = { certs, expiresAt: Date.now() + 3600 * 1000 };
  return certs;
}

export interface ParsedJwtParts {
  header: { alg?: string; typ?: string; kid?: string };
  payload: Record<string, unknown>;
  signingInput: string;
  signature: string;
}

export function parseJwtParts(token: string): ParsedJwtParts | null {
  const parts = token.trim().split('.');
  if (parts.length !== 3) return null;
  try {
    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8')) as {
      alg?: string;
      typ?: string;
      kid?: string;
    };
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')) as Record<
      string,
      unknown
    >;
    return {
      header,
      payload,
      signingInput: `${parts[0]}.${parts[1]}`,
      signature: parts[2],
    };
  } catch {
    return null;
  }
}

export async function verifyRs256JwtSignature(
  parsed: ParsedJwtParts,
  fetchCertsFn: () => Promise<Record<string, string>> = fetchGoogleSecureTokenCerts
): Promise<{ ok: boolean; status: number; code: string; message: string }> {
  if (parsed.header.alg !== 'RS256' || !parsed.header.kid) {
    return { ok: false, status: 401, code: 'ADMIN_TOKEN_INVALID', message: 'Unsupported token signature algorithm.' };
  }
  try {
    const certs = await fetchCertsFn();
    const cert = certs[parsed.header.kid];
    if (!cert) {
      return { ok: false, status: 401, code: 'ADMIN_TOKEN_INVALID', message: 'Unrecognized signing key.' };
    }
    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(parsed.signingInput);
    if (!verifier.verify(cert, parsed.signature, 'base64url')) {
      return { ok: false, status: 401, code: 'ADMIN_TOKEN_INVALID', message: 'Invalid token signature.' };
    }
    return { ok: true, status: 200, code: 'OK', message: 'Valid signature' };
  } catch {
    return {
      ok: false,
      status: 503,
      code: 'ADMIN_AUTH_VERIFY_UNAVAILABLE',
      message: 'Unable to verify authentication signature.',
    };
  }
}

const ALLOWED_ADMIN_SIGN_IN_PROVIDERS = new Set(['google.com', 'password']);

export function isAllowedAdminSignInProvider(payload: Record<string, unknown>): boolean {
  const fb = payload.firebase as { sign_in_provider?: unknown } | undefined;
  const provider =
    typeof fb?.sign_in_provider === 'string' ? fb.sign_in_provider.trim().toLowerCase() : '';
  return Boolean(provider && ALLOWED_ADMIN_SIGN_IN_PROVIDERS.has(provider));
}

export function hasAdminCustomClaim(claims: Record<string, unknown>): boolean {
  if (claims.admin === true) return true;
  if (typeof claims.role === 'string' && claims.role.trim().toLowerCase() === 'admin') return true;
  if (Array.isArray(claims.roles)) {
    return claims.roles.some((r) => typeof r === 'string' && r.trim().toLowerCase() === 'admin');
  }
  return false;
}
