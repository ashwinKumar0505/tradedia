export type DemoProductMode = 'delivery' | 'intraday';
export type DemoOrderSide = 'buy' | 'sell';
export type DemoSectorKey = 'capital_goods' | 'it_services' | 'renewables';

export interface SyntheticStock {
  symbol: string;
  name: string;
  sector: string;
  sectorKey: DemoSectorKey;
  basePrice: number;
}

export const SYNTHETIC_DEMO_STOCKS: readonly SyntheticStock[] = [
  {
    symbol: 'APEXIND',
    name: 'Apex Industrial Ltd (Sample)',
    sector: 'Capital Goods',
    sectorKey: 'capital_goods',
    basePrice: 442,
  },
  {
    symbol: 'NOVATECH',
    name: 'NovaTech Systems Ltd (Sample)',
    sector: 'IT Services',
    sectorKey: 'it_services',
    basePrice: 1218.5,
  },
  {
    symbol: 'SOLAREX',
    name: 'Solarex Power Ltd (Sample)',
    sector: 'Renewables',
    sectorKey: 'renewables',
    basePrice: 685,
  },
];

export const DEMO_STARTING_CASH = 100_000;
export const DEMO_MAX_QUANTITY = 500;

export interface DemoChargeBreakdown {
  turnover: number;
  marginRequired: number;
  brokerage: number;
  stt: number;
  exchangeAndSebi: number;
  stampDuty: number;
  gst: number;
  totalCharges: number;
}

export interface DemoPosition {
  symbol: string;
  sector: string;
  mode: DemoProductMode;
  side: DemoOrderSide;
  quantity: number;
  entryPrice: number;
  entryCharges: DemoChargeBreakdown;
  marginBlocked: number;
}

export interface DemoPositionMetrics {
  simulatedLtp: number;
  positionValue: number;
  grossPnl: number;
  exitCharges: DemoChargeBreakdown;
  totalRoundTripCharges: number;
  netPnl: number;
  availableCash: number;
  isFavourable: boolean;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Pure illustrative synthetic charge model for the public browser-only demo.
 * Kept intentionally isolated from the authenticated trading ledger engine.
 */
export function estimateDemoOrderCharges(input: {
  price: number;
  quantity: number;
  mode: DemoProductMode;
  side: DemoOrderSide;
}): DemoChargeBreakdown {
  const safePrice = Number.isFinite(input.price) && input.price > 0 ? input.price : 0;
  const safeQty =
    Number.isFinite(input.quantity) && input.quantity > 0 && Number.isInteger(input.quantity)
      ? input.quantity
      : 0;
  const turnover = round2(safePrice * safeQty);
  const marginRequired = input.mode === 'intraday' ? round2(turnover * 0.2) : turnover;

  const brokerage = turnover > 0 ? round2(Math.min(20, turnover * 0.0003)) : 0;
  const stt =
    input.mode === 'delivery'
      ? round2(turnover * 0.001)
      : input.side === 'sell'
        ? round2(turnover * 0.00025)
        : 0;
  const exchangeAndSebi = round2(turnover * 0.0000317);
  const stampDuty =
    input.side === 'buy'
      ? round2(turnover * (input.mode === 'delivery' ? 0.00015 : 0.00003))
      : 0;
  const gst = round2((brokerage + exchangeAndSebi) * 0.18);
  const totalCharges = round2(brokerage + stt + exchangeAndSebi + stampDuty + gst);

  return {
    turnover,
    marginRequired,
    brokerage,
    stt,
    exchangeAndSebi,
    stampDuty,
    gst,
    totalCharges,
  };
}

export function validateDemoQuantity(raw: string): { valid: boolean; value: number; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, value: 0, error: 'Enter a whole share quantity between 1 and 500.' };
  }
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) {
    return { valid: false, value: 0, error: 'Quantity must be at least 1 share.' };
  }
  if (!Number.isInteger(num)) {
    return {
      valid: false,
      value: 0,
      error: 'Enter a whole number of shares (fractional shares are not supported).',
    };
  }
  if (num > DEMO_MAX_QUANTITY) {
    return { valid: false, value: 0, error: `Maximum demo order size is ${DEMO_MAX_QUANTITY} shares.` };
  }
  return { valid: true, value: num };
}

export function computeDemoPositionMetrics(
  position: DemoPosition,
  priceShiftPct: number
): DemoPositionMetrics {
  const simulatedLtp = round2(position.entryPrice * (1 + priceShiftPct / 100));
  const positionValue = round2(simulatedLtp * position.quantity);
  const priceDiff =
    position.side === 'buy'
      ? simulatedLtp - position.entryPrice
      : position.entryPrice - simulatedLtp;
  const grossPnl = round2(priceDiff * position.quantity);
  const exitSide: DemoOrderSide = position.side === 'buy' ? 'sell' : 'buy';
  const exitCharges = estimateDemoOrderCharges({
    price: simulatedLtp,
    quantity: position.quantity,
    mode: position.mode,
    side: exitSide,
  });
  const totalRoundTripCharges = round2(position.entryCharges.totalCharges + exitCharges.totalCharges);
  const netPnl = round2(grossPnl - totalRoundTripCharges);
  const availableCash = round2(
    DEMO_STARTING_CASH - position.marginBlocked - position.entryCharges.totalCharges
  );

  return {
    simulatedLtp,
    positionValue,
    grossPnl,
    exitCharges,
    totalRoundTripCharges,
    netPnl,
    availableCash,
    isFavourable: grossPnl > 0,
  };
}

/**
 * Generates a deterministic 9-point illustrative price curve from entryPrice to simulatedLtp.
 * Purely synthetic for visual understanding — never represents real historical or live market data.
 */
export function buildSimulatedPricePath(entryPrice: number, priceShiftPct: number): number[] {
  const endPrice = round2(entryPrice * (1 + priceShiftPct / 100));
  const delta = endPrice - entryPrice;
  const progressWeights = [0, 0.14, 0.08, 0.34, 0.28, 0.58, 0.72, 0.88, 1];
  return progressWeights.map((w, idx) => {
    if (idx === 0) return entryPrice;
    if (idx === progressWeights.length - 1) return endPrice;
    return round2(entryPrice + delta * w);
  });
}
