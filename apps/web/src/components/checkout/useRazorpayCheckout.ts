import { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import { useTrading } from '../../context/TradingContext';
import { trackSubscriptionCompleted } from '../../lib/analytics';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
} from '../../lib/subscription';
import {
  getUpgradeAmountQuote,
  isClientTrialEligible,
  type PaidBillingCycle,
} from '../../utils/pricing';
import { createRazorpayOrder, verifyRazorpayPayment } from './razorpayApi';
import { launchRazorpayCheckout } from './razorpaySdk';

export interface PaymentSuccessInfo {
  paymentId: string;
  orderId: string;
  planName: string;
  amount: number;
  newWalletLimit: number;
  isRecurring: boolean;
  isTrial?: boolean;
  trialDays?: number;
  trialEndsAt?: number;
  renewalAmountINR?: number;
}

interface OrderInfoState {
  orderId: string;
  subscriptionId?: string;
  paymentType: 'subscription' | 'order';
  keyId: string;
  amount: number;
  amountInINR: number;
  fullPriceINR?: number;
  creditAppliedINR?: number;
  isTrial?: boolean;
  trialDays?: number;
  trialEndsAt?: number;
  renewalAmountINR?: number;
  mode: 'razorpay_api';
}

export function useRazorpayCheckout() {
  const {
    user, subscriptionTier, razorpayModalState,
    openRazorpayCheckout, closeRazorpayCheckout, upgradeSubscription, openAuthModal,
  } = useTrading();

  const { isOpen, tier, billingCycle: initialCycle, startTrial: initialStartTrial } = razorpayModalState;
  const resolvedInitialCycle: PaidBillingCycle = initialCycle || 'monthly';
  const [billingCycle, setBillingCycle] = useState<PaidBillingCycle>(resolvedInitialCycle);
  const [isTrialMode, setIsTrialMode] = useState<boolean>(Boolean(initialStartTrial));
  const [orderInfo, setOrderInfo] = useState<OrderInfoState | null>(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<PaymentSuccessInfo | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);
  const wasOpenRef = useRef(false);
  const paymentCompletedRef = useRef(false);

  const plan = SUBSCRIPTION_PLANS[tier];
  const userTrialEligible = isClientTrialEligible({
    isLoggedIn: Boolean(user),
    subscriptionTier,
    trialUsedAt: user?.trialUsedAt,
    trialStartedAt: user?.trialStartedAt,
    trialConvertedAt: user?.trialConvertedAt,
    razorpaySubscriptionId: user?.razorpaySubscriptionId,
  });
  const trialEligible = tier === 'advanced' && userTrialEligible;
  const canSwitchBeginnerToTrial = tier === 'beginner' && userTrialEligible;
  const activeTrialMode = Boolean(isTrialMode && trialEligible);
  const effectiveCycle: PaidBillingCycle = activeTrialMode ? 'monthly' : billingCycle;
  const isRenewing = subscriptionTier !== 'free' && user?.subscriptionStatus === 'cancelled';
  const isActiveBeginner = subscriptionTier === 'beginner' && user?.subscriptionStatus !== 'cancelled';
  const canSwitchPlan = !activeTrialMode && !isActiveBeginner;

  const upgradeQuote = getUpgradeAmountQuote({
    targetTier: tier,
    billingCycle: effectiveCycle,
    currentTier: subscriptionTier,
    plans: SUBSCRIPTION_PLANS,
  });
  const trialDays = orderInfo?.trialDays ?? DEFAULT_TRIAL_DURATION_DAYS;
  const trialEndsAt = orderInfo?.trialEndsAt ?? Date.now() + trialDays * 86_400_000;
  const amountINR = activeTrialMode
    ? (orderInfo?.amountInINR ?? DEFAULT_TRIAL_UPFRONT_INR)
    : (orderInfo?.amountInINR ?? upgradeQuote.payableINR);

  useEffect(() => {
    if (isOpen) {
      paymentCompletedRef.current = false;
      setBillingCycle(initialStartTrial ? 'monthly' : resolvedInitialCycle);
      setIsTrialMode(Boolean(initialStartTrial));
      setPaymentSuccess(null);
      setCheckoutError(null);
      setIsProcessing(false);
    }
  }, [isOpen, resolvedInitialCycle, initialStartTrial, tier]);

  useEffect(() => {
    const wasOpen = wasOpenRef.current;
    wasOpenRef.current = isOpen;
    if (!isOpen || paymentCompletedRef.current) return;
    const expectedCycle: PaidBillingCycle = initialStartTrial ? 'monthly' : resolvedInitialCycle;
    const expectedTrial = Boolean(initialStartTrial);
    if (!wasOpen && (billingCycle !== expectedCycle || isTrialMode !== expectedTrial)) return;
    if (!user?.uid) {
      setOrderInfo(null);
      setCheckoutError('Please sign in to your account before initiating a payment.');
      return;
    }
    let active = true;
    setIsCreatingOrder(true);
    setOrderInfo(null);
    setCheckoutError(null);

    createRazorpayOrder({
      tier, billingCycle: effectiveCycle, currentTier: subscriptionTier,
      enableAutoPay: true, startTrial: activeTrialMode,
      userId: user.uid, email: user.email, name: user.name,
    })
      .then((data) => {
        if (!active) return;
        if (data.success && data.mode === 'razorpay_api' && data.keyId?.startsWith('rzp_') && (data.orderId || data.subscriptionId)) {
          setOrderInfo({
            orderId: data.orderId || data.subscriptionId || '',
            subscriptionId: data.subscriptionId,
            paymentType: data.paymentType || (data.subscriptionId ? 'subscription' : 'order'),
            keyId: data.keyId,
            amount: data.amount || data.amountInINR * 100,
            amountInINR: data.amountInINR,
            fullPriceINR: data.fullPriceINR,
            creditAppliedINR: data.creditAppliedINR,
            isTrial: Boolean(data.isTrial),
            trialDays: data.trialDays,
            trialEndsAt: data.trialEndsAt,
            renewalAmountINR: data.renewalAmountINR ?? data.fullPriceINR,
            mode: 'razorpay_api',
          });
        } else {
          setCheckoutError(data.message || 'Payment gateway is currently unavailable. Please try again.');
        }
      })
      .catch(() => { if (active) setCheckoutError('Unable to reach payment server. Please try again.'); })
      .finally(() => { if (active) setIsCreatingOrder(false); });

    return () => { active = false; };
  }, [isOpen, tier, effectiveCycle, billingCycle, resolvedInitialCycle, initialStartTrial, isTrialMode, activeTrialMode, subscriptionTier, user?.uid, user?.email, user?.name, retryNonce]);

  const retryCreateOrder = useCallback(() => {
    setRetryNonce((n) => n + 1);
  }, []);

  const switchToAdvancedTrial = useCallback(() => {
    setBillingCycle('monthly');
    setIsTrialMode(true);
    openRazorpayCheckout('advanced', 'monthly', { startTrial: true });
  }, [openRazorpayCheckout]);

  const selectPlanTier = useCallback(
    (nextTier: 'beginner' | 'advanced') => {
      if (nextTier === tier || isProcessing) return;
      openRazorpayCheckout(nextTier, billingCycle, { startTrial: false });
    },
    [tier, isProcessing, openRazorpayCheckout, billingCycle]
  );

  const finalizeSuccessfulPayment = useCallback(
    async (paymentId: string, orderId: string, isReplay?: boolean) => {
      paymentCompletedRef.current = true;
      // Always sync client state even on idempotentReplay (e.g. Razorpay webhook activated the trial before /verify returned).
      await upgradeSubscription({
        tier,
        billingCycle: effectiveCycle,
        razorpayPaymentId: paymentId,
        razorpayOrderId: orderId,
        amountPaid: amountINR,
        subscriptionAutoPay: true,
        isTrial: activeTrialMode,
        trialEndsAt: activeTrialMode ? trialEndsAt : undefined,
      });
      if (!isReplay || subscriptionTier !== tier) {
        trackSubscriptionCompleted({
          planTier: tier,
          billingCycle: effectiveCycle,
          paymentType: orderInfo?.paymentType || 'subscription',
          previousTier: subscriptionTier,
        });
      }
      try { confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#10B981', '#00D09C', '#F59E0B'] }); } catch {}
      setPaymentSuccess({
        paymentId,
        orderId,
        planName: plan.name,
        amount: amountINR,
        newWalletLimit: plan.maxWalletLimit,
        isRecurring: true,
        isTrial: activeTrialMode,
        trialDays: activeTrialMode ? trialDays : undefined,
        trialEndsAt: activeTrialMode ? trialEndsAt : undefined,
        renewalAmountINR: activeTrialMode ? (orderInfo?.renewalAmountINR ?? plan.monthlyPrice) : undefined,
      });
    },
    [upgradeSubscription, tier, effectiveCycle, amountINR, activeTrialMode, trialDays, trialEndsAt, plan.name, plan.maxWalletLimit, plan.monthlyPrice, orderInfo?.paymentType, orderInfo?.renewalAmountINR, subscriptionTier]
  );

  const handleStartPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) {
      closeRazorpayCheckout();
      openAuthModal('signup');
      return;
    }
    if (!orderInfo || isProcessing || isCreatingOrder) return;
    if (orderInfo.mode !== 'razorpay_api' || !orderInfo.keyId.startsWith('rzp_')) {
      setCheckoutError('Payment gateway is not configured on this server.');
      return;
    }

    setCheckoutError(null);
    setIsProcessing(true);
    await launchRazorpayCheckout({
      keyId: orderInfo.keyId, paymentType: orderInfo.paymentType, amount: orderInfo.amount,
      orderId: orderInfo.orderId, subscriptionId: orderInfo.subscriptionId,
      description: activeTrialMode
        ? `${plan.name} · ${trialDays}-Day Trial (₹${amountINR} today, then ₹${plan.monthlyPrice}/mo)`
        : `${plan.name} (${effectiveCycle})`,
      userName: user.name, userEmail: user.email,
      notes: {
        tier,
        billingCycle: effectiveCycle,
        userId: user.uid,
        ...(activeTrialMode ? { isTrial: 'true', trialDays: String(trialDays) } : {}),
      },
      onDismiss: () => setIsProcessing(false),
      onFailure: (message) => { setCheckoutError(message); setIsProcessing(false); },
      onSuccess: async (response) => {
        try {
          const verification = await verifyRazorpayPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_subscription_id: response.razorpay_subscription_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            tier, billingCycle: effectiveCycle,
            autoPayEnabled: true, userId: user.uid!,
          });
          if (!verification.success || !verification.verified) {
            setCheckoutError(verification.message || 'Payment signature verification failed.');
            return;
          }
          await finalizeSuccessfulPayment(
            response.razorpay_payment_id,
            response.razorpay_subscription_id || response.razorpay_order_id || orderInfo.orderId,
            verification.idempotentReplay
          );
        } catch {
          setCheckoutError('Payment verification failed. Please contact support with your payment ID.');
        } finally {
          setIsProcessing(false);
        }
      },
    });
  };

  return {
    isOpen, plan, billingCycle: effectiveCycle, setBillingCycle,
    isTrialMode: activeTrialMode, setIsTrialMode, trialEligible, canSwitchBeginnerToTrial,
    canSwitchPlan, isRenewing, selectPlanTier, switchToAdvancedTrial, trialDays, trialEndsAt,
    orderInfo, isCreatingOrder, isProcessing, checkoutError, paymentSuccess,
    upgradeQuote, amountINR, handleStartPayment, retryCreateOrder, closeRazorpayCheckout,
  };
}
