import { Lock, PauseCircle, PlayCircle, RefreshCw } from 'lucide-react';
import { EducationalDisclaimer } from '../../../components/common/EducationalDisclaimer';
import { Button } from '../../../components/ui/button';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import MarketStatusBadge from '../components/MarketStatusBadge';
import { IntradayScannerGates } from '../components/IntradayScannerGates';
import { LockedScreenerPreview } from '../components/LockedScreenerPreview';
import ScreenerHeader from '../components/ScreenerHeader';
import ScreenerLayout from '../components/ScreenerLayout';
import { ScreenerStatsGrid } from '../components/ScreenerStatsGrid';
import StockAnalysisDrawer from '../components/StockAnalysisDrawer';
import { IntradayResultsSection } from '../components/IntradayResultsSection';
import { shortDate } from '../utils/format';
import { useIntradayScanner } from '../hooks/useIntradayScanner';

export default function IntradayScannerPage({ marketStatus }) {
  const sebiRegistered = isSebiRegisteredMode();
  const model = useIntradayScanner(marketStatus);
  const {
    planConfig, scan, loading, error, statusFilter, setStatusFilter,
    minConfidence, setMinConfidence, sectorFilter, setSectorFilter,
    selectedSignal, setSelectedSignal, isLocked, data, effectiveMarketStatus,
    isMarketOpen, fetchSignals, sectors, counts, rows, resetFilters,
    mm, ss, visibleRows, lockedCount, B, A, stats, refreshCooldown,
  } = model;

  return (
    <ScreenerLayout
      header={
        <ScreenerHeader
          eyebrow={`15-Minute Setups · ${planConfig.name}`}
          title={sebiRegistered ? 'Intraday Signals' : 'Intraday Technical Screener'}
          description="Explore rule-based 15-minute technical setups identified through VWAP, volume trends, intraday momentum and historical backtesting."
          methodologyNote="Scans the 100 most liquid Nifty stocks on 15-minute candles using VWAP breakouts, relative volume surges, and intraday momentum."
          actions={
            !isLocked ? (
              <div className="flex flex-col items-start md:items-end gap-1.5">
                <Button
                  variant="unstyled"
                  size="unstyled"
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => fetchSignals(true, 'manual')}
                  disabled={loading || refreshCooldown.isCoolingDown}
                  aria-busy={loading}
                >
                  <RefreshCw size={14} className={loading ? 'spin' : ''} />
                  <span>
                    {loading
                      ? isMarketOpen
                        ? 'Refreshing signals…'
                        : 'Reloading session…'
                      : isMarketOpen
                      ? 'Refresh now'
                      : 'Reload last session'}
                  </span>
                </Button>
                {refreshCooldown.isCoolingDown && !loading && (
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">
                    {refreshCooldown.helperText}
                  </span>
                )}
              </div>
            ) : (
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => fetchSignals(true)}
              >
                <Lock size={14} />
                <span>Unlock Intraday</span>
              </Button>
            )
          }
        />
      }
      statusBar={
        <MarketStatusBadge
          marketStatus={effectiveMarketStatus}
          lastUpdatedIso={!isLocked ? scan?.savedAt : undefined}
          sessionDateLabel={data?.session_date ? shortDate(data.session_date) : undefined}
          extra={
            <div className="sc-autorefresh-chip">
              {!planConfig.intradayAutoRefresh ? (
                <span>Manual refresh · Auto-refresh on Advanced</span>
              ) : isMarketOpen ? (
                <span className="text-up inline-flex items-center gap-1.25">
                  <PlayCircle size={13} />
                  Auto-refresh in <strong>{mm}:{ss}</strong>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.25">
                  <PauseCircle size={13} />
                  Real-time updates paused
                </span>
              )}
            </div>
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
                onClick={() => fetchSignals(false)}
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
                onClick={() => fetchSignals(true)}
              >
                Refresh
              </Button>
            </div>
          )}
          {data && !isMarketOpen && (
            <div className="alert alert-info">
              <PauseCircle size={16} />
              <span>
                <strong>Market Closed:</strong> Real-time updates are paused. Showing{' '}
                {sebiRegistered ? 'historical signals' : 'technical setups'} from the last trading
                session (<strong>{shortDate(data.session_date)}</strong>) — these are not live{' '}
                {sebiRegistered ? 'signals' : 'setups'}.
              </span>
            </div>
          )}
        </>
      }
      stats={!isLocked ? <ScreenerStatsGrid stats={stats} loading={loading && !data} /> : null}
      gate={
        <IntradayScannerGates
          isLocked={isLocked}
          data={data}
          loading={loading}
          lockedCount={lockedCount}
          planConfig={planConfig}
          B={B}
          A={A}
        />
      }
      disclaimer={<EducationalDisclaimer variant="intraday-screener" compact />}
    >
      {isLocked ? (
        <section className="card sc-results-card">
          <LockedScreenerPreview mode="intraday" />
        </section>
      ) : (
        <IntradayResultsSection
          isMarketOpen={isMarketOpen}
          data={data}
          rows={rows}
          visibleRows={visibleRows}
          loading={loading}
          minConfidence={minConfidence}
          setMinConfidence={setMinConfidence}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          counts={counts}
          sectors={sectors}
          sectorFilter={sectorFilter}
          setSectorFilter={setSectorFilter}
          fetchSignals={fetchSignals}
          resetFilters={resetFilters}
          selectedSignal={selectedSignal}
          setSelectedSignal={setSelectedSignal}
        />
      )}

      <StockAnalysisDrawer
        signal={selectedSignal}
        mode="intraday"
        asOfLabel={
          data?.session_date
            ? `${isMarketOpen ? 'Live session' : 'Last session'}: ${shortDate(data.session_date)}`
            : undefined
        }
        onClose={() => setSelectedSignal(null)}
      />
    </ScreenerLayout>
  );
}
