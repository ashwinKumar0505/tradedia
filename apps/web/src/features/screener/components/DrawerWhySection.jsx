import React from 'react';
import { TrendingUp, ShieldAlert } from 'lucide-react';
import { filterComplianceNotes, isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import { simplifyTerm, patternIsForming } from '../utils/terms';

export function DrawerWhySection({ signal, strat }) {
  const sebiRegistered = isSebiRegisteredMode();
  const reasoningItems = Array.isArray(signal.reasoning) ? filterComplianceNotes(signal.reasoning) : [];
  const riskNotes = filterComplianceNotes(signal.risk_notes);
  const showHoldingDays = sebiRegistered && signal.estimated_holding_days != null;
  const showPrecision = signal.historical_strategy_precision_pct != null;

  return (
    <>
      <section className="sc-drawer-section">
        <h4 className="sc-drawer-sec-title">
          <TrendingUp size={15} /> Why This Stock?
        </h4>
        <div className="sc-drawer-strat">
          <span className="sc-drawer-k">Primary Strategy</span>
          <strong>{strat.label}</strong>
          {strat.help && strat.help !== strat.label && <p>{strat.help}</p>}
        </div>

        {reasoningItems.length > 0 && (
          <ul className="tick-list sc-drawer-list">
            {reasoningItems.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        )}

        {typeof signal.reasoning === 'string' && signal.reasoning && (
          <p className="sc-drawer-note">{signal.reasoning}</p>
        )}

        {signal.detected_patterns?.length > 0 && (
          <div className="chips chips-wrap mt-2.5">
            {signal.detected_patterns.map((p) => {
              const t = simplifyTerm(p);
              return (
                <span key={p} className={`chip ${patternIsForming(p) ? 'chip-warn' : ''}`} title={t.help}>
                  {t.label}
                </span>
              );
            })}
          </div>
        )}

        {(showHoldingDays || showPrecision) && (
          <div className="plan-mini mt-3">
            {showHoldingDays && (
              <div>
                <span>Expected hold</span>
                <strong>~{signal.estimated_holding_days} trading days</strong>
              </div>
            )}
            {showPrecision && (
              <div>
                <span>Past strategy precision</span>
                <strong>{signal.historical_strategy_precision_pct}%</strong>
              </div>
            )}
          </div>
        )}
      </section>

      {riskNotes.length > 0 && (
        <section className="sc-drawer-section">
          <h4 className="sc-drawer-sec-title">
            <ShieldAlert size={15} /> Risk Notes
          </h4>
          <ul className="warn-list">
            {riskNotes.map((rn, i) => (
              <li key={i}>{rn}</li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
