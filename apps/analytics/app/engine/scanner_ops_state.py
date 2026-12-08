"""Lightweight in-memory runtime metadata tracker for scanner and scheduler health."""

import re
import threading
from typing import Any, Dict, Literal, Optional

from app.config import settings
from app.data.nse_calendar import get_now_ist

ScannerKind = Literal["swing", "intraday"]

_SECRET_RE = re.compile(
    r"(Bearer\s+[A-Za-z0-9._-]+|rzp_(?:test|live)_[A-Za-z0-9]+|eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}(?:\.[A-Za-z0-9_-]*)?)",
    re.IGNORECASE,
)

_lock = threading.Lock()
_state: Dict[str, Any] = {
    "scheduler_running": False,
    "last_tick_at_ist": None,
    "last_action": None,
    "last_scheduler_error": None,
    "swing": {
        "last_attempted_at_ist": None,
        "last_attempt_status": None,
        "last_error": None,
    },
    "intraday": {
        "last_attempted_at_ist": None,
        "last_attempt_status": None,
        "last_error": None,
    },
}


def sanitize_ops_error(err: Any, max_len: int = 200) -> Optional[str]:
    """Return a short, secret-redacted single-line error message."""
    if err is None:
        return None
    raw = str(err).replace("\r", " ").replace("\n", " ").strip()
    if not raw:
        return None
    redacted = _SECRET_RE.sub("[REDACTED]", raw)
    collapsed = re.sub(r"\s+", " ", redacted)
    return collapsed[:max_len]


def set_scheduler_running(running: bool) -> None:
    with _lock:
        _state["scheduler_running"] = bool(running)


def record_scheduler_tick(action: str, error: Any = None) -> None:
    now_str = get_now_ist().strftime("%Y-%m-%d %H:%M:%S IST")
    with _lock:
        _state["last_tick_at_ist"] = now_str
        _state["last_action"] = action
        if error is not None:
            _state["last_scheduler_error"] = sanitize_ops_error(error)
        elif action in ("intraday_scan", "swing_prewarm", "idle_prune"):
            _state["last_scheduler_error"] = None


def record_scan_attempt(
    kind: ScannerKind,
    *,
    status: str,
    error: Any = None,
    timestamp_ist: Optional[str] = None,
) -> None:
    ts = timestamp_ist or get_now_ist().strftime("%Y-%m-%d %H:%M:%S IST")
    with _lock:
        slot = _state[kind]
        slot["last_attempted_at_ist"] = ts
        slot["last_attempt_status"] = status
        if error is not None:
            slot["last_error"] = sanitize_ops_error(error)
        elif status in ("OK", "PARTIAL_RESULTS", "PAUSED_CLOSED"):
            slot["last_error"] = None


def get_scanner_ops_state() -> Dict[str, Any]:
    with _lock:
        return {
            "scheduler_enabled": bool(settings.ENABLE_BACKGROUND_SCHEDULER),
            "scheduler_running": bool(_state["scheduler_running"]),
            "last_tick_at_ist": _state["last_tick_at_ist"],
            "last_action": _state["last_action"],
            "last_scheduler_error": _state["last_scheduler_error"],
            "swing": dict(_state["swing"]),
            "intraday": dict(_state["intraday"]),
        }


def reset_scanner_ops_state_for_tests() -> None:
    with _lock:
        _state["scheduler_running"] = False
        _state["last_tick_at_ist"] = None
        _state["last_action"] = None
        _state["last_scheduler_error"] = None
        for kind in ("swing", "intraday"):
            _state[kind] = {
                "last_attempted_at_ist": None,
                "last_attempt_status": None,
                "last_error": None,
            }
