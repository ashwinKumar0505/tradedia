"""Tests for shared Swing & Intraday snapshot caching, server-side tier caps (Option B), and 15-min scheduler guards."""

import base64
from datetime import datetime
import json
import time

from fastapi.testclient import TestClient
import numpy as np
import pandas as pd

from app.api.auth import api_rate_limiter, sign_service_request
from app.config import settings
from app.data.cache import MarketDataCache
from app.data.nse_calendar import IST
from app.data.providers.base import DataQualitySummary, LiveQuote, MarketDataProvenance, MarketDataResult
from app.engine import scan_snapshots as snap
from app.engine import scanner as sc
from app.main import app
from app.models.signals import IntradaySignalItem, SwingSignalItem, TechnicalSetupScoreBreakdown


def _signed_headers(secret: str, method: str, path: str, user_ctx: dict) -> dict:
    ts = str(int(time.time()))
    ctx_b64 = base64.urlsafe_b64encode(json.dumps(user_ctx).encode("utf-8")).decode("utf-8")
    sig = sign_service_request(secret, ts, method, path, ctx_b64)
    return {
        "X-Service-Timestamp": ts,
        "X-Service-Signature": sig,
        "X-User-Context": ctx_b64,
    }


def _make_daily_df(end_date: str = "2026-11-20", periods: int = 120) -> pd.DataFrame:
    dates = pd.bdate_range(end=end_date, periods=periods)
    close = np.linspace(100.0, 150.0, periods)
    return pd.DataFrame(
        {
            "Open": close * 0.995,
            "High": close * 1.01,
            "Low": close * 0.99,
            "Close": close,
            "Volume": np.full(periods, 1_500_000.0),
        },
        index=dates,
    )


def _make_swing_signal(sym: str, score: float, signal_type: str = "CONFIRMED_SIGNAL", date_str: str = "2026-11-20") -> SwingSignalItem:
    return SwingSignalItem(
        rank=1,
        symbol=sym,
        name=f"{sym} Ltd.",
        sector="Industrials",
        current_price=150.0,
        last_updated_date=date_str,
        primary_strategy="Breakout",
        matched_strategies=["Breakout"],
        detected_patterns=["Breakout"],
        technical_setup_score=score,
        score_breakdown=TechnicalSetupScoreBreakdown(overall_score=score),
        confidence_score=score,
        signal_type=signal_type,  # type: ignore[arg-type]
        signal_type_label="Confirmed Setup" if signal_type == "CONFIRMED_SIGNAL" else "Watchlist",
        suggested_buy_price=150.0,
        buy_price_note="EOD close reference",
        suggested_buy_date=date_str,
        buy_date_is_confirmed=True,
        signal_confirmed_date=date_str,
        actionable_session_date="2026-11-23",
        target_sell_price=165.0,
        expected_gain_pct=10.0,
        estimated_sell_date="2026-12-02",
        estimated_holding_days=7,
        projection_basis="ATR rule",
        stop_loss=142.0,
        stop_loss_risk_pct=5.33,
        risk_reward_ratio=1.88,
        volume_ratio_20d=1.6,
        rsi_14=62.0,
        adx_14=26.0,
        atr_14=4.5,
        reasoning=["Strong breakout"],
        risk_notes=["Educational reference"],
    )


def _make_intraday_signal(sym: str, score: float, entry_time: str, is_open: bool) -> IntradaySignalItem:
    return IntradaySignalItem(
        id=f"{sym}_1",
        symbol=sym,
        name=f"{sym} Ltd.",
        sector="IT",
        strategy_id="VWAP_BREAKOUT",
        strategy_name="VWAP Breakout",
        technical_setup_score=score,
        confidence_score=score,
        current_price=1010.0,
        vwap=1000.0,
        entry_price=1005.0,
        entry_execution_model="NEXT_BAR_OPEN_WITH_SLIPPAGE",
        entry_time_ist=entry_time,
        target_exit_price=1025.0,
        estimated_exit_time_ist="14:45 IST",
        stop_loss=995.0,
        risk_reward_ratio=2.0,
        pnl_pct=0.5,
        signal_status="LIVE_ACTIVE_ENTRY" if is_open else "COMPLETED_TARGET_HIT",
        is_projected_exit=is_open,
        status_badge_text="Active" if is_open else "Target Hit",
        reasoning="VWAP momentum",
    )


