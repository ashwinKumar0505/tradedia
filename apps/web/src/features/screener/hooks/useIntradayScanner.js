import { Activity, Clock, Layers, Target } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTrading } from '../../../context/TradingContext';
import { trackScreenerUsage } from '../../../lib/analytics';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import { SUBSCRIPTION_PLANS } from '../../../lib/subscription';
import { api } from '../api/client';
import { shortDate, timeAgo } from '../utils/format';
import {
  CACHE_KEYS,
  CACHE_TTL_MS,
  clearCachedScan,
  isScanCappedBelowTier,
  loadCachedScan,
  saveCachedScan,
} from '../utils/scanCache';
import {
  computeIntradayCounts,
  extractSectors,
  filterIntradaySignals,
} from '../utils/screenerHelpers';
import { isIntradayLiveSession, isIntradaySignalOpen } from '../utils/signalPresentation';
import { useRefreshCooldown } from './useRefreshCooldown';

const MIN_MANUAL_FEEDBACK_MS = 400;

function loadTierIntradayCache(tier) {
  const key = `${CACHE_KEYS.intraday}.${tier}`;
  const cached = loadCachedScan(key, CACHE_TTL_MS.intraday);
  if (cached?.data && isScanCappedBelowTier(cached.data, 'intraday', tier)) {
    clearCachedScan(key);
    return null;
  }
  return cached;
}

