import crypto from 'crypto';
import type { DurableStore } from '../storage/durableStore';
import { defaultStore } from '../storage/durableStore';
import { verifyHmacSignature } from './razorpayConfig';
import { applyWebhookEventToUser } from './razorpayWebhookHandlers';

export async function processRazorpayWebhook(params: {
  rawBody: Buffer | undefined;
  signature: string | undefined;
  eventIdHeader?: string;
  payload: Record<string, unknown>;
  store?: DurableStore;
  env?: Record<string, string | undefined>;
  now?: number;
}): Promise<{ status: number; received: boolean; duplicate?: boolean; event?: string; message?: string }> {
  const now = params.now ?? Date.now();
  const store = params.store ?? defaultStore;
  const env = params.env ?? process.env;
  const webhookSecret = (env.RAZORPAY_WEBHOOK_SECRET || '').trim();

  if (!webhookSecret) {
    return { status: 503, received: false, message: 'Webhook secret is not configured; unverifiable webhooks are rejected.' };
  }
  if (!params.rawBody || !params.signature) {
    return { status: 400, received: false, message: 'Missing webhook signature or raw request body.' };
  }
  if (!verifyHmacSignature(params.rawBody, webhookSecret, params.signature)) {
    return { status: 400, received: false, message: 'Invalid Razorpay webhook signature.' };
  }

  const event = typeof params.payload?.event === 'string' ? params.payload.event : '';
  if (!event) {
    return { status: 400, received: false, message: 'Missing webhook event type.' };
  }

  const payloadObj = (params.payload.payload || {}) as Record<string, { entity?: Record<string, unknown> }>;
  const subEntity = payloadObj.subscription?.entity;
  const payEntity = payloadObj.payment?.entity;
  const refundEntity = payloadObj.refund?.entity;

  const entityId = String(subEntity?.id || refundEntity?.id || payEntity?.id || 'unknown');
  const eventCreatedAt = typeof params.payload.created_at === 'number' ? params.payload.created_at * 1000 : now;
  const dedupKey =
    (params.eventIdHeader || '').trim() ||
    `wh_${event}_${entityId}_${params.payload.created_at || crypto.createHash('sha256').update(params.rawBody).digest('hex').slice(0, 16)}`;

  const state = store.getState();
  if (state.processedWebhooks[dedupKey]) {
    return { status: 200, received: true, duplicate: true, event };
  }

  const notes = ((subEntity?.notes || payEntity?.notes || {}) as Record<string, unknown>) || {};
  const subId = String(subEntity?.id || payEntity?.subscription_id || '');
  const orderId = String(payEntity?.order_id || '');
  const paymentId = String(payEntity?.id || refundEntity?.payment_id || '');

  const intent =
    (subId && state.paymentIntents[subId]) ||
    (orderId && state.paymentIntents[orderId]) ||
    (paymentId ? Object.values(state.paymentIntents).find((i) => i.razorpayPaymentId === paymentId) : undefined);

  const userId =
    intent?.userId ||
    (typeof notes.userId === 'string' && state.users[notes.userId] ? notes.userId : '') ||
    Object.values(state.users).find(
      (u) => (subId && u.razorpaySubscriptionId === subId) || (paymentId && u.razorpayPaymentId === paymentId)
    )?.uid ||
    '';

  state.processedWebhooks[dedupKey] = { event, processedAt: now };

  if (!userId || !state.users[userId]) {
    store.appendAudit({
      userId: userId || 'unmatched',
      category: 'WEBHOOK',
      action: `WEBHOOK_UNMATCHED_${event.toUpperCase()}`,
      details: { event, entityId, subId, orderId, paymentId },
      timestamp: now,
    });
    store.persist();
    return { status: 200, received: true, event };
  }

  return store.withLock(`user:${userId}`, () => {
    const user = state.users[userId];
    const isOlderSubscriptionEvent =
      user.lastSubscriptionEventTs !== undefined &&
      eventCreatedAt < user.lastSubscriptionEventTs &&
      event.startsWith('subscription.');

    if (!isOlderSubscriptionEvent && event.startsWith('subscription.')) {
      user.lastSubscriptionEventTs = eventCreatedAt;
    }

    const outcome = applyWebhookEventToUser({
      event,
      user,
      userId,
      subId,
      orderId,
      paymentId,
      intent,
      subEntity,
      payEntity,
      notes,
      isOlderSubscriptionEvent,
      store,
      now,
    });

    user.updatedAt = now;
    store.appendAudit({
      userId,
      category: 'WEBHOOK',
      action: `WEBHOOK_${event.toUpperCase()}`,
      details: {
        dedupKey,
        entityId,
        subId,
        paymentId,
        ignoredOutOfOrder: isOlderSubscriptionEvent,
        ...(outcome.skippedUnpaidActivation ? { skippedUnpaidActivation: true } : {}),
      },
      timestamp: now,
    });

    return { status: 200, received: true, event };
  });
}
