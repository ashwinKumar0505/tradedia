import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, HelpCircle, PlayCircle, RotateCcw } from 'lucide-react';
import { BreadcrumbsNav } from '../../../components/common/BreadcrumbsNav';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';
import { LandingFooter } from '../../../components/landing/LandingFooter';
import { trackCalculatorUsed, trackProductNavigation } from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import { btnPrimary, btnSecondary, sectionHeading, surface, textMuted, textStrong } from '../../pricing/pricingStyles';
import {
  calculateStockProfit,
  formatSignedInr,
  type ProfitCalcDirection,
} from '../utils/profitCalculatorMath';

const cardSurface = `rounded-2xl ${surface} shadow-xs`;

const WORKED_PRESETS = [
  {
    id: 'delivery_swing',
    label: 'Delivery Swing (+6%)',
    direction: 'long' as const,
    buyPrice: 440,
    sellPrice: 466.4,
    quantity: 50,
    totalFees: 105,
    mode: 'delivery' as const,
  },
  {
    id: 'intraday_long',
    label: 'Intraday Scalp (+1.2%)',
    direction: 'long' as const,
    buyPrice: 1200,
    sellPrice: 1214.4,
    quantity: 40,
    totalFees: 68,
    mode: 'intraday' as const,
  },
  {
    id: 'short_intraday',
    label: 'Intraday Short (−2% drop)',
    direction: 'short' as const,
    buyPrice: 980,
    sellPrice: 1000,
    quantity: 50,
    totalFees: 70,
    mode: 'intraday' as const,
  },
] as const;

const CALCULATOR_FAQS = [
  {
    q: 'How is net stock profit or loss calculated in India?',
    a: 'Gross P&L equals (Sell Price − Buy Price) × Share Quantity. Subtract your total round-trip charges (brokerage, STT, exchange fees, SEBI fee, stamp duty, DP charges, and GST) to get Net INR P&L.',
  },
  {
    q: 'Why does the calculator ask for optional user-entered fees instead of hardcoding one broker?',
    a: 'Indian brokers differ on zero-brokerage delivery, flat ₹20 caps, DP charges, and statutory updates. Entering your own fee estimate lets you check exact net P&L and breakeven for any Indian brokerage plan.',
  },
  {
    q: 'How is Return % defined for Long vs Intraday Short trades?',
    a: 'For Long (Buy → Sell) trades, percentage return is Net P&L ÷ Total Buy Value × 100. For Short Intraday (Sell → Buy) trades, it is Net P&L ÷ Initial Sell Value × 100 on unleveraged notional value.',
  },
];

