# Swing & Intraday Screener Architecture & End-to-End Flow

This document describes how Tradedia's **Swing Technical Screener** (`/screener`) and **Intraday Scanner** (`/screener/intraday`) work end-to-end across the React frontend, Express same-origin proxy, FastAPI analytics backend, Upstox market-data layer, two-tier caching, background scheduler, and subscription tier enforcement.

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    Browser["React Screener UI\n(localStorage cache per tier)"]
    Express["Express Proxy (/api/v1/*)\nVerifies JWT + HMAC signs tier"]
    FastAPI["FastAPI Analytics Service\n(routes.py + scan_snapshots.py)"]
    L1["L1 RAM Snapshot Cache\n(in-process)"]
    L2["L2 Disk Cache (/data/cache)\nSnapshots + OHLCV CSVs"]
    Upstox["Upstox V3 API\nHistorical / Intraday / Live LTP"]

    Browser -->|"Bearer JWT"| Express
    Express -->|"X-Service-Signature\nX-User-Context (tier)"| FastAPI
    FastAPI --> L1
    L1 -->|"miss / restart"| L2
    L2 -->|"cold / rollover / 15m tick"| Upstox
```

### Trust & Entitlement Flow
1. The browser calls same-origin `/api/v1/scanner/swing` or `/api/v1/scanner/intraday` with the user's Bearer auth token ([client.js](../apps/web/src/features/screener/api/client.js)).
2. Express verifies the session token, resolves the user's authoritative tier from the durable store (`free` → `FREE`, `beginner` → `PRO`, `advanced` → `PREMIUM`), and forwards the request to FastAPI with HMAC-signed headers (`X-Service-Timestamp`, `X-User-Context`, `X-Service-Signature`) ([screenerProxyRoute.ts](../apps/web/src/server/routes/screenerProxyRoute.ts)).
3. FastAPI verifies the HMAC signature ([auth.py](../apps/analytics/app/api/auth.py)) and applies **server-side tier caps** before returning JSON ([routes.py](../apps/analytics/app/api/routes.py)). Locked tickers are never sent in the API payload for Free/Beginner accounts.

---

## 2. Subscription Tier Matrix (Server-Enforced)

| Feature | Free Starter (`FREE`) | Beginner (`PRO`) | Advanced (`PREMIUM`) |
|---|---|---|---|
| **Swing Universe Scanned** | Full Nifty 500 (shared snapshot) | Full Nifty 500 (shared snapshot) | Full Nifty 500 (shared snapshot) |
| **Swing Setups Returned** | Top **3** highest-ranked | Top **15** highest-ranked | **All** matching setups |
| **Swing Stats & Locked Count** | Full Nifty 500 totals (`500` screened, total setups, confirmed count, `locked_signals_count`) | Full Nifty 500 totals + `locked_signals_count` | Full Nifty 500 totals (`locked_signals_count = 0`) |
| **Intraday Access** | Locked (`403 ENTITLEMENT_DENIED` on API + upgrade gate in UI) | Top **5** setups (manual refresh) | **All** setups + 15-min auto-refresh |
| **Intraday Universe** | — | Top 100 liquid Nifty stocks | Top 100 liquid Nifty stocks |
| **One-Click Paper Trade** | Swing & Analysis | Swing & Analysis | Swing, Analysis & Intraday |

---

## 3. Swing Technical Screener Flow (`/screener`)

### How Data Is Collected & Computed
1. **Universe**: All **500 Nifty 500** constituents ([nifty500_constituents.py](../apps/analytics/app/data/nifty500_constituents.py)).
2. **Candles**: Completed **daily End-of-Day (EOD)** OHLCV candles (2-year lookback, `SPLIT_ADJUSTED_ONLY`, incomplete same-day bars excluded before 15:30 IST).
3. **Incremental Daily Updates** ([upstox_adapter.py](../apps/analytics/app/data/providers/upstox_adapter.py)):
   - On first download, fetches 2 years of daily candles and saves per-symbol CSVs under `/data/cache/raw_ohlcv/daily/`.
   - On subsequent daily rollovers (when existing disk history is within 30 days), fetches only the recent **tail window** (`last_cached_date - 5 days` → today) and merges onto the cached DataFrame.
   - Skips the extra post-close `get_intraday_candles` call whenever Upstox's historical response already includes today's bar.
4. **Rule Evaluation & Ranking** ([scanner.py](../apps/analytics/app/engine/scanner.py)):
   - Evaluates symbols in bounded batches (`SCANNER_BATCH_SIZE=25`, `SCANNER_MAX_WORKERS=4`) to keep Railway RSS flat.
   - Scores every candidate (`0–95` deterministic heuristic Technical Setup Score) across trend, momentum, volume, pattern, and ATR-based entry/target/stop rules.
   - Ranks setups by: `(CONFIRMED_SIGNAL first, technical_setup_score, OOS win rate, risk:reward)` descending.
   - Aggregate `is_stale` is only flagged if **> 10%** of evaluated symbols are stale (so a handful of halted/delisted stocks do not mark the full 500-stock scan stale).

### Canonical Shared Snapshot & Lifecycle
Swing setups depend strictly on completed daily EOD bars, so one canonical 500-stock snapshot (`min_score=50`, `signal_type=ALL`, clean `live_price=None`) is shared by **all users and all tiers** ([scan_snapshots.py](../apps/analytics/app/engine/scan_snapshots.py)):

```mermaid
sequenceDiagram
    participant U as User (Free / Beginner / Advanced)
    participant API as FastAPI /scanner/swing
    participant Cache as L1 RAM + L2 Disk Snapshot
    participant Quotes as Upstox Live Quotes (60s cache)

    U->>API: POST /scanner/swing?universe_limit=500&min_confidence=50
    API->>Cache: Load fresh canonical 500-stock snapshot
    alt Cache Hit (99%+ of requests)
        Cache-->>API: Clean EOD 500-stock snapshot (~5-20 ms)
    else Cold Boot or New EOD Session
        API->>API: Single-flight lock -> scan 500 stocks once -> save L1 + L2
    end
    API->>API: Filter by min_confidence + slice to tier cap (3 / 15 / All)
    opt NSE Market Open (09:15 - 15:30 IST)
        API->>Quotes: 1 batched LTP call for returned signals only
        Quotes-->>API: Attach live_price, % move, entry-zone status
    end
    API-->>U: Response with full stats + tier-capped signals + locked_signals_count
