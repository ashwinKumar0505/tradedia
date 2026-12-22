import { RefreshCw, Sparkles } from 'lucide-react';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';
import { Button } from '../../../components/ui/button';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import { HeroChartIllustration } from '../components/Illustrations';
import MarketStatusBadge from '../components/MarketStatusBadge';
import PremiumFeatureGate from '../components/PremiumFeatureGate';
import ScreenerHeader from '../components/ScreenerHeader';
import ScreenerLayout from '../components/ScreenerLayout';
import { ScreenerStatsGrid } from '../components/ScreenerStatsGrid';
import StockAnalysisDrawer from '../components/StockAnalysisDrawer';
import { SwingResultsSection } from '../components/SwingResultsSection';
import { Hint } from '../components/ui';
import { shortDate } from '../utils/format';
import {
  hasDifferentActionableSession,
  SWING_EOD_TOOLTIP,
  SWING_EOD_TOOLTIP_TECHNICAL,
} from '../utils/signalPresentation';
import { useSwingScanner } from '../hooks/useSwingScanner';

export default function SwingScannerPage({ marketStatus }) {
  const sebiRegistered = isSebiRegisteredMode();
  const model = useSwingScanner();
  const {
    planConfig, scan, loading, loadingMode, error, minConfidence, setMinConfidence,
    statusFilter, setStatusFilter, sectorFilter, setSectorFilter, sortBy, sortDir,
    selectedSignal, setSelectedSignal, data, runScan, sectors, counts, rows,
    onSort, resetFilters, visibleRows, lockedCount, nextTier, nextPlan, stats,
    refreshCooldown,
  } = model;

  const hasActionableSession = hasDifferentActionableSession(
    data?.data_as_of_date,
    data?.actionable_session_date
  );
  const asOfShort = data?.data_as_of_date ? shortDate(data.data_as_of_date) : '';
  const actionableShort = hasActionableSession ? shortDate(data?.actionable_session_date) : '';
  const eodTooltip = sebiRegistered ? SWING_EOD_TOOLTIP : SWING_EOD_TOOLTIP_TECHNICAL;

  return (
    <ScreenerLayout
      header={
        <ScreenerHeader
          eyebrow="Multi-Day Setups · Nifty 500"
          title="Swing Technical Screener"
          description="Explore rule-based multi-day technical setups identified through chart patterns, quantitative indicators, historical backtesting and AI-assisted analysis."
          methodologyNote="Screens Nifty 500 equities using trend alignment, volume confirmation, and 2-year backtested candlestick & breakout patterns."
          illustration={<HeroChartIllustration />}
          actions={
            <div className="flex flex-col items-start md:items-end gap-1.5">
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => runScan(false, 'manual')}
                disabled={loading || refreshCooldown.isCoolingDown}
                aria-busy={loading}
              >
                {loading ? (
                  <RefreshCw size={15} className="spin" />
                ) : (
                  <Sparkles size={15} />
                )}
                <span>{loading ? 'Screening stocks…' : 'Scan Nifty 500'}</span>
              </Button>
              {refreshCooldown.isCoolingDown && !loading && (
                <span className="text-[11px] font-medium text-[var(--text-muted)]">
                  {refreshCooldown.helperText}
                </span>
              )}
            </div>
          }
        />
      }
      statusBar={
        <MarketStatusBadge
          marketStatus={marketStatus}
          lastUpdatedIso={scan?.savedAt}
          contextNote={
            sebiRegistered && hasActionableSession ? (
              <>
                EOD signals from <strong>{asOfShort}</strong> · Valid for{' '}
                <strong>{actionableShort}</strong> session
              </>
            ) : null
          }
          extra={
            data ? (
              <span className="sc-freshness-tag sc-freshness-with-hint">
                <span>
                  Prices as of <strong>{asOfShort}</strong>
                </span>
                <Hint text={eodTooltip} align="right" />
              </span>
            ) : null
          }
        />
      }
      alerts={
        <>
          {error && (
            <div className="alert alert-error sc-alert-retry">
              <span>{error}</span>
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => runScan(false)}
              >
                Retry
              </Button>
            </div>
          )}
          {model.staleWarning && !error && (
            <div className="alert alert-info sc-alert-retry">
              <span>{model.staleWarning}</span>
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => runScan(false)}
              >
                Refresh Scan
              </Button>
            </div>
          )}
        </>
      }
      stats={<ScreenerStatsGrid stats={stats} loading={loading && !data} />}
      gate={
        lockedCount > 0 && nextTier ? (
          <PremiumFeatureGate
            requiredTier={nextTier}
            title={`Unlock ${lockedCount} More Swing Setups`}
            description={`Your ${planConfig.name} shows the top ${planConfig.swingMaxSignals} Nifty 500 swing setups per scan. Upgrade to ${nextPlan.name} for ${
              nextTier === 'advanced' ? 'all matching Nifty 500 setups' : `up to ${nextPlan.swingMaxSignals} setups`
            }.`}
            benefits={
              nextTier === 'beginner'
                ? [
                    `Up to ${nextPlan.swingMaxSignals} Nifty 500 swing setups per scan (vs ${planConfig.swingMaxSignals} today)`,
                    '5x intraday paper trading, SL/SL-M orders & ₹10,00,000 capital',
                    'Unlimited Guess the Chart practice & Survival mode',
                  ]
                : [
                    'Full Nifty 500 swing screener (all matching setups)',
                    sebiRegistered
                      ? 'Live entry-zone tracking across every swing setup'
                      : 'Confirmed & Watchlist technical breakout setups across Nifty 500',
                    'Unlimited rule-based stock analysis & 2-year strategy backtests',
                  ]
            }
          />
        ) : null
      }
      disclaimer={<EducationalDisclaimer variant="swing-screener" compact />}
    >
      <SwingResultsSection
        data={data}
        loading={loading}
        loadingMode={loadingMode}
        rows={rows}
        visibleRows={visibleRows}
        lockedCount={lockedCount}
        minConfidence={minConfidence}
        setMinConfidence={setMinConfidence}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        counts={counts}
        sectors={sectors}
        sectorFilter={sectorFilter}
        setSectorFilter={setSectorFilter}
        sortBy={sortBy}
        sortDir={sortDir}
        onSort={onSort}
        runScan={runScan}
        resetFilters={resetFilters}
        selectedSignal={selectedSignal}
        setSelectedSignal={setSelectedSignal}
      />

      <StockAnalysisDrawer
        signal={selectedSignal}
        mode="swing"
        asOfLabel={
          asOfShort
            ? sebiRegistered && hasActionableSession
              ? `EOD close ${asOfShort} · Valid for ${actionableShort} session`
              : `Prices as of ${asOfShort}`
            : undefined
        }
        onClose={() => setSelectedSignal(null)}
      />
    </ScreenerLayout>
  );
}
