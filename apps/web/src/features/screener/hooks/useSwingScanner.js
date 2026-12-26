import { CheckCircle2, Clock, Layers, TrendingUp } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTrading } from '../../../context/TradingContext';
import { trackScreenerUsage } from '../../../lib/analytics';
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
  computeSwingCounts,
  extractSectors,
  filterSwingSignals,
} from '../utils/screenerHelpers';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import {
  hasDifferentActionableSession,
  SWING_EOD_TOOLTIP,
  SWING_EOD_TOOLTIP_TECHNICAL,
} from '../utils/signalPresentation';
import { useRefreshCooldown } from './useRefreshCooldown';

const SCAN_MIN_CONFIDENCE = 50;
const FULL_UNIVERSE_LIMIT = 500;
const MIN_MANUAL_FEEDBACK_MS = 400;

function loadTierSwingCache(tier) {
  const key = `${CACHE_KEYS.swing}.${tier}`;
  const cached = loadCachedScan(key, CACHE_TTL_MS.swing);
  const reqSize = cached?.data?.scan_coverage?.requested_universe_size;
  if (typeof reqSize === 'number' && reqSize < FULL_UNIVERSE_LIMIT) return null;
  if (cached?.data && isScanCappedBelowTier(cached.data, 'swing', tier)) {
    clearCachedScan(key);
    return null;
  }
  return cached;
}

