import { BarChart3, Briefcase, ChevronRight, LogOut, ReceiptText, Search, Wallet } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTrading } from '../../../context/TradingContext';
import { holdingChargeKey, summarizeHoldingsCharges, summarizePositionsCharges } from '../../../utils/holdingsCharges';
import { formatINR } from '../../../utils/orderEngine';
import { summarizePortfolio } from '../../../utils/portfolio';
import { ExitAllPositionsModal } from './ExitAllPositionsModal';
import { pnlTone, signedINR } from './HoldingsChargesBreakdownList';
import { HoldingsChargesModal } from './HoldingsChargesModal';
import { HoldingsTable, type HoldingsTableRow } from './HoldingsTable';

export const HoldingsView: React.FC = () => {
  const {
    holdings, intradayPositions, stocks, orders, balance, selectStockBySymbol, openOrderModal,
    exitAllPositions, setIsWalletModalOpen, setCurrentTab, isLiveConnected, lastLiveUpdate,
    marketStatus, marketDataFreshness, refreshLiveMarketData,
  } = useTrading();
  const [activeTab, setActiveTab] = useState<'delivery' | 'intraday'>(() =>
    holdings.length === 0 && intradayPositions.length > 0 ? 'intraday' : 'delivery'
  );
  const [search, setSearch] = useState('');
  const [chargesModalOpen, setChargesModalOpen] = useState(false);
  const [exitAllModalOpen, setExitAllModalOpen] = useState(false);
  const [isExitingAll, setIsExitingAll] = useState(false);

  const handleConfirmExitAll = async () => {
    setIsExitingAll(true);
    try {
      await exitAllPositions();
      setExitAllModalOpen(false);
    } finally {
      setIsExitingAll(false);
    }
  };

  useEffect(() => {
    if (!marketStatus.isOpen) return;
    const ageMs = lastLiveUpdate ? Date.now() - lastLiveUpdate.getTime() : Infinity;
    if (ageMs >= 3_000) void refreshLiveMarketData(true);
    // Refresh quotes once when opening Holdings during live market hours
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [marketStatus.isOpen]);

  const summary = summarizePortfolio(balance, holdings, intradayPositions, orders, stocks);
  const findStock = (symbol: string, exchange: string) => {
    const upper = symbol.toUpperCase();
    return stocks.find((s) => s.symbol.toUpperCase() === upper && s.exchange === exchange);
  };
  const hasQuote = (symbol: string, exchange: string) => {
    const s = findStock(symbol, exchange);
    return Boolean(s && Number.isFinite(s.price) && s.price > 0);
  };
  const missingHoldings = holdings.some((h) => !hasQuote(h.symbol, h.exchange));
  const missingPositions = intradayPositions.some((p) => !hasQuote(p.symbol, p.exchange));
  const missingQuotes = missingHoldings || missingPositions;
  const isDelivery = activeTab === 'delivery';
  const tabCharges = isDelivery
    ? summarizeHoldingsCharges(holdings, orders, stocks)
    : summarizePositionsCharges(intradayPositions, orders, stocks);

  const rows: HoldingsTableRow[] = isDelivery
    ? holdings.map((h) => ({
        key: holdingChargeKey(h.symbol, h.exchange), symbol: h.symbol, name: h.stockName, exchange: h.exchange,
        quantity: h.quantity, average: h.totalInvested / h.quantity, cost: h.totalInvested, side: 'BUY' as const,
        isMtf: (h.mtfLoanAmount ?? 0) > 0,
      }))
    : intradayPositions.map((p) => ({
        key: p.id, symbol: p.symbol, name: p.stockName, exchange: p.exchange,
        quantity: p.quantity, average: p.entryPrice, cost: p.marginBlocked, side: p.action,
      }));
  const filtered = rows.filter((r) => `${r.symbol} ${r.name}`.toLowerCase().includes(search.toLowerCase()));
  const tabMissingQuotes = isDelivery ? missingHoldings : missingPositions;
  const tabPnl = isDelivery ? summary.holdingsValue - summary.invested : summary.positionPnl;
  const tabInvestedOrMargin = isDelivery ? summary.invested : summary.margin;
  const tabNetPnl = tabMissingQuotes ? null : tabCharges.netReturnsAfterCharges;

  const status = !isLiveConnected
    ? 'Offline · last available quotes'
    : marketDataFreshness === 'LIVE'
      ? 'Live market quotes'
      : marketDataFreshness === 'DELAYED'
        ? 'Delayed market quotes'
        : 'Market Closed · Last available quotes';

  const metric = (label: string, value: number | null, pnl = false) => (
    <div className="min-w-0">
      <dt className="text-sm text-gray-500 dark:text-gray-400">{label}</dt>
      <dd className={`mt-2 text-xl sm:text-2xl font-semibold tabular-nums tracking-tight ${pnl && value !== null ? pnlTone(value) : ''}`}>
        {value === null ? '—' : pnl ? signedINR(value) : formatINR(value)}
      </dd>
    </div>
  );

  return (
    <div className="space-y-6 pb-12 text-gray-800 dark:text-gray-100 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Your investments</h1>
          <p className="mt-1 text-sm text-gray-500">Paper portfolio · Practice with virtual money</p>
        </div>
        <div className="text-right text-xs text-gray-500">
          <span className="inline-flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${isLiveConnected && marketStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {status}
          </span>
          {!!lastLiveUpdate && (
            <p className="mt-1">
              Updated {new Date(lastLiveUpdate).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' })} IST
            </p>
          )}
        </div>
      </div>

      <section className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1A1D24]">
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-5 sm:p-7">
          {metric(missingQuotes ? 'Account value · estimated' : 'Account value', summary.equity)}
          {metric('Open P&L', missingQuotes ? null : summary.unrealized, true)}
          {metric('Net P&L after charges', missingQuotes ? null : summary.netPnl, true)}
        </dl>
        <div className="border-t border-gray-100 dark:border-gray-700 px-5 sm:px-7 py-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <span className="text-gray-500">Available cash <strong className="ml-2 font-medium text-gray-800 dark:text-gray-100">{formatINR(balance)}</strong></span>
          <span className="text-gray-500">Position margin <strong className="ml-2 font-medium text-gray-800 dark:text-gray-100">{formatINR(summary.margin)}</strong></span>
          <span className="text-gray-500">Reserved for orders <strong className="ml-2 font-medium text-gray-800 dark:text-gray-100">{formatINR(summary.reserved)}</strong></span>
          <div className="sm:ml-auto flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setCurrentTab('reports')} className="inline-flex gap-1.5 items-center text-gray-700 dark:text-gray-200 hover:text-[#008f75] dark:hover:text-emerald-400 font-semibold cursor-pointer">
              <BarChart3 size={16} /> Reports &amp; Performance
            </button>
            <button type="button" onClick={() => setIsWalletModalOpen(true)} className="inline-flex gap-2 items-center text-[#008f75] dark:text-emerald-400 font-semibold cursor-pointer">
              <Wallet size={16} /> Add funds
            </button>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap justify-between items-center gap-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-7" role="tablist" aria-label="Portfolio product">
          {(['delivery', 'intraday'] as const).map((tab) => (
            <button
              key={tab} type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)}
              className={`py-4 border-b-2 text-base font-semibold cursor-pointer ${activeTab === tab ? 'border-[#00b386] text-[#008f75] dark:text-emerald-400' : 'border-transparent text-gray-500'}`}
            >
              {tab === 'delivery' ? `Holdings (${holdings.length})` : `Positions (${intradayPositions.length})`}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 mb-2">
          {!isDelivery && intradayPositions.length > 0 && (
            <button
              type="button"
              onClick={() => setExitAllModalOpen(true)}
              disabled={isExitingAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 dark:border-rose-500/50 bg-rose-50/80 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-950/50 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#d84949] dark:text-rose-400 transition-colors cursor-pointer disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Exit All ({intradayPositions.length})</span>
            </button>
          )}
          <label className="flex items-center gap-2 text-gray-500">
            <Search size={16} />
            <input
              aria-label="Search your investments" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search investments" className="w-44 bg-transparent text-sm outline-none focus:ring-2 focus:ring-emerald-500 rounded px-2 py-2"
            />
          </label>
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 px-1">
        {metric(isDelivery ? 'Invested value' : 'Margin used', tabInvestedOrMargin)}
        {metric(isDelivery ? 'Current value' : 'Margin + open P&L', tabMissingQuotes ? null : isDelivery ? summary.holdingsValue : summary.margin + summary.positionPnl)}
        {metric(isDelivery ? 'Total returns · before charges' : 'Unrealized P&L · before charges', tabMissingQuotes ? null : tabPnl, true)}
        <div className="min-w-0">
          <dt className="text-sm text-gray-500 dark:text-gray-400">
            {isDelivery ? 'Total returns · after charges' : 'Unrealized P&L · after charges'}
          </dt>
          <dd className={`mt-2 text-xl sm:text-2xl font-semibold tabular-nums tracking-tight ${tabNetPnl !== null ? pnlTone(tabNetPnl) : ''}`}>
            {tabNetPnl === null ? '—' : signedINR(tabNetPnl)}
          </dd>
          {rows.length > 0 && (
            <button
              type="button" onClick={() => setChargesModalOpen(true)}
              className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#008f75] dark:text-emerald-400 hover:underline cursor-pointer"
            >
              <ReceiptText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Charges {formatINR(tabCharges.entryCharges)}</span>
              <span aria-hidden="true">·</span>
              <span>View details</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </dl>

      {missingQuotes && (
        <p role="status" className="rounded-lg bg-amber-50 dark:bg-amber-950/30 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          Waiting for a quote for one or more investments. Quotes retry automatically; P&amp;L will appear when prices are available.
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1A1D24] py-16 text-center">
          <Briefcase className="mx-auto text-gray-400 mb-4" size={32} />
          <h2 className="font-semibold text-lg">{search ? 'No matching investments' : isDelivery ? 'No holdings yet' : 'No open positions'}</h2>
          <p className="mt-2 text-sm text-gray-500">{search ? 'Try a different stock name or symbol.' : 'Your executed paper trades will appear here.'}</p>
          {!search && (
            <button type="button" onClick={() => setCurrentTab('explore')} className="mt-5 rounded-lg bg-[#008f75] px-5 py-2.5 text-white font-medium cursor-pointer">
              Explore stocks
            </button>
          )}
        </div>
      ) : (
        <HoldingsTable
          rows={filtered} isDelivery={isDelivery} findStock={findStock}
          selectStockBySymbol={selectStockBySymbol} openOrderModal={openOrderModal}
        />
      )}

      <p className="text-xs leading-5 text-gray-500">
        Average prices exclude charges. Open returns are before charges; net P&amp;L includes all executed trade charges. Missing quotes use cost for account estimates. Paper fills use the available quote without slippage; intraday uses a fixed 5× margin model. Charges are estimates.
      </p>

      <HoldingsChargesModal
        open={chargesModalOpen} onClose={() => setChargesModalOpen(false)}
        isDelivery={isDelivery} investedOrMargin={tabInvestedOrMargin} chargesSummary={tabCharges}
        accountNetPnl={missingQuotes ? null : summary.netPnl} realizedPnl={summary.realized}
        totalAccountCharges={summary.fees}
      />

      <ExitAllPositionsModal
        open={exitAllModalOpen}
        onClose={() => setExitAllModalOpen(false)}
        onConfirm={() => void handleConfirmExitAll()}
        positions={intradayPositions}
        findStock={findStock}
        isMarketOpen={marketStatus.isOpen}
        submitting={isExitingAll}
      />
    </div>
  );
};
