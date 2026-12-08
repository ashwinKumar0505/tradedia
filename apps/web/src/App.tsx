import { lazy, Suspense, useEffect } from 'react';
import { GlobalOverlays } from './app/GlobalOverlays';
import { WorkspaceContent } from './app/WorkspaceContent';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { LoadingState } from './components/common/LoadingState';
import { LandingPage } from './components/LandingPage';
import { WorkspaceHeader } from './components/navigation/WorkspaceHeader';
import { TradingProvider } from './context/TradingContext';
import { useAnalyticsTracking } from './lib/analytics';
import { usePathname } from './lib/navigation';
import { isAdminPath } from './lib/routePaths';
import { useRouteSeo } from './lib/seo/useRouteSeo';

const AdminWorkspace = lazy(() => import('./features/admin/AdminWorkspace'));

function AppContent() {
  const pathname = usePathname();
  const isAdminRoute = isAdminPath(pathname);
  useAnalyticsTracking();
  useRouteSeo(pathname);
  useEffect(() => {
    if (window.location.pathname !== pathname) {
      window.history.replaceState(null, '', pathname + window.location.search + window.location.hash);
    }
  }, [pathname]);

  return (
    <div className="workspace-layout min-h-screen bg-[#F3F6F4] text-slate-900 dark:bg-[#0B1310] dark:text-slate-100">
      {!isAdminRoute && <WorkspaceHeader />}
      <ErrorBoundary resetKey={pathname}>
        {isAdminRoute ? (
          <Suspense
            fallback={
              <LoadingState className="p-12 text-center text-slate-500 dark:text-[#9ab0a5]">
                Loading Admin Workspace…
              </LoadingState>
            }
          >
            <AdminWorkspace />
          </Suspense>
        ) : pathname === '/' ? (
          <LandingPage />
        ) : (
          <WorkspaceContent />
        )}
      </ErrorBoundary>
      <GlobalOverlays />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary showBrandHeader>
      <TradingProvider>
        <AppContent />
      </TradingProvider>
    </ErrorBoundary>
  );
}
