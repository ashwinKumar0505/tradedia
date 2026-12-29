import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, Loader2, Lock, RefreshCw, X } from 'lucide-react';
import { useTrading } from '../context/TradingContext';
import { formatINR } from '../utils/pricing';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './ui/dialog';
import { BeginnerTrialNudge } from './checkout/BeginnerTrialNudge';
import { CheckoutReceiptView } from './checkout/CheckoutReceiptView';
import { CheckoutOrderSummary } from './checkout/CheckoutOrderSummary';
import { useRazorpayCheckout } from './checkout/useRazorpayCheckout';

export const RazorpayCheckoutModal: React.FC = () => {
  const { user, openAuthModal } = useTrading();
  const {
    isOpen,
    plan,
    billingCycle,
    setBillingCycle,
    isTrialMode,
    setIsTrialMode,
    trialEligible,
    canSwitchBeginnerToTrial,
    canSwitchPlan,
    isRenewing,
    selectPlanTier,
    switchToAdvancedTrial,
    trialDays,
    trialEndsAt,
    orderInfo,
    isCreatingOrder,
    isProcessing,
    checkoutError,
    paymentSuccess,
    upgradeQuote,
    amountINR,
    handleStartPayment,
    retryCreateOrder,
    closeRazorpayCheckout,
  } = useRazorpayCheckout();
  const [nudgeDismissed, setNudgeDismissed] = useState(false);

  useEffect(() => {
    if (isOpen) setNudgeDismissed(false);
  }, [isOpen, plan.id]);

  if (!isOpen) return null;

  const renewalPeriod = billingCycle === 'yearly' ? 'year' : billingCycle === 'quarterly' ? 'quarter' : 'month';
  const canPay = Boolean(orderInfo && !isProcessing && !isCreatingOrder);

  return (
    <Dialog
      open={isOpen}
      modal={false}
      onOpenChange={(open) => {
        if (!open && !isProcessing) closeRazorpayCheckout();
      }}
    >
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs animate-fade-in"
        onClick={() => !isProcessing && closeRazorpayCheckout()}
      />

      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-2xl overflow-hidden bg-[#0A120F] border border-[#1C2F26] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] text-left max-h-[92vh] flex flex-col focus:outline-none"
      >
        {/* Header */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-[#182921] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0E241C] border border-[#1E3B2F] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 40 40" fill="none" className="w-5 h-5" aria-hidden="true">
                <circle cx="17.5" cy="17.5" r="10.5" stroke="#00D09C" strokeWidth="2.8" />
                <path d="M25.5 25.5L32.5 32.5" stroke="#00D09C" strokeWidth="3.5" strokeLinecap="round" />
                <rect x="12.5" y="16" width="2.6" height="5" rx="0.8" fill="#00D09C" />
                <rect x="16.5" y="13.5" width="2.6" height="6.5" rx="0.8" fill="#00D09C" />
                <rect x="20.5" y="11" width="2.6" height="8" rx="0.8" fill="#00D09C" />
              </svg>
            </div>
            <DialogTitle className="font-bold text-base text-white tracking-tight">
              {isTrialMode
                ? `Start ${trialDays}-Day Advanced Trial`
                : isRenewing
                  ? 'Renew Subscription'
                  : 'Complete Subscription'}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Review your subscription summary and continue to Razorpay to complete payment.
            </DialogDescription>
          </div>

          <button
            type="button"
            onClick={closeRazorpayCheckout}
            disabled={isProcessing}
            className="p-1.5 rounded-lg text-[#7D988B] hover:text-white hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-50"
            aria-label="Close checkout"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {paymentSuccess ? (
            <CheckoutReceiptView
              paymentSuccess={paymentSuccess}
              billingCycle={billingCycle}
              onClose={closeRazorpayCheckout}
            />
          ) : (
            <form onSubmit={handleStartPayment} className="p-5 space-y-4">
              <CheckoutOrderSummary
                plan={plan}
                billingCycle={billingCycle}
                setBillingCycle={setBillingCycle}
                isTrialMode={isTrialMode}
                setIsTrialMode={setIsTrialMode}
                trialEligible={trialEligible}
                canSwitchPlan={canSwitchPlan}
                isSwitchingDisabled={isProcessing}
                onSelectTier={selectPlanTier}
                trialDays={trialDays}
                trialEndsAt={trialEndsAt}
                amountINR={amountINR}
                upgradeQuote={upgradeQuote}
              />

              {canSwitchBeginnerToTrial && !nudgeDismissed && (
                <BeginnerTrialNudge
                  onSwitchToTrial={switchToAdvancedTrial}
                  onDismiss={() => setNudgeDismissed(true)}
                />
              )}

              {!user && (
                <div className="rounded-xl border border-[#00D09C]/30 bg-[#00D09C]/10 px-3.5 py-3 text-xs text-[#D6F5EA] flex items-center justify-between gap-3">
                  <span>Sign in or create a free account to continue.</span>
                  <button
                    type="button"
                    onClick={() => {
                      closeRazorpayCheckout();
                      openAuthModal('signup');
                    }}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-[#00D09C] text-[#042218] font-bold cursor-pointer"
                  >
                    Sign Up
                  </button>
                </div>
              )}

              {checkoutError && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-3 flex items-start justify-between gap-3 text-xs text-rose-200">
                  <div className="flex items-start gap-2 leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{checkoutError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={retryCreateOrder}
                    disabled={isCreatingOrder}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-100 hover:bg-rose-500/25 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3 h-3 ${isCreatingOrder ? 'animate-spin' : ''}`} aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                </div>
              )}

              <div className="space-y-3 pt-1">
                <button
                  type="submit"
                  disabled={!canPay}
                  className={`w-full h-12 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all ${
                    canPay
                      ? 'bg-[#00D09C] hover:bg-[#14E0AC] text-[#042218] shadow-[0_8px_28px_-8px_rgba(0,208,156,0.55)] cursor-pointer active:scale-[0.99]'
                      : 'bg-[#15241D] text-[#6B8578] border border-[#1E3228] cursor-not-allowed'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Opening Razorpay…</span>
                    </>
                  ) : isCreatingOrder ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing Checkout…</span>
                    </>
                  ) : isTrialMode ? (
                    <>
                      <span>Start {trialDays}-Day Trial · {formatINR(amountINR)}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>Pay {formatINR(amountINR)} &amp; Subscribe</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                <div className="text-center space-y-1">
                  <p className="text-[11px] font-medium text-[#88A295] flex items-center justify-center gap-1.5">
                    <Lock className="w-3 h-3 text-[#00D09C]" aria-hidden="true" />
                    <span>Secured by Razorpay · UPI AutoPay &amp; Cards</span>
                  </p>
                  <p className="text-[11px] text-[#657F72] leading-relaxed">
                    {isTrialMode
                      ? 'RBI 24-hour reminder before Day 7 · Cancel in 1 click anytime from Profile, or switch to Beginner (₹249/mo).'
                      : `Auto-renews at ${formatINR(upgradeQuote.fullPriceINR)}/${renewalPeriod} until cancelled from Profile.`}
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
