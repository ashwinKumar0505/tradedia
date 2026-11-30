"""Two-Tier (RAM + Disk) Canonical Snapshot Cache & Tier-Capped View Builders for Swing & Intraday Scanners."""

from datetime import datetime, timedelta
import threading
from typing import Any, Dict, List, Optional, Tuple

from app.config import settings
from app.data.cache import MarketDataCache
from app.engine.strategies import STRATEGY_ENGINE_VERSION
from app.models.market import MarketStatusResponse
from app.models.signals import (
    IntradayScannerResponse,
    SwingScannerResponse,
    SwingSignalItem,
)

_mem_lock = threading.Lock()
_mem_snapshots: Dict[Tuple[str, str, str], Dict[str, Any]] = {}


def _mem_key(cache: MarketDataCache, kind: str, provider_id: str) -> Tuple[str, str, str]:
    return (str(cache.base_dir), kind, provider_id)


def clear_memory_snapshots(cache: Optional[MarketDataCache] = None) -> None:
    """Evict in-memory scanner snapshots (optionally scoped to a specific cache dir)."""
    with _mem_lock:
        if cache is None:
            _mem_snapshots.clear()
            return
        prefix = str(cache.base_dir)
        for key in [k for k in _mem_snapshots if k[0] == prefix]:
            _mem_snapshots.pop(key, None)


def _strip_live_quote_fields(signals: List[SwingSignalItem]) -> List[SwingSignalItem]:
    """Return deep copies with live LTP fields cleared so cached EOD snapshots stay pure."""
    return [
        item.model_copy(
            update={
                "live_price": None,
                "live_price_change_from_signal_pct": None,
                "live_entry_status": None,
                "live_quote_timestamp_ist": None,
            },
            deep=True,
        )
        for item in signals
    ]


def save_swing_snapshot(
    cache: MarketDataCache,
    resp: SwingScannerResponse,
    *,
    provider_id: str,
    req_limit: int,
    base_min_score: float,
    base_signal_type: str,
    now_ist: datetime,
) -> None:
    """Persist clean canonical EOD swing snapshot in RAM (L1) and disk artifact (L2)."""
    clean_resp = resp.model_copy(
        update={
            "signals": _strip_live_quote_fields(resp.signals),
            "locked_signals_count": 0,
            "applied_tier_signal_limit": None,
            "served_from_cache": False,
        },
        deep=True,
    )
    envelope = {
        "provider_id": provider_id,
        "strategy_version": STRATEGY_ENGINE_VERSION,
        "requested_universe_size": int(req_limit),
        "base_min_score": float(base_min_score),
        "base_signal_type": (base_signal_type or "ALL").upper(),
        "cached_at_epoch": float(now_ist.timestamp()),
        "cached_at_ist": now_ist.strftime("%Y-%m-%d %H:%M:%S IST"),
        "response": clean_resp.model_dump(),
    }
    with _mem_lock:
        _mem_snapshots[_mem_key(cache, "swing", provider_id)] = {
            **envelope,
            "_parsed_response": clean_resp,
        }
    cache.save_json_artifact(f"swing_snapshot_{provider_id}", envelope)


def _load_raw_snapshot(
    cache: MarketDataCache,
    kind: str,
    provider_id: str,
    model_cls: Any,
) -> Optional[Tuple[Dict[str, Any], Any]]:
    key = _mem_key(cache, kind, provider_id)
    with _mem_lock:
        entry = _mem_snapshots.get(key)
        if entry is not None and "_parsed_response" in entry:
            return entry, entry["_parsed_response"]

    disk_payload = cache.load_json_artifact(f"{kind}_snapshot_{provider_id}")
    if not isinstance(disk_payload, dict) or not isinstance(disk_payload.get("response"), dict):
        return None
    try:
        parsed = model_cls.model_validate(disk_payload["response"])
    except Exception:
        return None

    with _mem_lock:
        _mem_snapshots[key] = {**disk_payload, "_parsed_response": parsed}
    return disk_payload, parsed


def _swing_snapshot_matches_request(
    meta: Dict[str, Any],
    resp: SwingScannerResponse,
    *,
    provider_id: str,
    req_limit: int,
    threshold: float,
    signal_type_filter: Optional[str],
) -> bool:
    if meta.get("provider_id") != provider_id:
        return False
    if resp.strategy_version != STRATEGY_ENGINE_VERSION:
        return False
    if int(meta.get("requested_universe_size", -1)) != int(req_limit):
        return False
    if float(meta.get("base_min_score", 101.0)) > float(threshold):
        return False
    norm_filter = (signal_type_filter or "ALL").upper()
    cached_filter = str(meta.get("base_signal_type", "ALL")).upper()
    if cached_filter != "ALL" and cached_filter != norm_filter:
        return False
    if resp.status == "PROVIDER_UNAVAILABLE" or resp.total_scanned <= 0:
        return False
    return True


