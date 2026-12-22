import crypto from 'crypto';
import {
  createEmptyStore,
  type ContactQueryStatus,
  type DurableAuditEntry, type DurableBillingItem, type DurableContactQuery,
  type DurableOtpRecord,
  type DurablePaymentIntent, type DurableQuizProgress, type DurableTradingLedger,
  type DurableUserAccount, type StoreSchema,
} from './durableTypes';
import type { FirestoreRestClient, FirestoreWriteOp } from './firestoreRestClient';
import {
  mergeNewerRemoteSubscriptionState,
  reconcileClobberedUsersFromVerifiedIntents,
} from './firestoreUserMerge';
import { decodeFirestoreFields, encodeFirestoreDocId, extractDocIdFromName } from './firestoreValueCodec';

const COLS = {
  users: 'users', tradingLedgers: 'trading_ledgers', billingHistory: 'billing_history',
  quizProgress: 'quiz_progress', paymentIntents: 'payment_intents',
  processedPayments: 'processed_payments', processedWebhooks: 'processed_webhooks',
  otpRecords: 'otp_records', contactQueries: 'contact_queries', serverState: 'server_state',
} as const;

const MAX_AUDIT = 500;
const MAX_LEDGER_HISTORY = 500;

interface DocEntry {
  collection: string;
  docId: string;
  data: Record<string, unknown>;
}

function sanitizeLedger(ledger: DurableTradingLedger): Record<string, unknown> {
  const open = ledger.orders.filter((o) => o.status === 'PENDING' || o.status === 'SCHEDULED');
  const closed = ledger.orders
    .filter((o) => o.status !== 'PENDING' && o.status !== 'SCHEDULED')
    .slice(-MAX_LEDGER_HISTORY);
  return {
    ...ledger,
    orders: [...closed, ...open],
    executions: ledger.executions.slice(-MAX_LEDGER_HISTORY),
    executedOrderKeys: ledger.executedOrderKeys.slice(-MAX_LEDGER_HISTORY),
    walletTransactions: ledger.walletTransactions.slice(-MAX_LEDGER_HISTORY),
  };
}

function buildDesiredDocs(state: StoreSchema, now = Date.now()): Map<string, DocEntry> {
  const docs = new Map<string, DocEntry>();
  const add = (collection: string, rawKey: string, data: Record<string, unknown>) => {
    const docId = encodeFirestoreDocId(rawKey);
    docs.set(`${collection}/${docId}`, { collection, docId, data });
  };

  for (const [uid, u] of Object.entries(state.users)) add(COLS.users, uid, { ...u, userId: uid });
  for (const [uid, l] of Object.entries(state.tradingLedgers)) add(COLS.tradingLedgers, uid, sanitizeLedger(l));
  for (const [uid, items] of Object.entries(state.billingHistory)) add(COLS.billingHistory, uid, { userId: uid, items });
  for (const [uid, p] of Object.entries(state.quizProgress)) add(COLS.quizProgress, uid, { ...p, userId: uid });
  for (const [id, q] of Object.entries(state.contactQueries || {})) add(COLS.contactQueries, id, { ...q, id });
  for (const [id, intent] of Object.entries(state.paymentIntents)) add(COLS.paymentIntents, id, { ...intent, _key: id });
  for (const [id, rec] of Object.entries(state.processedPayments)) add(COLS.processedPayments, id, { ...rec, _key: id });
  for (const [id, rec] of Object.entries(state.processedWebhooks)) add(COLS.processedWebhooks, id, { ...rec, _key: id });
  for (const [email, otp] of Object.entries(state.otpRecords)) {
    if (otp.expiresAt > now) add(COLS.otpRecords, email, { ...otp, _key: email });
  }

  const activeRevoked: Record<string, number> = {};
  for (const [jti, exp] of Object.entries(state.revokedTokens)) {
    if (exp > now) activeRevoked[jti] = exp;
  }
  if (Object.keys(activeRevoked).length > 0) add(COLS.serverState, 'revoked_tokens', { tokens: activeRevoked });
  if (Object.keys(state.trialUsedEmails || {}).length > 0) {
    add(COLS.serverState, 'trial_used_emails', { emails: state.trialUsedEmails });
  }
  if (state.auditLog.length > 0) add(COLS.serverState, 'audit_log', { entries: state.auditLog.slice(-MAX_AUDIT) });
  return docs;
}