```

- **Freshness**: A snapshot stays valid for the entire evening, night, weekend, NSE holiday, and the entire next trading day until the next session closes (`data_as_of_date >= last_completed_trading_session_date`).
- **1×/Day Background EOD Pre-Warm**: After **15:45 IST** on NSE trading days (`POST_CLOSE`), the background scheduler computes the canonical 500-stock snapshot once so even the first visitor gets an instant load. While pre-warm runs, incoming visitors are served the warm prior snapshot immediately without blocking.
- **15-Min Retry Cooldown (`SWING_SNAPSHOT_RETRY_COOLDOWN_SECONDS=900`)**: Not a periodic scan—solely a guard right after 15:30 IST (if Upstox EOD bars haven't published yet) or during partial upstream blips so Railway never re-scans 500 stocks on every click.
- **Live Market Hours Overlay**: Between `09:15` and `15:30 IST`, live LTP is fetched only for the returned signals (3 for Free, 15 for Beginner, all for Advanced) using a 60-second in-memory quote cache, classifying each setup as:
  - `IN_ENTRY_ZONE` (within entry zone)
  - `EXTENDED` (`> 50%` of the way to target or `> 3.5%` above entry)
  - `TARGET_HIT` (`live_price >= target_sell_price`)
  - `STOP_BREACHED` (`live_price <= stop_loss`)
  - Outside market hours: `0` quote calls and all `live_*` fields remain `None`.

### How Swing Screener Is Shown in the UI
- **Header** ([SwingScannerPage.jsx](../apps/web/src/features/screener/pages/SwingScannerPage.jsx)): Title + single **`Scan Nifty 500`** CTA. Manual clicks show a brief `400 ms` minimum visual loader + top-right confirmation toast, then enforce a **5-minute refresh cooldown** (button disabled with live helper text: *"Refreshed just now · Try again in ..."*); initial page loads have zero artificial delay.
- **Status Bar**: Live/Closed market badge, EOD session context (`EOD signals from <date> · Valid for <next session>`), last updated IST time, and `Prices as of <date>` tooltip.
- **4 Summary KPI Cards**:
  1. **Stocks screened**: `500` (`500 constituent symbols evaluated`)
  2. **Rule-Based Setups**: Full Nifty 500 match count (`bullish_signals_found`)
  3. **Confirmed setups**: Full Nifty 500 confirmed count (`confirmed_signals_count`)
  4. **Data as of**: Latest EOD candle date + actionable session
- **Results Table & Filters** ([SwingResultsSection.jsx](../apps/web/src/features/screener/components/SwingResultsSection.jsx)):
  - Default confidence slider is `60+` (API fetches `50+` so users can widen down to `50+` without refetching).
  - Header pill displays `Top X of Y setups` when server-side tier capping is active, or `N setups` when uncapped.
  - Clicking any row opens `StockAnalysisDrawer` with full trade plan, reasoning, backtest context, and 1-click Paper Trade.
- **Upgrade Gate**: Shown automatically whenever `lockedCount > 0` (`Unlock X More Swing Setups`), calculated from the server's `locked_signals_count`.
- **Browser Cache**: Stored per tier in `localStorage` (`qp.swingScan.v5.<tier>`, 30-min TTL). Stale warning banner is shown **only** if the browser cache itself expired or if a live API fetch failed—never on a fresh server response.

---

## 4. Intraday Scanner Flow (`/screener/intraday`)

### How Data Is Collected & Computed
1. **Universe**: Top **100 most liquid NSE stocks** (`INTRADAY_SCANNER_DEFAULT_UNIVERSE_LIMIT = 100`).
2. **Candles**: **15-minute** intraday bars (`5d` lookback, `14-minute` per-symbol cache TTL aligned with the 15-minute refresh cadence).
3. **Rule Evaluation & Session Tracking** ([scanner.py](../apps/analytics/app/engine/scanner.py)):
   - Evaluates completed 15-minute candles for VWAP, ORB, volume surge, and momentum setups.
   - Walks subsequent 15-minute bars to track modelled status (`LIVE_ACTIVE_ENTRY`, `PROJECTED_EXIT_PENDING`, `COMPLETED_TARGET_HIT`, `COMPLETED_STOP_LOSS_HIT`, `COMPLETED_SQUARE_OFF_1515`, etc.).
   - **Sort order**:
     - **Live market hours (`ACTIVE_SCANNING`)**: Open setups first → newest `entry_time_ist` → highest `technical_setup_score`.
     - **Market closed (`PAUSED_MARKET_CLOSED`)**: Highest `technical_setup_score` first → open status → `entry_time_ist`.

### Shared Snapshot & 15-Minute Scheduler Lifecycle
- **Background Scheduler** (`run_scheduler_tick` every **15 minutes / 900s**):
  - **Mon–Fri, 09:15–15:30 IST (non-holiday, `LIVE_TRADING`)**: Refreshes the shared 100-stock intraday snapshot (`force_refresh=True`) and stores it in L1 RAM + L2 disk (`intraday_snapshot_<provider>.json`).
  - **Off-hours (`PRE_OPEN`, `POST_CLOSE`), weekends, and NSE holidays**: **Zero intraday scans run.** Only idle cache eviction runs (plus the 1×/day EOD Swing pre-warm after 15:45 IST on trading days).
- **Serving User Requests**:
  - **During live market hours**: Non-`force_refresh` requests serve directly from the fresh (`< 15 min`) shared snapshot in ~10–20 ms.
  - **When market is closed**: The first closed request computes the completed-session review (`PAUSED_MARKET_CLOSED`, score-first sort) and caches it; all subsequent evening, night, weekend, and holiday requests serve from L1/L2 cache with zero recompute.
  - **Server-side tier capping**: `FREE` receives `403 ENTITLEMENT_DENIED`; `PRO` (Beginner) receives Top **5** signals + full `active_signals_count`/`completed_trades_count` + `locked_signals_count`; `PREMIUM` (Advanced) receives all signals.

### How Intraday Scanner Is Shown in the UI
- **Free Users**: See the locked `IntradayScannerGates` comparison card (Beginner vs Advanced) without calling the backend.
- **Beginner & Advanced Users** ([IntradayScannerPage.jsx](../apps/web/src/features/screener/pages/IntradayScannerPage.jsx), [useIntradayScanner.js](../apps/web/src/features/screener/hooks/useIntradayScanner.js)):
  - **Header & Status Bar**: `Refresh now` / `Reload last session` button (shows a `400 ms` minimum visual loader + top-right confirmation toast on manual click, and disables for **5 minutes** after a refresh with live helper text *"Refreshed just now · Try again in ..."*) + live countdown timer (**15:00** auto-refresh for Advanced during market hours; manual refresh chip for Beginner).
  - **Closed-Market Notice**: Clear info banner stating real-time updates are paused and displaying the last completed trading session's historical review.
  - **4 Summary KPI Cards**:
    1. **Stocks scanned**: `100` liquid NSE symbols evaluated
    2. **Open setups**: Full session `active_signals_count`
    3. **Modelled outcomes**: Full session `completed_trades_count` + modelled target hit ratio
    4. **Session date**: Active or previous session date + last updated time
  - **Results & Filters**: Defaults to `OPEN` tab when market is live and `ALL` when market is closed, with confidence slider (`50+`) and sector filter. Clicking any row opens `StockAnalysisDrawer`.
  - **Upgrade Gate (Beginner)**: Displays `Unlock X More Intraday Setups` using the server's `locked_signals_count`.
  - **Browser Cache**: Stored per tier in `localStorage` (`qp.intradayScan.v5.<tier>`, 15-min TTL).

---

## 5. Key Configuration Reference

| Setting / Constant | Value | File |
|---|---|---|
| `SWING_SCANNER_DEFAULT_UNIVERSE_LIMIT` | `500` | [config.py](../apps/analytics/app/config.py) |
| `INTRADAY_SCANNER_DEFAULT_UNIVERSE_LIMIT` | `100` | [config.py](../apps/analytics/app/config.py) |
| `INTRADAY_REFRESH_SECONDS` | `900` (15 min) | [config.py](../apps/analytics/app/config.py) |
| `INTRADAY_DATA_TTL_SECONDS` | `840` (14 min) | [config.py](../apps/analytics/app/config.py) |
| `SWING_SNAPSHOT_RETRY_COOLDOWN_SECONDS` | `900` (15 min) | [config.py](../apps/analytics/app/config.py) |
| `SWING_EOD_PREWARM_HOUR_IST` / `MINUTE` | `15:45 IST` | [config.py](../apps/analytics/app/config.py) |
| `TIER_SWING_SIGNAL_LIMITS` | `FREE: 3`, `PRO: 15`, `PREMIUM: None` | [routes.py](../apps/analytics/app/api/routes.py) |
| `TIER_INTRADAY_SIGNAL_LIMITS` | `FREE: 0 (403)`, `PRO: 5`, `PREMIUM: None` | [routes.py](../apps/analytics/app/api/routes.py) |
| Browser Cache Keys & TTLs | `qp.swingScan.v5.<tier>` (30m), `qp.intradayScan.v5.<tier>` (15m) | [scanCache.js](../apps/web/src/features/screener/utils/scanCache.js) |
