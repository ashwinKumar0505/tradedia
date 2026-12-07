import React, { useMemo, useRef, useState } from 'react';
import { HelpCircle, PlayCircle } from 'lucide-react';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';
import { useOptionalTrading } from '../../../context/TradingContext';
import {
  trackFeatureCtaClick,
  trackPaperDemoOrderPlaced,
  trackPaperDemoPriceAdjusted,
  trackPaperDemoReset,
  trackPaperDemoSignupClicked,
  trackPaperDemoStarted,
  trackPaperDemoStockSelected,
} from '../../../lib/analytics';
import { AppLink } from '../../../lib/navigation';
import { sectionHeading, textMuted } from '../../pricing/pricingStyles';
import {
  DEMO_STARTING_CASH,
  SYNTHETIC_DEMO_STOCKS,
  computeDemoPositionMetrics,
  estimateDemoOrderCharges,
  validateDemoQuantity,
  type DemoOrderSide,
  type DemoPosition,
  type DemoProductMode,
  type SyntheticStock,
} from '../utils/paperDemoSimulation';
import { PaperDemoOrderForm } from './PaperDemoOrderForm';
import { PaperDemoSuccessBanner } from './PaperDemoSuccessBanner';
import { PaperDemoTradeSummary } from './PaperDemoTradeSummary';

const SOURCE_PAGE = '/paper-trading-india';

