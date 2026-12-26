import React from 'react';
import { ArrowRight, Award, BarChart3, Crown, Lock, Sparkles } from 'lucide-react';
import { useOptionalTrading } from '../../../context/TradingContext';
import { navigate } from '../../../lib/navigation';
import {
  DEFAULT_TRIAL_DURATION_DAYS,
  DEFAULT_TRIAL_UPFRONT_INR,
  SUBSCRIPTION_PLANS,
} from '../../../lib/subscription';
import { formatINR, isClientTrialEligible } from '../../../utils/pricing';
import { SectionCard } from './ui';

const FIN_BARS = [
  { period: 'FY22', rev: 56, pro: 28 },
  { period: 'FY23', rev: 68, pro: 35 },
  { period: 'FY24', rev: 78, pro: 44 },
  { period: 'FY25', rev: 88, pro: 52 },
  { period: 'FY26', rev: 96, pro: 60 },
];

const INDICATOR_ROWS = [
  { name: 'RSI (14)', signal: 'Bullish', width: 72 },
  { name: 'MACD (12, 26)', signal: 'Crossover', width: 84 },
  { name: 'ADX Trend', signal: 'Strong', width: 78 },
  { name: 'Bollinger Bands', signal: 'Squeeze', width: 66 },
  { name: '20 / 50 EMA', signal: 'Aligned', width: 88 },
];

const BACKTEST_STATS = [
  { label: '2Y Signals Tested', value: '24' },
  { label: 'Positive Exits', value: '71.4%' },
  { label: 'Avg Move / Trade', value: '+8.2%' },
  { label: 'Risk / Reward', value: '1 : 2.4' },
];

export function LockedAnalysisPreview({ variant = 'financials', symbol = 'STOCK' }) {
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

  const isFinancials = variant === 'financials';
  const requiredTier = isFinancials ? 'beginner' : 'advanced';
  const targetPlan = SUBSCRIPTION_PLANS[requiredTier];

  const sectionTitle = isFinancials ? (
    <>
      <BarChart3 size={18} /> {`Financials & Key Levels · ${symbol}`}
    </>
  ) : (
    <>
      <Award size={18} /> {`Technical Indicators & 2-Year Backtest · ${symbol}`}
    </>
  );

  const sectionSubtitle = isFinancials
    ? 'Quarterly & yearly revenue, net profit, margins, and support/resistance zones.'
    : 'Weighted indicator readings, automated pattern detection, and 2-year historical win-rate.';

  const overlayTitle = isFinancials
    ? `Unlock ${symbol} Financials & Key Levels`
    : `Unlock ${symbol} Technicals & 2-Year Backtest`;

  const overlayDesc = isFinancials
    ? 'Inspect quarterly & yearly revenue, net profit growth, operating margins, and support/resistance zones.'
    : 'Inspect weighted RSI/MACD/ADX readings, automated chart pattern recognition, and 2-year strategy win-rate.';

  const upgradeLabel = `Upgrade to ${targetPlan.name.replace(' Package', '')} (${formatINR(targetPlan.monthlyPrice)}/mo)`;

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
      requiredTier,
      featureName: overlayTitle,
      featureDescription: overlayDesc,
    });
  };

  return (
    <SectionCard title={sectionTitle} subtitle={sectionSubtitle}>
      <div className="sc-blur-preview sc-blur-analysis" aria-label={overlayTitle}>
        {isFinancials ? (
          <div className="sc-blur-fin-body" aria-hidden="true">
            <div className="sc-blur-kpi-grid">
              <div className="sc-blur-kpi">
                <span>Revenue Growth (YoY)</span>
                <strong>+14.8%</strong>
              </div>
              <div className="sc-blur-kpi">
                <span>Net Profit (YoY)</span>
                <strong>+18.2%</strong>
              </div>
              <div className="sc-blur-kpi">
                <span>Support / Resistance</span>
                <strong>₹692 · ₹788</strong>
              </div>
            </div>
            <div className="sc-blur-bars" role="presentation">
              {FIN_BARS.map((item) => (
                <div key={item.period} className="sc-blur-bar-group">
                  <div className="sc-blur-bar-pair">
                    <span className="sc-blur-bar-rev" style={{ height: `${item.rev}%` }} />
                    <span className="sc-blur-bar-pro" style={{ height: `${item.pro}%` }} />
                  </div>
                  <span className="sc-blur-bar-label">{item.period}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="sc-blur-adv-grid" aria-hidden="true">
            <div className="sc-blur-adv-panel">
              {INDICATOR_ROWS.map((ind) => (
                <div key={ind.name} className="sc-blur-ind-row">
                  <div className="sc-blur-ind-head">
                    <span>{ind.name}</span>
                    <span className="sc-blur-tag">{ind.signal}</span>
                  </div>
                  <span className="sc-blur-bar">
                    <span className="sc-blur-bar-fill" style={{ width: `${ind.width}%` }} />
                  </span>
                </div>
              ))}
            </div>
            <div className="sc-blur-adv-panel">
              <div className="sc-blur-bt-grid">
                {BACKTEST_STATS.map((st) => (
                  <div key={st.label} className="sc-blur-kpi">
                    <span>{st.label}</span>
                    <strong>{st.value}</strong>
                  </div>
                ))}
              </div>
              <div className="sc-blur-bt-tags">
                <span className="sc-blur-tag">Breakout &amp; 20-EMA Pullback</span>
                <span className="sc-blur-tag">Volume Surge Confirmed</span>
              </div>
            </div>
          </div>
        )}

        <div className="sc-blur-overlay">
          <div className="sc-blur-card">
            <div className="sc-blur-card-badge">
              <Lock size={13} aria-hidden="true" />
              <span>{isFinancials ? 'Beginner & Advanced Feature' : 'Advanced Package Feature'}</span>
            </div>
            <h4 className="sc-blur-card-title">{overlayTitle}</h4>
            <p className="sc-blur-card-desc">{overlayDesc}</p>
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
    </SectionCard>
  );
}