export const StockProfitCalculatorPage: React.FC = () => {
  const [direction, setDirection] = useState<ProfitCalcDirection>('long');
  const [buyPrice, setBuyPrice] = useState<string>('440');
  const [sellPrice, setSellPrice] = useState<string>('466.40');
  const [quantity, setQuantity] = useState<string>('50');
  const [totalFees, setTotalFees] = useState<string>('105');

  const result = useMemo(
    () =>
      calculateStockProfit({
        direction,
        buyPrice: Number(buyPrice),
        sellPrice: Number(sellPrice),
        quantity: Number(quantity),
        totalFees: Number(totalFees || 0),
      }),
    [direction, buyPrice, sellPrice, quantity, totalFees]
  );

  const applyPreset = (preset: (typeof WORKED_PRESETS)[number]) => {
    setDirection(preset.direction);
    setBuyPrice(String(preset.buyPrice));
    setSellPrice(String(preset.sellPrice));
    setQuantity(String(preset.quantity));
    setTotalFees(String(preset.totalFees));
    trackCalculatorUsed({
      toolId: 'stock_profit_calculator',
      action: 'preset_loaded',
      tradeMode: preset.mode,
      sourcePage: '/tools/stock-profit-calculator',
    });
  };

  const resetInputs = () => {
    setDirection('long');
    setBuyPrice('500');
    setSellPrice('525');
    setQuantity('20');
    setTotalFees('0');
  };

  return (
    <div className="min-h-[calc(100dvh-var(--workspace-header-height,65px))] w-full max-w-full overflow-x-clip bg-[#F3F6F4] dark:bg-[#0B1310] text-[#15241D] dark:text-[#E9F2EE] font-sans">
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 text-left">
        <BreadcrumbsNav
          items={[
            { label: 'Home', href: '/' },
            { label: 'Paper Trading India', href: '/paper-trading-india' },
            { label: 'Stock Profit Calculator' },
          ]}
        />

        <header className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CFDCD5] dark:border-[#20332A] bg-white/90 dark:bg-[#111C17] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
            <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Free Browser-Only INR Tool</span>
          </div>
          <h1 className={`text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] ${textStrong}`}>
            Stock Profit &amp; Loss <span className="text-[#00B386] dark:text-[#00D09C]">Calculator India</span>
          </h1>
          <p className={`text-base sm:text-lg leading-relaxed ${textMuted}`}>
            Calculate gross P&amp;L, net INR profit or loss after fees, percentage return, and breakeven exit
            price for NSE delivery or intraday equity trades — 100% in your browser with no sign-up.
          </p>
        </header>

        <section aria-labelledby="calculator-widget-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <h2 id="calculator-widget-heading" className="sr-only">
            Interactive Stock Profit Calculator Form
          </h2>

          <div className={`${cardSurface} lg:col-span-6 p-6 space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-900/10 dark:border-[#20332A]">
              <span className={`text-xs font-extrabold uppercase tracking-wider ${textMuted}`}>
                Trade Inputs (Single Round-Trip)
              </span>
              <button
                type="button"
                onClick={resetInputs}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#008F6B] dark:text-[#00D09C] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {WORKED_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="rounded-full border border-[#CFDCD5] dark:border-[#2A4236] bg-[#F3F6F4] dark:bg-[#0B1310] px-3 py-1 text-[11px] font-bold hover:border-[#00B386] dark:hover:border-[#00D09C] transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3F6F4] dark:bg-[#0B1310] p-1 border border-[#D9E4DE] dark:border-[#1E3128]">
              {(['long', 'short'] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => setDirection(dir)}
                  className={`rounded-lg py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                    direction === dir
                      ? 'bg-[#00B386] text-white dark:bg-[#00D09C] dark:text-[#04261C]'
                      : textMuted
                  }`}
                >
                  {dir === 'long' ? 'Long (Buy → Sell)' : 'Short Intraday (Sell → Buy)'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="calc-buy-price" className={`block text-xs font-bold ${textStrong}`}>
                  Buy Price (₹ per share)
                </label>
                <input
                  id="calc-buy-price"
                  type="number"
                  min="0.05"
                  step="0.05"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#CFDCD5] dark:border-[#2A4236] bg-[#F3F6F4] dark:bg-[#0B1310] px-3.5 py-2.5 font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#00B386]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-sell-price" className={`block text-xs font-bold ${textStrong}`}>
                  Sell Price (₹ per share)
                </label>
                <input
                  id="calc-sell-price"
                  type="number"
                  min="0.05"
                  step="0.05"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#CFDCD5] dark:border-[#2A4236] bg-[#F3F6F4] dark:bg-[#0B1310] px-3.5 py-2.5 font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#00B386]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-qty" className={`block text-xs font-bold ${textStrong}`}>
                  Quantity (Whole Shares)
                </label>
                <input
                  id="calc-qty"
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  aria-invalid={Boolean(result.quantityError)}
                  aria-describedby={result.quantityError ? 'calc-qty-error' : undefined}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className={`w-full rounded-xl border bg-[#F3F6F4] dark:bg-[#0B1310] px-3.5 py-2.5 font-mono text-sm font-bold focus:outline-none focus:ring-2 ${
                    result.quantityError
                      ? 'border-rose-500 focus:ring-rose-500'
                      : 'border-[#CFDCD5] dark:border-[#2A4236] focus:ring-[#00B386]'
                  }`}
                />
                {result.quantityError && (
                  <p id="calc-qty-error" role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                    {result.quantityError}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="calc-fees" className={`block text-xs font-bold ${textStrong}`}>
                  Total Brokerage &amp; Taxes (₹, Optional)
                </label>
                <input
                  id="calc-fees"
                  type="number"
                  min="0"
                  step="1"
                  value={totalFees}
                  onChange={(e) => setTotalFees(e.target.value)}
                  className="w-full rounded-xl border border-[#CFDCD5] dark:border-[#2A4236] bg-[#F3F6F4] dark:bg-[#0B1310] px-3.5 py-2.5 font-mono text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#00B386]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl border border-[#1D3A2D] bg-[#0C1D16] text-white p-6 flex flex-col justify-between gap-6 shadow-xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#1D3A2D]">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#9AB0A5]">
                  Calculated INR Result
                </span>
                <span className="text-[11px] font-bold text-[#00D09C]">
                  {direction === 'long' ? 'Long Equity Basis' : 'Short Intraday Basis'}
                </span>
              </div>

              {!result.valid ? (
                <p role="alert" className="text-sm text-amber-300 font-semibold">
                  {result.error ||
                    'Enter positive buy price, sell price, and a whole share quantity (1 or higher) to calculate P&L.'}
                </p>
              ) : (
                <>
                  <div className="rounded-2xl bg-[#091510] border border-[#1D3A2D] p-5 flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#9AB0A5] font-bold">
                        Net Profit / Loss (After Fees)
                      </p>
                      <p
                        className={`font-mono text-3xl sm:text-4xl font-black mt-1 ${
                          result.netPnl >= 0 ? 'text-[#00D09C]' : 'text-rose-400'
                        }`}
                      >
                        {formatSignedInr(result.netPnl)}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-sm font-extrabold ${
                        result.netReturnPct >= 0
                          ? 'bg-[#00D09C]/15 text-[#00D09C]'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {result.netReturnPct >= 0 ? '+' : ''}
                      {result.netReturnPct.toFixed(2)}% Net ROI
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-xl bg-[#11241C] border border-[#1D3A2D] p-3.5">
                      <p className="text-[10px] uppercase text-[#7F9C8E]">Buy Value</p>
                      <p className="font-mono font-extrabold text-white mt-0.5">
                        ₹{result.buyValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#11241C] border border-[#1D3A2D] p-3.5">
                      <p className="text-[10px] uppercase text-[#7F9C8E]">Sell Value</p>
                      <p className="font-mono font-extrabold text-white mt-0.5">
                        ₹{result.sellValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#11241C] border border-[#1D3A2D] p-3.5">
                      <p className="text-[10px] uppercase text-[#7F9C8E]">Gross P&amp;L</p>
                      <p className={`font-mono font-extrabold mt-0.5 ${result.grossPnl >= 0 ? 'text-[#00D09C]' : 'text-rose-400'}`}>
                        {formatSignedInr(result.grossPnl)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#11241C] border border-[#1D3A2D] p-3.5">
                      <p className="text-[10px] uppercase text-[#7F9C8E]">Breakeven Exit</p>
                      <p className="font-mono font-extrabold text-amber-300 mt-0.5">
                        ₹{result.breakevenExitPrice.toFixed(2)}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#11241C] border border-[#1D3A2D] p-3.5 col-span-2">
                      <p className="text-[10px] uppercase text-[#7F9C8E]">Fee Drag Per Share</p>
                      <p className="font-mono font-extrabold text-[#D6E6DE] mt-0.5">
                        ₹{result.breakevenPointsPerShare.toFixed(2)} / share needed to cover entered fees
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-[#1D3A2D] flex flex-wrap items-center justify-between gap-3">
              <AppLink
                href="/paper-trading-india#demo"
                onClick={() => {
                  trackCalculatorUsed({
                    toolId: 'stock_profit_calculator',
                    action: 'cta_clicked',
                    sourcePage: '/tools/stock-profit-calculator',
                  });
                  trackProductNavigation({
                    sourcePage: '/tools/stock-profit-calculator',
                    targetPage: '/paper-trading-india',
                    navLocation: 'tool',
                  });
                }}
                className={`${btnPrimary} px-4 py-2.5 text-xs`}
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>Try Free Trading Demo</span>
              </AppLink>
              <AppLink
                href="/help/paper-trading-charges"
                onClick={() =>
                  trackProductNavigation({
                    sourcePage: '/tools/stock-profit-calculator',
                    targetPage: '/help/paper-trading-charges',
                    navLocation: 'tool',
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00D09C] hover:underline"
              >
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>How NSE Charges Work</span>
              </AppLink>
            </div>
          </div>
        </section>

        <EducationalDisclaimer variant="calculator" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`${cardSurface} p-6 space-y-3`}>
            <h2 className={`text-xl font-extrabold ${textStrong}`}>Formula &amp; Assumptions</h2>
            <ul className={`space-y-2 text-xs sm:text-sm leading-relaxed ${textMuted}`}>
              <li><strong>Gross P&amp;L:</strong> (Sell Price − Buy Price) × Integer Share Quantity.</li>
              <li><strong>Net P&amp;L:</strong> Gross P&amp;L − Entered Total Fees (brokerage, STT, stamp duty, SEBI, GST, DP).</li>
              <li><strong>Breakeven Price:</strong> Buy Price + (Total Fees ÷ Quantity) for Long trades; Sell Price − (Total Fees ÷ Quantity) for Short Intraday trades.</li>
              <li><strong>Assumptions:</strong> Single round-trip cash equity trade in INR; does not model partial fills, corporate actions, margin interest, or income tax.</li>
            </ul>
          </div>

          <div className={`${cardSurface} p-6 space-y-3`}>
            <h2 className={`text-xl font-extrabold ${textStrong}`}>Worked Example (Indian Cash Equity)</h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>
              Suppose you buy <strong>50 shares</strong> of a sample NSE stock at <strong>₹440.00</strong> (₹22,000 buy
              value) and sell at <strong>₹466.40</strong> (₹23,320 sell value) with <strong>₹105.00</strong> in total
              round-trip fees:
            </p>
            <ul className={`space-y-1.5 text-xs sm:text-sm ${textMuted}`}>
              <li>Gross Profit: <strong>+₹1,320.00</strong> (+6.00%)</li>
              <li>Net Profit after ₹105 fees: <strong>+₹1,215.00</strong> (+5.52% Net ROI)</li>
              <li>Breakeven Sell Price: <strong>₹442.10</strong> (+₹2.10/share fee drag)</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className={sectionHeading}>Stock Profit Calculator India — FAQs</h2>
          <div className="space-y-3">
            {CALCULATOR_FAQS.map((faq) => (
              <div key={faq.q} className={`${cardSurface} p-5 space-y-1.5`}>
                <h3 className={`text-sm sm:text-base font-extrabold ${textStrong}`}>{faq.q}</h3>
                <p className={`text-xs sm:text-sm leading-relaxed ${textMuted}`}>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${cardSurface} p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div className="space-y-1">
            <h2 className={`text-base font-extrabold ${textStrong}`}>Ready to practice executing trades risk-free?</h2>
            <p className={`text-xs sm:text-sm ${textMuted}`}>
              Move from P&amp;L math into our Help Center guides or start paper trading with ₹1,00,000 in virtual money.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <AppLink href="/help/cnc-vs-mis" className={`${btnSecondary} px-4 py-2.5 text-xs`}>
              CNC vs MIS Guide
            </AppLink>
            <AppLink href="/paper-trading-india" className={`${btnPrimary} px-4 py-2.5 text-xs`}>
              <span>Explore Paper Trading</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
};

export default StockProfitCalculatorPage;
