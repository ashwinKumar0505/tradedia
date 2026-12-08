import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Card } from '../../../components/ui/card';
import { formatIstDateTime } from '../utils/adminFormatters';

export const AdminPageHeader: React.FC<{
  title: string;
  description: string;
  lastRefreshedAt: number | null;
  loading?: boolean;
  onRefresh?: () => void;
  actions?: React.ReactNode;
}> = ({ title, description, lastRefreshedAt, loading, onRefresh, actions }) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
    <div>
      <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#15241D] dark:text-white">
        {title}
      </h1>
      <p className="mt-1 text-sm text-[#5B7066] dark:text-[#9AB0A5]">{description}</p>
      {lastRefreshedAt !== null && (
        <p className="mt-1 text-xs text-[#6B8076] dark:text-[#7E968A]">
          Last refreshed: {formatIstDateTime(lastRefreshedAt)}
        </p>
      )}
    </div>
    <div className="flex flex-wrap items-center gap-2 shrink-0">
      {actions}
      {onRefresh && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={loading}
          onClick={onRefresh}
          className="cursor-pointer gap-1.5"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Refresh</span>
        </Button>
      )}
    </div>
  </div>
);

export const AdminErrorCard: React.FC<{
  message: string;
  onRetry?: () => void;
}> = ({ message, onRetry }) => (
  <Card className="p-6 border-rose-500/30 bg-rose-50/60 dark:bg-rose-950/20 dark:border-rose-500/30">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-bold text-rose-900 dark:text-rose-200">Unable to load data</h2>
          <p className="mt-0.5 text-xs text-rose-700 dark:text-rose-300">{message}</p>
        </div>
      </div>
      {onRetry && (
        <Button type="button" variant="outline" size="sm" onClick={onRetry} className="cursor-pointer shrink-0">
          Try Again
        </Button>
      )}
    </div>
  </Card>
);

export const AdminEmptyState: React.FC<{
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <Card className="p-8 text-center">
    <p className="text-sm font-bold text-[#15241D] dark:text-white">{title}</p>
    <p className="mt-1 text-xs text-[#5B7066] dark:text-[#9AB0A5]">{description}</p>
    {action && <div className="mt-4 flex justify-center">{action}</div>}
  </Card>
);

export const AdminSkeletonGrid: React.FC<{ count?: number }> = ({ count = 4 }) => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy="true" aria-label="Loading">
    {Array.from({ length: count }).map((_, idx) => (
      <Card key={idx} className="p-4">
        <div className="h-3 w-24 rounded bg-slate-200 dark:bg-[#1E2E26] animate-pulse" />
        <div className="mt-3 h-7 w-16 rounded bg-slate-200 dark:bg-[#1E2E26] animate-pulse" />
        <div className="mt-2 h-3 w-32 rounded bg-slate-100 dark:bg-[#16231D] animate-pulse" />
      </Card>
    ))}
  </div>
);
