import { istDateMinuteToTimestamp } from '../../utils/marketCalendar';
import type { AdminDateRange } from './adminTypes';

const DAY_MS = 24 * 60 * 60 * 1000;
const IST_OFFSET_MS = 330 * 60 * 1000; // Fixed UTC+05:30 (India has no DST)

export function getIstDateKey(ts: number): string {
  const d = new Date(ts + IST_OFFSET_MS);
  const yy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getIstDayStartMs(dateKey: string): number {
  return istDateMinuteToTimestamp(dateKey, 0);
}

export function shiftIstDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map((n) => parseInt(n, 10));
  const shifted = new Date(Date.UTC(y, m - 1, d) + deltaDays * DAY_MS);
  const yy = shifted.getUTCFullYear();
  const mm = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(shifted.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getIstRangeStartMs(range: AdminDateRange, now = Date.now()): number | null {
  if (range === 'all') return null;
  const todayKey = getIstDateKey(now);
  if (range === 'today') return getIstDayStartMs(todayKey);
  if (range === '7d') return getIstDayStartMs(shiftIstDateKey(todayKey, -6));
  if (range === '30d') return getIstDayStartMs(shiftIstDateKey(todayKey, -29));
  return null;
}

export function buildIstDateKeySeries(days: number, now = Date.now()): string[] {
  const count = Math.max(1, Math.min(days, 90));
  const todayKey = getIstDateKey(now);
  const series: string[] = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    series.push(shiftIstDateKey(todayKey, -offset));
  }
  return series;
}

export function formatIstDateTimeForCsv(ts: number | null | undefined): string {
  if (typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) return '';
  const d = new Date(ts + IST_OFFSET_MS);
  const dateKey = getIstDateKey(ts);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${dateKey} ${hh}:${mm} IST`;
}