def test_swing_shared_snapshot_cache_ram_disk_and_tier_capping(tmp_path, monkeypatch):
    cache = MarketDataCache(cache_dir=str(tmp_path))
    monkeypatch.setattr(sc, "market_cache", cache)
    snap.clear_memory_snapshots(cache)

    df_eod = _make_daily_df("2026-11-20")
    fetch_calls = 0

    def _fake_daily_batch(symbols, period="2y", force_refresh=False, min_bars=50, policy=None):
        nonlocal fetch_calls
        fetch_calls += 1
        return {
            sym: MarketDataResult(
                symbol=sym,
                interval="1d",
                status="OK",
                df=df_eod,
                partial_candle=None,
                provenance=MarketDataProvenance(
                    provider_id="upstox", provider_display_name="Upstox", data_freshness="FRESH", is_stale=False
                ),
                quality=DataQualitySummary(is_valid=True, total_rows_raw=len(df_eod), completed_rows_usable=len(df_eod)),
            )
            for sym in symbols
        }

    target_syms = sc._select_universe_symbols(20)
    score_map = {sym: 95.0 - idx for idx, sym in enumerate(target_syms)}
    monkeypatch.setattr(sc.data_provider, "fetch_batch_daily_ohlcv_results", _fake_daily_batch)
    monkeypatch.setattr(
        sc,
        "evaluate_swing_candidate",
        lambda sym, df, stats, val, prov, qual: _make_swing_signal(sym, score_map[sym]),
    )
    quote_calls = []

    def _fake_quotes(syms, timeout_seconds=2.0):
        quote_calls.append(list(syms))
        return {
            s: LiveQuote(price=152.0, timestamp_ist="2026-11-23 11:00:00 IST")
            for s in syms
        }

    monkeypatch.setattr(sc.data_provider, "fetch_live_quotes", _fake_quotes)
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 23, 11, 0, 0)))

    # 1. Cold scan for FREE tier (tier_signal_limit=3) computes once and returns top 3 of 20
    free_resp = sc.run_swing_scanner(universe_limit=20, min_score=50.0, result_limit=20, tier_signal_limit=3)
    assert fetch_calls == 1
    assert free_resp.served_from_cache is False
    assert free_resp.total_scanned == 20
    assert free_resp.bullish_signals_found == 20
    assert free_resp.confirmed_signals_count == 20
    assert len(free_resp.signals) == 3
    assert free_resp.locked_signals_count == 17
    assert free_resp.applied_tier_signal_limit == 3
    assert [s.symbol for s in free_resp.signals] == target_syms[:3]
    # Live quotes fetched ONLY for the 3 returned signals
    assert quote_calls == [target_syms[:3]]
    assert all(s.live_price == 152.0 for s in free_resp.signals)

    # 2. Beginner (15) & Advanced (all) immediately hit L1 RAM cache with 0 additional OHLCV fetches
    beg_resp = sc.run_swing_scanner(universe_limit=20, min_score=50.0, result_limit=20, tier_signal_limit=15)
    assert fetch_calls == 1
    assert beg_resp.served_from_cache is True
    assert len(beg_resp.signals) == 15
    assert beg_resp.locked_signals_count == 5
    assert beg_resp.bullish_signals_found == 20
    assert [s.symbol for s in beg_resp.signals] == target_syms[:15]

    adv_resp = sc.run_swing_scanner(universe_limit=20, min_score=50.0, result_limit=20, tier_signal_limit=None)
    assert fetch_calls == 1
    assert adv_resp.served_from_cache is True
    assert len(adv_resp.signals) == 20
    assert adv_resp.locked_signals_count == 0

    # 3. Simulate container restart (clear RAM cache) -> loads from L2 disk artifact with 0 OHLCV fetches
    snap.clear_memory_snapshots(cache)
    # Closed market (Sun 2026-11-22 10:00 IST -> last completed EOD is 2026-11-20)
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 22, 10, 0, 0)))
    quote_calls.clear()
    disk_resp = sc.run_swing_scanner(universe_limit=20, min_score=50.0, result_limit=20, tier_signal_limit=3)
    assert fetch_calls == 1
    assert disk_resp.served_from_cache is True
    assert len(disk_resp.signals) == 3
    assert disk_resp.locked_signals_count == 17
    # Stored EOD snapshot is pure: closed market has 0 quote calls & live_price=None
    assert quote_calls == []
    assert all(s.live_price is None for s in disk_resp.signals)