export function useIntradayScanner(marketStatus) {
  const { user, subscriptionTier, planConfig, openUpgradeModal, addToast } = useTrading();
  const userUid = user?.uid || 'guest';
  const cacheKey = `${CACHE_KEYS.intraday}.${subscriptionTier}`;
  const [scan, setScan] = useState(() => loadTierIntradayCache(subscriptionTier));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const sebiRegistered = isSebiRegisteredMode();
  const [statusFilter, setStatusFilterState] = useState(() =>
    sebiRegistered && isIntradayLiveSession(marketStatus, scan?.data) ? 'OPEN' : 'ALL'
  );
  const [minConfidence, setMinConfidence] = useState(50);
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [selectedSignal, setSelectedSignalState] = useState(null);
  const [now, setNow] = useState(Date.now());
  const loadingRef = useRef(false);
  const hasManualStatusSelectionRef = useRef(false);

  const setSelectedSignal = (signal) => {
    setSelectedSignalState(signal);
    if (signal) {
      trackScreenerUsage({ screenerMode: 'intraday', action: 'signal_inspected' });
    }
  };

  const isLocked = planConfig.intradayAccess === 'locked';
  const data = isLocked ? null : scan?.data;
  const staleWarning = !isLocked ? scan?.staleWarning || '' : '';
  const effectiveMarketStatus = marketStatus || data?.market_status;
  const isMarketOpen = isIntradayLiveSession(marketStatus, data);
  const interval = (effectiveMarketStatus?.intraday_refresh_interval_seconds || 900) * 1000;
  const refreshCooldown = useRefreshCooldown(scan?.savedAt, {
    enabled: !isLocked && Boolean(data) && !error && !loading,
  });

  const setStatusFilter = (nextStatus) => {
    hasManualStatusSelectionRef.current = true;
    setStatusFilterState(nextStatus);
  };

  useEffect(() => {
    if (!sebiRegistered) {
      setStatusFilterState('ALL');
      return;
    }
    if (hasManualStatusSelectionRef.current) return;
    setStatusFilterState(isMarketOpen ? 'OPEN' : 'ALL');
  }, [isMarketOpen, sebiRegistered]);

  const fetchSignals = async (forceRefresh = false, source = 'manual') => {
    if (isLocked) {
      openUpgradeModal({
        requiredTier: 'beginner',
        featureName: '15-Minute Intraday Stock Screener',
        featureDescription: sebiRegistered
          ? 'Access rule-based 15-minute intraday setups with reference entry price, target, stop-loss, and session status tracking.'
          : 'Access rule-based 15-minute intraday technical setups with AI Confidence Score, Session VWAP context, and strategy reasoning.',
      });
      return;
    }
    if (loadingRef.current) return;
    if (source === 'manual' && refreshCooldown.isCoolingDown) return;
    loadingRef.current = true;
    setLoading(true);
    setError('');
    try {
      const scanPromise = api.runIntradayScanner({
        universeLimit: 100,
        forceRefresh: isMarketOpen ? forceRefresh : false,
        includeLastSession: true,
      });
      const [res] =
        source === 'manual'
          ? await Promise.all([
              scanPromise,
              new Promise((resolve) => setTimeout(resolve, MIN_MANUAL_FEEDBACK_MS)),
            ])
          : [await scanPromise];
      if (isScanCappedBelowTier(res, 'intraday', subscriptionTier)) {
        clearCachedScan(cacheKey);
        setScan({ data: res, savedAt: new Date().toISOString(), isAuthentic: true, isStale: false });
      } else {
        setScan(saveCachedScan(cacheKey, res, CACHE_TTL_MS.intraday));
      }
      if (source === 'manual') {
        const sessionLabel = res?.session_date ? ` (${shortDate(res.session_date)})` : '';
        const totalFound =
          (typeof res?.active_signals_count === 'number' ? res.active_signals_count : 0) +
          (typeof res?.completed_trades_count === 'number' ? res.completed_trades_count : 0);
        addToast(
          isMarketOpen ? 'Intraday Setups Refreshed' : 'Last Session Reloaded',
          isMarketOpen
            ? `Loaded ${totalFound} 15-minute intraday setups${sessionLabel}.`
            : `Reloaded ${totalFound} session setups${sessionLabel}.`,
          'success'
        );
      }
      if (source !== 'auto_refresh') {
        trackScreenerUsage({
          screenerMode: 'intraday',
          action: 'scan_completed',
          trigger: source === 'initial' ? 'initial' : 'manual',
        });
      }
    } catch (err) {
      const msg =
        err.message ||
        'Intraday screener service is currently unreachable. Please retry when the service is online.';
      setError(msg);
      const cached = loadTierIntradayCache(subscriptionTier);
      if (cached) {
        setScan({
          ...cached,
          isStale: true,
          staleWarning: `Live intraday refresh failed (${msg}). Showing previously fetched snapshot from ${new Date(
            cached.savedAt
          ).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST.`,
        });
      }
      addToast('Intraday Scan Unavailable', msg, 'error');
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    const cached = loadTierIntradayCache(subscriptionTier);
    setScan(cached);
    if (!cached && !isLocked) fetchSignals(false, 'initial');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLocked, subscriptionTier, userUid]);

  useEffect(() => {
    if (!isMarketOpen || !planConfig.intradayAutoRefresh) return undefined;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [isMarketOpen, planConfig.intradayAutoRefresh]);

  const lastAt = scan ? new Date(scan.savedAt).getTime() : 0;
  const secondsLeft = Math.max(0, Math.ceil((lastAt + interval - now) / 1000));

  useEffect(() => {
    const isVisible = typeof document === 'undefined' || !document.hidden;
    if (isMarketOpen && planConfig.intradayAutoRefresh && scan && secondsLeft === 0 && !loadingRef.current && isVisible) {
      fetchSignals(false, 'auto_refresh');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMarketOpen, planConfig.intradayAutoRefresh, secondsLeft]);

  const sectors = useMemo(() => extractSectors(data?.signals), [data]);
  const counts = useMemo(
    () => computeIntradayCounts(data?.signals, minConfidence, sectorFilter),
    [data, minConfidence, sectorFilter]
  );
  const effectiveStatusFilter = sebiRegistered ? statusFilter : 'ALL';
  const rows = useMemo(
    () =>
      filterIntradaySignals(data?.signals, {
        minConfidence,
        statusFilter: effectiveStatusFilter,
        sectorFilter,
      }),
    [data, minConfidence, effectiveStatusFilter, sectorFilter]
  );

  const resetFilters = () => {
    hasManualStatusSelectionRef.current = true;
    setMinConfidence(50);
    setStatusFilterState('ALL');
    setSectorFilter('ALL');
  };

  const closed = (data?.signals || []).filter((s) => !isIntradaySignalOpen(s));
  const wins = closed.filter((s) => (s.pnl_pct ?? 0) > 0).length;
  const mm = Math.floor(secondsLeft / 60);
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const visibleRows = rows.slice(0, planConfig.intradayMaxSignals);
  const serverLockedCount =
    typeof data?.locked_signals_count === 'number' ? data.locked_signals_count : 0;
  const clientLockedCount = Math.max(0, rows.length - planConfig.intradayMaxSignals);
  const lockedCount = Math.max(serverLockedCount, clientLockedCount);
  const { beginner: B, advanced: A } = SUBSCRIPTION_PLANS;

  const totalMatchedCount =
    (typeof data?.active_signals_count === 'number' ? data.active_signals_count : 0) +
    (typeof data?.completed_trades_count === 'number' ? data.completed_trades_count : 0);

  const stats = data
    ? sebiRegistered
      ? [
          {
            icon: Layers,
            label: 'Stocks scanned',
            value: data.total_scanned,
            sub: `${data.total_scanned} liquid NSE symbols evaluated`,
            hint: 'Reflects the actual number of symbols evaluated on 15-minute bars during this scan run.',
          },
          {
            icon: Activity,
            label: 'Open setups',
            value: data.active_signals_count,
            sub: isMarketOpen ? 'Active in current session' : 'Open at last session close',
            tone: 'primary',
          },
          {
            icon: Target,
            label: 'Modelled outcomes',
            value: data.completed_trades_count,
            sub: closed.length ? `${wins} of ${closed.length} hit modelled target` : 'None yet',
            hint: 'Outcomes walk subsequent 15m bars (stop-first on ambiguous bars) and do not represent live user executions.',
          },
          {
            icon: Clock,
            label: 'Session date',
            value: shortDate(data.session_date),
            sub: scan?.savedAt
              ? `${scan.isStale ? 'Stale · ' : ''}Updated ${timeAgo(scan.savedAt)}`
              : isMarketOpen
                ? 'Active session'
                : 'Previous session',
          },
        ]
      : [
          {
            icon: Layers,
            label: 'Stocks scanned',
            value: data.total_scanned,
            sub: `${data.total_scanned} liquid NSE symbols evaluated`,
            hint: 'Reflects the actual number of symbols evaluated on 15-minute bars during this scan run.',
          },
          {
            icon: Activity,
            label: 'Matching setups',
            value: totalMatchedCount || (data.signals?.length || 0),
            sub: isMarketOpen ? 'Matched 15-min technical rules' : 'Matched in last session',
            tone: 'primary',
          },
          {
            icon: Clock,
            label: 'Session date',
            value: shortDate(data.session_date),
            sub: scan?.savedAt
              ? `${scan.isStale ? 'Stale · ' : ''}Updated ${timeAgo(scan.savedAt)}`
              : isMarketOpen
                ? 'Active session'
                : 'Previous session',
          },
        ]
    : [];

  return {
    planConfig, scan, staleWarning, loading, error,
    statusFilter: effectiveStatusFilter, setStatusFilter, minConfidence, setMinConfidence,
    sectorFilter, setSectorFilter, selectedSignal, setSelectedSignal,
    isLocked, data, effectiveMarketStatus, isMarketOpen, fetchSignals,
    sectors, counts, rows, resetFilters, mm, ss,
    visibleRows, lockedCount, B, A, stats, refreshCooldown,
  };
}
