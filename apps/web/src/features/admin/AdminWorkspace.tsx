import React, { lazy, Suspense } from 'react';
import { LoadingState } from '../../components/common/LoadingState';
import { getAdminUserIdFromPath } from '../../lib/routePaths';
import { usePathname } from '../../lib/navigation';
import { AdminAccessGate } from './components/AdminAccessGate';
import { AdminLayout } from './components/AdminLayout';
import { useAdminSession } from './hooks/useAdminSession';

const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AdminUsersPage = lazy(() => import('./pages/AdminUsersPage'));
const AdminUserDetailPage = lazy(() => import('./pages/AdminUserDetailPage'));
const AdminContactQueriesPage = lazy(() => import('./pages/AdminContactQueriesPage'));
const AdminOperationsPage = lazy(() => import('./pages/AdminOperationsPage'));

const PageFallback = (
  <LoadingState className="p-10 text-center text-sm text-[#5B7066] dark:text-[#9AB0A5]">
    Loading admin section…
  </LoadingState>
);

export const AdminWorkspace: React.FC = () => {
  const pathname = usePathname();
  const { status, adminUser, errorMessage, retry } = useAdminSession();

  if (status !== 'authorized' || !adminUser) {
    return (
      <AdminAccessGate
        status={status === 'authorized' ? 'loading' : status}
        errorMessage={errorMessage}
        onRetry={retry}
      />
    );
  }

  const userId = getAdminUserIdFromPath(pathname);

  let content: React.ReactNode;
  if (pathname === '/admin') {
    content = <AdminDashboardPage />;
  } else if (pathname === '/admin/users') {
    content = <AdminUsersPage />;
  } else if (userId) {
    content = <AdminUserDetailPage userId={userId} />;
  } else if (pathname === '/admin/queries') {
    content = <AdminContactQueriesPage />;
  } else if (pathname === '/admin/operations') {
    content = <AdminOperationsPage />;
  } else {
    content = <AdminDashboardPage />;
  }

  return (
    <AdminLayout pathname={pathname} adminUser={adminUser}>
      <Suspense fallback={PageFallback}>{content}</Suspense>
    </AdminLayout>
  );
};

export default AdminWorkspace;
