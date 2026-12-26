import { useCallback, useEffect, useRef } from 'react';
import {
  canTriggerWelcomeTrial,
  type WelcomeTrialTriggerContext,
} from '../../../components/welcomeOfferStorage';
import type { SubscriptionTier } from '../../../lib/subscription';
import type { TradingState } from './useTradingState';

const POST_TRADE_DELAY_MS = 600;
const POST_ANALYSIS_DELAY_MS = 2500;

type Options = Pick<
  TradingState,
  | 'user'
  | 'subscriptionTier'
  | 'pendingCheckoutIntent'
  | 'razorpayModalState'
  | 'isWelcomeTrialModalOpen'
  | 'isAuthModalOpen'
  | 'lastExecutedOrder'
  | 'openWelcomeTrialModal'
  | 'openUpgradeModal'
>;

export function useDelayedWelcomeTrial({
  user,
  subscriptionTier,
  pendingCheckoutIntent,
  razorpayModalState,
  isWelcomeTrialModalOpen,
  isAuthModalOpen,
  lastExecutedOrder,
  openWelcomeTrialModal,
  openUpgradeModal: baseOpenUpgradeModal,
}: Options) {
  const timerRef = useRef<number | null>(null);
  const hadOrderSuccessModalRef = useRef(false);
  const latestCtxRef = useRef<WelcomeTrialTriggerContext>({
    uid: null,
    subscriptionTier: 'free',
  });

  latestCtxRef.current = {
    uid: user?.uid,
    subscriptionTier,
    trialUsedAt: user?.trialUsedAt,
    trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt,
    razorpaySubscriptionId: user?.razorpaySubscriptionId,
    trialPortfolioResetPending: user?.trialPortfolioResetPending,
    hasPendingCheckoutIntent: Boolean(pendingCheckoutIntent),
    isRazorpayOpen: razorpayModalState.isOpen,
    isWelcomeTrialModalOpen,
    isAuthModalOpen,
  };

  const clearScheduledOffer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleWelcomeTrial = useCallback(
    (delayMs: number) => {
      if (!canTriggerWelcomeTrial(latestCtxRef.current)) return;
      clearScheduledOffer();
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        if (canTriggerWelcomeTrial(latestCtxRef.current)) {
          openWelcomeTrialModal();
        }
      }, delayMs);
    },
    [clearScheduledOffer, openWelcomeTrialModal]
  );

  // Trigger 1: Right after the user dismisses their first OrderSuccessModal
  useEffect(() => {
    if (lastExecutedOrder) {
      hadOrderSuccessModalRef.current = true;
      return;
    }
    if (hadOrderSuccessModalRef.current) {
      hadOrderSuccessModalRef.current = false;
      scheduleWelcomeTrial(POST_TRADE_DELAY_MS);
    }
  }, [lastExecutedOrder, scheduleWelcomeTrial]);

  // Cancel any pending scheduled prompt if user changes, logs out, or opens checkout/modal
  useEffect(() => {
    if (
      !user?.uid ||
      subscriptionTier !== 'free' ||
      razorpayModalState.isOpen ||
      isWelcomeTrialModalOpen ||
      isAuthModalOpen ||
      Boolean(pendingCheckoutIntent)
    ) {
      clearScheduledOffer();
    }
  }, [
    user?.uid,
    subscriptionTier,
    razorpayModalState.isOpen,
    isWelcomeTrialModalOpen,
    isAuthModalOpen,
    pendingCheckoutIntent,
    clearScheduledOffer,
  ]);

  useEffect(() => clearScheduledOffer, [clearScheduledOffer]);

  // Trigger 2: Short beat after a successful stock analysis completes
  const notifyAnalysisCompleted = useCallback(() => {
    scheduleWelcomeTrial(POST_ANALYSIS_DELAY_MS);
  }, [scheduleWelcomeTrial]);

  // Trigger 3: First locked-feature / paywall click opens the ₹9 offer directly
  const openUpgradeModal = useCallback(
    (opts?: {
      requiredTier?: SubscriptionTier;
      featureName?: string;
      featureDescription?: string;
    }) => {
      if (canTriggerWelcomeTrial(latestCtxRef.current)) {
        clearScheduledOffer();
        openWelcomeTrialModal();
        return;
      }
      baseOpenUpgradeModal(opts);
    },
    [baseOpenUpgradeModal, clearScheduledOffer, openWelcomeTrialModal]
  );

  return { openUpgradeModal, notifyAnalysisCompleted };
}
