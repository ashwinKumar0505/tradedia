import { Router, type NextFunction, type Response } from 'express';
import { logAdminAudit } from '../admin/adminAudit';
import type { AdminAuthenticatedRequest } from '../admin/adminAuth';
import {
  isValidContactQueryId,
  isValidContactQueryStatus,
  parseAdminContactQueriesQuery,
  queryAdminContactQueriesPage,
  updateAdminContactQueryStatus,
} from '../admin/adminContactQueriesService';
import { sanitizeErrorMessage } from '../middleware/security';
import type { DurableStore } from '../storage/durableStore';

type MiddlewareFn = (req: AdminAuthenticatedRequest, res: Response, next: NextFunction) => void;

export function createAdminContactRouter(params: {
  store: DurableStore;
  requireAdmin: MiddlewareFn;
  readLimiter: MiddlewareFn;
  getNow: () => number;
}): Router {
  const router = Router();
  const { store, requireAdmin, readLimiter, getNow } = params;

  router.get(
    '/admin/contact-queries',
    requireAdmin,
    readLimiter,
    async (req: AdminAuthenticatedRequest, res: Response) => {
      try {
        await store.refreshContactQueriesFromRemote();
        const query = parseAdminContactQueriesQuery(req.query as Record<string, unknown>);
        const data = queryAdminContactQueriesPage(store, query, getNow());
        logAdminAudit({
          actorUid: req.adminUser!.uid,
          action: 'ADMIN_LIST_CONTACT_QUERIES',
          meta: {
            hasSearch: Boolean(query.q),
            statusFilter: query.statusFilter,
            page: data.page,
            pageSize: data.pageSize,
            totalMatching: data.totalMatching,
          },
        });
        res.json(data);
      } catch (err) {
        res.status(500).json({
          success: false,
          code: 'ADMIN_CONTACT_QUERIES_ERROR',
          message: sanitizeErrorMessage(err, 'Unable to load contact queries.'),
        });
      }
    }
  );

  router.put(
    '/admin/contact-queries/:queryId/status',
    requireAdmin,
    readLimiter,
    async (req: AdminAuthenticatedRequest, res: Response) => {
      try {
        const queryId = decodeURIComponent(req.params.queryId || '').trim();
        if (!isValidContactQueryId(queryId)) {
          res.status(400).json({
            success: false,
            code: 'INVALID_QUERY_ID',
            message: 'Invalid contact query identifier.',
          });
          return;
        }

        const rawStatus = (req.body as { status?: unknown } | undefined)?.status;
        if (!isValidContactQueryStatus(rawStatus)) {
          res.status(400).json({
            success: false,
            code: 'INVALID_QUERY_STATUS',
            message: 'Status must be one of: new, replied, resolved.',
          });
          return;
        }

        await store.refreshContactQueriesFromRemote();
        const updated = await updateAdminContactQueryStatus({
          store,
          queryId,
          status: rawStatus,
          now: getNow(),
        });

        if (!updated) {
          res.status(404).json({
            success: false,
            code: 'CONTACT_QUERY_NOT_FOUND',
            message: 'Contact query not found.',
          });
          return;
        }

        logAdminAudit({
          actorUid: req.adminUser!.uid,
          action: 'ADMIN_UPDATE_CONTACT_QUERY_STATUS',
          meta: { queryId, status: rawStatus },
        });
        res.json({ success: true, item: updated });
      } catch (err) {
        res.status(500).json({
          success: false,
          code: 'ADMIN_CONTACT_QUERY_UPDATE_ERROR',
          message: sanitizeErrorMessage(err, 'Unable to update contact query status.'),
        });
      }
    }
  );

  return router;
}