export function useSwingScanner() {
  const { user, subscriptionTier, planConfig, openUpgradeModal, addToast } = useTrading();
  const userUid = user?.uid || 'guest';
  const cacheKey = `${CACHE_KEYS.swing}.${subscriptionTier}`;
  const [scan, setScan] = useState(() => loadTierSwingCache(subscriptionTier));
  const [loading, setLoading] = useState(false);
  const [loadingMode, setLoadingMode] = useState('scan');
  const [error, setError] = useState('');

  const [minConfidence, setMinConfidence] = useState(SCAN_MIN_CONFIDENCE);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sectorFilter, setSectorFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('confidence_score');
  const [sortDir, setSortDir] = useState('desc');
  const [selectedSignal, setSelectedSignalState] = useState(null);
  const loadedTierRef = useRef(null);

  const setSelectedSignal = (signal) => {
    setSelectedSignalState(signal);
    if (signal) {
      trackScreenerUsage({ screenerMode: 'swing', action: 'signal_inspected' });
    }
  };

  const data = scan?.data;
  const staleWarning = scan?.staleWarning || '';
  const refreshCooldown = useRefreshCooldown(scan?.savedAt, {
    enabled: Boolean(data) && !error && !loading,
  });

  const runScan = async (forceRefresh, trigger = 'manual') => {
    if (trigger === 'manual' && !forceRefresh && refreshCooldown.isCoolingDown) {
      return;
    }
    if (forceRefresh && !planConfig.swingAllowForceRefresh) {
      openUpgradeModal({
        requiredTier: 'advanced',
        featureName: 'On-Demand Screener Data Force Refresh',
        featureDescription:
          'Requesting an immediate upstream market-data refresh before scanning is an Advanced Package feature. Free and Beginner plans scan the latest backend snapshot.',
      });
      return;
    }
    setLoading(true);
    setLoadingMode(forceRefresh ? 'refresh' : 'scan');
    setError('');
    try {
      const scanPromise = api.runSwingScanner({
        universeLimit: FULL_UNIVERSE_LIMIT,
        minConfidence: SCAN_MIN_CONFIDENCE,
        signalType: 'ALL',
        forceRefresh,
      });
      const [res] =
        trigger === 'manual'
          ? await Promise.all([
              scanPromise,
              new Promise((resolve) => setTimeout(resolve, MIN_MANUAL_FEEDBACK_MS)),
            ])
          : [await scanPromise];
      if (isScanCappedBelowTier(res, 'swing', subscriptionTier)) {
        clearCachedScan(cacheKey);
        setScan({ data: res, savedAt: new Date().toISOString(), isAuthentic: true, isStale: false });
      } else {
        setScan(saveCachedScan(cacheKey, res, CACHE_TTL_MS.swing));
      }
      setSelectedSignalState(null);
      if (trigger === 'manual') {
        const asOfLabel = res?.data_as_of_date ? ` (EOD ${shortDate(res.data_as_of_date)})` : '';
        const countLabel =
          typeof res?.bullish_signals_found === 'number'
            ? `${res.bullish_signals_found} Nifty 500 setups`
            : 'Nifty 500 setups';
        addToast('Swing Scan Updated', `Loaded ${countLabel}${asOfLabel}.`, 'success');
      }
      trackScreenerUsage({
        screenerMode: 'swing',
        action: forceRefresh ? 'force_refresh' : 'scan_completed',
        trigger: trigger === 'initial' ? 'initial' : 'manual',
      });
    } catch (err) {
      const msg =
        err.message ||
        'Screener analytics service is currently unreachable. Please retry when the service is online.';
      setError(msg);
      const cached = loadTierSwingCache(subscriptionTier);
      if (cached) {
        setScan({
          ...cached,
          isStale: true,
          staleWarning: `Live scan failed (${msg}). Displaying previously fetched snapshot from ${new Date(
            cached.savedAt
          ).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST.`,
        });
      }
      addToast('Scan Unavailable', msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const scopeKey = `${subscriptionTier}:${userUid}`;
    const cached = loadTierSwingCache(subscriptionTier);
    setScan(cached);
    if (!cached && loadedTierRef.current !== scopeKey) {
      loadedTierRef.current = scopeKey;
      runScan(false, 'initial');
    } else if (cached) {
      loadedTierRef.current = scopeKey;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscriptionTier, userUid]);

  const sectors = useMemo(() => extractSectors(data?.signals), [data]);

  const counts = useMemo(
    () => computeSwingCounts(data?.signals, minConfidence, sectorFilter),
    [data, minConfidence, sectorFilter]
  );

  const rows = useMemo(
    () =>
      filterSwingSignals(data?.signals, {
        minConfidence,
        statusFilter,
        sectorFilter,
        sortBy,
        sortDir,
      }),
    [data, minConfidence, statusFilter, sectorFilter, sortBy, sortDir]
  );

  const onSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  const resetFilters = () => {
    setMinConfidence(SCAN_MIN_CONFIDENCE);
    setStatusFilter('ALL');
    setSectorFilter('ALL');
  };

  const readyCount =
    typeof data?.confirmed_signals_count === 'number'
      ? data.confirmed_signals_count
      : (data?.signals || []).filter((s) => s.signal_type === 'CONFIRMED_SIGNAL').length;
  const visibleRows = rows.slice(0, planConfig.swingMaxSignals);
  const serverLockedCount =
    typeof data?.locked_signals_count === 'number' ? data.locked_signals_count : 0;
  const clientLockedCount = Math.max(0, rows.length - planConfig.swingMaxSignals);
  const lockedCount = Math.max(serverLockedCount, clientLockedCount);
  const nextTier = subscriptionTier === 'free' ? 'beginner' : 'advanced';
  const nextPlan = SUBSCRIPTION_PLANS[nextTier];

  const sebiRegistered = isSebiRegisteredMode();
  const stats = data
    ? [
        {
          icon: Layers,
          label: 'Stocks screened',
          value: data.total_scanned,
          sub:
            data.total_universe_count && data.total_scanned !== data.total_universe_count
              ? `${data.total_scanned} of ${data.total_universe_count} constituent symbols evaluated`
              : `${data.total_scanned} constituent symbols evaluated`,
          hint:
            'Reflects the exact number of symbols with sufficient valid daily OHLCV bars evaluated in this scan run.',
        },
        {
          icon: TrendingUp,
          label: 'Rule-Based Setups',
          value: data.bullish_signals_found,
          sub: 'Matched technical strategy rules',
          tone: 'primary',
        },
        {
          icon: CheckCircle2,
          label: 'Confirmed setups',
          value: readyCount,
          sub: 'All rule conditions aligned',
        },
        {
          icon: Clock,
          label: 'Data as of',
          value: shortDate(data.data_as_of_date),
          sub: sebiRegistered && hasDifferentActionableSession(data.data_as_of_date, data.actionable_session_date)
            ? `Valid for ${shortDate(data.actionable_session_date)} session`
            : scan?.savedAt
              ? `${scan.isStale ? 'Stale snapshot · ' : ''}Screened ${timeAgo(scan.savedAt)}`
              : 'Latest snapshot',
          hint: sebiRegistered ? SWING_EOD_TOOLTIP : SWING_EOD_TOOLTIP_TECHNICAL,
          hintAlign: 'right',
        },
      ]
    : [];

  return {
    planConfig, scan, staleWarning, loading, loadingMode, error,
    minConfidence, setMinConfidence, statusFilter, setStatusFilter,
    sectorFilter, setSectorFilter, sortBy, sortDir,
    selectedSignal, setSelectedSignal, data, runScan, sectors, counts, rows,
    onSort, resetFilters, visibleRows, lockedCount, nextTier, nextPlan, stats,
    refreshCooldown,
  };
}