function hydrateUser(uid: string, d: Record<string, unknown>): DurableUserAccount {
  return {
    ...(d as unknown as DurableUserAccount),
    uid,
    email: String(d.email || '').trim().toLowerCase(),
    name: String(d.name || String(d.email || '').split('@')[0] || 'Trader'),
    authProvider: d.authProvider === 'google' ? 'google' : 'email',
    subscriptionTier: (d.subscriptionTier as DurableUserAccount['subscriptionTier']) || 'free',
    subscriptionBillingCycle: (d.subscriptionBillingCycle as DurableUserAccount['subscriptionBillingCycle']) || 'free',
    subscriptionStatus: (d.subscriptionStatus as DurableUserAccount['subscriptionStatus']) || 'active',
    subscriptionAutoPay: Boolean(d.subscriptionAutoPay),
    trialStartedAt: typeof d.trialStartedAt === 'number' ? d.trialStartedAt : undefined,
    trialEndsAt: typeof d.trialEndsAt === 'number' ? d.trialEndsAt : undefined,
    trialUsedAt: typeof d.trialUsedAt === 'number' ? d.trialUsedAt : undefined,
    trialConvertedAt: typeof d.trialConvertedAt === 'number' ? d.trialConvertedAt : undefined,
    trialPortfolioResetPending:
      typeof d.trialPortfolioResetPending === 'boolean' ? d.trialPortfolioResetPending : undefined,
    trialUpfrontAmountINR:
      typeof d.trialUpfrontAmountINR === 'number' ? d.trialUpfrontAmountINR : undefined,
    paidTopUpCredit: typeof d.paidTopUpCredit === 'number' ? d.paidTopUpCredit : 0,
    signupConversionId: typeof d.signupConversionId === 'string' ? d.signupConversionId : undefined,
    signupConversionClaimedAt:
      typeof d.signupConversionClaimedAt === 'number' ? d.signupConversionClaimedAt : undefined,
    lastActiveAt: typeof d.lastActiveAt === 'number' ? d.lastActiveAt : undefined,
    firstPaperTradeAt: typeof d.firstPaperTradeAt === 'number' ? d.firstPaperTradeAt : undefined,
    lastPaperTradeAt: typeof d.lastPaperTradeAt === 'number' ? d.lastPaperTradeAt : undefined,
    paperTradeExecutionCount:
      typeof d.paperTradeExecutionCount === 'number' ? d.paperTradeExecutionCount : undefined,
    activityTrackingStartedAt:
      typeof d.activityTrackingStartedAt === 'number' ? d.activityTrackingStartedAt : undefined,
  };
}

function hydrateLedger(uid: string, d: Record<string, unknown>): DurableTradingLedger {
  const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
  return {
    ...(d as unknown as DurableTradingLedger),
    userId: uid,
    holdings: arr(d.holdings),
    positions: arr(d.positions),
    orders: arr(d.orders),
    executions: arr(d.executions),
    executedOrderKeys: arr(d.executedOrderKeys),
    walletTransactions: arr(d.walletTransactions),
    watchlists: arr(d.watchlists),
    squareOffPendingSymbols: arr(d.squareOffPendingSymbols),
  };
}

function hydrateContactQuery(id: string, d: Record<string, unknown>): DurableContactQuery | null {
  const fullName = String(d.fullName || '').trim();
  const email = String(d.email || '').trim().toLowerCase();
  const subject = String(d.subject || '').trim();
  const message = String(d.message || '').trim();
  if (!id || !email || !message) return null;
  const rawStatus = String(d.status || 'new');
  const status: ContactQueryStatus =
    rawStatus === 'replied' || rawStatus === 'resolved' ? rawStatus : 'new';
  const createdAt = Number(d.createdAt || 0) || Date.now();
  const updatedAt = Number(d.updatedAt || createdAt) || createdAt;
  return {
    id,
    fullName: fullName || email,
    email,
    subject: subject || '(No subject)',
    message,
    status,
    ...(typeof d.userId === 'string' && d.userId.trim() ? { userId: d.userId.trim() } : {}),
    createdAt,
    updatedAt,
  };
}

function hashSnapshot(data: Record<string, unknown>): string {
  return crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
}

export class FirestoreStoreAdapter {
  private client: FirestoreRestClient;
  private syncedSnapshots = new Map<string, string>();

  constructor(client: FirestoreRestClient) {
    this.client = client;
  }

  getClient(): FirestoreRestClient {
    return this.client;
  }

