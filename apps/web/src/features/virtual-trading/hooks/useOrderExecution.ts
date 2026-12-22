import type { MutableRefObject, RefObject } from 'react';
import type { ExecuteOrderParams, TradingContextType } from '../../../features/virtual-trading/types/tradingContext';
import { trackPaperTradeActivity } from '../../../lib/analytics';
import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { Order, Stock } from '../../../types/market';
import { getIndianMarketStatus } from '../../../utils/marketHours';
import { cancelOrder, OrderBookState, submitOrder } from '../../../utils/orderEngine';
import { selectBestStockQuote, upsertStockQuote } from '../../../utils/portfolioQuotes';
import { postAuthoritativeServerCancelOrder, postAuthoritativeServerOrder } from '../services/paperTradingApi';
import type { TradingState } from './useTradingState';

const round2 = (n: number) => Math.round(n * 100) / 100;
type Options = Pick<TradingState, 'stocks' | 'setStocks' | 'selectedStock' | 'planConfig' | 'openUpgradeModal' | 'user' | 'setLastExecutedOrder'> &
  Pick<TradingContextType, 'addToast'> & {
    engineRef: RefObject<OrderBookState>;
    commitEngine: (patch: Partial<OrderBookState>) => void;
    mutationSeqRef: MutableRefObject<number>;
    inFlightMutationsRef: MutableRefObject<number>;
  };

