import { Router, type Response } from 'express';
import { verifyBearerToken } from '../auth/authService';
import { submitContactQuery, validateContactInput } from '../contact/contactService';
import {
  createRateLimiter,
  sanitizeErrorMessage,
  type AuthenticatedRequest,
} from '../middleware/security';
import { defaultStore, type DurableStore } from '../storage/durableStore';

export interface ContactRouterOptions {
  now?: () => number;
  rateLimitMax?: number;
}

export function createContactRouter(
  store: DurableStore = defaultStore,
  options?: ContactRouterOptions
): Router {
  const router = Router();
  const getNow = options?.now ?? (() => Date.now());
  const contactLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: options?.rateLimitMax ?? 5,
    keyPrefix: 'contact_submit',
  });

  router.post('/contact', contactLimiter, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const validation = validateContactInput(req.body as Record<string, unknown> | undefined);
      if (!validation.valid) {
        res.status(400).json({
          success: false,
          code: 'INVALID_CONTACT_INPUT',
          message: validation.message,
          fieldErrors: validation.fieldErrors,
        });
        return;
      }

      let userId: string | undefined;
      const authHeader = req.headers.authorization || '';
      const match = authHeader.match(/^Bearer\s+(.+)$/i);
      if (match) {
        const identity = await verifyBearerToken(match[1], store).catch(() => null);
        if (identity?.uid) userId = identity.uid;
      }

      const saved = await submitContactQuery({
        input: validation.data,
        userId,
        store,
        now: getNow(),
      });

      res.status(201).json({
        success: true,
        query: {
          id: saved.id,
          createdAt: saved.createdAt,
        },
        message: 'Your message has been sent. Please expect a reply within 24 to 48 hours.',
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        code: 'CONTACT_SUBMIT_ERROR',
        message: sanitizeErrorMessage(err, 'Unable to submit your message right now. Please try again.'),
      });
    }
  });

  return router;
}
