import { buildAuthenticatedHeaders, getActiveBearerToken, setStoredSessionToken } from '../../../lib/authSession';
import type { BillingCycle, SubscriptionStatus, SubscriptionTier } from '../../../lib/subscription';
import type {
  Holding, IntradayPosition, Order, PlaceOrderInput, WalletTransaction, Watchlist,
} from '../../../types/market';
import type { OrderBookState } from '../../../utils/orderEngine';

export interface ServerTradingLedgerState {
  balance: number;
  initialBalance?: number;
  paidTopUpCredit?: number;
  holdings: Holding[];
  positions: IntradayPosition[];
  orders: Order[];
  executedOrderKeys?: string[];
  walletTransactions?: WalletTransaction[];
  watchlists?: Watchlist[];
  updatedAt?: number;
}

export interface ServerUserAccount {
  uid: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  authProvider?: 'google' | 'email';
  subscriptionTier?: SubscriptionTier;
  subscriptionBillingCycle?: BillingCycle;
  subscriptionStatus?: SubscriptionStatus;
  subscriptionUpdatedAt?: number;
  subscriptionExpiresAt?: number | null;
  subscriptionAutoPay?: boolean;
  subscriptionUpiMandateId?: string;
  razorpayPaymentId?: string;
  razorpayOrderId?: string;
  razorpaySubscriptionId?: string;
  trialStartedAt?: number;
  trialEndsAt?: number;
  trialUsedAt?: number;
  trialConvertedAt?: number;
  trialPortfolioResetPending?: boolean;
  trialUpfrontAmountINR?: number;
  paidTopUpCredit?: number;
  usageQuota?: unknown;
  createdAt?: number;
  updatedAt?: number;
}

export interface AuthoritativeAccountProfileResponse {
  user: ServerUserAccount;
  ledger: ServerTradingLedgerState;
}

export interface WalletMutationResult {
  ok: boolean;
  status: number;
  noAuth?: boolean;
  code?: string;
  requiredTier?: SubscriptionTier;
  message?: string;
  state?: ServerTradingLedgerState;
}