  async loadAll(now = Date.now()): Promise<StoreSchema> {
    const state = createEmptyStore();
    const [uDocs, lDocs, bDocs, qDocs, iDocs, pDocs, wDocs, oDocs, cDocs, mDocs] = await Promise.all([
      this.client.listCollection(COLS.users),
      this.client.listCollection(COLS.tradingLedgers),
      this.client.listCollection(COLS.billingHistory),
      this.client.listCollection(COLS.quizProgress),
      this.client.listCollection(COLS.paymentIntents),
      this.client.listCollection(COLS.processedPayments),
      this.client.listCollection(COLS.processedWebhooks),
      this.client.listCollection(COLS.otpRecords),
      this.client.listCollection(COLS.contactQueries),
      this.client.listCollection(COLS.serverState),
    ]);

    const tierRank: Record<string, number> = { free: 0, beginner: 1, advanced: 2 };
    const effectiveTierRank = (u: DurableUserAccount) => {
      const isExpired =
        u.subscriptionTier !== 'free' && Boolean(u.subscriptionExpiresAt && u.subscriptionExpiresAt <= now);
      const isHalted = u.subscriptionStatus === 'halted' || u.subscriptionStatus === 'expired';
      return isExpired || isHalted ? 0 : (tierRank[u.subscriptionTier] ?? 0);
    };

    for (const doc of uDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const uid = String(d.uid || d.userId || extractDocIdFromName(doc.name));
      if (!uid || !d.email) continue;
      const user = hydrateUser(uid, d);
      state.users[uid] = user;
      const prevUid = state.emailIndex[user.email];
      const prevUser = prevUid ? state.users[prevUid] : undefined;
      if (!prevUser) {
        state.emailIndex[user.email] = uid;
      } else {
        const nextRank = effectiveTierRank(user);
        const prevRank = effectiveTierRank(prevUser);
        const nextUpdated = user.subscriptionUpdatedAt || user.updatedAt || 0;
        const prevUpdated = prevUser.subscriptionUpdatedAt || prevUser.updatedAt || 0;
        if (nextRank > prevRank || (nextRank === prevRank && nextUpdated >= prevUpdated)) {
          state.emailIndex[user.email] = uid;
        }
      }
    }
    for (const doc of lDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const uid = String(d.userId || extractDocIdFromName(doc.name));
      if (uid && typeof d.balance === 'number') state.tradingLedgers[uid] = hydrateLedger(uid, d);
    }
    for (const doc of bDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const uid = String(d.userId || extractDocIdFromName(doc.name));
      if (uid && Array.isArray(d.items)) state.billingHistory[uid] = d.items as DurableBillingItem[];
    }
    for (const doc of qDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const uid = String(d.userId || extractDocIdFromName(doc.name));
      if (uid) state.quizProgress[uid] = { ...d, userId: uid } as unknown as DurableQuizProgress;
    }
    for (const doc of iDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const key = String(d._key || d.intentId || extractDocIdFromName(doc.name));
      if (key) state.paymentIntents[key] = d as unknown as DurablePaymentIntent;
    }
    for (const doc of pDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const key = String(d._key || extractDocIdFromName(doc.name));
      if (key) state.processedPayments[key] = { intentId: String(d.intentId || ''), userId: String(d.userId || ''), verifiedAt: Number(d.verifiedAt || 0) };
    }
    for (const doc of wDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const key = String(d._key || extractDocIdFromName(doc.name));
      if (key) state.processedWebhooks[key] = { event: String(d.event || ''), processedAt: Number(d.processedAt || 0) };
    }
    for (const doc of oDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const key = String(d._key || d.email || extractDocIdFromName(doc.name));
      if (key && Number(d.expiresAt || 0) > now) state.otpRecords[key] = d as unknown as DurableOtpRecord;
    }
    for (const doc of cDocs) {
      const d = decodeFirestoreFields(doc.fields);
      const id = String(d.id || extractDocIdFromName(doc.name));
      const query = hydrateContactQuery(id, d);
      if (query) state.contactQueries[id] = query;
    }
    for (const doc of mDocs) {
      const id = extractDocIdFromName(doc.name);
      const d = decodeFirestoreFields(doc.fields);
      if (id === 'revoked_tokens' && d.tokens && typeof d.tokens === 'object') {
        for (const [jti, exp] of Object.entries(d.tokens as Record<string, unknown>)) {
          const expNum = Number(exp);
          if (Number.isFinite(expNum) && expNum > now) state.revokedTokens[jti] = expNum;
        }
      } else if (id === 'trial_used_emails' && d.emails && typeof d.emails === 'object') {
        for (const [emailKey, ts] of Object.entries(d.emails as Record<string, unknown>)) {
          const tsNum = Number(ts);
          if (emailKey && Number.isFinite(tsNum) && tsNum > 0) state.trialUsedEmails[emailKey] = tsNum;
        }
      } else if (id === 'audit_log' && Array.isArray(d.entries)) {
        state.auditLog = d.entries as DurableAuditEntry[];
      }
    }

    const healedUids = reconcileClobberedUsersFromVerifiedIntents(state, now);

    this.syncedSnapshots.clear();
    for (const [key, entry] of buildDesiredDocs(state, now)) {
      this.syncedSnapshots.set(key, hashSnapshot(entry.data));
    }
    if (healedUids.length > 0) {
      await this.client
        .commitWrites(
          healedUids.map((uid) => ({
            type: 'set' as const,
            collection: COLS.users,
            docId: encodeFirestoreDocId(uid),
            data: { ...state.users[uid], userId: uid },
          }))
        )
        .catch(() => {});
    }
    return state;
  }

