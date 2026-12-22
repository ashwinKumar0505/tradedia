import { Router, type Response } from 'express';
import {
  createAdminExportRateLimiter,
  createAdminPreAuthIpRateLimiter,
  createAdminReadRateLimiter,
  logAdminAudit,
  setAdminSecurityHeaders,
} from '../admin/adminAudit';
import {
  createRequireAdmin,
  type AdminAuthOptions,
  type AdminAuthenticatedRequest,
} from '../admin/adminAuth';
import {
  buildAdminDashboardMetrics,
  parseAdminDashboardRange,
} from '../admin/adminDashboardService';
import { getAdminOperationsStatus } from '../admin/adminOperationsService';
import { sanitizeErrorMessage } from '../middleware/security';
import { defaultStore, type DurableStore } from '../storage/durableStore';
import { createAdminContactRouter } from './adminContactRoutes';
import { createAdminUserRouter } from './adminUserRoutes';

export interface AdminRouterOptions {
  authOptions?: AdminAuthOptions;
  fetchFn?: typeof fetch;
  now?: () => number;
}

export function createAdminRouter(
  store: DurableStore = defaultStore,
  options?: AdminRouterOptions
): Router {
  const router = Router();
  const preAuthIpLimiter = createAdminPreAuthIpRateLimiter();
  const requireAdmin = createRequireAdmin(options?.authOptions);
  const readLimiter = createAdminReadRateLimiter();
  const exportLimiter = createAdminExportRateLimiter();
  const getNow = options?.now ?? (() => Date.now());

  router.use('/admin', setAdminSecurityHeaders, preAuthIpLimiter);

  router.get('/admin/session', requireAdmin, readLimiter, (req: AdminAuthenticatedRequest, res: Response) => {
    const admin = req.adminUser!;
    res.json({
      success: true,
      admin: { uid: admin.uid, email: admin.email, name: admin.name },
      timestamp: getNow(),
    });
  });

  router.get('/admin/dashboard', requireAdmin, readLimiter, (req: AdminAuthenticatedRequest, res: Response) => {
    try {
      const range = parseAdminDashboardRange(req.query.range);
      const data = buildAdminDashboardMetrics(store, range, getNow());
      logAdminAudit({
        actorUid: req.adminUser!.uid,
        action: 'ADMIN_VIEW_DASHBOARD',
        meta: { range },
      });
      res.json(data);
    } catch (err) {
      res.status(500).json({
        success: false,
        code: 'ADMIN_DASHBOARD_ERROR',
        message: sanitizeErrorMessage(err, 'Unable to load dashboard metrics.'),
      });
    }
  });

  router.use(
    createAdminUserRouter({
      store,
      requireAdmin,
      readLimiter,
      exportLimiter,
      accountLookup: options?.authOptions?.accountLookup,
      getNow,
    })
  );

  router.use(
    createAdminContactRouter({
      store,
      requireAdmin,
      readLimiter,
      getNow,
    })
  );

  router.get('/admin/operations', requireAdmin, readLimiter, async (req: AdminAuthenticatedRequest, res: Response) => {
    try {
      const ops = await getAdminOperationsStatus({
        actorUid: req.adminUser!.uid,
        store,
        env: options?.authOptions?.env,
        fetchFn: options?.fetchFn,
        now: getNow(),
        deduplicate: !options?.fetchFn,
      });
      logAdminAudit({
        actorUid: req.adminUser!.uid,
        action: 'ADMIN_VIEW_OPERATIONS',
        meta: {
          analyticsStatus: ops.analyticsService.status,
          firestoreStatus: ops.firestore.status,
        },
      });
      res.json(ops);
    } catch (err) {
      res.status(500).json({
        success: false,
        code: 'ADMIN_OPERATIONS_ERROR',
        message: sanitizeErrorMessage(err, 'Unable to load system operations status.'),
      });
    }
  });

  return router;
}
