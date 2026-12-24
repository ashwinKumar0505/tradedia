import crypto from 'crypto';
import type { SubscriptionTier } from '../../lib/subscription';
import type { Order, Stock } from '../../types/market';
import { getIndianMarketStatus, type MarketCalendarConfig } from '../../utils/marketHours';
import { submitOrder } from '../../utils/orderEngine';
import { recordCommittedPaperTradeExecution } from '../activity/paperTradeTracker';
import {
  resolveAuthoritativeUserTier,
  validateTradingOrderEntitlement,
} from '../entitlements/entitlementService';
import { reconcileTrialExpiryIfNeeded } from '../payments/trialLifecycle';
import type { DurableStore, DurableTradingLedger } from '../storage/durableStore';
import { defaultStore } from '../storage/durableStore';
import { getOrCreateTradingLedger } from './ledgerCapital';

export interface ExitAllPositionItemResult {
  positionId: string;
  symbol: string;
  exchange: string;
  action: 'BUY' | 'SELL';
  quantity: number;
  status: 'EXECUTED' | 'SCHEDULED' | 'FAILED';
  message: string;
  orderId?: string;
  executionPrice?: number;
}

export interface ExitAllAuthoritativeResult {
  status: number;
  success: boolean;
  message: string;
  code?: string;
  requiredTier?: SubscriptionTier;
  totalCount: number;
  exitedCount: number;
  scheduledCount: number;
  failedCount: number;
  results: ExitAllPositionItemResult[];
  ledger?: DurableTradingLedger;
}

function buildExitSummaryMessage(
  totalCount: number,
  exitedCount: number,
  scheduledCount: number,
  failedCount: number
): string {
  if (totalCount === 0) return 'No open intraday positions to exit.';
  if (exitedCount > 0 && failedCount === 0 && scheduledCount === 0) {
    return `Exited ${exitedCount} intraday position${exitedCount === 1 ? '' : 's'} at market price.`;
  }
  if (scheduledCount > 0 && exitedCount === 0 && failedCount === 0) {
    return `Scheduled ${scheduledCount} intraday exit order${scheduledCount === 1 ? '' : 's'} (AMO) for the next NSE session.`;
  }
  const parts: string[] = [];
  if (exitedCount > 0) parts.push(`${exitedCount} exited`);
  if (scheduledCount > 0) parts.push(`${scheduledCount} scheduled`);
  if (failedCount > 0) parts.push(`${failedCount} failed`);
  return `Processed ${totalCount} intraday position${totalCount === 1 ? '' : 's'}: ${parts.join(', ')}.`;
}

