import type { SubscriptionTier } from '../../../lib/subscription';
import type { AdminTrialStatus, SubscriptionStatusValue } from '../types';

const istDateFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const istDateTimeFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

export function formatIstDate(ts: number | null | undefined, fallback = 'Unknown'): string {
  if (typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) return fallback;
  return istDateFormatter.format(new Date(ts));
}

export function formatIstDateTime(ts: number | null | undefined, fallback = 'Unknown'): string {
  if (typeof ts !== 'number' || !Number.isFinite(ts) || ts <= 0) return fallback;
  return `${istDateTimeFormatter.format(new Date(ts))} IST`;
}

export function formatShortIstDateKey(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
  return `${parseInt(parts[2], 10)} ${monthNames[monthIdx]}`;
}

export function getPackageBadgeClass(pkg: SubscriptionTier): string {
  if (pkg === 'advanced') {
    return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
  }
  if (pkg === 'beginner') {
    return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
  }
  return 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300/60 dark:border-slate-700';
}

export function getSubscriptionStatusBadgeClass(status: SubscriptionStatusValue): string {
  switch (status) {
    case 'active':
      return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
    case 'trialing':
      return 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/35';
    case 'cancelled':
      return 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30';
    case 'expired':
      return 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300/60 dark:border-slate-700';
    case 'past_due':
    case 'halted':
      return 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30';
    default:
      return 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300/60 dark:border-slate-700';
  }
}

export function getTrialStatusBadgeClass(trialStatus: AdminTrialStatus): string {
  switch (trialStatus) {
    case 'active_trial':
      return 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/35';
    case 'trial_cancelled':
      return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35';
    case 'trial_converted':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35';
    case 'trial_expired':
      return 'bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300/60 dark:border-slate-700';
    default:
      return '';
  }
}

export function formatTrialStatusLabel(trialStatus: AdminTrialStatus): string {
  switch (trialStatus) {
    case 'active_trial':
      return '7-Day Trial';
    case 'trial_cancelled':
      return 'Trial Cancelled';
    case 'trial_converted':
      return 'Trial Converted';
    case 'trial_expired':
      return 'Trial Expired';
    default:
      return 'No trial';
  }
}

export function formatPackageLabel(pkg: SubscriptionTier): string {
  if (pkg === 'advanced') return 'Advanced';
  if (pkg === 'beginner') return 'Beginner';
  return 'Free';
}

export function formatStatusLabel(status: string): string {
  return status
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

export function triggerCsvDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