export const PaperTradingFirstTradeDemo: React.FC = () => {
  const trading = useOptionalTrading();
  const isAuthenticated = Boolean(trading?.user);

  const [symbol, setSymbol] = useState<string>(SYNTHETIC_DEMO_STOCKS[0].symbol);
  const [mode, setMode] = useState<DemoProductMode>('delivery');
  const [side, setSide] = useState<DemoOrderSide>('buy');
  const [quantityText, setQuantityText] = useState<string>('10');
  const [priceShiftPct, setPriceShiftPct] = useState<number>(0);
  const [position, setPosition] = useState<DemoPosition | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>('');

  const demoStartedRef = useRef(false);
  const lastCommittedShiftRef = useRef<number>(0);
  const summarySectionRef = useRef<HTMLDivElement | null>(null);

  const markDemoStarted = () => {
    if (demoStartedRef.current) return;
    demoStartedRef.current = true;
    trackPaperDemoStarted({ sourcePage: SOURCE_PAGE });
  };

  const selectedStock = useMemo(
    () => SYNTHETIC_DEMO_STOCKS.find((s) => s.symbol === symbol) ?? SYNTHETIC_DEMO_STOCKS[0],
    [symbol]
  );

  const parsedQty = useMemo(() => validateDemoQuantity(quantityText), [quantityText]);
  const effectiveSide: DemoOrderSide = mode === 'delivery' ? 'buy' : side;

  const estimate = useMemo(
    () =>
      estimateDemoOrderCharges({
        price: selectedStock.basePrice,
        quantity: parsedQty.valid ? parsedQty.value : 0,
        mode,
        side: effectiveSide,
      }),
    [selectedStock.basePrice, parsedQty, mode, effectiveSide]
  );

  const positionMetrics = useMemo(
    () => (position ? computeDemoPositionMetrics(position, priceShiftPct) : null),
    [position, priceShiftPct]
  );

  const handleSelectStock = (stock: SyntheticStock) => {
    markDemoStarted();
    setSymbol(stock.symbol);
    setPosition(null);
    setPriceShiftPct(0);
    setErrorMessage(null);
    trackPaperDemoStockSelected({ sector: stock.sector, sourcePage: SOURCE_PAGE });
  };

  const handleSelectMode = (nextMode: DemoProductMode) => {
    markDemoStarted();
    setMode(nextMode);
    if (nextMode === 'delivery') setSide('buy');
    setErrorMessage(null);
  };

  const handleSelectSide = (nextSide: DemoOrderSide) => {
    markDemoStarted();
    setSide(nextSide);
    setErrorMessage(null);
  };

  const handleQuantityChange = (raw: string) => {
    markDemoStarted();
    setQuantityText(raw);
    const check = validateDemoQuantity(raw);
    setErrorMessage(check.valid ? null : (check.error ?? null));
  };

  const handleSelectPresetQty = (qty: number) => {
    markDemoStarted();
    setQuantityText(String(qty));
    setErrorMessage(null);
  };

  const handlePlaceOrder = () => {
    markDemoStarted();
    const check = validateDemoQuantity(quantityText);
    if (!check.valid) {
      setErrorMessage(check.error ?? 'Enter a valid whole share quantity.');
      return;
    }
    if (estimate.marginRequired + estimate.totalCharges > DEMO_STARTING_CASH) {
      setErrorMessage('Insufficient ₹1,00,000 virtual balance for this order quantity.');
      return;
    }

    const nextPosition: DemoPosition = {
      symbol: selectedStock.symbol,
      sector: selectedStock.sector,
      mode,
      side: effectiveSide,
      quantity: check.value,
      entryPrice: selectedStock.basePrice,
      entryCharges: estimate,
      marginBlocked: estimate.marginRequired,
    };

    setErrorMessage(null);
    setPosition(nextPosition);
    setPriceShiftPct(1.5);
    lastCommittedShiftRef.current = 1.5;
    setAnnouncement(
      `Demo ${effectiveSide} order executed for ${check.value} shares of ${selectedStock.symbol} at ₹${selectedStock.basePrice.toFixed(2)}.`
    );

    trackPaperDemoOrderPlaced({
      tradingType: mode,
      orderSide: effectiveSide,
      sourcePage: SOURCE_PAGE,
    });

    if (
      typeof window !== 'undefined' &&
      window.innerWidth < 1024 &&
      summarySectionRef.current &&
      typeof summarySectionRef.current.scrollIntoView === 'function'
    ) {
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      summarySectionRef.current.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  };

  const commitPriceAdjustment = (finalPct: number) => {
    if (!position || finalPct === lastCommittedShiftRef.current) return;
    lastCommittedShiftRef.current = finalPct;
    const moveDirection = finalPct > 0 ? 'positive' : finalPct < 0 ? 'negative' : 'flat';
    setAnnouncement(
      `Simulated price moved ${finalPct >= 0 ? `+${finalPct.toFixed(1)}%` : `${finalPct.toFixed(1)}%`} for ${position.symbol}.`
    );
    trackPaperDemoPriceAdjusted({
      tradingType: position.mode,
      orderSide: position.side,
      moveDirection,
      sourcePage: SOURCE_PAGE,
    });
  };

  const handleQuickMove = (nextPct: number) => {
    setPriceShiftPct(nextPct);
    commitPriceAdjustment(nextPct);
  };

  const handleReset = () => {
    setPosition(null);
    setPriceShiftPct(0);
    lastCommittedShiftRef.current = 0;
    setErrorMessage(null);
    setAnnouncement('Demo simulation reset to ₹1,00,000 virtual balance.');
    trackPaperDemoReset({ tradingType: mode, sourcePage: SOURCE_PAGE });
  };

  const createSignupCtaHandler =
    (placement: 'empty_state' | 'success_banner') =>
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      trackPaperDemoSignupClicked({
        ctaPlacement: placement,
        authenticated: isAuthenticated,
        sourcePage: SOURCE_PAGE,
      });
      trackFeatureCtaClick({
        sourcePage: SOURCE_PAGE,
        ctaId: placement === 'success_banner' ? 'demo_success_signup' : 'demo_empty_start_free',
        destinationPath: '/trade',
        placement: 'section',
      });

      if (
        !isAuthenticated &&
        trading?.openAuthModal &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey &&
        event.button === 0
      ) {
        event.preventDefault();
        trading.openAuthModal('signup');
      }
    };

  return (
    <section
      id="demo"
      aria-labelledby="first-trade-demo-heading"
      className="scroll-mt-24 py-14 sm:py-18 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1440px] mx-auto space-y-6 text-left">
        <div role="status" aria-live="polite" className="sr-only">
          {announcement}
        </div>

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00B386]/35 bg-[#00B386]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#008F6B] dark:text-[#00D09C]">
              <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>INTERACTIVE DEMO · NO SIGNUP REQUIRED</span>
            </span>
            <h2 id="first-trade-demo-heading" className={sectionHeading}>
              Try Paper Trading in India — For Free
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
              Experience how stock trading works with ₹1,00,000 in virtual money. Explore delivery
              and intraday orders, simulate price movements, and understand trading charges without
              risking real money.
            </p>
          </div>

          <nav aria-label="Paper trading help links" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold">
            <AppLink
              href="/help/first-paper-trade"
              className="inline-flex items-center gap-1.5 text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>First-Trade Guide</span>
            </AppLink>
            <AppLink
              href="/help/cnc-vs-mis"
              className="inline-flex items-center gap-1.5 text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delivery vs Intraday</span>
            </AppLink>
            <AppLink
              href="/help/paper-trading-charges"
              className="inline-flex items-center gap-1.5 text-[#008F6B] dark:text-[#00D09C] hover:underline"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Trading Charges Explained</span>
            </AppLink>
          </nav>
        </div>

        {/* Main Interactive Dashboard Container */}
        <div className="rounded-3xl border border-[#1E3B2E] bg-[#0C1D16] p-4 sm:p-6 shadow-xl space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <PaperDemoOrderForm
              selectedStock={selectedStock}
              mode={mode}
              effectiveSide={effectiveSide}
              quantityText={quantityText}
              quantityValue={parsedQty.valid ? parsedQty.value : 0}
              estimate={estimate}
              errorMessage={errorMessage}
              hasActivePosition={Boolean(position)}
              availableBalance={positionMetrics ? positionMetrics.availableCash : DEMO_STARTING_CASH}
              onSelectStock={handleSelectStock}
              onSelectMode={handleSelectMode}
              onSelectSide={handleSelectSide}
              onQuantityChange={handleQuantityChange}
              onSelectPresetQty={handleSelectPresetQty}
              onPlaceOrder={handlePlaceOrder}
              onReset={handleReset}
            />

            <div ref={summarySectionRef} className="lg:col-span-6 flex">
              <div className="w-full flex flex-col">
                <PaperDemoTradeSummary
                  position={position}
                  metrics={positionMetrics}
                  priceShiftPct={priceShiftPct}
                  isAuthenticated={isAuthenticated}
                  onSliderInput={setPriceShiftPct}
                  onSliderCommit={commitPriceAdjustment}
                  onQuickMove={handleQuickMove}
                  onReset={handleReset}
                  onEmptyCtaClick={createSignupCtaHandler('empty_state')}
                />
              </div>
            </div>
          </div>

          {position && positionMetrics && (
            <PaperDemoSuccessBanner
              isAuthenticated={isAuthenticated}
              onCtaClick={createSignupCtaHandler('success_banner')}
            />
          )}

          <EducationalDisclaimer
            variant="paper-trading"
            surface="dark"
            compact
            message="This interactive NSE paper trading simulator demo uses fictional sample stocks (APEXIND, NOVATECH, SOLAREX) and simulated prices strictly for educational practice. Tradedia is not registered with SEBI as a stock broker, investment adviser, or research analyst, and prices or charges shown do not represent live NSE market quotes or investment advice."
          />
        </div>
      </div>
    </section>
  );
};
