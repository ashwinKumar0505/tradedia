import { useEffect, useRef, type MutableRefObject } from 'react';
import { exchangeFirebaseServerSession } from '../../../components/auth/authModalService';
import {
  getActiveBearerToken,
  getStoredSessionToken,
  isJwtTokenExpired,
} from '../../../lib/authSession';
import { auth, onAuthStateChanged } from '../../../lib/firebase';
import { normalizeUsageQuota } from '../../../lib/subscription';
import type { UserProfile } from '../../../types/market';
import {
  fetchAuthoritativeAccountProfile,
  type AuthoritativeAccountProfileResponse,
} from '../services/paperTradingApi';
import {
  buildAuthoritativeUserProfileAndPortfolio,
  buildRestoredUserProfileAndPortfolio,
} from '../utils/accountRestore';
import { applyPortfolioSnapshot } from '../utils/portfolioSync';
import {
  fetchUserProfileFromFirestore,
  persistUserProfileToFirestore,
} from '../utils/userProfileSync';
import type { TradingState } from './useTradingState';

type Options = Pick<
  TradingState,
  | 'setUser' | 'setBalance' | 'setInitialBalance' | 'setHoldings'
  | 'setIntradayPositions' | 'setOrders' | 'setExecutedOrderKeys'
  | 'setWatchlists' | 'setWalletTransactions' | 'setUsageQuota'
  | 'user' | 'isDarkMode'
> & {
  mutationSeqRef?: MutableRefObject<number>;
  inFlightMutationsRef?: MutableRefObject<number>;
};

