"""Tests for authenticated internal operations status endpoint and scanner health classification."""

import base64
from datetime import datetime
import json
import time
from zoneinfo import ZoneInfo

from fastapi.testclient import TestClient

from app.api import admin_ops
from app.api.auth import sign_service_request
from app.config import settings
from app.data.cache import market_cache
from app.engine.scanner_ops_state import (
    record_scan_attempt,
    record_scheduler_tick,
    reset_scanner_ops_state_for_tests,
    sanitize_ops_error,
    set_scheduler_running,
)
from app.main import app
from app.models.market import MarketStatusResponse

IST = ZoneInfo("Asia/Kolkata")
client = TestClient(app)


def _signed_headers(tier: str, roles: list[str], secret: str = "ops-test-secret-123456") -> dict[str, str]:
    ts = str(int(time.time()))
    ctx_b64 = base64.urlsafe_b64encode(
        json.dumps({"user_id": "admin_1", "subscription_tier": tier, "roles": roles}).encode("utf-8")
    ).decode("utf-8")
    sig = sign_service_request(secret, ts, "GET", "/api/v1/internal/operations-status", ctx_b64)
    return {
        "X-Service-Timestamp": ts,
        "X-User-Context": ctx_b64,
        "X-Service-Signature": sig,
    }


def _mock_market_status(*, is_open: bool) -> MarketStatusResponse:
    return MarketStatusResponse(
        current_time_ist="2026-12-08 11:00:00 IST" if is_open else "2026-12-08 18:00:00 IST",
        current_date_ist="2026-12-08",
        calendar_version="NSE_2025_2027_V1",
        is_trading_day=True,
        is_market_open=is_open,
        session_phase="LIVE_TRADING" if is_open else "POST_CLOSE",
        holiday_name=None,
        next_trading_session_open_ist="2026-12-09 09:15:00 IST",
        last_trading_session_date="2026-12-08",
        last_completed_trading_session_date="2026-12-07" if is_open else "2026-12-08",
        intraday_scanner_active=is_open,
        status_message="Test market status",
    )


def test_internal_ops_requires_admin_or_service_auth(monkeypatch):
    monkeypatch.setattr(settings, "AUTH_MODE", "service_token")
    monkeypatch.setattr(settings, "SERVICE_AUTH_SECRET", "ops-test-secret-123456")

    unauth = client.get("/api/v1/internal/operations-status")
    assert unauth.status_code == 401

    regular = client.get(
        "/api/v1/internal/operations-status",
        headers=_signed_headers("PREMIUM", ["user"]),
    )
    assert regular.status_code == 403

    admin = client.get(
        "/api/v1/internal/operations-status",
        headers=_signed_headers("ADMIN", ["admin", "service"]),
    )
    assert admin.status_code == 200
    body = admin.json()
    assert body["status"] == "ok"
    assert "swing_scanner" in body
    assert "intraday_scanner" in body


def test_empty_swing_scan_is_healthy_and_closed_market_intraday_is_market_closed(monkeypatch, tmp_path):
    reset_scanner_ops_state_for_tests()
    monkeypatch.setattr(settings, "AUTH_MODE", "disabled_dev_only")
    monkeypatch.setattr(market_cache, "artifacts_dir", tmp_path)
    monkeypatch.setattr(admin_ops, "get_market_status", lambda _now=None: _mock_market_status(is_open=False))
    monkeypatch.setattr(admin_ops, "get_now_ist", lambda: datetime(2026, 12, 8, 18, 0, tzinfo=IST))

    pid = admin_ops.data_provider.capabilities.provider_id
    market_cache.save_json_artifact(
        f"swing_snapshot_{pid}",
        {
            "cached_at_epoch": 1796733000.0,
            "response": {
                "status": "OK",
                "scan_timestamp_ist": "2026-12-08 16:00:00 IST",
                "data_as_of_date": "2026-12-08",
                "is_stale": False,
                "total_scanned": 500,
                "total_universe_count": 500,
                "scan_coverage": {
                    "stocks_analyzed": 500,
                    "stocks_attempted": 500,
                    "eligible_universe_size": 500,
                    "coverage_pct": 100.0,
                },
                "signals": [],  # Empty valid result must NOT be flagged as failed!
            },
        },
    )
    market_cache.save_json_artifact(
        f"intraday_snapshot_{pid}",
        {
            "cached_at_epoch": 1796723000.0,
            "response": {
                "status": "PAUSED_CLOSED",
                "scan_timestamp_ist": "2026-12-08 15:30:00 IST",
                "session_date": "2026-12-08",
                "is_stale": False,
                "total_scanned": 100,
                "scan_coverage": {
                    "stocks_analyzed": 100,
                    "stocks_attempted": 100,
                    "eligible_universe_size": 500,
                    "coverage_pct": 100.0,
                },
                "signals": [],
            },
        },
    )

    set_scheduler_running(True)
    record_scheduler_tick("idle_prune")
    res = client.get("/api/v1/internal/operations-status")
    assert res.status_code == 200
    data = res.json()

    assert data["swing_scanner"]["status"] == "HEALTHY"
    assert data["swing_scanner"]["freshness"] == "FRESH"
    assert data["swing_scanner"]["signals_count"] == 0
    assert data["intraday_scanner"]["status"] == "MARKET_CLOSED"
    assert data["intraday_scanner"]["freshness"] == "CURRENT_SESSION_CLOSED"
    assert data["scheduler"]["running"] is True
    assert data["scheduler"]["last_action"] == "idle_prune"


def test_ops_sanitizes_errors_and_flags_failed_attempt_without_running_scans(monkeypatch, tmp_path):
    reset_scanner_ops_state_for_tests()
    monkeypatch.setattr(settings, "AUTH_MODE", "disabled_dev_only")
    monkeypatch.setattr(market_cache, "artifacts_dir", tmp_path)
    monkeypatch.setattr(admin_ops, "get_market_status", lambda _now=None: _mock_market_status(is_open=True))

    redacted = sanitize_ops_error("Upstox failed Bearer secret_token_12345\nwith extra line")
    assert redacted is not None
    assert "secret_token_12345" not in redacted
    assert "[REDACTED]" in redacted

    record_scan_attempt(
        "swing",
        status="PROVIDER_UNAVAILABLE",
        error="Upstream returned 503 with Bearer super_secret_999",
        timestamp_ist="2026-12-08 10:55:00 IST",
    )
    res = client.get("/api/v1/internal/operations-status")
    assert res.status_code == 200
    swing = res.json()["swing_scanner"]
    assert swing["status"] == "FAILED"
    assert swing["freshness"] == "UNAVAILABLE"
    assert swing["latest_error"] is not None
    assert "super_secret_999" not in swing["latest_error"]