export function useOrderExecution({
  stocks, setStocks, selectedStock, planConfig, openUpgradeModal,
  engineRef, commitEngine, mutationSeqRef, inFlightMutationsRef,
  user, addToast, setLastExecutedOrder,
}: Options) {
  const executeOrder = (
    params: ExecuteOrderParams,
    opts: { silent?: boolean } = {}
  ): { success: boolean; message: string; order?: Order } => {
    const { symbol, action, product, orderType, exchange, quantity } = params;
    const stock = selectBestStockQuote(stocks, selectedStock, symbol, exchange);
    if (!stock || !Number.isFinite(stock.price) || !(stock.price > 0)) {
      return { success: false, message: 'Stock quote not available' };
    }
    if (exchange !== stock.exchange) {
      return { success: false, message: 'A quote for this exchange is not available.' };
    }
    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      return { success: false, message: 'Enter a valid quantity' };
    }

    if ((product === 'INTRADAY' || product === 'MTF') && !planConfig.allowIntradayTrading) {
      openUpgradeModal({
        requiredTier: 'beginner',
        featureName: product === 'MTF' ? 'MTF 5.00x Delivery Leverage' : '5x Intraday (MIS) Leverage Trading',
        featureDescription: 'Free accounts support Delivery (CNC) orders only. Upgrade to Beginner or Advanced to trade 5x Intraday (MIS) and MTF 5.00x setups.',
      });
      return {
        success: false,
        message: '5x Intraday (MIS) & MTF 5.00x trading are locked on the Free plan. Upgrade to Beginner or Advanced Package.',
      };
    }

    if (!planConfig.allowedOrderTypes.includes(orderType)) {
      const reqTier = SUBSCRIPTION_PLANS.beginner.allowedOrderTypes.includes(orderType)
        ? 'beginner'
        : 'advanced';
      openUpgradeModal({
        requiredTier: reqTier,
        featureName: `${orderType} Orders`,
        featureDescription: `${orderType} orders are available on the ${reqTier === 'beginner' ? 'Beginner & Advanced' : 'Advanced'} Package. Free accounts support Market orders.`,
      });
      return {
        success: false,
        message: `${orderType} orders require the ${reqTier === 'beginner' ? 'Beginner' : 'Advanced'} Package.`,
      };
    }

    const now = Date.now();
    const currentMarketStatus = getIndianMarketStatus(now);
    if (!currentMarketStatus.isOpen && !planConfig.allowAmoOrders) {
      openUpgradeModal({
        requiredTier: 'beginner',
        featureName: 'After-Market Orders (AMO)',
        featureDescription: 'Scheduling After-Market Orders (AMO) outside regular NSE trading hours is available on the Beginner & Advanced Packages.',
      });
      return { success: false, message: 'After-Market Orders (AMO) require the Beginner or Advanced Package.' };
    }

    const prevClose = stock.previousClose > 0 ? stock.previousClose : stock.price;
    const stockWithBounds: Stock = {
      ...stock,
      lowerCircuit: stock.lowerCircuit && stock.lowerCircuit > 0 ? stock.lowerCircuit : round2(prevClose * 0.8),
      upperCircuit: stock.upperCircuit && stock.upperCircuit > 0 ? stock.upperCircuit : round2(prevClose * 1.2),
      quoteTimestamp: stock.quoteTimestamp ?? now,
      fetchedAt: stock.fetchedAt ?? now,
    };

    const orderPayload = {
      symbol, stockName: stock.name, action, product, orderType, exchange, quantity,
      limitPrice: params.limitPrice, triggerPrice: params.triggerPrice,
    };
    const idempotencyKey = `ord_${symbol}_${action}_${now}_${quantity}`;
    const result = submitOrder(engineRef.current, orderPayload, {
      stock: stockWithBounds, now, marketStatus: currentMarketStatus, idempotencyKey,
    });

    const orderSeq = ++mutationSeqRef.current;
    commitEngine({
      balance: result.state.balance,
      holdings: result.state.holdings,
      positions: result.state.positions,
      orders: result.state.orders,
      executedOrderKeys: result.state.executedOrderKeys || [],
    });

    if (result.success) {
      // Ensure HoldingsView has the stock quote immediately (0ms) even for search-discovered stocks.
      setStocks((prev) => upsertStockQuote(prev, stockWithBounds));
    }

    if (user?.uid && result.success) {
      inFlightMutationsRef.current += 1;
      void postAuthoritativeServerOrder({
        order: orderPayload,
        idempotencyKey,
        commitEngine,
        shouldApplyState: () => mutationSeqRef.current === orderSeq,
      })
        .then((serverRes) => {
          if (
            serverRes.ok &&
            serverRes.order?.status === 'EXECUTED' &&
            typeof serverRes.order.executionPrice === 'number' &&
            Number.isFinite(serverRes.order.executionPrice) &&
            serverRes.order.executionPrice > 0
          ) {
            const fillPrice = serverRes.order.executionPrice;
            const fillTs = serverRes.timestamp ?? Date.now();
            setStocks((prev) =>
              prev.map((s) =>
                s.symbol.toUpperCase() === symbol.toUpperCase() &&
                s.exchange === exchange &&
                fillTs >= (s.fetchedAt ?? 0)
                  ? { ...s, price: fillPrice, close: fillPrice, fetchedAt: fillTs }
                  : s
              )
            );
          } else if (!serverRes.ok && serverRes.status >= 400 && serverRes.message) {
            addToast('Order could not be confirmed', serverRes.message, 'error');
          }
        })
        .finally(() => {
          inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
        });
    }
    if (result.toast) {
      addToast(result.toast.title, result.toast.description, result.toast.type);
    }
    if (result.success && result.order) {
      trackPaperTradeActivity({
        activityType: opts.silent ? 'position_exit' : 'order_submitted',
        productType: product.toLowerCase() as 'delivery' | 'intraday' | 'mtf',
        orderType: orderType.toLowerCase().replace('-', '_') as 'market' | 'limit' | 'sl' | 'sl_m',
        orderStatus: result.order.status,
      });
    }
    if (result.success && result.order && !opts.silent && (result.order.status === 'EXECUTED' || result.order.status === 'SCHEDULED')) {
      setLastExecutedOrder(result.order);
    }

    return { success: result.success, message: result.message, order: result.order };
  };

  const exitPosition = (positionId: string) => {
    const pos = engineRef.current.positions.find((p) => p.id === positionId);
    if (!pos) return;
    const res = executeOrder(
      { symbol: pos.symbol, action: pos.action === 'BUY' ? 'SELL' : 'BUY', product: 'INTRADAY', orderType: 'MARKET', exchange: pos.exchange, quantity: pos.quantity },
      { silent: true }
    );
    if (!res.success) addToast('Exit failed', res.message, 'error');
  };

  const squareOffPosition = exitPosition;

  const cancelLimitOrder = (orderId: string) => {
    const cancelled = cancelOrder(engineRef.current, orderId, Date.now());
    if (!cancelled.cancelled) return;
    const cancelSeq = ++mutationSeqRef.current;
    commitEngine({ balance: cancelled.state.balance, orders: cancelled.state.orders });
    trackPaperTradeActivity({ activityType: 'order_cancelled' });
    if (user?.uid) {
      inFlightMutationsRef.current += 1;
      void postAuthoritativeServerCancelOrder({
        orderId,
        commitEngine,
        shouldApplyState: () => mutationSeqRef.current === cancelSeq,
      }).finally(() => {
        inFlightMutationsRef.current = Math.max(0, inFlightMutationsRef.current - 1);
      });
    }
    if (cancelled.toast) {
      addToast(cancelled.toast.title, cancelled.toast.description, cancelled.toast.type);
    }
  };

  return { executeOrder, exitPosition, squareOffPosition, cancelLimitOrder };
}
