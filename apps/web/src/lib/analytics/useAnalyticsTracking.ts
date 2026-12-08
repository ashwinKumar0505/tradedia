import { useEffect } from 'react';
import { useLocationSearch, usePathname } from '../navigation';
import { isAdminPath } from '../routePaths';
import { recordLandingOrigin } from './attribution';
import { useConsentPreferences } from './consent';
import {
  applyConsentPreferences,
  isAnalyticsEligible,
  isTrackingEligible,
  trackPageView,
} from './ga4';

export function useAnalyticsTracking(): void {
  const pathname = usePathname();
  const search = useLocationSearch();
  const preferences = useConsentPreferences();
  const isAdmin = isAdminPath(pathname);

  useEffect(() => {
    if (isAdmin) return;
    recordLandingOrigin(pathname);
  }, [pathname, isAdmin]);

  useEffect(() => {
    if (isAdmin || !isTrackingEligible()) return;
    applyConsentPreferences(preferences);
  }, [preferences.analytics, preferences.adMeasurement, isAdmin]);

  useEffect(() => {
    if (isAdmin || !isAnalyticsEligible() || preferences.analytics !== 'granted') return;
    trackPageView({
      origin: window.location.origin,
      pathname,
      search,
    });
  }, [preferences.analytics, pathname, search, isAdmin]);
}
