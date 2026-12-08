import type { NextFunction, Response } from 'express';
import { createRateLimiter } from '../middleware/security';
import type { AdminAuthenticatedRequest } from './adminAuth';

export interface AdminAuditPayload {
  actorUid: string;
  action: string;
  targetUserId?: string;
  meta?: Record<string, string | number | boolean | null>;
  timestamp?: number;
}

/**
 * Structured stdout audit log for administrative actions.
 * Never logs raw search terms, credentials, auth tokens, or payment payloads.
 */
export function logAdminAudit(entry: AdminAuditPayload): void {
  const payload = {
    event: 'admin_audit',
    actorUid: entry.actorUid,
    action: entry.action,
    ...(entry.targetUserId ? { targetUserId: entry.targetUserId } : {}),
    ...(entry.meta ? { meta: entry.meta } : {}),
    timestamp: new Date(entry.timestamp ?? Date.now()).toISOString(),
  };
  console.info(JSON.stringify(payload));
}

export function setAdminSecurityHeaders(
  _req: AdminAuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
}

export function createAdminPreAuthIpRateLimiter() {
  const limiter = createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 40,
    keyPrefix: 'admin_preauth_ip',
  });
  return (req: AdminAuthenticatedRequest, res: Response, next: NextFunction): void => {
    limiter(req as never, res, next);
  };
}

export function createAdminReadRateLimiter() {
  const limiter = createRateLimiter({
    windowMs: 60 * 1000,
    maxRequests: 60,
    keyPrefix: 'admin_read',
  });
  return (req: AdminAuthenticatedRequest, res: Response, next: NextFunction): void => {
    const patchedReq = req as AdminAuthenticatedRequest & { authUser?: { uid: string } };
    if (req.adminUser?.uid) {
      patchedReq.authUser = { uid: req.adminUser.uid };
    }
    limiter(patchedReq as never, res, next);
  };
}

export function createAdminExportRateLimiter() {
  const limiter = createRateLimiter({
    windowMs: 5 * 60 * 1000,
    maxRequests: 5,
    keyPrefix: 'admin_export',
  });
  return (req: AdminAuthenticatedRequest, res: Response, next: NextFunction): void => {
    const patchedReq = req as AdminAuthenticatedRequest & { authUser?: { uid: string } };
    if (req.adminUser?.uid) {
      patchedReq.authUser = { uid: req.adminUser.uid };
    }
    limiter(patchedReq as never, res, next);
  };
}
