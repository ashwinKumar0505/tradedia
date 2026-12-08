import { useCallback, useEffect, useState } from 'react';
import { auth, onAuthStateChanged } from '../../../lib/firebase';
import { AdminApiError, fetchAdminSession } from '../services/adminApi';
import type { AdminSessionUser } from '../types';

export type AdminAccessStatus = 'loading' | 'unauthenticated' | 'forbidden' | 'error' | 'authorized';

export function useAdminSession() {
  const [status, setStatus] = useState<AdminAccessStatus>('loading');
  const [adminUser, setAdminUser] = useState<AdminSessionUser | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [authTick, setAuthTick] = useState(0);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, () => {
      setAuthTick((n) => n + 1);
    });
  }, []);

  const verifySession = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      const admin = await fetchAdminSession(signal);
      if (signal?.aborted) return;
      setAdminUser(admin);
      setStatus('authorized');
    } catch (err) {
      if (signal?.aborted) return;
      setAdminUser(null);
      if (err instanceof AdminApiError) {
        if (err.status === 401) {
          setStatus('unauthenticated');
          setErrorMessage(err.message);
          return;
        }
        if (err.status === 403) {
          setStatus('forbidden');
          setErrorMessage(err.message);
          return;
        }
        setStatus('error');
        setErrorMessage(err.message);
        return;
      }
      setStatus('error');
      setErrorMessage('Unable to verify administrator session.');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void verifySession(controller.signal);
    return () => controller.abort();
  }, [verifySession, authTick]);

  return {
    status,
    adminUser,
    errorMessage,
    retry: () => void verifySession(),
  };
}
