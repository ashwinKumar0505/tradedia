import { Router, type NextFunction, type Response } from 'express';
import { logAdminAudit } from '../admin/adminAudit';
import type { AdminAuthenticatedRequest } from '../admin/adminAuth';
import { buildUsersCsvExport, MAX_CSV_EXPORT_ROWS } from '../admin/adminCsvExport';
import type { FirebaseAccountLookupFn } from '../admin/adminTypes';
import { getAdminUserDetail, isValidAdminUserIdParam } from '../admin/adminUserDetailService';
import {
  filterAndSortCanonicalUsers,
  parseAdminUsersQuery,
  queryAdminUsersPage,
} from '../admin/adminUsersService';
import { sanitizeErrorMessage } from '../middleware/security';
import type { DurableStore } from '../storage/durableStore';

type MiddlewareFn = (req: AdminAuthenticatedRequest, res: Response, next: NextFunction) => void;

export function createAdminUserRouter(params: {
  store: DurableStore;
  requireAdmin: MiddlewareFn;
  readLimiter: MiddlewareFn;
  exportLimiter: MiddlewareFn;
  accountLookup?: FirebaseAccountLookupFn;
  getNow: () => number;
}): Router {
  const router = Router();
  const { store, requireAdmin, readLimiter, exportLimiter, accountLookup, getNow } = params;

  router.get('/admin/users', requireAdmin, readLimiter, (req: AdminAuthenticatedRequest, res: Response) => {
    try {
      const query = parseAdminUsersQuery(req.query as Record<string, unknown>);
      const data = queryAdminUsersPage(store, query, getNow());
      logAdminAudit({
        actorUid: req.adminUser!.uid,
        action: 'ADMIN_LIST_USERS',
        meta: {
          hasSearch: Boolean(query.q),
          packageFilter: query.packageFilter,
          statusFilter: query.statusFilter,
          registeredRange: query.registeredRange,
          activeRange: query.activeRange,
          tradingFilter: query.tradingFilter,
          page: data.page,
          pageSize: data.pageSize,
          totalMatching: data.totalMatching,
        },
      });
      res.json(data);
    } catch (err) {
      res.status(500).json({
        success: false,
        code: 'ADMIN_USERS_ERROR',
        message: sanitizeErrorMessage(err, 'Unable to load users list.'),
      });
    }
  });

  router.get('/admin/users/export', requireAdmin, exportLimiter, (req: AdminAuthenticatedRequest, res: Response) => {
    try {
      const now = getNow();
      const query = parseAdminUsersQuery(req.query as Record<string, unknown>);
      const { matched } = filterAndSortCanonicalUsers(store, query, now);
      const exported = buildUsersCsvExport(matched, now, MAX_CSV_EXPORT_ROWS);

      logAdminAudit({
        actorUid: req.adminUser!.uid,
        action: 'ADMIN_EXPORT_USERS_CSV',
        meta: {
          hasSearch: Boolean(query.q),
          packageFilter: query.packageFilter,
          statusFilter: query.statusFilter,
          registeredRange: query.registeredRange,
          activeRange: query.activeRange,
          tradingFilter: query.tradingFilter,
          totalMatching: exported.totalMatching,
          exportedCount: exported.exportedCount,
          truncated: exported.truncated,
          limit: exported.limit,
        },
      });

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', `attachment; filename="${exported.filename}"`);
      res.setHeader('X-Export-Total-Matching', String(exported.totalMatching));
      res.setHeader('X-Export-Row-Count', String(exported.exportedCount));
      res.setHeader('X-Export-Truncated', String(exported.truncated));
      res.setHeader('X-Export-Limit', String(exported.limit));
      res.setHeader(
        'Access-Control-Expose-Headers',
        'X-Export-Total-Matching, X-Export-Row-Count, X-Export-Truncated, X-Export-Limit, Content-Disposition'
      );
      res.status(200).send(exported.csv);
    } catch (err) {
      res.status(500).json({
        success: false,
        code: 'ADMIN_EXPORT_ERROR',
        message: sanitizeErrorMessage(err, 'Unable to export users CSV.'),
      });
    }
  });

  router.get('/admin/users/:userId', requireAdmin, readLimiter, async (req: AdminAuthenticatedRequest, res: Response) => {
    try {
      const userId = decodeURIComponent(req.params.userId || '').trim();
      if (!isValidAdminUserIdParam(userId)) {
        res.status(400).json({
          success: false,
          code: 'INVALID_USER_ID',
          message: 'Invalid user identifier.',
        });
        return;
      }

      const detail = await getAdminUserDetail({
        userId,
        store,
        accountLookup,
        now: getNow(),
      });
      if (!detail) {
        res.status(404).json({
          success: false,
          code: 'USER_NOT_FOUND',
          message: 'User account not found.',
        });
        return;
      }

      logAdminAudit({
        actorUid: req.adminUser!.uid,
        action: 'ADMIN_VIEW_USER_DETAIL',
        targetUserId: userId,
      });
      res.json(detail);
    } catch (err) {
      res.status(500).json({
        success: false,
        code: 'ADMIN_USER_DETAIL_ERROR',
        message: sanitizeErrorMessage(err, 'Unable to load user details.'),
      });
    }
  });

  return router;
}