def test_api_routes_enforce_option_b_tier_caps_and_allow_nifty500_for_free(tmp_path, monkeypatch):
    cache = MarketDataCache(cache_dir=str(tmp_path))
    monkeypatch.setattr(sc, "market_cache", cache)
    snap.clear_memory_snapshots(cache)
    api_rate_limiter.reset()

    secret = "test-tier-cap-secret-2026"
    monkeypatch.setattr(settings, "ENVIRONMENT", "production")
    monkeypatch.setattr(settings, "AUTH_MODE", "service_token")
    monkeypatch.setattr(settings, "SERVICE_AUTH_SECRET", secret)
    monkeypatch.setattr(settings, "API_RATE_LIMIT_PER_MINUTE", 60)
    monkeypatch.setattr(settings, "EXPENSIVE_ENDPOINT_RATE_LIMIT_PER_MINUTE", 60)

    df_eod = _make_daily_df("2026-11-20")
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 22, 10, 0, 0)))

    def _fake_daily_batch(symbols, period="2y", force_refresh=False, min_bars=50, policy=None):
        return {
            sym: MarketDataResult(
                symbol=sym,
                interval="1d",
                status="OK",
                df=df_eod,
                partial_candle=None,
                provenance=MarketDataProvenance(
                    provider_id="upstox", provider_display_name="Upstox", data_freshness="FRESH", is_stale=False
                ),
                quality=DataQualitySummary(is_valid=True, total_rows_raw=len(df_eod), completed_rows_usable=len(df_eod)),
            )
            for sym in symbols
        }

    # Evaluate only 20 synthetic setups out of 500 to keep test fast while requesting universe_limit=500
    all_500 = sc._select_universe_symbols(500)
    top_20 = set(all_500[:20])
    rank_map = {sym: 95.0 - i for i, sym in enumerate(all_500[:20])}
    monkeypatch.setattr(sc.data_provider, "fetch_batch_daily_ohlcv_results", _fake_daily_batch)
    monkeypatch.setattr(
        sc,
        "evaluate_swing_candidate",
        lambda sym, df, stats, val, prov, qual: _make_swing_signal(sym, rank_map[sym]) if sym in top_20 else None,
    )

    client = TestClient(app)

    # 1. FREE user CAN scan full Nifty 500 (no 403), receives strictly 3 signals, and locked_signals_count == 17
    free_h = _signed_headers(secret, "POST", "/api/v1/scanner/swing", {"user_id": "free1", "subscription_tier": "FREE"})
    r_free = client.post("/api/v1/scanner/swing?universe_limit=500&result_limit=500&min_confidence=50&signal_type=ALL", headers=free_h)
    assert r_free.status_code == 200
    body_free = r_free.json()
    assert body_free["total_scanned"] == 500
    assert body_free["bullish_signals_found"] == 20
    assert body_free["confirmed_signals_count"] == 20
    assert len(body_free["signals"]) == 3
    assert body_free["locked_signals_count"] == 17
    assert body_free["applied_tier_signal_limit"] == 3

    # 2. PRO (Beginner) hits the cached Nifty 500 snapshot and receives strictly 15 signals
    pro_h = _signed_headers(secret, "POST", "/api/v1/scanner/swing", {"user_id": "pro1", "subscription_tier": "PRO"})
    r_pro = client.post("/api/v1/scanner/swing?universe_limit=500&result_limit=500&min_confidence=50&signal_type=ALL", headers=pro_h)
    assert r_pro.status_code == 200
    body_pro = r_pro.json()
    assert body_pro["served_from_cache"] is True
    assert len(body_pro["signals"]) == 15
    assert body_pro["locked_signals_count"] == 5

    # 3. PREMIUM (Advanced) hits cache and receives all 20 signals
    prem_h = _signed_headers(secret, "POST", "/api/v1/scanner/swing", {"user_id": "adv1", "subscription_tier": "PREMIUM"})
    r_adv = client.post("/api/v1/scanner/swing?universe_limit=500&result_limit=500&min_confidence=50&signal_type=ALL", headers=prem_h)
    assert r_adv.status_code == 200
    body_adv = r_adv.json()
    assert body_adv["served_from_cache"] is True
    assert len(body_adv["signals"]) == 20
    assert body_adv["locked_signals_count"] == 0

    # 4. Swing force_refresh=true denied for FREE & PRO, allowed for PREMIUM
    assert client.post("/api/v1/scanner/swing?universe_limit=500&force_refresh=true", headers=free_h).status_code == 403
    assert client.post("/api/v1/scanner/swing?universe_limit=500&force_refresh=true", headers=pro_h).status_code == 403

    # 5. Intraday route denied for FREE (403), capped at 5 for PRO, uncapped for PREMIUM
    intra_free_h = _signed_headers(secret, "GET", "/api/v1/scanner/intraday", {"user_id": "free1", "subscription_tier": "FREE"})
    assert client.get("/api/v1/scanner/intraday?universe_limit=10", headers=intra_free_h).status_code == 403

    intra_syms = sc._select_universe_symbols(8)
    monkeypatch.setattr(
        sc.data_provider,
        "fetch_batch_intraday_ohlcv_results",
        lambda symbols, **kw: {
            sym: MarketDataResult(
                symbol=sym,
                interval="15m",
                status="OK",
                df=df_eod,
                partial_candle=None,
                provenance=MarketDataProvenance(
                    provider_id="upstox", provider_display_name="Upstox", data_freshness="FRESH", is_stale=False
                ),
                quality=DataQualitySummary(is_valid=True, total_rows_raw=len(df_eod), completed_rows_usable=len(df_eod)),
            )
            for sym in symbols
        },
    )
    monkeypatch.setattr(
        sc,
        "evaluate_intraday_session_signals",
        lambda sym, df, is_live, stats, prov: [_make_intraday_signal(sym, 85.0, "2026-11-20 11:00 IST", True)],
    )

    intra_pro_h = _signed_headers(secret, "GET", "/api/v1/scanner/intraday", {"user_id": "pro1", "subscription_tier": "PRO"})
    r_intra_pro = client.get("/api/v1/scanner/intraday?universe_limit=8", headers=intra_pro_h)
    assert r_intra_pro.status_code == 200
    b_intra_pro = r_intra_pro.json()
    assert len(b_intra_pro["signals"]) == 5
    assert b_intra_pro["active_signals_count"] == 8
    assert b_intra_pro["locked_signals_count"] == 3

    intra_prem_h = _signed_headers(secret, "GET", "/api/v1/scanner/intraday", {"user_id": "adv1", "subscription_tier": "PREMIUM"})
    r_intra_prem = client.get("/api/v1/scanner/intraday?universe_limit=8", headers=intra_prem_h)
    assert r_intra_prem.status_code == 200
    b_intra_prem = r_intra_prem.json()
    assert b_intra_prem["served_from_cache"] is True
    assert len(b_intra_prem["signals"]) == 8
    assert b_intra_prem["locked_signals_count"] == 0


