export interface VerifiedAdminIdentity {
  uid: string;
  email: string;
  name: string;
  authTimeSec: number;
  issuedAtSec: number;
  expiresAtSec: number;
  claims: Record<string, unknown>;
}

export interface FirebaseAuthAccountRecord {
  localId: string;
  email?: string;
  emailVerified?: boolean;
  displayName?: string;
  disabled?: boolean;
  validSince?: string;
  lastLoginAt?: string;
  createdAt?: string;
  customAttributes?: string;
  providerUserInfo?: Array<{ providerId?: string }>;
}

export type FirebaseAccountLookupFn = (params: {
  uid?: string;
  email?: string;
}) => Promise<FirebaseAuthAccountRecord | null>;

export interface AdminScannerHealth {
  kind: 'swing' | 'intraday';
  status: string;
  freshness: string;
  lastSuccessfulScanAtIst: string | null;
  lastSuccessfulSessionDate: string | null;
  latestAttemptedScanAtIst: string | null;
  latestAttemptStatus: string | null;
  stocksAnalyzed: number | null;
  stocksAttempted: number | null;
  eligibleUniverseSize: number | null;
  coveragePct: number | null;
  signalsCount: number | null;
  latestError: string | null;
}

export interface AdminOperationsResponse {
  success: true;
  webService: {
    status: 'ok';
    service: 'tradedia-web';
    environment: string;
    storageMode: 'firestore' | 'disk' | 'memory';
    uptimeSeconds: number;
    memory: { rssMb: number; heapUsedMb: number; heapTotalMb: number };
  };
  analyticsService: {
    status: 'ok' | 'degraded' | 'unreachable';
    version: string | null;
    provider: string | null;
    memoryRssMb: number | null;
    error: string | null;
  };
  firestore: {
    status: 'connected' | 'local_disk' | 'in_memory' | 'error';
    latencyMs: number | null;
    note: string;
  };
  scheduler: {
    enabled: boolean | null;
    running: boolean | null;
    lastTickAtIst: string | null;
    lastAction: string | null;
    lastError: string | null;
  };
  marketDataProvider: {
    stockAnalytics: { providerId: string; authorized: boolean };
    paperTrading: { providerId: string; authorized: boolean };
    historicalReplay: { providerId: string; authorized: boolean };
  };
  marketSession: {
    isOpen: boolean;
    sessionPhase: string;
    dateKey: string;
    message: string;
  };
  swingScanner: AdminScannerHealth;
  intradayScanner: AdminScannerHealth;
  generatedAt: number;
}
