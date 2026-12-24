import type { Stock } from '../../../types/market';
import type { MarketStatus } from '../../../utils/marketHours';
import { submitOrder, type OrderBookState } from '../../../utils/orderEngine';
import { selectBestStockQuote } from '../../../utils/portfolioQuotes';

const round2 = (n: number) => Math.round(n * 100) / 100;

export interface OptimisticExitAllResult {
  state: OrderBookState;
  totalCount: number;
  exitedSymbols: string[];
  scheduledSymbols: string[];
  failedSymbols: string[];
}

export function applyOptimisticExitAllPositions(params: {
  engineState: OrderBookState;
  stocks: Stock[];
  selectedStock: Stock | null;
  marketStatus: MarketStatus;
  now: number;
  batchIdempotencyKey: string;
}): OptimisticExitAllResult {
  const { stocks, selectedStock, marketStatus, now, batchIdempotencyKey } = params;
  const snapshotPositions = [...params.engineState.positions];
  let currentState = params.engineState;
  const exitedSymbols: string[] = [];
  const scheduledSymbols: string[] = [];
  const failedSymbols: string[] = [];

  for (const pos of snapshotPositions) {
    const stock = selectBestStockQuote(stocks, selectedStock, pos.symbol, pos.exchange);
    if (!stock || !Number.isFinite(stock.price) || !(stock.price > 0) || pos.exchange !== stock.exchange) {
      failedSymbols.push(pos.symbol);
      continue;
    }

    const prevClose = stock.previousClose > 0 ? stock.previousClose : stock.price;
    const stockWithBounds: Stock = {
      ...stock,
      lowerCircuit: stock.lowerCircuit && stock.lowerCircuit > 0 ? stock.lowerCircuit : round2(prevClose * 0.8),
      upperCircuit: stock.upperCircuit && stock.upperCircuit > 0 ? stock.upperCircuit : round2(prevClose * 1.2),
      quoteTimestamp: stock.quoteTimestamp ?? now,
      fetchedAt: stock.fetchedAt ?? now,
    };

    const res = submitOrder(
      currentState,
      {
        symbol: pos.symbol,
        stockName: stock.name || pos.stockName,
        action: pos.action === 'BUY' ? 'SELL' : 'BUY',
        product: 'INTRADAY',
        orderType: 'MARKET',
        exchange: pos.exchange,
        quantity: pos.quantity,
      },
      {
        stock: stockWithBounds,
        now,
        marketStatus,
        idempotencyKey: `${batchIdempotencyKey}:${pos.id}`,
      }
    );

    currentState = res.state;
    if (res.success && res.order?.status === 'EXECUTED') {
      exitedSymbols.push(pos.symbol);
    } else if (res.success && res.order?.status === 'SCHEDULED') {
      scheduledSymbols.push(pos.symbol);
    } else {
      failedSymbols.push(pos.symbol);
    }
  }

  return {
    state: currentState,
    totalCount: snapshotPositions.length,
    exitedSymbols,
    scheduledSymbols,
    failedSymbols,
  };
}

export function buildExitAllToast(params: {
  totalCount: number;
  exitedCount: number;
  scheduledCount: number;
  failedCount: number;
  symbols?: string[];
}): { title: string; description: string; type: 'success' | 'error' | 'info' } {
  const { totalCount, exitedCount, scheduledCount, failedCount, symbols = [] } = params;
  const preview = symbols.slice(0, 4).join(', ') + (symbols.length > 4 ? ` +${symbols.length - 4} more` : '');

  if (exitedCount > 0 && failedCount === 0 && scheduledCount === 0) {
    return {
      title: `Exited ${exitedCount} intraday position${exitedCount === 1 ? '' : 's'}`,
      description: preview ? `Closed ${preview} at market price.` : 'All open intraday positions have been closed.',
      type: 'success',
    };
  }
  if (scheduledCount > 0 && exitedCount === 0 && failedCount === 0) {
    return {
      title: `Scheduled ${scheduledCount} exit order${scheduledCount === 1 ? '' : 's'} (AMO)`,
      description: preview
        ? `Market exit orders queued for ${preview} for the next NSE session.`
        : 'Exit orders queued for the next NSE session.',
      type: 'info',
    };
  }
  if (exitedCount === 0 && scheduledCount === 0) {
    return {
      title: 'Could not exit positions',
      description:
        failedCount > 0
          ? `Quotes are currently unavailable for ${failedCount} position${failedCount === 1 ? '' : 's'}. Please retry shortly.`
          : 'No open intraday positions to exit.',
      type: 'error',
    };
  }
  return {
    title: `Exited ${exitedCount + scheduledCount} of ${totalCount} positions`,
    description: `${failedCount} position${failedCount === 1 ? '' : 's'} could not be exited due to unavailable quotes.`,
    type: 'info',
  };
}