def test_intraday_snapshot_cache_and_scheduler_15m_holiday_and_prewarm_guards(tmp_path, monkeypatch):
    assert settings.INTRADAY_REFRESH_SECONDS == 900
    assert settings.INTRADAY_DATA_TTL_SECONDS == 840

    cache = MarketDataCache(cache_dir=str(tmp_path))
    monkeypatch.setattr(sc, "market_cache", cache)
    snap.clear_memory_snapshots(cache)

    intra_runs = []
    swing_runs = []

    def _fake_intra_run(*args, **kwargs):
        intra_runs.append((args, kwargs))

    def _fake_swing_run(*args, **kwargs):
        swing_runs.append((args, kwargs))
        # Persist a fresh 500-stock snapshot so the second post-close tick sees it as already warmed
        now_ist = sc.get_now_ist()
        resp = sc.SwingScannerResponse(
            status="OK",
            scan_timestamp_ist=now_ist.strftime("%Y-%m-%d %H:%M:%S IST"),
            data_as_of_date=now_ist.date().isoformat(),
            actionable_session_date="2026-11-24",
            data_provider="Upstox",
            total_universe_count=500,
            total_scanned=500,
            bullish_signals_found=1,
            confirmed_signals_count=1,
            watchlist_signals_count=0,
            scan_duration_seconds=0.1,
            scan_coverage=sc.ScanCoverageMetrics(
                universe_version=sc.UNIVERSE_VERSION,
                requested_universe_size=500,
                eligible_universe_size=500,
                stocks_attempted=500,
                stocks_fetched=500,
                stocks_analyzed=500,
                stocks_skipped=0,
                stocks_failed=0,
                stocks_using_stale_data=0,
                matching_signals_count=1,
                returned_signals_count=1,
                applied_result_limit=500,
                coverage_pct=100.0,
                is_partial_coverage=False,
            ),
            strategy_version=sc.STRATEGY_ENGINE_VERSION,
            engine_metadata=sc.AnalysisEngineMetadata(
                strategy_version=sc.STRATEGY_ENGINE_VERSION,
                data_source="upstox",
                data_limitations=[],
            ),
            methodology_disclaimer="Test",
            signals=[_make_swing_signal("RELIANCE", 90.0, date_str=now_ist.date().isoformat())],
        )
        snap.save_swing_snapshot(
            cache,
            resp,
            provider_id=sc.data_provider.capabilities.provider_id,
            req_limit=500,
            base_min_score=50.0,
            base_signal_type="ALL",
            now_ist=now_ist,
        )
        return resp

    monkeypatch.setattr(sc, "run_intraday_scanner", _fake_intra_run)
    monkeypatch.setattr(sc, "run_swing_scanner", _fake_swing_run)

    # 1. Weekend (Sat 2026-11-21) -> never scans intraday or swing
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 11, 21, 11, 0, 0))) == "idle_prune"
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 11, 21, 16, 0, 0))) == "idle_prune"

    # 2. NSE Holiday (Republic Day Mon 2026-01-26) -> never scans intraday or swing
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 1, 26, 11, 0, 0))) == "idle_prune"
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 1, 26, 16, 0, 0))) == "idle_prune"

    # 3. Trading day PRE_OPEN (08:30 IST) & early POST_CLOSE (15:35 IST) -> idle
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 11, 23, 8, 30, 0))) == "idle_prune"
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 11, 23, 15, 35, 0))) == "idle_prune"
    assert len(intra_runs) == 0 and len(swing_runs) == 0

    # 4. Trading day LIVE_TRADING (11:00 IST) -> runs intraday scan
    assert sc.run_scheduler_tick(IST.localize(datetime(2026, 11, 23, 11, 0, 0))) == "intraday_scan"
    assert len(intra_runs) == 1 and len(swing_runs) == 0

    # 5. Trading day POST_CLOSE at 15:50 IST -> runs 1x daily EOD swing pre-warm
    post_close_1 = IST.localize(datetime(2026, 11, 23, 15, 50, 0))
    monkeypatch.setattr(sc, "get_now_ist", lambda: post_close_1)
    assert sc.run_scheduler_tick(post_close_1) == "swing_prewarm"
    assert len(swing_runs) == 1

    # 6. Second tick 15 mins later (16:05 IST) -> snapshot already warmed, skips!
    post_close_2 = IST.localize(datetime(2026, 11, 23, 16, 5, 0))
    monkeypatch.setattr(sc, "get_now_ist", lambda: post_close_2)
    assert sc.run_scheduler_tick(post_close_2) == "idle_prune"
    assert len(swing_runs) == 1


