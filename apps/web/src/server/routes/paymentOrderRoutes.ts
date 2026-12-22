import { Router, type Response } from 'express';
import { TRIAL_RENEWAL_CYCLE, TRIAL_TARGET_TIER } from '../../lib/subscription';
import { getCycleDurationMs, type PaidBillingCycle } from '../../utils/pricing';
import { resolveOrCreateCanonicalUser } from '../auth/authService';
import { createRateLimiter, createRequireAuth, sanitizeErrorMessage, type AuthenticatedRequest } from '../middleware/security';
import {
  computeAuthoritativePrice,
  isUserEligibleForTrial,
  resolveRazorpayCredentials,
  resolveTrialConfig,
} from '../payments/razorpayService';
import type { DurableStore } from '../storage/durableStore';
import { defaultStore } from '../storage/durableStore';

const razorpayPlanCache = new Map<string, string>();

async function getOrCreateRazorpayPlan(
  authHeader: string,
  tier: 'beginner' | 'advanced',
  billingCycle: PaidBillingCycle,
  amountInPaise: number
): Promise<string> {
  const cacheKey = `${tier}_${billingCycle}_${amountInPaise}`;
  const cached = razorpayPlanCache.get(cacheKey);
  if (cached) return cached;

  const envPlanKey = `RAZORPAY_PLAN_${tier.toUpperCase()}_${billingCycle.toUpperCase()}`;
  const configuredPlanId = process.env[envPlanKey];
  if (configuredPlanId) {
    razorpayPlanCache.set(cacheKey, configuredPlanId);
    return configuredPlanId;
  }

  const planLabel = tier === 'advanced' ? 'Advanced Pro' : 'Beginner';
  const cycleLabel = billingCycle === 'yearly' ? 'Yearly' : billingCycle === 'quarterly' ? 'Quarterly' : 'Monthly';
  const rzpPeriod = billingCycle === 'yearly' ? 'yearly' : 'monthly';
  const rzpInterval = billingCycle === 'quarterly' ? 3 : 1;
  const planRes = await fetch('https://api.razorpay.com/v1/plans', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Basic ${authHeader}` },
    body: JSON.stringify({
      period: rzpPeriod,
      interval: rzpInterval,
      item: {
        name: `Tradedia ${planLabel} (${cycleLabel})`,
        amount: amountInPaise,
        currency: 'INR',
        description: `Tradedia ${planLabel} ${cycleLabel} recurring subscription`,
      },
    }),
  });

  if (!planRes.ok) {
    const errBody = await planRes.text().catch(() => '');
    console.error(`Razorpay plan creation failed (${planRes.status}): ${errBody}`);
    const err = new Error(
      planRes.status === 401 || planRes.status === 403
        ? 'Payment gateway authentication failed. Please verify Razorpay API keys on the server.'
        : 'Unable to initialize subscription plan with Razorpay. Please try again.'
    );
    (err as Error & { statusCode?: number }).statusCode = planRes.status === 401 || planRes.status === 403 ? 503 : 502;
    throw err;
  }

  const planData = (await planRes.json()) as { id: string };
  razorpayPlanCache.set(cacheKey, planData.id);
  return planData.id;
}

export function createPaymentOrderRouter(store: DurableStore = defaultStore): Router {
  const router = Router();
  const requireAuth = createRequireAuth(store);
  const paymentRateLimiter = createRateLimiter({ windowMs: 10 * 60 * 1000, maxRequests: 30, keyPrefix: 'payments_order' });

  router.post('/payments/create-order', paymentRateLimiter, requireAuth, async (req: AuthenticatedRequest, res: Response) => {
    try {
      const authUser = req.authUser!;
      const credsRes = resolveRazorpayCredentials();
      if (!credsRes.ok) {
        res.status(credsRes.status).json({ success: false, code: credsRes.code, message: credsRes.message });
        return;
      }

      const { tier, billingCycle, upiId, startTrial } = req.body || {};
      const isTrialRequest = startTrial === true;
      if (tier !== 'beginner' && tier !== 'advanced') {
        res.status(400).json({
          success: false,
          code: 'INVALID_SUBSCRIPTION_TIER',
          message: 'Only Beginner and Advanced recurring subscriptions are supported.',
        });
        return;
      }
      const validTier: 'beginner' | 'advanced' = isTrialRequest ? TRIAL_TARGET_TIER : tier;
      const validCycle: PaidBillingCycle = isTrialRequest
        ? TRIAL_RENEWAL_CYCLE
        : billingCycle === 'yearly'
          ? 'yearly'
          : billingCycle === 'quarterly'
            ? 'quarterly'
            : 'monthly';

      const now = Date.now();
      const userAccount = resolveOrCreateCanonicalUser(
        { preferredUid: authUser.uid, email: authUser.email, name: authUser.name, authProvider: authUser.authProvider },
        store,
        now
      );

      if (isTrialRequest) {
        if (tier !== TRIAL_TARGET_TIER) {
          res.status(400).json({
            success: false,
            code: 'TRIAL_TIER_NOT_SUPPORTED',
            message: 'The 7-day trial is available exclusively for the Advanced Package.',
          });
          return;
        }
        const eligibility = isUserEligibleForTrial(userAccount, store, now);
        if (!eligibility.eligible) {
          res.status(403).json({
            success: false,
            code: 'TRIAL_INELIGIBLE',
            message: eligibility.reason || 'This account is not eligible for the 7-day Advanced trial.',
          });
          return;
        }
      }

      const priceQuote = computeAuthoritativePrice({
        targetTier: validTier,
        billingCycle: validCycle,
        userAccount,
        isTrial: isTrialRequest,
        store,
        now,
      });
      const trialCfg = isTrialRequest ? resolveTrialConfig() : null;

      const { keyId, keySecret } = credsRes.creds;
      const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
      const receipt = `rcpt_${isTrialRequest ? 'trial_' : ''}${validTier}_${now}`;

      const planAmountInPaise = priceQuote.fullPriceINR * 100;
      const planId = await getOrCreateRazorpayPlan(authHeader, validTier, validCycle, planAmountInPaise);
      const totalCount = validCycle === 'yearly' ? 10 : validCycle === 'quarterly' ? 40 : 120;
      const subscriptionPayload: Record<string, unknown> = {
        plan_id: planId,
        total_count: totalCount,
        quantity: 1,
        customer_notify: 1,
        notes: {
          tier: validTier,
          billingCycle: validCycle,
          userId: userAccount.uid,
          email: userAccount.email,
          name: userAccount.name,
          ...(isTrialRequest
            ? { isTrial: 'true', trialDays: String(trialCfg?.durationDays ?? 7) }
            : {}),
        },
      };

      if (isTrialRequest && priceQuote.trialEndsAt) {
        subscriptionPayload.start_at = Math.floor(priceQuote.trialEndsAt / 1000);
        if (priceQuote.amountInPaise > 0) {
          subscriptionPayload.addons = [{
            item: {
              name: `Tradedia Advanced ${priceQuote.trialDays ?? 7}-Day Trial Pass`,
              amount: priceQuote.amountInPaise,
              currency: 'INR',
            },
          }];
        }
      } else if (priceQuote.isDifferentialUpgrade) {
        const cycleDurationSec = Math.floor(getCycleDurationMs(validCycle) / 1000);
        subscriptionPayload.start_at = Math.floor(now / 1000) + cycleDurationSec;
        subscriptionPayload.addons = [{
          item: {
            name: `Tier Upgrade Differential to Advanced (${validCycle})`,
            amount: priceQuote.amountInPaise,
            currency: 'INR',
          },
        }];
      }

      const subRes = await fetch('https://api.razorpay.com/v1/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Basic ${authHeader}` },
        body: JSON.stringify(subscriptionPayload),
      });
      if (!subRes.ok) {
        const subErrBody = await subRes.text().catch(() => '');
        console.error(`Razorpay subscription creation failed (${subRes.status}): ${subErrBody}`);
        res.status(subRes.status === 401 || subRes.status === 403 ? 503 : 502).json({
          success: false,
          message:
            subRes.status === 401 || subRes.status === 403
              ? 'Payment gateway authentication failed. Please verify Razorpay API keys on the server.'
              : 'Unable to create Razorpay subscription right now. Please try again.',
        });
        return;
      }
      const subData = (await subRes.json()) as { id: string };

      store.getState().paymentIntents[subData.id] = {
        intentId: subData.id, userId: userAccount.uid, userEmail: userAccount.email,
        tier: validTier, billingCycle: validCycle, paymentType: 'subscription',
        expectedAmountPaise: priceQuote.amountInPaise, fullPriceINR: priceQuote.fullPriceINR,
        creditAppliedINR: priceQuote.creditAppliedINR, currency: 'INR', status: 'created',
        isTrial: isTrialRequest, trialDays: priceQuote.trialDays, trialEndsAt: priceQuote.trialEndsAt,
        previousSubscriptionId: priceQuote.previousSubscriptionId, createdAt: now,
      };
      await store.flush();

      res.json({
        success: true, mode: 'razorpay_api', paymentType: 'subscription', keyId,
        subscriptionId: subData.id, planId, orderId: subData.id,
        amount: priceQuote.amountInPaise, amountInINR: priceQuote.payableINR,
        fullPriceINR: priceQuote.fullPriceINR, creditAppliedINR: priceQuote.creditAppliedINR,
        isTrial: isTrialRequest, trialDays: priceQuote.trialDays, trialEndsAt: priceQuote.trialEndsAt,
        renewalAmountINR: priceQuote.fullPriceINR, renewalCycle: validCycle,
        autoPayEnabled: true, upiId: typeof upiId === 'string' ? upiId : undefined,
        currency: 'INR', tier: validTier, billingCycle: validCycle, receipt,
      });
    } catch (err) {
      const statusCode = (err as { statusCode?: number })?.statusCode;
      res.status(typeof statusCode === 'number' ? statusCode : 500).json({
        success: false,
        message: sanitizeErrorMessage(err, 'Failed to initialize Razorpay checkout. Please try again.'),
      });
    }
  });

  return router;
}