async function fetchWithAuthRetry(
  url: string,
  init: Omit<RequestInit, 'headers'>,
  explicitToken?: string
): Promise<Response | null> {
  const headers = await buildAuthenticatedHeaders({}, explicitToken);
  if (!headers.Authorization) return null;

  let res = await fetch(url, { ...init, headers });
  if (res.status === 401 && !explicitToken) {
    setStoredSessionToken(null);
    const freshToken = await getActiveBearerToken();
    if (freshToken) {
      res = await fetch(url, {
        ...init,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${freshToken}` },
      });
    }
  }
  return res;
}

export async function fetchAuthoritativeAccountProfile(
  explicitToken?: string
): Promise<AuthoritativeAccountProfileResponse | null> {
  try {
    const res = await fetchWithAuthRetry(
      '/api/account/profile',
      { method: 'GET', cache: 'no-store' },
      explicitToken
    );
    if (!res || !res.ok) return null;
    const data = (await res.json()) as {
      success?: boolean;
      user?: ServerUserAccount;
      ledger?: ServerTradingLedgerState;
    };
    return data?.success && data.user && data.ledger ? { user: data.user, ledger: data.ledger } : null;
  } catch {
    return null;
  }
}

async function postWalletMutation(
  endpoint: string,
  body: Record<string, unknown>,
  fallbackError: string
): Promise<WalletMutationResult> {
  try {
    const res = await fetchWithAuthRetry(endpoint, { method: 'POST', body: JSON.stringify(body) });
    if (!res) {
      return {
        ok: false, status: 401, noAuth: true,
        message: 'Session token missing. Please sign in again to save wallet changes.',
      };
    }
    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      code?: string;
      requiredTier?: SubscriptionTier;
      message?: string;
      state?: ServerTradingLedgerState;
    };
    return {
      ok: Boolean(res.ok && data.success && data.state),
      status: res.status,
      code: data.code,
      requiredTier: data.requiredTier,
      message: data.message || (!res.ok ? fallbackError : undefined),
      state: data.state,
    };
  } catch {
    return { ok: false, status: 0, message: fallbackError };
  }
}

export function postAuthoritativeWalletTopUp(params: {
  amount: number;
  description?: string;
}): Promise<WalletMutationResult> {
  return postWalletMutation(
    '/api/paper-trading/wallet/topup',
    { amount: params.amount, description: params.description },
    'Unable to reach server to top up your paper wallet. Please try again.'
  );
}

export function postAuthoritativeWalletReset(params: {
  startingCash?: number;
}): Promise<WalletMutationResult> {
  return postWalletMutation(
    '/api/paper-trading/wallet/reset',
    { startingCash: params.startingCash },
    'Unable to reach server to reset your paper portfolio. Please try again.'
  );
}

export async function postResolveTrialExpiryToFree(): Promise<{
  ok: boolean;
  status: number;
  message?: string;
  user?: ServerUserAccount;
  state?: ServerTradingLedgerState;
}> {
  try {
    const res = await fetchWithAuthRetry(
      '/api/paper-trading/wallet/resolve-trial-expiry',
      { method: 'POST', body: JSON.stringify({}) }
    );
    if (!res) {
      return { ok: false, status: 401, message: 'Session expired. Please sign in again.' };
    }
    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
      user?: ServerUserAccount;
      state?: ServerTradingLedgerState;
    };
    return {
      ok: Boolean(res.ok && data.success),
      status: res.status,
      message: data.message,
      user: data.user,
      state: data.state,
    };
  } catch {
    return {
      ok: false,
      status: 0,
      message: 'Unable to reach server to reset your trial portfolio. Please try again.',
    };
  }
}

export interface OrderMutationResult {
  ok: boolean;
  status: number;
  message?: string;
  order?: Order;
  state?: ServerTradingLedgerState;
  timestamp?: number;
}

type OrderCommitOptions = {
  commitEngine?: (patch: Partial<OrderBookState>) => void;
  shouldApplyState?: () => boolean;
};

async function postOrderMutation(
  endpoint: string,
  body: Record<string, unknown>,
  { commitEngine, shouldApplyState }: OrderCommitOptions
): Promise<OrderMutationResult> {
  try {
    const res = await fetchWithAuthRetry(endpoint, { method: 'POST', body: JSON.stringify(body) });
    if (!res) return { ok: false, status: 401 };
    const data = (await res.json().catch(() => ({}))) as Omit<OrderMutationResult, 'ok' | 'status'> & { success?: boolean };
    if (data?.state && commitEngine && (!shouldApplyState || shouldApplyState())) {
      commitEngine({
        balance: data.state.balance,
        holdings: data.state.holdings,
        positions: data.state.positions,
        orders: data.state.orders,
        executedOrderKeys: data.state.executedOrderKeys || [],
      });
    }
    return { ok: Boolean(res.ok && data.success !== false), status: res.status, message: data.message, order: data.order, state: data.state, timestamp: data.timestamp };
  } catch {
    return { ok: false, status: 0 };
  }
}

export function postAuthoritativeServerOrder(
  params: OrderCommitOptions & { order: PlaceOrderInput; idempotencyKey: string }
): Promise<OrderMutationResult> {
  return postOrderMutation('/api/paper-trading/orders', { order: params.order, idempotencyKey: params.idempotencyKey }, params);
}

export interface ExitAllMutationResult {
  ok: boolean;
  status: number;
  message?: string;
  totalCount?: number;
  exitedCount?: number;
  scheduledCount?: number;
  failedCount?: number;
  state?: ServerTradingLedgerState;
  timestamp?: number;
}

export function postAuthoritativeServerCancelOrder(
  params: OrderCommitOptions & { orderId: string }
): Promise<OrderMutationResult> {
  return postOrderMutation(`/api/paper-trading/orders/${encodeURIComponent(params.orderId)}/cancel`, {}, params);
}

export async function postAuthoritativeServerExitAllPositions(
  params: OrderCommitOptions & { idempotencyKey: string }
): Promise<ExitAllMutationResult> {
  try {
    const res = await fetchWithAuthRetry('/api/paper-trading/positions/exit-all', {
      method: 'POST',
      body: JSON.stringify({ idempotencyKey: params.idempotencyKey }),
    });
    if (!res) return { ok: false, status: 401 };
    const data = (await res.json().catch(() => ({}))) as Omit<ExitAllMutationResult, 'ok' | 'status'> & {
      success?: boolean;
    };
    if (data?.state && params.commitEngine && (!params.shouldApplyState || params.shouldApplyState())) {
      params.commitEngine({
        balance: data.state.balance,
        holdings: data.state.holdings,
        positions: data.state.positions,
        orders: data.state.orders,
        executedOrderKeys: data.state.executedOrderKeys || [],
      });
    }
    return {
      ok: Boolean(res.ok && data.success !== false),
      status: res.status,
      message: data.message,
      totalCount: data.totalCount,
      exitedCount: data.exitedCount,
      scheduledCount: data.scheduledCount,
      failedCount: data.failedCount,
      state: data.state,
      timestamp: data.timestamp,
    };
  } catch {
    return { ok: false, status: 0 };
  }
}