def test_intraday_snapshot_cache_15m_live_ttl_and_closed_session_reuse(tmp_path, monkeypatch):
    cache = MarketDataCache(cache_dir=str(tmp_path))
    monkeypatch.setattr(sc, "market_cache", cache)
    snap.clear_memory_snapshots(cache)

    df_15m = _make_daily_df("2026-11-23", periods=40)
    fetch_calls = 0

    def _fake_intra_batch(symbols, **kw):
        nonlocal fetch_calls
        fetch_calls += 1
        return {
            sym: MarketDataResult(
                symbol=sym,
                interval="15m",
                status="OK",
                df=df_15m,
                partial_candle=None,
                provenance=MarketDataProvenance(
                    provider_id="upstox", provider_display_name="Upstox", data_freshness="FRESH", is_stale=False
                ),
                quality=DataQualitySummary(is_valid=True, total_rows_raw=len(df_15m), completed_rows_usable=len(df_15m)),
            )
            for sym in symbols
        }

    monkeypatch.setattr(sc.data_provider, "fetch_batch_intraday_ohlcv_results", _fake_intra_batch)
    monkeypatch.setattr(
        sc,
        "evaluate_intraday_session_signals",
        lambda sym, df, is_live, stats, prov: [_make_intraday_signal(sym, 85.0, "2026-11-23 11:00 IST", is_live)],
    )

    # 1. Live scan at 11:00 IST computes once
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 23, 11, 0, 0)))
    r1 = sc.run_intraday_scanner(universe_limit=6, result_limit=10, tier_signal_limit=5)
    assert fetch_calls == 1
    assert r1.served_from_cache is False
    assert len(r1.signals) == 5
    assert r1.locked_signals_count == 1

    # 2. Request 10 mins later (11:10 IST, < 15m TTL) serves from cache for Advanced (all 6)
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 23, 11, 10, 0)))
    r2 = sc.run_intraday_scanner(universe_limit=6, result_limit=10, tier_signal_limit=None)
    assert fetch_calls == 1
    assert r2.served_from_cache is True
    assert len(r2.signals) == 6
    assert r2.locked_signals_count == 0

    # 3. Request 16 mins later (11:16 IST, >= 15m TTL) recomputes
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 23, 11, 16, 0)))
    r3 = sc.run_intraday_scanner(universe_limit=6, result_limit=10)
    assert fetch_calls == 2
    assert r3.served_from_cache is False

    # 4. Market closes (16:00 IST) -> computes closed review once, then reuses across evening/next morning
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 23, 16, 0, 0)))
    r_closed_1 = sc.run_intraday_scanner(universe_limit=6, result_limit=10)
    assert fetch_calls == 3
    assert r_closed_1.scanner_state == "PAUSED_MARKET_CLOSED"
    assert r_closed_1.served_from_cache is False

    snap.clear_memory_snapshots(cache)
    monkeypatch.setattr(sc, "get_now_ist", lambda: IST.localize(datetime(2026, 11, 23, 21, 0, 0)))
    r_closed_2 = sc.run_intraday_scanner(universe_limit=6, result_limit=10)
    assert fetch_calls == 3
    assert r_closed_2.served_from_cache is True
    assert r_closed_2.scanner_state == "PAUSED_MARKET_CLOSED"


