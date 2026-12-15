import { AlertTriangle, ShieldX, TrendingUp } from 'lucide-react';
import { filterComplianceNotes, isSebiRegisteredMode } from '../../../lib/sebiCompliance';

export function AnalysisReasons({ a }) {
  const sebiRegistered = isSebiRegisteredMode();
  const bullishReasons = filterComplianceNotes(a.bullish_reasons);
  const riskFactors = filterComplianceNotes(a.risk_factors);
  const cautionReasons = filterComplianceNotes(a.reasons_to_avoid);

  return (
    <div className="three-grid">
      <div className="reason-card tone-positive">
        <h4>
          <TrendingUp size={17} /> Positive technical signs ({bullishReasons.length})
        </h4>
        {bullishReasons.length === 0 ? (
          <p className="muted">No strong positive signs right now.</p>
        ) : (
          <ul>
            {bullishReasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="reason-card tone-warning">
        <h4>
          <AlertTriangle size={17} /> Risks to watch ({riskFactors.length})
        </h4>
        {riskFactors.length === 0 ? (
          <p className="muted">No major risks flagged.</p>
        ) : (
          <ul>
            {riskFactors.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="reason-card tone-negative">
        <h4>
          <ShieldX size={17} /> {sebiRegistered ? 'Reasons to avoid' : 'Caution signals'} ({cautionReasons.length})
        </h4>
        {cautionReasons.length === 0 ? (
          <p className="muted">
            {sebiRegistered ? 'Nothing that rules this stock out.' : 'No major bearish technical flags.'}
          </p>
        ) : (
          <ul>
            {cautionReasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
