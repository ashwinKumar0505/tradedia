import React from 'react';
import { ArrowRight, Crown, Lock, Sparkles } from 'lucide-react';
import { useOptionalTrading } from '../../../context/TradingContext';
import { navigate } from '../../../lib/navigation';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
} from '../../../lib/subscription';
import { formatINR, isClientTrialEligible } from '../../../utils/pricing';

const SWING_PREVIEW_ROWS = [
  { rank: 4, initials: 'AL', ticker: 'NIFTY-A', company: 'Midcap Growth Ltd.', score: 77, bar: 77, tag: 'Confirmed setup', price: '₹1,284.40', pattern: 'Breakout & 20-EMA Pullback' },
  { rank: 5, initials: 'KR', ticker: 'NIFTY-B', company: 'Industrial Tech Ltd.', score: 75, bar: 75, tag: 'Confirmed setup', price: '₹842.15', pattern: '20D Rolling VWAP Accumulation' },
  { rank: 6, initials: 'MV', ticker: 'NIFTY-C', company: 'Pharma Labs India Ltd.', score: 73, bar: 73, tag: 'Confirmed setup', price: '₹2,190.80', pattern: 'Cup & Handle Retest' },
  { rank: 7, initials: 'ST', ticker: 'NIFTY-D', company: 'Auto Components Ltd.', score: 71, bar: 71, tag: 'Confirmed setup', price: '₹618.25', pattern: 'Bollinger Squeeze Breakout' },
  { rank: 8, initials: 'PN', ticker: 'NIFTY-E', company: 'Capital Finserv Ltd.', score: 68, bar: 68, tag: 'Watchlist setup', price: '₹1,545.00', pattern: 'Trend Continuation Base' },
];

const INTRADAY_PREVIEW_ROWS = [
  { rank: 1, initials: 'RV', ticker: 'NSE-L1', company: 'Largecap Banking Ltd.', score: 86, bar: 86, tag: '15m Live', price: '₹1,642.30', pattern: 'VWAP Breakout · 2.4x Vol' },
  { rank: 2, initials: 'TX', ticker: 'NSE-L2', company: 'IT Consulting India Ltd.', score: 83, bar: 83, tag: '15m Live', price: '₹3,915.75', pattern: 'Opening Range High Surge' },
  { rank: 3, initials: 'AP', ticker: 'NSE-L3', company: 'Auto Mobility Corp.', score: 80, bar: 80, tag: '15m Live', price: '₹974.60', pattern: 'EMA Momentum Continuation' },
  { rank: 4, initials: 'DL', ticker: 'NSE-L4', company: 'Pharma Sciences Ltd.', score: 77, bar: 77, tag: '15m Live', price: '₹1,428.90', pattern: 'Session VWAP Reclaim' },
  { rank: 5, initials: 'HF', ticker: 'NSE-L5', company: 'Energy & Infra Ltd.', score: 74, bar: 74, tag: '15m Live', price: '₹536.45', pattern: 'Relative Volume Spike · 1.9x' },
];