  async syncDiff(state: StoreSchema, now = Date.now()): Promise<number> {
    const desired = buildDesiredDocs(state, now);
    const ops: FirestoreWriteOp[] = [];
    const nextSnapshots = new Map<string, string>();

    for (const [key, entry] of desired) {
      const digest = hashSnapshot(entry.data);
      nextSnapshots.set(key, digest);
      if (this.syncedSnapshots.get(key) !== digest) {
        ops.push({ type: 'set', collection: entry.collection, docId: entry.docId, data: entry.data });
      }
    }
    for (const prevKey of this.syncedSnapshots.keys()) {
      if (!desired.has(prevKey)) {
        const slash = prevKey.indexOf('/');
        if (slash > 0) ops.push({ type: 'delete', collection: prevKey.slice(0, slash), docId: prevKey.slice(slash + 1) });
      }
    }

    if (ops.length === 0) return 0;

    // Guard against stale server instances overwriting newer remote subscription/trial state
    for (const op of ops) {
      if (op.type !== 'set' || op.collection !== COLS.users) continue;
      const uid = String(op.data.uid || op.data.userId || op.docId);
      const localUser = state.users[uid];
      if (!localUser) continue;
      try {
        const remoteDoc = await this.client.getDocument(COLS.users, op.docId);
        if (!remoteDoc?.fields) continue;
        const remoteUser = hydrateUser(uid, decodeFirestoreFields(remoteDoc.fields));
        if (mergeNewerRemoteSubscriptionState(localUser, remoteUser)) {
          op.data = { ...localUser, userId: uid };
          nextSnapshots.set(`${COLS.users}/${op.docId}`, hashSnapshot(op.data));
        }
      } catch {
        // Proceed with local write if transient remote read fails
      }
    }

    await this.client.commitWrites(ops);
    this.syncedSnapshots = nextSnapshots;
    return ops.length;
  }

  async refreshUserIfNewer(uid: string, state: StoreSchema): Promise<boolean> {
    const localUser = state.users[uid];
    if (!localUser) return false;
    const docId = encodeFirestoreDocId(uid);
    try {
      const remoteDoc = await this.client.getDocument(COLS.users, docId);
      if (!remoteDoc?.fields) return false;
      const remoteUser = hydrateUser(uid, decodeFirestoreFields(remoteDoc.fields));
      if (mergeNewerRemoteSubscriptionState(localUser, remoteUser)) {
        this.syncedSnapshots.set(`${COLS.users}/${docId}`, hashSnapshot({ ...localUser, userId: uid }));
        return true;
      }
    } catch {
      // Fall back to in-memory state on transient Firestore read error
    }
    return false;
  }

  async refreshContactQueries(state: StoreSchema): Promise<boolean> {
    try {
      const cDocs = await this.client.listCollection(COLS.contactQueries);
      let updated = false;
      for (const doc of cDocs) {
        const d = decodeFirestoreFields(doc.fields);
        const id = String(d.id || extractDocIdFromName(doc.name));
        const remote = hydrateContactQuery(id, d);
        if (!remote) continue;
        const local = state.contactQueries[id];
        if (!local || remote.updatedAt >= local.updatedAt) {
          state.contactQueries[id] = remote;
          const docId = encodeFirestoreDocId(id);
          this.syncedSnapshots.set(`${COLS.contactQueries}/${docId}`, hashSnapshot({ ...remote, id }));
          updated = true;
        }
      }
      return updated;
    } catch {
      return false;
    }
  }
}
