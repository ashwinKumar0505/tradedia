import type { AdminUsersFiltersState } from '../types';

export const DEFAULT_ADMIN_USERS_FILTERS: AdminUsersFiltersState = {
  q: '',
  packageFilter: 'all',
  statusFilter: 'all',
  trialFilter: 'all',
  registeredRange: 'all',
  activeRange: 'all',
  tradingFilter: 'all',
  sortBy: 'createdAt',
  sortDir: 'desc',
  page: 1,
  pageSize: 25,
};

export function readUsersFiltersFromSearch(search: string): AdminUsersFiltersState {
  const sp = new URLSearchParams(search);
  const pkg = sp.get('package');
  const status = sp.get('status');
  const trial = sp.get('trialFilter');
  const reg = sp.get('registeredRange');
  const act = sp.get('activeRange');
  const trade = sp.get('tradingFilter');
  const sortBy = sp.get('sortBy');
  const sortDir = sp.get('sortDir');

  return {
    q: sp.get('q') || '',
    packageFilter: pkg === 'free' || pkg === 'beginner' || pkg === 'advanced' ? pkg : 'all',
    statusFilter:
      status === 'active' ||
      status === 'trialing' ||
      status === 'cancelled' ||
      status === 'expired' ||
      status === 'past_due' ||
      status === 'halted'
        ? status
        : 'all',
    trialFilter:
      trial === 'active_trial' ||
      trial === 'any_trial' ||
      trial === 'converted' ||
      trial === 'expired_trial'
        ? trial
        : 'all',
    registeredRange: reg === 'today' || reg === '7d' || reg === '30d' ? reg : 'all',
    activeRange: act === 'today' || act === '7d' || act === '30d' ? act : 'all',
    tradingFilter:
      trade === 'with_first_trade' || trade === 'traded_7d' || trade === 'traded_30d'
        ? trade
        : 'all',
    sortBy: sortBy === 'lastActiveAt' ? 'lastActiveAt' : 'createdAt',
    sortDir: sortDir === 'asc' ? 'asc' : 'desc',
    page: Math.max(1, parseInt(sp.get('page') || '1', 10) || 1),
    pageSize: sp.get('pageSize') === '50' ? 50 : 25,
  };
}