export function LockedScreenerPreview({ mode = 'swing', lockedCount = 0 }) {
  const trading = useOptionalTrading();
  const user = trading?.user;
  const subscriptionTier = trading?.subscriptionTier || 'free';
  const showTrialCta = Boolean(
    !trading
      ? true
      : user
        ? isClientTrialEligible({
            isLoggedIn: true,
            subscriptionTier,
            trialUsedAt: user.trialUsedAt,
            trialStartedAt: user.trialStartedAt,
            trialConvertedAt: user.trialConvertedAt,
            razorpaySubscriptionId: user.razorpaySubscriptionId,
          })
        : true
  );

  const isIntraday = mode === 'intraday';
  const targetTier = subscriptionTier === 'free' ? 'beginner' : 'advanced';
  const targetPlan = SUBSCRIPTION_PLANS[targetTier];
  const rows = isIntraday
    ? INTRADAY_PREVIEW_ROWS
    : SWING_PREVIEW_ROWS.slice(0, Math.min(5, Math.max(4, lockedCount)));

  const handlePrimary = () => {
    if (!trading) {
      navigate('/pricing');
      return;
    }
    if (showTrialCta) {
      if (user) {
        trading.openRazorpayCheckout('advanced', 'monthly', { startTrial: true });
      } else {
        trading.queuePostAuthCheckout('advanced', 'monthly', { startTrial: true });
      }
      return;
    }
    trading.openUpgradeModal({
      requiredTier: targetTier,
      featureName: isIntraday ? '15-Minute Intraday Stock Screener' : `Unlock ${lockedCount} More Swing Setups`,
    });
  };

  const headline = isIntraday
    ? 'Unlock Live 15-Minute Intraday Setups'
    : `Reveal ${lockedCount} More Nifty 500 Swing Setups`;

  const subtext = isIntraday
    ? 'Unlock live 15-minute VWAP breakouts, volume surges & 15-min auto-refresh across the Top 100 liquid NSE stocks.'
    : `Your current plan shows the top preview rows. Unlock all ${lockedCount} remaining backtested setups and 1-click paper trading.`;

  const upgradeLabel = `Upgrade to ${targetPlan.name.replace(' Package', '')} (${formatINR(targetPlan.monthlyPrice)}/mo)`;

  return (
    <div className="sc-blur-preview" aria-label={headline}>
      {isIntraday && (
        <div className="sc-blur-preview-head">
          <span className="sc-blur-preview-eyebrow">15-Min Intraday Scanner</span>
          <span className="sc-blur-preview-pill">Top 100 Liquid NSE</span>
        </div>
      )}

      <div className="sc-blur-rows" aria-hidden="true">
        {rows.map((row) => (
          <div key={row.ticker} className="sc-blur-row">
            <div className="sc-blur-col-main">
              <span className="sc-blur-rank">{row.rank}</span>
              <span className="sc-blur-avatar">{row.initials}</span>
              <div className="sc-blur-stock-copy">
                <span className="sc-blur-mask">{row.ticker}</span>
                <span className="sc-blur-meta">{row.company}</span>
              </div>
            </div>
            <div className="sc-blur-col-score">
              <span className="sc-blur-score">{`${row.score} Good`}</span>
              <span className="sc-blur-bar">
                <span className="sc-blur-bar-fill" style={{ width: `${row.bar}%` }} />
              </span>
            </div>
            <div className="sc-blur-col-status">
              <span className="sc-blur-tag">{row.tag}</span>
            </div>
            <div className="sc-blur-col-price">
              <span className="sc-blur-price">{row.price}</span>
            </div>
            <div className="sc-blur-col-pattern">
              <span className="sc-blur-meta">{row.pattern}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sc-blur-overlay">
        <div className="sc-blur-card">
          <div className="sc-blur-card-badge">
            <Lock size={13} aria-hidden="true" />
            <span>{isIntraday ? 'Beginner & Advanced Feature' : `${lockedCount} Locked Setups`}</span>
          </div>
          <h4 className="sc-blur-card-title">{headline}</h4>
          <p className="sc-blur-card-desc">{subtext}</p>
          <div className="sc-blur-card-actions">
            <button
              type="button"
              onClick={handlePrimary}
              className={showTrialCta ? 'sc-gate-trial-btn' : 'btn btn-primary btn-sm'}
            >
              {showTrialCta ? <Sparkles size={14} aria-hidden="true" /> : <Crown size={14} aria-hidden="true" />}
              <span>
                {showTrialCta
                  ? `Start ${DEFAULT_TRIAL_DURATION_DAYS}-Day Trial · ${formatINR(DEFAULT_TRIAL_UPFRONT_INR)}`
                  : upgradeLabel}
              </span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/pricing')}
              className="sc-gate-link"
            >
              View Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
