import type { DurableStore, DurableTradingLedger } from '../storage/durableStore';

/**
 * Updates server-owned paper trading engagement fields on the canonical user account
 * when a paper trade execution is committed (immediate fill, queued fill, or RMS square-off).
 *
 * Must be called inside the caller's existing `store.withLock` block BEFORE pushing the
 * new execution to `ledger.executions`, so:
 *  - Duplicate order executions are never counted twice (idempotent by `orderId`).
 *  - Both ledger and user mutations commit together in a single Firestore diff batch
 *    (zero standalone database writes).
 */
export function recordCommittedPaperTradeExecution(params: {
  store: DurableStore;
  ledger: DurableTradingLedger;
  userId: string;
  orderId: string;
  executedAt: number;
}): boolean {
  const { store, ledger, userId, orderId, executedAt } = params;
  if (!userId || !orderId || !Number.isFinite(executedAt) || executedAt <= 0) {
    return false;
  }

  // Idempotency guard: if this order execution was already recorded in ledger executions, skip
  if (ledger.executions.some((ex) => ex.orderId === orderId)) {
    return false;
  }

  const user = store.getState().users[userId];
  if (!user) return false;

  if (typeof user.activityTrackingStartedAt !== 'number') {
    user.activityTrackingStartedAt = executedAt;
  }
  if (
    typeof user.firstPaperTradeAt !== 'number' ||
    !Number.isFinite(user.firstPaperTradeAt) ||
    executedAt < user.firstPaperTradeAt
  ) {
    user.firstPaperTradeAt = executedAt;
  }
  if (
    typeof user.lastPaperTradeAt !== 'number' ||
    !Number.isFinite(user.lastPaperTradeAt) ||
    executedAt > user.lastPaperTradeAt
  ) {
    user.lastPaperTradeAt = executedAt;
  }
  const prevCount =
    typeof user.paperTradeExecutionCount === 'number' &&
    Number.isFinite(user.paperTradeExecutionCount) &&
    user.paperTradeExecutionCount >= 0
      ? user.paperTradeExecutionCount
      : 0;
  user.paperTradeExecutionCount = prevCount + 1;
  return true;
}
