import type { NextFunction, Request, Response } from 'express';
import { normalizeEmailAddress } from '../auth/authService';
import type { FirebaseAccountLookupFn, VerifiedAdminIdentity } from './adminTypes';
import {
  createDefaultFirebaseAccountLookup,
  parseFirebaseCustomClaims,
} from './firebaseIdentityClient';
import {
  fetchGoogleSecureTokenCerts,
  hasAdminCustomClaim,
  isAllowedAdminSignInProvider,
  parseJwtParts,
  verifyRs256JwtSignature,
} from './firebaseTokenVerifier';

export interface AdminAuthenticatedRequest extends Request {
  adminUser?: VerifiedAdminIdentity;
}

export interface AdminAuthOptions {
  env?: Record<string, string | undefined>;
  fetchPublicCerts?: () => Promise<Record<string, string>>;
  accountLookup?: FirebaseAccountLookupFn;
  now?: () => number;
}

export interface AdminVerificationResult {
  ok: boolean;
  status: number;
  code: string;
  message: string;
  identity?: VerifiedAdminIdentity;
}

/**
 * Side-effect-free Firebase ID token verification for `/api/admin/*`.
 * Never mutates DurableStore, never creates user records, and validates project ID,
 * RS256 signature, allowed sign-in provider, admin custom claims, account disablement,
 * live email verification, and token revocation.
 */
export async function verifyAdminFirebaseToken(
  token: string,
  options?: AdminAuthOptions
): Promise<AdminVerificationResult> {
  if (!token || typeof token !== 'string') {
    return { ok: false, status: 401, code: 'ADMIN_AUTH_REQUIRED', message: 'Admin authentication required.' };
  }
  const parsed = parseJwtParts(token);
  if (!parsed) {
    return { ok: false, status: 401, code: 'ADMIN_TOKEN_INVALID', message: 'Malformed authentication token.' };
  }

  const { header, payload } = parsed;
  if (header.typ === 'NL_JWT' || header.alg === 'HS256') {
    return {
      ok: false,
      status: 401,
      code: 'ADMIN_FIREBASE_TOKEN_REQUIRED',
      message: 'A verified Firebase ID token is required for admin access.',
    };
  }

  const env = options?.env ?? process.env;
  const isProd = (env.NODE_ENV || '').toLowerCase() === 'production';
  const nowSec = Math.floor((options?.now ? options.now() : Date.now()) / 1000);
  const projectId = (env.FIREBASE_PROJECT_ID || env.VITE_FIREBASE_PROJECT_ID || 'tradedia-b6cb0').trim();
  const sub = String(payload.sub || payload.user_id || '').trim();
  const email = normalizeEmailAddress(payload.email);
  const expSec = Number(payload.exp || 0);
  const iatSec = Number(payload.iat || 0);
  const authTimeSec = Number(payload.auth_time || iatSec || 0);

  if (!sub || !email || !Number.isFinite(expSec) || expSec <= nowSec) {
    return { ok: false, status: 401, code: 'ADMIN_TOKEN_EXPIRED', message: 'Session token has expired or is invalid.' };
  }
  if (iatSec > nowSec + 300 || authTimeSec > nowSec + 300) {
    return { ok: false, status: 401, code: 'ADMIN_TOKEN_INVALID', message: 'Invalid token timestamp.' };
  }
  if (payload.email_verified !== true) {
    return { ok: false, status: 403, code: 'ADMIN_EMAIL_UNVERIFIED', message: 'Verified email is required for admin access.' };
  }
  if (payload.aud !== projectId || payload.iss !== `https://securetoken.google.com/${projectId}`) {
    return { ok: false, status: 401, code: 'ADMIN_PROJECT_MISMATCH', message: 'Token project mismatch.' };
  }
  if (!isAllowedAdminSignInProvider(payload)) {
    return {
      ok: false,
      status: 403,
      code: 'ADMIN_PROVIDER_NOT_ALLOWED',
      message: 'Admin sign-in requires direct Google or Email/Password Firebase authentication.',
    };
  }

  const isEmulator = !isProd && Boolean(env.FIREBASE_AUTH_EMULATOR_HOST) && header.alg === 'none';
  if (!isEmulator) {
    const sigRes = await verifyRs256JwtSignature(
      parsed,
      options?.fetchPublicCerts ?? fetchGoogleSecureTokenCerts
    );
    if (!sigRes.ok) return sigRes;
  }

  if (!hasAdminCustomClaim(payload)) {
    return { ok: false, status: 403, code: 'ADMIN_FORBIDDEN', message: 'Administrator privileges are required.' };
  }

  const lookupFn = options?.accountLookup ?? createDefaultFirebaseAccountLookup(env);

  if (lookupFn) {
    try {
      const record = await lookupFn({ uid: sub });
      if (!record) {
        return { ok: false, status: 401, code: 'ADMIN_ACCOUNT_NOT_FOUND', message: 'Admin account not found.' };
      }
      if (record.disabled === true) {
        return { ok: false, status: 403, code: 'ADMIN_ACCOUNT_DISABLED', message: 'Admin account has been disabled.' };
      }
      if (record.emailVerified !== true || normalizeEmailAddress(record.email) !== email) {
        return { ok: false, status: 403, code: 'ADMIN_EMAIL_UNVERIFIED', message: 'Admin account email verification mismatch.' };
      }
      const validSinceSec = Number(record.validSince || 0);
      if (Number.isFinite(validSinceSec) && validSinceSec > 0 && authTimeSec < validSinceSec) {
        return { ok: false, status: 401, code: 'ADMIN_TOKEN_REVOKED', message: 'Admin session has been revoked. Please sign in again.' };
      }
      const liveClaims = parseFirebaseCustomClaims(record.customAttributes);
      if (!hasAdminCustomClaim(liveClaims)) {
        return { ok: false, status: 403, code: 'ADMIN_CLAIM_REVOKED', message: 'Administrator privileges have been revoked.' };
      }
    } catch {
      return { ok: false, status: 503, code: 'ADMIN_AUTH_CHECK_FAILED', message: 'Unable to validate admin account status.' };
    }
  } else if (isProd) {
    return {
      ok: false,
      status: 503,
      code: 'ADMIN_AUTH_UNCONFIGURED',
      message: 'Firebase service account credentials are required to verify admin account status.',
    };
  }

  return {
    ok: true,
    status: 200,
    code: 'OK',
    message: 'Verified',
    identity: {
      uid: sub,
      email,
      name: typeof payload.name === 'string' && payload.name.trim() ? payload.name.trim() : email.split('@')[0],
      authTimeSec,
      issuedAtSec: iatSec,
      expiresAtSec: expSec,
      claims: payload,
    },
  };
}

export function createRequireAdmin(options?: AdminAuthOptions) {
  return async (req: AdminAuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization || '';
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match) {
      res.status(401).json({
        success: false,
        code: 'ADMIN_AUTH_REQUIRED',
        message: 'Administrator authentication is required.',
      });
      return;
    }

    const result = await verifyAdminFirebaseToken(match[1], options);
    if (!result.ok || !result.identity) {
      console.warn(
        JSON.stringify({
          event: 'admin_auth_denied',
          code: result.code,
          status: result.status,
          path: req.path,
          timestamp: new Date().toISOString(),
        })
      );
      res.status(result.status).json({
        success: false,
        code: result.code,
        message: result.message,
      });
      return;
    }

    req.adminUser = result.identity;
    next();
  };
}