def test_finalize_provenance_stale_threshold_and_upstox_incremental_daily_tail(tmp_path, monkeypatch):
    import httpx
    from app.data.cache import TokenBucketRateLimiter
    from app.data.providers.upstox_adapter import UpstoxMarketDataProvider
    from app.data.providers.upstox_client import UpstoxHttpClient

    # 1. Single stale symbol out of 500 must NOT mark the whole scan stale; >10% stale MUST mark stale
    stale_cnt, _, freshness, is_stale = sc._finalize_provenance(500, 3, "2026-11-30 15:50:00 IST")
    assert stale_cnt == 3
    assert is_stale is False
    assert freshness != "STALE"

    stale_cnt_hi, _, freshness_hi, is_stale_hi = sc._finalize_provenance(500, 60, "2026-11-30 15:50:00 IST")
    assert stale_cnt_hi == 60
    assert is_stale_hi is True
    assert freshness_hi == "STALE"

    # 2. Incremental daily tail fetch only requests ~5-day overlap & skips intraday call when today's bar is in historical
    monkeypatch.setattr(settings, "UPSTOX_ANALYTICS_TOKEN", "incremental-test-token")
    cache = MarketDataCache(cache_dir=str(tmp_path))
    requested_urls = []

    def handler(req: httpx.Request) -> httpx.Response:
        url = str(req.url)
        requested_urls.append(url)
        if "/v3/historical-candle/" in url:
            return httpx.Response(
                200,
                json={
                    "status": "success",
                    "data": {
                        "candles": [
                            ["2026-11-23T00:00:00+05:30", 150.0, 155.0, 149.0, 154.0, 2_000_000, 0],
                            ["2026-11-20T00:00:00+05:30", 148.0, 151.0, 147.0, 150.0, 1_500_000, 0],
                        ]
                    },
                },
            )
        raise AssertionError(f"Unexpected redundant Upstox call: {url}")

    limiter = TokenBucketRateLimiter(rate_per_sec=100.0, capacity=100.0)
    http_client = UpstoxHttpClient(limiter=limiter, retry_attempts=1, transport=httpx.MockTransport(handler))
    prov = UpstoxMarketDataProvider(cache=cache, limiter=limiter, client=http_client)

    existing_df = _make_daily_df("2026-11-20", periods=120)
    merged = prov._download_symbol_candles(
        "RELIANCE",
        "1d",
        "2y",
        include_intraday_today=True,
        now_ist=IST.localize(datetime(2026, 11, 23, 16, 0, 0)),
        existing_daily_df=existing_df,
    )
    assert merged is not None
    assert len(merged) == 121
    assert str(merged.index[-1])[:10] == "2026-11-23"
    assert float(merged.iloc[-1]["Close"]) == 154.0
    # Exactly 1 historical call covering only the tail (starting 2026-11-15, NOT 2 years ago) and 0 intraday calls!
    assert len(requested_urls) == 1
    assert "/2026-11-23/2026-11-15" in requested_urls[0]
