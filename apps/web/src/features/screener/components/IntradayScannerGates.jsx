import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import PremiumFeatureGate from './PremiumFeatureGate';

export function IntradayScannerGates({
  isLocked,
  data,
  loading,
  lockedCount,
  planConfig,
  B,
  A,
}) {
  const sebiRegistered = isSebiRegisteredMode();

  if (isLocked) {
    return (
      <PremiumFeatureGate
        requiredTier="beginner"
        title={sebiRegistered ? 'Unlock Intraday Signals' : 'Unlock Intraday Technical Screener'}
        description={
          sebiRegistered
            ? 'Access intraday trading setups with entry price, target, stop-loss, and signal tracking.'
            : 'Access 15-minute intraday technical setups with AI Confidence Score, Session VWAP context, and strategy reasoning.'
        }
        comparisonPlans={[
          {
            tier: 'beginner',
            items: [
              `Top ${B.intradayMaxSignals} intraday ${sebiRegistered ? 'picks' : 'setups'} per session`,
              '5x intraday (MIS) paper trading',
              sebiRegistered
                ? 'Entry, target, stop-loss & status tracking'
                : 'AI Confidence Score, Session VWAP & strategy reasoning',
            ],
          },
          {
            tier: 'advanced',
            items: [
              `Up to ${A.intradayMaxSignals} liquid Nifty intraday setups`,
              '15-minute automatic live refresh',
              'Advanced filters & one-click intraday paper trading',
            ],
          },
        ]}
      />
    );
  }

  if (data && !loading && lockedCount > 0) {
    return (
      <PremiumFeatureGate
        requiredTier="advanced"
        title={`Unlock ${lockedCount} More Intraday Setups`}
        description={`Your ${planConfig.name} displays the top ${planConfig.intradayMaxSignals} intraday ${sebiRegistered ? 'picks' : 'setups'} per session. Upgrade to Advanced for full scanner access and automatic live refresh.`}
        benefits={[
          `Up to ${A.intradayMaxSignals} liquid Nifty intraday setups per session`,
          '15-minute automatic live refresh during market hours',
          'One-click Paper Trading directly from intraday setups',
        ]}
      />
    );
  }

  return null;
}
