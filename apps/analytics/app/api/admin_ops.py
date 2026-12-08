"""Narrow authenticated internal operational status endpoint for Tradedia Admin Operations."""

from datetime import datetime
from typing import Any, Dict, Optional
from fastapi import APIRouter, Depends, Request

from app.api.auth import enforce_entitlement, enforce_rate_limit, resolve_auth_context
from app.config import settings
from app.data.cache import market_cache
from app.data.nse_calendar import get_market_status, get_now_ist
from app.data.provider import data_provider
from app.engine.scanner_ops_state import get_scanner_ops_state, sanitize_ops_error
from app.models.common import AuthContext
from app.runtime_memory import get_process_memory_mb

internal_ops_router = APIRouter(prefix="/api/v1/internal", tags=["Internal Operations"])


def _extract_coverage(resp: Optional[Dict[str, Any]]) -> Dict[str, Optional[Any]]:
    if not isinstance(resp, dict):
        return {
            "stocks_analyzed": None,
            "stocks_attempted": None,
            "eligible_universe_size": None,
            "coverage_pct": None,
            "signals_count": None,
        }
    cov = resp.get("scan_coverage") if isinstance(resp.get("scan_coverage"), dict) else {}
    signals = resp.get("signals")
    return {
        "stocks_analyzed": cov.get("stocks_analyzed", resp.get("total_scanned")),
        "stocks_attempted": cov.get("stocks_attempted"),
        "eligible_universe_size": cov.get("eligible_universe_size", resp.get("total_universe_count")),
        "coverage_pct": cov.get("coverage_pct"),
        "signals_count": len(signals) if isinstance(signals, list) else cov.get("matching_signals_count"),
    }


def _evaluate_swing_health(provider_id: str, m_status: Any, runtime_slot: Dict[str, Any]) -> Dict[str, Any]:
    snap = market_cache.load_json_artifact(f"swing_snapshot_{provider_id}")
    snap_resp = snap.get("response") if isinstance(snap, dict) and isinstance(snap.get("response"), dict) else None
    latest = market_cache.load_json_artifact(f"latest_swing_scan_{provider_id}")
    latest_resp = latest if isinstance(latest, dict) else None

    expected_eod = m_status.last_completed_trading_session_date
    usable_ts = snap_resp.get("scan_timestamp_ist") if snap_resp else None
    usable_date = snap_resp.get("data_as_of_date") if snap_resp else None

    latest_ts = runtime_slot.get("last_attempted_at_ist") or (latest_resp.get("scan_timestamp_ist") if latest_resp else usable_ts)
    latest_status = runtime_slot.get("last_attempt_status") or (latest_resp.get("status") if latest_resp else (snap_resp.get("status") if snap_resp else None))

    latest_error = runtime_slot.get("last_error")
    if not latest_error and latest_resp and latest_resp.get("status") == "PROVIDER_UNAVAILABLE":
        latest_error = sanitize_ops_error("Latest swing scan failed: market data provider unavailable.")

    if snap_resp is None or (snap_resp.get("total_scanned", 0) <= 0):
        freshness = "UNAVAILABLE"
        status = "FAILED" if latest_status == "PROVIDER_UNAVAILABLE" else "NO_DATA"
    else:
        is_current = bool(usable_date and usable_date != "N/A" and usable_date >= expected_eod)
        is_stale_flag = bool(snap_resp.get("is_stale"))
        freshness = "FRESH" if (is_current and not is_stale_flag) else "STALE"
        if latest_status == "PROVIDER_UNAVAILABLE":
            status = "DEGRADED"
        elif freshness == "STALE":
            status = "STALE"
        else:
            # Empty signals with analyzed stocks > 0 is healthy, not a failure
            status = "HEALTHY"

    cov = _extract_coverage(snap_resp or latest_resp)
    return {
        "kind": "swing",
        "status": status,
        "freshness": freshness,
        "last_successful_scan_at_ist": usable_ts,
        "last_successful_session_date": usable_date if usable_date != "N/A" else None,
        "latest_attempted_scan_at_ist": latest_ts,
        "latest_attempt_status": latest_status,
        **cov,
        "latest_error": latest_error,
    }


