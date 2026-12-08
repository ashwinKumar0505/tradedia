import { useEffect, useState } from 'react';
import { auth, onAuthStateChanged } from './firebase';

function hasAdminClaim(claims: Record<string, unknown> | undefined): boolean {
  if (!claims) return false;
  if (claims.admin === true) return true;
  if (typeof claims.role === 'string' && claims.role.trim().toLowerCase() === 'admin') {
    return true;
  }
  if (Array.isArray(claims.roles)) {
    return claims.roles.some((r) => typeof r === 'string' && r.trim().toLowerCase() === 'admin');
  }
  return false;
}

/**
 * Reads the already-loaded Firebase ID token custom claims locally without making
 * any `/api/admin/*` network requests. Used strictly for conditional UI visibility;
 * every admin API endpoint enforces full server-side verification independently.
 */
export function useAdminClaimStatus(hasAppUser: boolean): boolean {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!hasAppUser || typeof window === 'undefined' || !auth) {
      setIsAdmin(false);
      return;
    }

    let cancelled = false;
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (!fbUser || !fbUser.emailVerified) {
        if (!cancelled) setIsAdmin(false);
        return;
      }
      fbUser
        .getIdTokenResult()
        .then((res) => {
          if (!cancelled) setIsAdmin(hasAdminClaim(res.claims));
        })
        .catch(() => {
          if (!cancelled) setIsAdmin(false);
        });
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [hasAppUser]);

  return isAdmin;
}
