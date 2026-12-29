import { BarChart3, CheckCircle2, LineChart } from 'lucide-react';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';
import { ProductVideoModalButton } from '../../../components/common/ProductVideoModalButton';
import { Button } from '../../../components/ui/button';
import { PRODUCT_VIDEOS } from '../../../data/productVideos';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import { AnalysisAdvanced } from '../components/AnalysisAdvanced';
import { AnalysisOverview } from '../components/AnalysisOverview';
import { AnalysisSearch } from '../components/AnalysisSearch';
import { AnalysisViewControls } from '../components/AnalysisViewControls';
import DataLoader from '../components/DataLoader';
import FinancialsSection from '../components/FinancialsSection';
import { SearchIllustration } from '../components/Illustrations';
import { LockedAnalysisPreview } from '../components/LockedAnalysisPreview';
import MarketStatusBadge from '../components/MarketStatusBadge';
import PriceChart from '../components/PriceChart';
import ScreenerHeader from '../components/ScreenerHeader';
import ScreenerLayout from '../components/ScreenerLayout';
import { SectionCard } from '../components/ui';
import { useStockAnalysis } from '../hooks/useStockAnalysis';

export default function StockAnalysisPage({ marketStatus }) {
  const sebiRegistered = isSebiRegisteredMode();
  const model = useStockAnalysis();
  const {
    subscriptionTier,
    planConfig,
    usageQuota,
    openUpgradeModal,
    loading,
    loadingSym,
    error,
    lastAttemptSym,
    load,
    a,
    isAdvanced,
    B,
  } = model;

  return (
    <ScreenerLayout
      header={
        <ScreenerHeader
          eyebrow="Deep-Dive Research · Nifty 500"
          title="Stock Analysis"
          description="Explore price charts, technical indicators, financial performance, historical backtesting and AI-assisted analysis."
          methodologyNote="Combines 2-year historical backtested patterns, multi-indicator chart analysis, and quarterly/annual financial trends."
          actions={
            <ProductVideoModalButton
              video={PRODUCT_VIDEOS.stockAnalysis}
              label="Watch 2-Min Guide"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CFDCD5] dark:border-[#2C4538] bg-white dark:bg-[#111C17] px-3.5 py-2 text-xs font-bold text-[#15241D] dark:text-white hover:border-[#00B386] dark:hover:border-[#00D09C] transition-colors cursor-pointer"
            />
          }
        />
      }
      statusBar={
        <MarketStatusBadge
          marketStatus={marketStatus}
          lastUpdatedIso={a?.data_as_of_date}
          extra={
            planConfig.analysisDailyLimit < 999 ? (
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                onClick={() =>
                  openUpgradeModal({
                    requiredTier: subscriptionTier === 'free' ? 'beginner' : 'advanced',
                    featureName: 'More Daily Stock Analyses',
                    featureDescription: `Upgrade to Beginner for ${B.analysisDailyLimit} analyses/day or Advanced for Unlimited daily analyses and 2-year strategy backtests.`,
                  })
                }
                className={`analysis-quota-pill ${
                  usageQuota.analysisSearchesCount >= planConfig.analysisDailyLimit ? 'is-exhausted' : ''
                }`}
                title="Click to upgrade your daily Stock Analysis quota"
              >
                <span className="quota-dot" />
                <span>
                  Daily Analysis:{' '}
                  <strong>
                    {usageQuota.analysisSearchesCount} / {planConfig.analysisDailyLimit}
                  </strong>{' '}
                  used
                </span>
                <span className="quota-tier-tag">{planConfig.name}</span>
              </Button>
            ) : null
          }
        />
      }
      alerts={
        <>
          {error && (
            <div className="alert alert-error sc-alert-retry">
              <span>{error}</span>
              {lastAttemptSym && (
                <Button variant="unstyled" size="unstyled" type="button" className="btn btn-outline btn-sm" onClick={() => load(lastAttemptSym, true)}>
                  Retry
                </Button>
              )}
            </div>
          )}
          {model.staleWarning && !error && (
            <div className="alert alert-info sc-alert-retry">
              <span>{model.staleWarning}</span>
              {a?.symbol && (
                <Button variant="unstyled" size="unstyled" type="button" className="btn btn-outline btn-sm" onClick={() => load(a.symbol, true)}>
                  Refresh
                </Button>
              )}
            </div>
          )}
        </>
      }
    >
      <AnalysisSearch {...model} />
      {loading ? (
        <section className="card">
          <DataLoader
            title={`Analysing ${loadingSym}…`}
            subtitle="Reading two years of price history and checking technical signals."
            stages={[
              'Loading price history',
              'Checking trends and averages',
              'Looking for chart patterns',
              sebiRegistered
                ? 'Building the buy / sell plan'
                : 'Computing AI Confidence Score & technical summary',
            ]}
          />
        </section>
      ) : !a ? (
        <>
        <section className="card sc-empty-analysis">
          <div className="sc-empty-illus">
            <SearchIllustration />
          </div>
          <div className="sc-empty-copy">
            <h3>Analyse Any Nifty 500 Stock</h3>
            <p>
              Search for a company to explore its chart, technical indicators, financial performance, and available
              trading insights.
            </p>
            <div className="placeholder-points">
              <span><CheckCircle2 size={14} /> Technical Analysis</span>
              <span><LineChart size={14} /> Price Charts</span>
              <span><BarChart3 size={14} /> Financial Insights</span>
            </div>
            <div className="sc-empty-examples">
              <Button variant="unstyled" size="unstyled" type="button" className="btn btn-outline btn-sm" onClick={() => load('RELIANCE')}>
                Try RELIANCE
              </Button>
              <Button variant="unstyled" size="unstyled" type="button" className="btn btn-outline btn-sm" onClick={() => load('TCS')}>
                Try TCS
              </Button>
            </div>
          </div>
        </section>
        <EducationalDisclaimer variant="stock-analysis" compact />
        </>
      ) : (
        <>
          <AnalysisViewControls {...model} />
          <AnalysisOverview {...model} />
          <EducationalDisclaimer variant="stock-analysis" compact />
          <SectionCard
            title={<><LineChart size={18} /> Price Chart & Indicators</>}
            subtitle="Daily prices with moving average lines. Hover over the chart to inspect each session."
          >
            <PriceChart
              bars={a.recent_price_bars}
              stopLoss={sebiRegistered ? a.stop_loss : undefined}
              target1={sebiRegistered ? a.projected_target_1 : undefined}
              showMomentum={isAdvanced}
            />
          </SectionCard>

          {planConfig.analysisAllowFinancialsAndLevels ? (
            <FinancialsSection symbol={a.symbol} />
          ) : (
            <LockedAnalysisPreview variant="financials" symbol={a.symbol} />
          )}

          {isAdvanced && !planConfig.analysisAllowAdvancedMode && (
            <LockedAnalysisPreview variant="advanced" symbol={a.symbol} />
          )}

          <AnalysisAdvanced {...model} />
        </>
      )}
    </ScreenerLayout>
  );
}