def load_fresh_swing_snapshot(
    cache: MarketDataCache,
    *,
    provider_id: str,
    req_limit: int,
    threshold: float,
    signal_type_filter: Optional[str],
    m_status: MarketStatusResponse,
    now_ist: datetime,
) -> Optional[SwingScannerResponse]:
    """Return canonical EOD swing snapshot if valid for the current completed NSE session."""
    loaded = _load_raw_snapshot(cache, "swing", provider_id, SwingScannerResponse)
    if loaded is None:
        return None
    meta, resp = loaded
    if not _swing_snapshot_matches_request(
        meta,
        resp,
        provider_id=provider_id,
        req_limit=req_limit,
        threshold=threshold,
        signal_type_filter=signal_type_filter,
    ):
        return None

    expected_eod = m_status.last_completed_trading_session_date
    cached_epoch = float(meta.get("cached_at_epoch", 0.0))
    age_sec = now_ist.timestamp() - cached_epoch

    if resp.status == "OK" and resp.data_as_of_date != "N/A" and resp.data_as_of_date >= expected_eod:
        return resp

    cooldown = max(60, int(settings.SWING_SNAPSHOT_RETRY_COOLDOWN_SECONDS))
    if 0.0 <= age_sec < cooldown:
        return resp

    return None


def load_warm_swing_snapshot(
    cache: MarketDataCache,
    *,
    provider_id: str,
    req_limit: int,
    threshold: float,
    signal_type_filter: Optional[str],
) -> Optional[SwingScannerResponse]:
    """Return last valid swing snapshot (even if awaiting daily rollover) for non-blocking pre-warm serving."""
    loaded = _load_raw_snapshot(cache, "swing", provider_id, SwingScannerResponse)
    if loaded is None:
        return None
    meta, resp = loaded
    if not _swing_snapshot_matches_request(
        meta,
        resp,
        provider_id=provider_id,
        req_limit=req_limit,
        threshold=threshold,
        signal_type_filter=signal_type_filter,
    ):
        return None
    return resp


def has_fresh_swing_snapshot_for_session(
    cache: MarketDataCache,
    *,
    provider_id: str,
    req_limit: int,
    m_status: MarketStatusResponse,
    now_ist: datetime,
) -> bool:
    """Return True when the daily 500-stock EOD swing snapshot is already up-to-date (or in cooldown)."""
    return (
        load_fresh_swing_snapshot(
            cache,
            provider_id=provider_id,
            req_limit=req_limit,
            threshold=50.0,
            signal_type_filter="ALL",
            m_status=m_status,
            now_ist=now_ist,
        )
        is not None
    )


def build_swing_response_view(
    canonical_resp: SwingScannerResponse,
    *,
    threshold: float,
    signal_type_filter: Optional[str],
    cap_results: int,
    tier_signal_limit: Optional[int],
    served_from_cache: bool,
    duration_seconds: float,
) -> SwingScannerResponse:
    """Filter, rank, and apply verified tier signal cap over a canonical SwingScannerResponse."""
    norm_filter = (signal_type_filter or "ALL").upper()
    filtered = [
        item
        for item in canonical_resp.signals
        if item.technical_setup_score >= threshold
        and (norm_filter == "ALL" or item.signal_type == norm_filter)
    ]
    matching_total = len(filtered)
    confirmed_cnt = sum(1 for item in filtered if item.signal_type == "CONFIRMED_SIGNAL")
    watchlist_cnt = matching_total - confirmed_cnt

    effective_limit = cap_results if cap_results and cap_results > 0 else matching_total
    if tier_signal_limit is not None:
        effective_limit = min(effective_limit, max(0, int(tier_signal_limit)))

    returned = [item.model_copy(deep=True) for item in filtered[:effective_limit]]
    for idx, item in enumerate(returned, start=1):
        item.rank = idx

    locked_count = (
        max(0, matching_total - len(returned))
        if tier_signal_limit is not None
        else 0
    )

    cov = canonical_resp.scan_coverage.model_copy(
        update={
            "matching_signals_count": matching_total,
            "returned_signals_count": len(returned),
            "applied_result_limit": effective_limit,
        },
        deep=True,
    )
    return canonical_resp.model_copy(
        update={
            "bullish_signals_found": matching_total,
            "confirmed_signals_count": confirmed_cnt,
            "watchlist_signals_count": watchlist_cnt,
            "locked_signals_count": locked_count,
            "applied_tier_signal_limit": tier_signal_limit,
            "served_from_cache": served_from_cache,
            "scan_duration_seconds": round(max(0.0, duration_seconds), 3),
            "scan_coverage": cov,
            "signals": returned,
        },
        deep=True,
    )


