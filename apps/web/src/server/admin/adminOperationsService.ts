import { getIndianMarketStatus } from '../../utils/marketHours';
import { sanitizeErrorMessage } from '../middleware/security';
import { marketDataRegistry } from '../providers/providerRegistry';
import type { DurableStore } from '../storage/durableStore';
import type { AdminOperationsResponse } from './adminTypes';
import {
  emptyScannerHealth,
  fetchAnalyticsOpsPayload,
  mapScannerHealth,
} from './analyticsOpsClient';

let inFlightOpsPromise: Promise<AdminOperationsResponse> | null = null;

function getMemoryMb() {
  const mem = process.memoryUsage();
  const toMb = (bytes: number) => Math.round((bytes / 1_048_576) * 10) / 10;
  return {
    rssMb: toMb(mem.rss),
    heapUsedMb: toMb(mem.heapUsed),
    heapTotalMb: toMb(mem.heapTotal),
  };
}

async function checkFirestoreConnectivity(
  store: DurableStore
): Promise<AdminOperationsResponse['firestore']> {
  const mode = store.getStorageMode();
  if (mode === 'disk') {
    return {
      status: 'local_disk',
      latencyMs: null,
      note: 'Using local disk persistence (Firestore not configured).',
    };
  }
  if (mode === 'memory') {
    return {
      status: 'in_memory',
      latencyMs: null,
      note: 'Using in-memory store (test or ephemeral mode).',
    };
  }
  const client = store.getFirestoreClient();
  if (!client) {
    return { status: 'error', latencyMs: null, note: 'Firestore client unavailable.' };
  }
  const t0 = Date.now();
  try {
    await Promise.race([
      client.getDocument('server_state', 'audit_log'),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 3_000)),
    ]);
    return {
      status: 'connected',
      latencyMs: Math.max(1, Date.now() - t0),
      note: 'Firestore REST connectivity verified via lightweight single-document read.',
    };
  } catch (err) {
    return {
      status: 'error',
      latencyMs: Date.now() - t0,
      note: sanitizeErrorMessage(err, 'Firestore connectivity check failed.').slice(0, 160),
    };
  }
}

export async function getAdminOperationsStatus(params: {
  actorUid: string;
  store: DurableStore;
  env?: Record<string, string | undefined>;
  fetchFn?: typeof fetch;
  now?: number;
  deduplicate?: boolean;
}): Promise<AdminOperationsResponse> {
  const run = async (): Promise<AdminOperationsResponse> => {
    const now = params.now ?? Date.now();
    const env = params.env ?? process.env;
    const fetchFn = params.fetchFn ?? fetch;
    const policies = marketDataRegistry.getPolicies();
    const marketStatus = getIndianMarketStatus(now);

    const [analyticsRes, firestore] = await Promise.all([
      fetchAnalyticsOpsPayload(params.actorUid, env, fetchFn),
      checkFirestoreConnectivity(params.store),
    ]);

    const data = analyticsRes.ok ? analyticsRes.data : undefined;
    const mem = (data?.memory as Record<string, unknown> | undefined) ?? {};
    const sched = (data?.scheduler as Record<string, unknown> | undefined) ?? {};
    const unavailableErr = analyticsRes.ok ? null : analyticsRes.error;

    return {
      success: true,
      webService: {
        status: 'ok',
        service: 'tradedia-web',
        environment: env.NODE_ENV || 'development',
        storageMode: params.store.getStorageMode(),
        uptimeSeconds: Math.floor(process.uptime()),
        memory: getMemoryMb(),
      },
      analyticsService: {
        status: analyticsRes.ok ? 'ok' : 'unreachable',
        version: typeof data?.version === 'string' ? data.version : null,
        provider: typeof data?.provider === 'string' ? data.provider : null,
        memoryRssMb: typeof mem.rss_mb === 'number' ? mem.rss_mb : null,
        error: unavailableErr,
      },
      firestore,
      scheduler: {
        enabled: typeof sched.enabled === 'boolean' ? sched.enabled : null,
        running: typeof sched.running === 'boolean' ? sched.running : null,
        lastTickAtIst: typeof sched.last_tick_at_ist === 'string' ? sched.last_tick_at_ist : null,
        lastAction: typeof sched.last_action === 'string' ? sched.last_action : null,
        lastError: typeof sched.last_error === 'string' ? sched.last_error : null,
      },
      marketDataProvider: {
        stockAnalytics: {
          providerId: policies.stockAnalytics.providerId,
          authorized: policies.stockAnalytics.authorized,
        },
        paperTrading: {
          providerId: policies.paperTrading.providerId,
          authorized: policies.paperTrading.authorized,
        },
        historicalReplay: {
          providerId: policies.historicalReplay.providerId,
          authorized: policies.historicalReplay.authorized,
        },
      },
      marketSession: {
        isOpen: marketStatus.isOpen,
        sessionPhase: marketStatus.sessionPhase,
        dateKey: marketStatus.dateKey,
        message: marketStatus.detailLabel || marketStatus.subText,
      },
      swingScanner: analyticsRes.ok
        ? mapScannerHealth('swing', data?.swing_scanner as Record<string, unknown> | undefined)
        : emptyScannerHealth('swing', unavailableErr),
      intradayScanner: analyticsRes.ok
        ? mapScannerHealth('intraday', data?.intraday_scanner as Record<string, unknown> | undefined)
        : emptyScannerHealth('intraday', unavailableErr),
      generatedAt: now,
    };
  };

  if (params.deduplicate === false) return run();
  if (inFlightOpsPromise) return inFlightOpsPromise;
  inFlightOpsPromise = run().finally(() => {
    inFlightOpsPromise = null;
  });
  return inFlightOpsPromise;
}