def _evaluate_intraday_health(
    provider_id: str,
    m_status: Any,
    now_ist: datetime,
    runtime_slot: Dict[str, Any],
) -> Dict[str, Any]:
    snap = market_cache.load_json_artifact(f"intraday_snapshot_{provider_id}")
    snap_resp = snap.get("response") if isinstance(snap, dict) and isinstance(snap.get("response"), dict) else None
    latest = market_cache.load_json_artifact(f"latest_intraday_scan_{provider_id}")
    latest_resp = latest if isinstance(latest, dict) else None

    usable_ts = snap_resp.get("scan_timestamp_ist") if snap_resp else None
    usable_session = snap_resp.get("session_date") if snap_resp else None
    cached_epoch = float(snap.get("cached_at_epoch", 0.0)) if isinstance(snap, dict) else 0.0

    latest_ts = runtime_slot.get("last_attempted_at_ist") or (latest_resp.get("scan_timestamp_ist") if latest_resp else usable_ts)
    latest_status = runtime_slot.get("last_attempt_status") or (latest_resp.get("status") if latest_resp else (snap_resp.get("status") if snap_resp else None))

    latest_error = runtime_slot.get("last_error")
    if not latest_error and latest_resp and latest_resp.get("status") == "PROVIDER_UNAVAILABLE":
        latest_error = sanitize_ops_error("Latest intraday scan failed: market data provider unavailable.")

    is_open = bool(m_status.is_market_open)
    if not is_open:
        if snap_resp is None or snap_resp.get("total_scanned", 0) <= 0:
            freshness = "UNAVAILABLE"
        elif usable_session == m_status.last_completed_trading_session_date:
            freshness = "CURRENT_SESSION_CLOSED"
        else:
            freshness = "STALE"
        status = "MARKET_CLOSED"
    elif snap_resp is None or snap_resp.get("total_scanned", 0) <= 0:
        freshness = "UNAVAILABLE"
        status = "FAILED" if latest_status == "PROVIDER_UNAVAILABLE" else "NO_DATA"
    else:
        age_sec = max(0.0, now_ist.timestamp() - cached_epoch) if cached_epoch > 0 else float("inf")
        max_fresh_age = max(120, int(settings.INTRADAY_REFRESH_SECONDS) * 2)
        same_session = usable_session == m_status.last_trading_session_date
        if same_session and age_sec <= max_fresh_age and not snap_resp.get("is_stale"):
            freshness = "FRESH"
        else:
            freshness = "STALE"
        if latest_status == "PROVIDER_UNAVAILABLE":
            status = "DEGRADED"
        elif freshness == "STALE":
            status = "STALE"
        else:
            status = "HEALTHY"

    cov = _extract_coverage(snap_resp or latest_resp)
    return {
        "kind": "intraday",
        "status": status,
        "freshness": freshness,
        "last_successful_scan_at_ist": usable_ts,
        "last_successful_session_date": usable_session,
        "latest_attempted_scan_at_ist": latest_ts,
        "latest_attempt_status": latest_status,
        **cov,
        "latest_error": latest_error,
    }


def build_operations_status_payload() -> Dict[str, Any]:
    """Read-only snapshot of analytics health and scanner metadata without running any scans."""
    now_ist = get_now_ist()
    m_status = get_market_status(now_ist)
    caps = data_provider.capabilities
    ops_state = get_scanner_ops_state()

    return {
        "status": "ok",
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
        "provider": caps.provider_id,
        "provider_display_name": caps.display_name,
        "memory": get_process_memory_mb(),
        "market_status": m_status.model_dump(),
        "scheduler": {
            "enabled": ops_state["scheduler_enabled"],
            "running": ops_state["scheduler_running"],
            "last_tick_at_ist": ops_state["last_tick_at_ist"],
            "last_action": ops_state["last_action"],
            "last_error": ops_state["last_scheduler_error"],
        },
        "swing_scanner": _evaluate_swing_health(caps.provider_id, m_status, ops_state["swing"]),
        "intraday_scanner": _evaluate_intraday_health(
            caps.provider_id, m_status, now_ist, ops_state["intraday"]
        ),
    }


@internal_ops_router.get("/operations-status")
async def get_internal_operations_status(
    request: Request,
    auth: AuthContext = Depends(resolve_auth_context),
) -> Dict[str, Any]:
    """Authenticated internal endpoint for admin operational visibility."""
    enforce_rate_limit(request, auth, bucket="internal_ops", expensive=False)
    enforce_entitlement(auth, min_tier="ADMIN", required_roles=["admin", "service"])
    return build_operations_status_payload()