export async function exitAllAuthoritativePositions(params: {
  userId: string;
  idempotencyKey?: string;
  quoteResolver: (symbols: string[], now: number) => Promise<Record<string, Stock | undefined>>;
  store?: DurableStore;
  calendar?: MarketCalendarConfig;
  now?: number;
  paperTradingEnabled?: boolean;
}): Promise<ExitAllAuthoritativeResult> {
  const store = params.store ?? defaultStore;
  const now = params.now ?? Date.now();

  if (params.paperTradingEnabled === false || process.env.ENABLE_LIVE_PAPER_TRADING === 'false') {
    return {
      status: 503,
      success: false,
      code: 'PAPER_TRADING_DISABLED',
      message: 'Current-market paper trading is disabled by server configuration.',
      totalCount: 0,
      exitedCount: 0,
      scheduledCount: 0,
      failedCount: 0,
      results: [],
    };
  }

  const marketStatus = getIndianMarketStatus(now, params.calendar);
  const user = store.getState().users[params.userId];
  reconcileTrialExpiryIfNeeded(user, store, now);
  const entitlement = validateTradingOrderEntitlement({
    user,
    product: 'INTRADAY',
    orderType: 'MARKET',
    isMarketOpen: marketStatus.isOpen,
    now,
  });
  if (!entitlement.allowed) {
    return {
      status: entitlement.status,
      success: false,
      code: entitlement.code,
      requiredTier: entitlement.requiredTier,
      message: entitlement.message,
      totalCount: 0,
      exitedCount: 0,
      scheduledCount: 0,
      failedCount: 0,
      results: [],
    };
  }

  const previewLedger = getOrCreateTradingLedger(params.userId, store, now);
  const previewSymbols = Array.from(new Set(previewLedger.positions.map((p) => p.symbol.toUpperCase())));
  if (previewSymbols.length === 0) {
    resolveAuthoritativeUserTier(user, now);
    return {
      status: 200,
      success: true,
      message: 'No open intraday positions to exit.',
      totalCount: 0,
      exitedCount: 0,
      scheduledCount: 0,
      failedCount: 0,
      results: [],
      ledger: previewLedger,
    };
  }

  const quotes = await params.quoteResolver(previewSymbols, now);

  return store.withLock(`user:${params.userId}`, () => {
    const ledger = getOrCreateTradingLedger(params.userId, store, now);
    const snapshotPositions = [...ledger.positions];
    if (snapshotPositions.length === 0) {
      return {
        status: 200,
        success: true,
        message: 'No open intraday positions to exit.',
        totalCount: 0,
        exitedCount: 0,
        scheduledCount: 0,
        failedCount: 0,
        results: [],
        ledger,
      };
    }

    const results: ExitAllPositionItemResult[] = [];
    let exitedCount = 0;
    let scheduledCount = 0;
    let failedCount = 0;
    let mutated = false;

    for (const pos of snapshotPositions) {
      const exitAction = pos.action === 'BUY' ? 'SELL' : 'BUY';
      const symbol = pos.symbol.trim().toUpperCase();
      const itemKey = params.idempotencyKey ? `${params.idempotencyKey}:${pos.id}` : undefined;

      if (itemKey && ledger.executedOrderKeys.includes(itemKey)) {
        const existingOrder = ledger.orders.find((o) => o.idempotencyKey === itemKey);
        const status = existingOrder?.status === 'SCHEDULED' ? 'SCHEDULED' : 'EXECUTED';
        if (status === 'SCHEDULED') scheduledCount += 1;
        else exitedCount += 1;
        results.push({
          positionId: pos.id,
          symbol,
          exchange: pos.exchange,
          action: exitAction,
          quantity: pos.quantity,
          status,
          message: 'Order already processed (idempotent).',
          orderId: existingOrder?.id,
          executionPrice: existingOrder?.executionPrice,
        });
        continue;
      }

      const quote = quotes[symbol];
      if (!quote || !Number.isFinite(quote.price) || quote.price <= 0) {
        failedCount += 1;
        results.push({
          positionId: pos.id,
          symbol,
          exchange: pos.exchange,
          action: exitAction,
          quantity: pos.quantity,
          status: 'FAILED',
          message: `Market quote for ${symbol} is currently unavailable.`,
        });
        continue;
      }

      const result = submitOrder(
        {
          balance: ledger.balance,
          holdings: ledger.holdings,
          positions: ledger.positions,
          orders: ledger.orders,
          executedOrderKeys: ledger.executedOrderKeys,
        },
        {
          symbol,
          stockName: quote.name || pos.stockName || symbol,
          action: exitAction,
          product: 'INTRADAY',
          orderType: 'MARKET',
          exchange: pos.exchange,
          quantity: pos.quantity,
        },
        {
          stock: quote,
          now,
          marketStatus,
          calendar: params.calendar,
          idempotencyKey: itemKey,
        }
      );

      ledger.balance = result.state.balance;
      ledger.holdings = result.state.holdings;
      ledger.positions = result.state.positions;
      ledger.orders = result.state.orders;
      ledger.executedOrderKeys = result.state.executedOrderKeys || [];
      mutated = true;

      const placedOrder: Order | undefined = result.order;
      if (result.success && placedOrder?.status === 'EXECUTED') {
        exitedCount += 1;
        recordCommittedPaperTradeExecution({
          store,
          ledger,
          userId: params.userId,
          orderId: placedOrder.id,
          executedAt: now,
        });
        ledger.executions.unshift({
          executionId: `EXE-${crypto.randomBytes(5).toString('hex').toUpperCase()}`,
          orderId: placedOrder.id,
          userId: params.userId,
          symbol: placedOrder.symbol,
          action: placedOrder.action,
          product: placedOrder.product,
          quantity: placedOrder.filledQuantity ?? placedOrder.quantity,
          fillPrice: placedOrder.executionPrice ?? placedOrder.price,
          charges: placedOrder.charges ?? 0,
          realizedPnl: placedOrder.realizedPnl,
          timestamp: now,
        });
        results.push({
          positionId: pos.id,
          symbol,
          exchange: pos.exchange,
          action: exitAction,
          quantity: pos.quantity,
          status: 'EXECUTED',
          message: result.message,
          orderId: placedOrder.id,
          executionPrice: placedOrder.executionPrice,
        });
      } else if (result.success && placedOrder?.status === 'SCHEDULED') {
        scheduledCount += 1;
        results.push({
          positionId: pos.id,
          symbol,
          exchange: pos.exchange,
          action: exitAction,
          quantity: pos.quantity,
          status: 'SCHEDULED',
          message: result.message,
          orderId: placedOrder.id,
        });
      } else {
        failedCount += 1;
        results.push({
          positionId: pos.id,
          symbol,
          exchange: pos.exchange,
          action: exitAction,
          quantity: pos.quantity,
          status: 'FAILED',
          message: result.message,
          orderId: placedOrder?.id,
        });
      }
    }

    if (mutated) {
      ledger.version += 1;
      ledger.updatedAt = now;
      store.appendAudit({
        userId: params.userId,
        category: 'TRADING_LEDGER',
        action: 'INTRADAY_EXIT_ALL',
        details: {
          totalCount: snapshotPositions.length,
          exitedCount,
          scheduledCount,
          failedCount,
          balanceAfter: ledger.balance,
        },
        timestamp: now,
      });
    }

    const totalCount = snapshotPositions.length;
    const anySucceeded = exitedCount > 0 || scheduledCount > 0;
    return {
      status: anySucceeded ? 200 : 503,
      success: anySucceeded,
      code: !anySucceeded && failedCount > 0 ? 'EXIT_ALL_QUOTES_UNAVAILABLE' : undefined,
      message: buildExitSummaryMessage(totalCount, exitedCount, scheduledCount, failedCount),
      totalCount,
      exitedCount,
      scheduledCount,
      failedCount,
      results,
      ledger,
    };
  });
}
