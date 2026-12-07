export type ProfitCalcDirection = 'long' | 'short';

export interface ProfitCalcInput {
  direction: ProfitCalcDirection;
  buyPrice: number;
  sellPrice: number;
  quantity: number;
  totalFees: number;
}

export interface ProfitCalcResult {
  valid: boolean;
  error?: string;
  quantityError?: string;
  buyValue: number;
  sellValue: number;
  grossPnl: number;
  netPnl: number;
  grossReturnPct: number;
  netReturnPct: number;
  breakevenExitPrice: number;
  breakevenPointsPerShare: number;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function invalidResult(error: string, quantityError?: string): ProfitCalcResult {
  return {
    valid: false,
    error,
    quantityError,
    buyValue: 0,
    sellValue: 0,
    grossPnl: 0,
    netPnl: 0,
    grossReturnPct: 0,
    netReturnPct: 0,
    breakevenExitPrice: 0,
    breakevenPointsPerShare: 0,
  };
}

export function calculateStockProfit(input: ProfitCalcInput): ProfitCalcResult {
  const { buyPrice, sellPrice, quantity, totalFees } = input;

  if (!Number.isFinite(quantity) || quantity <= 0) {
    const msg = 'Enter a whole share quantity of 1 or more.';
    return invalidResult(msg, msg);
  }
  if (!Number.isInteger(quantity)) {
    const msg =
      'Share quantity must be a whole number (e.g., 1 or 2). Fractional shares are not traded on NSE cash equities.';
    return invalidResult(msg, msg);
  }
  if (!Number.isFinite(buyPrice) || buyPrice <= 0 || !Number.isFinite(sellPrice) || sellPrice <= 0) {
    return invalidResult('Enter positive buy and sell prices in INR to calculate P&L.');
  }
  if (!Number.isFinite(totalFees) || totalFees < 0) {
    return invalidResult('Total brokerage and taxes cannot be negative.');
  }

  const buyValue = round2(buyPrice * quantity);
  const sellValue = round2(sellPrice * quantity);
  const grossPnl = round2(sellValue - buyValue);
  const netPnl = round2(grossPnl - totalFees);

  // Return basis: entry notional (buyValue for long, sellValue for short intraday).
  const entryNotional = input.direction === 'short' ? sellValue : buyValue;
  const grossReturnPct = entryNotional > 0 ? round2((grossPnl / entryNotional) * 100) : 0;
  const netReturnPct = entryNotional > 0 ? round2((netPnl / entryNotional) * 100) : 0;
  const breakevenPointsPerShare = round2(totalFees / quantity);
  const breakevenExitPrice =
    input.direction === 'short'
      ? round2(Math.max(0, sellPrice - breakevenPointsPerShare))
      : round2(buyPrice + breakevenPointsPerShare);

  return {
    valid: true,
    buyValue,
    sellValue,
    grossPnl,
    netPnl,
    grossReturnPct,
    netReturnPct,
    breakevenExitPrice,
    breakevenPointsPerShare,
  };
}

export function formatSignedInr(value: number): string {
  const abs = Math.abs(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (value > 0) return `+₹${abs}`;
  if (value < 0) return `−₹${abs}`;
  return `₹${abs}`;
}
