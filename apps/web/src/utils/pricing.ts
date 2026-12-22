import type { BillingCycle, SubscriptionPlanConfig, SubscriptionTier } from '../lib/subscription';
import { tierRank } from '../lib/subscription';

export type PaidBillingCycle = 'monthly' | 'quarterly' | 'yearly';

/** Formats a rupee amount using the Indian numbering system (e.g. ₹10,00,000). */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Compact lakh label for virtual capital (100000 → "₹1L", 5000000 → "₹50L"). */
export function formatLakh(amount: number): string {
  return `₹${(amount / 100000).toLocaleString('en-IN', { maximumFractionDigits: 1 })}L`;
}

/** Human-readable lakh label for virtual capital (100000 → "₹1 Lakh", 1000000 → "₹10 Lakhs"). */
export function formatLakhsWords(amount: number): string {
  const lakhs = amount / 100000;
  const formatted = lakhs.toLocaleString('en-IN', { maximumFractionDigits: 1 });
  return `₹${formatted} ${lakhs === 1 ? 'Lakh' : 'Lakhs'}`;
}

export function getCycleDurationMs(cycle: BillingCycle): number {
  if (cycle === 'yearly') return 365 * 86_400_000;
  if (cycle === 'quarterly') return 90 * 86_400_000;
  if (cycle === 'monthly') return 30 * 86_400_000;
  return 0;
}

export function getCyclePrice(plan: SubscriptionPlanConfig, cycle: PaidBillingCycle): number {
  if (cycle === 'yearly') return plan.yearlyPrice;
  if (cycle === 'quarterly') return plan.quarterlyPrice;
  return plan.monthlyPrice;
}

export function formatBillingCycleLabel(cycle: BillingCycle | string): string {
  if (cycle === 'yearly') return 'Yearly';
  if (cycle === 'quarterly') return 'Quarterly';
  if (cycle === 'monthly') return 'Monthly';
  return 'Free';
}

export function formatBillingPeriodShort(cycle: PaidBillingCycle): string {
  if (cycle === 'yearly') return 'yr';
  if (cycle === 'quarterly') return 'qtr';
  return 'mo';
}

export interface PlanPriceView {
  /** Amount actually charged at checkout for the selected cycle. */
  charged: number;
  /** Billing period label for the charged amount. */
  periodLabel: string;
  /** Per-month equivalent when billed quarterly or yearly (from plan configuration). */
  monthlyEquivalent: number | null;
  /** Rupees saved for the selected multi-month cycle vs paying monthly. */
  cycleSavings: number;
  /** Whole-number saving percentage for the selected cycle (floored so it is never overstated). */
  cycleSavingsPercent: number;
  /** Rupees saved per year by paying yearly instead of 12 × monthly. 0 when no genuine saving. */
  yearlySavings: number;
  /** Whole-number saving percentage (floored so it is never overstated). */
  yearlySavingsPercent: number;
}

/** Derives the displayed price for a plan. Values come only from SUBSCRIPTION_PLANS. */
export function getPlanPriceView(plan: SubscriptionPlanConfig, cycle: PaidBillingCycle): PlanPriceView {
  const fullYearAtMonthly = plan.monthlyPrice * 12;
  const yearlySavings = Math.max(0, fullYearAtMonthly - plan.yearlyPrice);
  const yearlySavingsPercent =
    fullYearAtMonthly > 0 ? Math.floor((yearlySavings / fullYearAtMonthly) * 100) : 0;

  const fullQuarterAtMonthly = plan.monthlyPrice * 3;
  const quarterlySavings = Math.max(0, fullQuarterAtMonthly - plan.quarterlyPrice);
  const quarterlySavingsPercent =
    fullQuarterAtMonthly > 0 ? Math.floor((quarterlySavings / fullQuarterAtMonthly) * 100) : 0;

  if (plan.monthlyPrice === 0 && plan.quarterlyPrice === 0 && plan.yearlyPrice === 0) {
    return {
      charged: 0, periodLabel: 'forever', monthlyEquivalent: null,
      cycleSavings: 0, cycleSavingsPercent: 0, yearlySavings: 0, yearlySavingsPercent: 0,
    };
  }

  if (cycle === 'yearly') {
    return {
      charged: plan.yearlyPrice, periodLabel: '/ year',
      monthlyEquivalent: plan.yearlyMonthlyEquivalent,
      cycleSavings: yearlySavings, cycleSavingsPercent: yearlySavingsPercent,
      yearlySavings, yearlySavingsPercent,
    };
  }

  if (cycle === 'quarterly') {
    return {
      charged: plan.quarterlyPrice, periodLabel: '/ quarter',
      monthlyEquivalent: plan.quarterlyMonthlyEquivalent,
      cycleSavings: quarterlySavings, cycleSavingsPercent: quarterlySavingsPercent,
      yearlySavings, yearlySavingsPercent,
    };
  }

  return {
    charged: plan.monthlyPrice, periodLabel: '/ month', monthlyEquivalent: null,
    cycleSavings: 0, cycleSavingsPercent: 0, yearlySavings, yearlySavingsPercent,
  };
}