def save_intraday_snapshot(
    cache: MarketDataCache,
    resp: IntradayScannerResponse,
    *,
    provider_id: str,
    req_limit: int,
    now_ist: datetime,
) -> None:
    """Persist uncapped intraday scanner snapshot in RAM (L1) and disk artifact (L2)."""
    clean_resp = resp.model_copy(
        update={
            "locked_signals_count": 0,
            "applied_tier_signal_limit": None,
            "served_from_cache": False,
        },
        deep=True,
    )
    envelope = {
        "provider_id": provider_id,
        "strategy_version": STRATEGY_ENGINE_VERSION,
        "requested_universe_size": int(req_limit),
        "scanner_state": resp.scanner_state,
        "session_date": resp.session_date,
        "cached_at_epoch": float(now_ist.timestamp()),
        "cached_at_ist": now_ist.strftime("%Y-%m-%d %H:%M:%S IST"),
        "response": clean_resp.model_dump(),
    }
    with _mem_lock:
        _mem_snapshots[_mem_key(cache, "intraday", provider_id)] = {
            **envelope,
            "_parsed_response": clean_resp,
        }
    cache.save_json_artifact(f"intraday_snapshot_{provider_id}", envelope)


def load_fresh_intraday_snapshot(
    cache: MarketDataCache,
    *,
    provider_id: str,
    req_limit: int,
    m_status: MarketStatusResponse,
    now_ist: datetime,
) -> Optional[IntradayScannerResponse]:
    """Return cached intraday snapshot if fresh for current live window or completed closed session."""
    loaded = _load_raw_snapshot(cache, "intraday", provider_id, IntradayScannerResponse)
    if loaded is None:
        return None
    meta, resp = loaded
    if meta.get("provider_id") != provider_id:
        return None
    if resp.strategy_version != STRATEGY_ENGINE_VERSION:
        return None
    if int(meta.get("requested_universe_size", -1)) != int(req_limit):
        return None
    if resp.status == "PROVIDER_UNAVAILABLE" or resp.total_scanned <= 0:
        return None

    expected_state = "ACTIVE_SCANNING" if m_status.is_market_open else "PAUSED_MARKET_CLOSED"
    if meta.get("scanner_state") != expected_state:
        return None

    cached_epoch = float(meta.get("cached_at_epoch", 0.0))
    age_sec = now_ist.timestamp() - cached_epoch

    if m_status.is_market_open:
        if meta.get("session_date") != m_status.last_trading_session_date:
            return None
        ttl_sec = max(60, int(settings.INTRADAY_REFRESH_SECONDS))
        if 0.0 <= age_sec < ttl_sec:
            return resp
        return None

    if meta.get("session_date") == m_status.last_completed_trading_session_date:
        return resp
    return None


def build_intraday_response_view(
    canonical_resp: IntradayScannerResponse,
    *,
    cap_results: int,
    tier_signal_limit: Optional[int],
    m_status: MarketStatusResponse,
    now_ist: datetime,
    served_from_cache: bool,
) -> IntradayScannerResponse:
    """Slice intraday signals to requested + verified tier cap while preserving full session stats."""
    total_signals = len(canonical_resp.signals)
    effective_limit = cap_results if cap_results and cap_results > 0 else total_signals
    if tier_signal_limit is not None:
        effective_limit = min(effective_limit, max(0, int(tier_signal_limit)))

    returned = [item.model_copy(deep=True) for item in canonical_resp.signals[:effective_limit]]
    locked_count = (
        max(0, total_signals - len(returned))
        if tier_signal_limit is not None
        else 0
    )

    cov = canonical_resp.scan_coverage.model_copy(
        update={
            "returned_signals_count": len(returned),
            "applied_result_limit": effective_limit,
        },
        deep=True,
    )
    next_refresh = (
        (now_ist + timedelta(seconds=settings.INTRADAY_REFRESH_SECONDS)).strftime("%Y-%m-%d %H:%M:%S IST")
        if m_status.is_market_open
        else None
    )
    return canonical_resp.model_copy(
        update={
            "market_status": m_status,
            "next_auto_refresh_ist": next_refresh,
            "locked_signals_count": locked_count,
            "applied_tier_signal_limit": tier_signal_limit,
            "served_from_cache": served_from_cache,
            "scan_coverage": cov,
            "signals": returned,
        },
        deep=True,
    )
