import type { CanonicalUserSummary } from './adminTypes';
import { formatIstDateTimeForCsv, getIstDateKey } from './istDateUtils';

export const MAX_CSV_EXPORT_ROWS = 2000;

const FORMULA_TRIGGER_RE = /^[\s\u0000-\u001F]*[=+\-@\t\r]/;

/**
 * Prevents spreadsheet CSV formula injection (CWE-1236) and applies RFC-4180 escaping.
 */
export function sanitizeCsvCell(raw: string | number | boolean | null | undefined): string {
  if (raw === null || raw === undefined) return '';
  let text = String(raw).replace(/\r\n/g, ' ').replace(/[\r\n]/g, ' ');
  if (FORMULA_TRIGGER_RE.test(text)) {
    text = `'${text}`;
  }
  if (text.includes('"') || text.includes(',') || text.includes('\t')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

const CSV_HEADERS = [
  'Account ID',
  'Name',
  'Email',
  'Effective Package',
  'Subscription Status',
  'Trial Status',
  'Trial End Date (IST)',
  'Billing Cycle',
  'Expiry Date (IST)',
  'Auto Renew',
  'Registered Date (IST)',
  'Last Active Date (IST)',
];

export interface UsersCsvExportResult {
  csv: string;
  filename: string;
  totalMatching: number;
  exportedCount: number;
  truncated: boolean;
  limit: number;
}

export function buildUsersCsvExport(
  users: CanonicalUserSummary[],
  now = Date.now(),
  limit = MAX_CSV_EXPORT_ROWS
): UsersCsvExportResult {
  const safeLimit = Math.max(1, Math.min(limit, MAX_CSV_EXPORT_ROWS));
  const totalMatching = users.length;
  const slice = users.slice(0, safeLimit);
  const truncated = totalMatching > slice.length;

  const lines: string[] = [CSV_HEADERS.map(sanitizeCsvCell).join(',')];

  for (const user of slice) {
    const row = [
      user.uid,
      user.name,
      user.email,
      user.effectivePackage,
      user.subscriptionStatus,
      user.trialStatus,
      formatIstDateTimeForCsv(user.trialEndsAt),
      user.subscriptionBillingCycle,
      formatIstDateTimeForCsv(user.subscriptionExpiresAt),
      user.subscriptionAutoPay ? 'Yes' : 'No',
      formatIstDateTimeForCsv(user.createdAt),
      formatIstDateTimeForCsv(user.lastActiveAt),
    ];
    lines.push(row.map(sanitizeCsvCell).join(','));
  }

  return {
    csv: `${lines.join('\r\n')}\r\n`,
    filename: `tradedia-users-${getIstDateKey(now)}.csv`,
    totalMatching,
    exportedCount: slice.length,
    truncated,
    limit: safeLimit,
  };
}
