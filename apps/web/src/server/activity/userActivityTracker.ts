import { getISTParts } from '../../utils/marketCalendar';
import { defaultStore, type DurableStore } from '../storage/durableStore';
import { pruneMapEntries, setBoundedMapEntry } from '../utils/boundedCache';

const MAX_TRACKED_USERS_IN_MEMORY = 10_000;

const lastRecordedIstDayByUser = new Map<string, string>();
const inFlightActivityUsers = new Set<string>();

export function resetUserActivityTrackerForTests(): void {
  lastRecordedIstDayByUser.clear();
  inFlightActivityUsers.clear();
}

export function pruneUserActivityCache(now = Date.now()): number {
  const todayKey = getISTParts(now).dateKey;
  return pruneMapEntries(
    lastRecordedIstDayByUser,
    (dateKey) => dateKey !== todayKey,
    MAX_TRACKED_USERS_IN_MEMORY
  );
}

/**
 * Persists `lastActiveAt` at most once per canonical account per IST calendar day.
 * Designed for single-replica architecture with an in-memory guard and concurrency lock
 * to avoid duplicate Firestore writes during bursts of concurrent requests.
 */
export function recordUserActivityIfNeeded(
  userId: string | undefined,
  store: DurableStore = defaultStore,
  now = Date.now(),
  options?: { skipPersist?: boolean }
): boolean {
  if (!userId) return false;
  const dateKey = getISTParts(now).dateKey;
  if (lastRecordedIstDayByUser.get(userId) === dateKey) return false;
  if (inFlightActivityUsers.has(userId)) return false;

  const user = store.getState().users[userId];
  if (!user) return false;

  if (
    typeof user.lastActiveAt === 'number' &&
    Number.isFinite(user.lastActiveAt) &&
    getISTParts(user.lastActiveAt).dateKey === dateKey
  ) {
    setBoundedMapEntry(lastRecordedIstDayByUser, userId, dateKey, MAX_TRACKED_USERS_IN_MEMORY);
    return false;
  }

  inFlightActivityUsers.add(userId);
  try {
    setBoundedMapEntry(lastRecordedIstDayByUser, userId, dateKey, MAX_TRACKED_USERS_IN_MEMORY);
    user.lastActiveAt = now;
    if (typeof user.activityTrackingStartedAt !== 'number') {
      user.activityTrackingStartedAt = now;
    }
    if (!options?.skipPersist) {
      store.persist();
    }
    return true;
  } finally {
    inFlightActivityUsers.delete(userId);
  }
}