export function useAccountSync({
  setUser, setBalance, setInitialBalance, setHoldings, setIntradayPositions,
  setOrders, setExecutedOrderKeys, setWatchlists, setWalletTransactions,
  setUsageQuota, user, isDarkMode, mutationSeqRef, inFlightMutationsRef,
}: Options) {
  const authoritativeSyncedUidRef = useRef<string | null>(null);
  const isDarkModeRef = useRef(isDarkMode);
  useEffect(() => {
    isDarkModeRef.current = isDarkMode;
  }, [isDarkMode]);

  const portfolioSetters = {
    setBalance, setInitialBalance, setHoldings, setIntradayPositions,
    setOrders, setExecutedOrderKeys, setWatchlists, setWalletTransactions,
  };

  const applyServerAccount = (
    serverAccount: AuthoritativeAccountProfileResponse,
    fallbacks?: {
      fallbackName?: string;
      fallbackEmail?: string;
      fallbackProvider?: 'google' | 'email';
      fallbackAvatar?: string;
    },
    startSeq?: number
  ) => {
    const { profile, portfolio, usageQuota } = buildAuthoritativeUserProfileAndPortfolio({
      serverUser: serverAccount.user,
      serverLedger: serverAccount.ledger,
      ...fallbacks,
    });
    const hasNewerLocalMutation =
      (startSeq !== undefined && mutationSeqRef && mutationSeqRef.current !== startSeq) ||
      Boolean(inFlightMutationsRef && inFlightMutationsRef.current > 0);
    if (!hasNewerLocalMutation) {
      applyPortfolioSnapshot(portfolioSetters, portfolio, profile.uid, isDarkModeRef.current);
    }
    setUser(profile);
    setUsageQuota(usageQuota);
    authoritativeSyncedUidRef.current = profile.uid ?? serverAccount.user.uid;
    try { localStorage.setItem('mypaper_user_v2', JSON.stringify(profile)); } catch {}
  };

  // Reconcile active session (Email OTP or Google) against authoritative backend profile & ledger
  useEffect(() => {
    if (!user?.uid) {
      authoritativeSyncedUidRef.current = null;
      return;
    }
    let cancelled = false;
    const startSeq = mutationSeqRef?.current ?? 0;
    fetchAuthoritativeAccountProfile()
      .then((serverAccount) => {
        if (cancelled || !serverAccount) return;
        applyServerAccount(serverAccount, {
          fallbackName: user.name,
          fallbackEmail: user.email,
          fallbackProvider: user.authProvider,
          fallbackAvatar: user.avatar,
        }, startSeq);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  // Restore Firebase session (Google or Email/Password) on reload/restart, preferring authoritative backend over Firestore fallback
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser || !fbUser.emailVerified) return;
      const provider: 'google' | 'email' = fbUser.providerData.some((p) => p.providerId === 'google.com')
        ? 'google'
        : 'email';
      const fallbackName =
        fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'Tradedia Trader');
      try {
        const storedToken = getStoredSessionToken();
        const hasValidStoredToken = Boolean(storedToken && !isJwtTokenExpired(storedToken));
        let token = hasValidStoredToken ? storedToken : null;
        if (!token) {
          const idToken = await fbUser.getIdToken();
          await exchangeFirebaseServerSession({
            idToken,
            fallbackUid: fbUser.uid,
            displayName: fbUser.displayName,
            photoURL: fbUser.photoURL,
            authProvider: provider,
          });
          token = (await getActiveBearerToken()) || idToken;
        }

        const startSeq = mutationSeqRef?.current ?? 0;
        const serverAccount = await fetchAuthoritativeAccountProfile(token);
        if (serverAccount) {
          applyServerAccount(serverAccount, {
            fallbackName,
            fallbackEmail: fbUser.email || '',
            fallbackProvider: provider,
            fallbackAvatar: fbUser.photoURL || undefined,
          }, startSeq);
          return;
        }

        if (authoritativeSyncedUidRef.current === fbUser.uid) return;
        const data = await fetchUserProfileFromFirestore(fbUser.uid, fbUser.email || undefined);
        if (!data) return;

        const { profile: restoredProfile, portfolio: resolvedPortfolio } =
          buildRestoredUserProfileAndPortfolio({
            uid: fbUser.uid,
            remote: data,
            fallbackName,
            fallbackEmail: fbUser.email || '',
            fallbackProvider: provider,
            fallbackAvatar: fbUser.photoURL || undefined,
          });

        const hasNewerLocalMutation =
          (mutationSeqRef && mutationSeqRef.current !== startSeq) ||
          Boolean(inFlightMutationsRef && inFlightMutationsRef.current > 0);
        if (!hasNewerLocalMutation) {
          applyPortfolioSnapshot(portfolioSetters, resolvedPortfolio, fbUser.uid, isDarkModeRef.current);
        }
        setUser(restoredProfile);
        try { localStorage.setItem('mypaper_user_v2', JSON.stringify(restoredProfile)); } catch {}
        if (data.usage) {
          setUsageQuota(normalizeUsageQuota(data.usage));
        }
      } catch (e) {
        console.warn('Account restore notice:', e);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (
      !user ||
      !user.subscriptionTier ||
      user.subscriptionTier === 'free' ||
      !user.subscriptionExpiresAt ||
      user.subscriptionExpiresAt >= Date.now()
    ) {
      return;
    }

    const now = Date.now();
    const wasUnconvertedTrial = Boolean(
      user.trialStartedAt &&
        user.trialEndsAt &&
        !user.trialConvertedAt &&
        user.trialEndsAt <= now
    );
    const expiredProfile: UserProfile = {
      ...user,
      subscriptionTier: 'free',
      subscriptionBillingCycle: 'free',
      subscriptionStatus: 'expired',
      subscriptionAutoPay: false,
      subscriptionUpdatedAt: now,
      trialPortfolioResetPending: wasUnconvertedTrial ? true : user.trialPortfolioResetPending,
    };
    setUser(expiredProfile);

    try {
      localStorage.setItem('mypaper_user_v2', JSON.stringify(expiredProfile));
      localStorage.setItem('groww_paper_user_v1', JSON.stringify(expiredProfile));
    } catch {}

    if (user.uid) {
      persistUserProfileToFirestore(user.uid, user.email, {
        subscriptionTier: 'free',
        subscriptionBillingCycle: 'free',
        subscriptionStatus: 'expired',
        subscriptionAutoPay: false,
        subscriptionUpdatedAt: now,
        updatedAt: now,
      }).catch(() => {});
    }
  }, [user, setUser]);
}