/** Highest genuine yearly saving across plans, used by the billing toggle badge. */
export function getMaxYearlySavingsPercent(plans: SubscriptionPlanConfig[]): number {
  return plans.reduce((max, plan) => Math.max(max, getPlanPriceView(plan, 'yearly').yearlySavingsPercent), 0);
}

/** Highest genuine quarterly saving across plans, used by the billing toggle badge. */
export function getMaxQuarterlySavingsPercent(plans: SubscriptionPlanConfig[]): number {
  return plans.reduce((max, plan) => Math.max(max, getPlanPriceView(plan, 'quarterly').cycleSavingsPercent), 0);
}

export type PlanCtaState =
  | 'signup' // logged out
  | 'active' // user's current, unexpired plan
  | 'renew' // user's current plan whose paid period has ended
  | 'included' // a lower tier already covered by the user's plan
  | 'open-desk' // free card shown to a logged-in paid user (free features are already included)
  | 'upgrade'; // a higher paid tier

export interface UpgradeAmountQuote {
  /** Final amount to charge at checkout. */
  payableINR: number;
  /** Standard full price for the target plan & cycle. */
  fullPriceINR: number;
  /** Credit deducted when upgrading from an active Beginner plan to Advanced. */
  creditAppliedINR: number;
  /** Whether a Beginner → Advanced differential discount was applied. */
  isDifferentialUpgrade: boolean;
}

/**
 * Calculates the amount payable for a target plan, applying the Beginner → Advanced
 * differential price (Advanced − Beginner) when the user is currently on Beginner.
 */
export function getUpgradeAmountQuote(params: {
  targetTier: 'beginner' | 'advanced';
  billingCycle: PaidBillingCycle;
  currentTier?: SubscriptionTier;
  plans: Record<SubscriptionTier, SubscriptionPlanConfig>;
}): UpgradeAmountQuote {
  const { targetTier, billingCycle, currentTier = 'free', plans } = params;
  const fullPriceINR = getCyclePrice(plans[targetTier], billingCycle);

  if (targetTier === 'advanced' && currentTier === 'beginner') {
    const creditAppliedINR = getCyclePrice(plans.beginner, billingCycle);
    const payableINR = Math.max(0, fullPriceINR - creditAppliedINR);
    return { payableINR, fullPriceINR, creditAppliedINR, isDifferentialUpgrade: true };
  }

  return { payableINR: fullPriceINR, fullPriceINR, creditAppliedINR: 0, isDifferentialUpgrade: false };
}

/**
 * Decides whether a user can be offered the one-time ₹9 7-day Advanced trial.
 * Server-side /api/payments/create-order remains the authoritative eligibility gate.
 */
export function isClientTrialEligible(params: {
  isLoggedIn: boolean;
  subscriptionTier: SubscriptionTier;
  trialUsedAt?: number | null;
  trialStartedAt?: number | null;
  trialConvertedAt?: number | null;
  razorpaySubscriptionId?: string | null;
}): boolean {
  if (!params.isLoggedIn) return true;
  if (params.subscriptionTier !== 'free') return false;
  if (params.trialUsedAt || params.trialStartedAt || params.trialConvertedAt) return false;
  if (params.razorpaySubscriptionId) return false;
  return true;
}

/**
 * Decides which call-to-action a plan card should show. Pure UI state; payment
 * amounts are always resolved server-side by /api/payments/create-order.
 */
export function getPlanCtaState(params: {
  cardTier: SubscriptionTier;
  isLoggedIn: boolean;
  userTier: SubscriptionTier;
  expiresAt?: number | null;
  now?: number;
}): PlanCtaState {
  const { cardTier, isLoggedIn, userTier, expiresAt, now = Date.now() } = params;
  if (!isLoggedIn) return 'signup';

  if (cardTier === userTier) {
    const expired = cardTier !== 'free' && typeof expiresAt === 'number' && expiresAt > 0 && expiresAt < now;
    return expired ? 'renew' : 'active';
  }

  if (cardTier === 'free') return 'open-desk';
  return tierRank(cardTier) < tierRank(userTier) ? 'included' : 'upgrade';
}
