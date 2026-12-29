import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Info } from 'lucide-react';
import { isSebiRegisteredMode } from '../../../lib/sebiCompliance';
import { sectionHeading, textMuted } from '../../pricing/pricingStyles';

export type ScreenerPillarKind = 'swing' | 'intraday' | 'analysis';

interface ScreenerPillarWalkthroughProps {
  kind: ScreenerPillarKind;
}

export const ScreenerPillarWalkthrough: React.FC<ScreenerPillarWalkthroughProps> = ({ kind }) => {
  const [intradayView, setIntradayView] = useState<'open' | 'closed'>('open');
  const sebiRegistered = isSebiRegisteredMode();

  if (kind === 'swing') {
    return (
      <section aria-labelledby="swing-walkthrough-heading" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1880px] mx-auto space-y-6 text-left">
          <div className="max-w-3xl space-y-2">
            <h2 id="swing-walkthrough-heading" className={sectionHeading}>
              Worked EOD Example: Confirmed Breakout vs Failed Setup
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
              Using fictional NSE-style samples, compare what separates a confirmed daily breakout from an
              unconfirmed or failed setup that belongs on Watchlist or gets invalidated.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#1D3A2D] bg-[#0C1D16] text-white p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1D3A2D]">
                <span className="inline-flex items-center gap-2 text-sm font-black text-[#00D09C]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>APEXIND (Sample) · Confirmed Daily Breakout</span>
                </span>
                <span className="rounded-full bg-[#00D09C]/15 border border-[#00D09C]/40 px-2.5 py-0.5 text-xs font-extrabold text-[#00D09C]">
                  Score 88/100
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#D6E6DE]">
                <li><strong>Daily Close:</strong> ₹444.00 — closed decisively above 6-week resistance (₹426).</li>
                <li><strong>Trend Alignment:</strong> Price &gt; EMA 20 (₹414) &gt; EMA 50 (₹396) with rising slope.</li>
                <li><strong>Relative Volume:</strong> 1.9× 20-day average volume on breakout day.</li>
                <li>
                  {sebiRegistered ? (
                    <>
                      <strong>Reference Risk Plan:</strong> Entry zone ₹440–₹446 · Invalidation/SL ₹426 · Reference R:R 1:2.5.
                    </>
                  ) : (
                    <>
                      <strong>AI Confidence Score:</strong> 88/100 — multiple trend, breakout, and volume checks aligned on the daily close.
                    </>
                  )}
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-rose-500/30 bg-[#1A1214] text-white p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-rose-500/20">
                <span className="inline-flex items-center gap-2 text-sm font-black text-amber-300">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <span>VERDANT (Sample) · Unconfirmed / Failed Breakout</span>
                </span>
                <span className="rounded-full bg-amber-500/15 border border-amber-400/40 px-2.5 py-0.5 text-xs font-extrabold text-amber-300">
                  Watchlist 54/100
                </span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-rose-100/90">
                <li><strong>Daily Close:</strong> Spiked intraday to ₹318 above resistance (₹312) but closed back down at ₹309.</li>
                <li><strong>Upper Wick Rejection:</strong> Sellers absorbed breakout buyers before the 3:30 PM IST close.</li>
                <li><strong>Relative Volume:</strong> Weak 0.7× average volume — lacks institutional participation.</li>
                <li><strong>Educational Lesson:</strong> Waiting for the daily close filters out premature intraday bull traps.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (kind === 'intraday') {
    return (
      <section aria-labelledby="intraday-walkthrough-heading" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1880px] mx-auto space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 id="intraday-walkthrough-heading" className={sectionHeading}>
                Simulated 15-Minute Session Walkthrough (Open vs Post-Close)
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
                Toggle between an active NSE session (9:15 AM – 3:30 PM IST) and the post-close state to see
                exactly what Tradedia displays at each point in the day.
              </p>
            </div>
            <div className="inline-flex rounded-xl bg-white dark:bg-[#111C17] border border-[#CFDCD5] dark:border-[#20332A] p-1 w-fit">
              <button
                type="button"
                onClick={() => setIntradayView('open')}
                className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                  intradayView === 'open'
                    ? 'bg-[#00B386] text-white dark:bg-[#00D09C] dark:text-[#04261C]'
                    : 'text-[#5B7066] dark:text-[#9AB0A5]'
                }`}
              >
                Market Open (10:45 IST)
              </button>
              <button
                type="button"
                onClick={() => setIntradayView('closed')}
                className={`rounded-lg px-3.5 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                  intradayView === 'closed'
                    ? 'bg-[#00B386] text-white dark:bg-[#00D09C] dark:text-[#04261C]'
                    : 'text-[#5B7066] dark:text-[#9AB0A5]'
                }`}
              >
                Market Closed (Post 15:30)
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1D3A2D] bg-[#0C1D16] text-white p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1D3A2D]">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#00D09C]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>
                  {intradayView === 'open'
                    ? 'Simulated Session Open · 15-Min Bars · 5-Min Auto-Refresh (Advanced)'
                    : 'NSE Session Closed · Latest Completed Session Snapshot (No Fabricated Live Ticks)'}
                </span>
              </span>
              <span className="text-[11px] font-bold text-[#9AB0A5]">Sample Educational Data</span>
            </div>

            {intradayView === 'open' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div className="rounded-2xl bg-[#11241C] border border-[#1D3A2D] p-4 space-y-1.5">
                  <div className="flex items-center justify-between"><strong className="text-white">NOVATECH</strong><span className="text-[#00D09C] font-bold">{sebiRegistered ? 'Active · ORB' : 'ORB · Score 86'}</span></div>
                  <p className="text-[#B6C9C0]">Broke 15-min opening range above ₹1,185 with 2.4× volume and price holding above Session VWAP (₹1,176).</p>
                </div>
                <div className="rounded-2xl bg-[#11241C] border border-[#1D3A2D] p-4 space-y-1.5">
                  <div className="flex items-center justify-between"><strong className="text-white">KINETIC</strong><span className="text-sky-300 font-bold">VWAP Pullback</span></div>
                  <p className="text-[#B6C9C0]">Pulling back near EMA-9 and Session VWAP with constructive intraday volume alignment.</p>
                </div>
                <div className="rounded-2xl bg-[#11241C] border border-[#1D3A2D] p-4 space-y-1.5">
                  <div className="flex items-center justify-between"><strong className="text-white">METROX</strong><span className="text-amber-300 font-bold">{sebiRegistered ? 'Stopped / Invalid' : 'VWAP Breakdown'}</span></div>
                  <p className="text-[#B6C9C0]">
                    {sebiRegistered
                      ? 'Lost VWAP support on rising red volume — demonstrates how intraday setups fail and require hard stops.'
                      : 'Lost Session VWAP support on rising red volume — illustrates why intraday technical structure can reverse rapidly.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs sm:text-sm text-[#D6E6DE]">
                <p>
                  {sebiRegistered ? (
                    <>
                      After <strong>3:30 PM IST</strong> (and on weekends or NSE holidays), the Intraday Screener marks
                      the session as <strong>Closed</strong> and preserves the final session outcome tags (Target Reached,
                      Stopped, or Closed at 3:20 PM IST) so learners can review how setups behaved without confusing historical
                      bars for live intraday ticks.
                    </>
                  ) : (
                    <>
                      After <strong>3:30 PM IST</strong> (and on weekends or NSE holidays), the Intraday Screener marks
                      the session as <strong>Closed</strong> and displays the latest completed session’s 15-minute technical
                      setups so learners can review VWAP and breakout behavior without confusing historical bars for live ticks.
                    </>
                  )}
                </p>
                <p className="text-[#9AB0A5]">
                  Want to research overnight setups when markets are closed? Switch to the Daily EOD Swing Screener.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="analysis-walkthrough-heading" className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1880px] mx-auto space-y-6 text-left">
        <div className="max-w-3xl space-y-2">
          <h2 id="analysis-walkthrough-heading" className={sectionHeading}>
            Annotated Educational Output: AI Confidence Score &amp; Historical Study
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${textMuted}`}>
            See how a fictional NIFTY 500 study (APEXIND) sums its 0–100 AI Confidence Score from weighted
            indicators, strategies, and patterns alongside transparent 2-year historical rule metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-[#1D3A2D] bg-[#0C1D16] text-white p-6">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#00D09C]">
                1. AI Confidence Score &amp; Indicator Breakdown (Sample · APEXIND)
              </p>
              <span className="rounded-full bg-[#00D09C]/15 border border-[#00D09C]/40 px-2.5 py-0.5 text-xs font-extrabold text-[#00D09C]">
                AI Confidence: 84/100 · High
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { name: 'EMA Trend (20/50/200)', value: '25 / 25 pts', note: 'Golden stack: Close > EMA 20 > EMA 50 > EMA 200' },
                { name: 'RSI (14) & MACD', value: '13.5 / 13.5 pts', note: 'RSI 62.4 (7.0) · Rising positive MACD hist (6.5)' },
                { name: 'ADX (14) & 20D VWAP', value: '11.5 / 11.5 pts', note: 'ADX 24.8 +DI lead (6.0) · 1.7× Vol > VWAP (5.5)' },
                { name: 'Strategies & Patterns', value: '34 / 50 pts', note: '3 swing rules (23.5) + Confirmed pattern (10.5) · 0 penalties' },
              ].map((row) => (
                <div key={row.name} className="rounded-xl bg-[#11241C] border border-[#1D3A2D] p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#9AB0A5]">{row.name}</span>
                    <span className="font-mono font-extrabold text-[#00D09C]">{row.value}</span>
                  </div>
                  <p className="text-[11px] text-[#B6C9C0]">{row.note}</p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[#9AB0A5]">
              Sample sum: 25 (Trend) + 25 (Momentum/ADX/VWAP) + 23.5 (Strategies) + 10.5 (Bullish Pattern) − 0 (Bearish Penalties) = <strong className="text-white">84/100</strong>.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#091510] border border-[#1D3A2D] p-5 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-violet-300">
              2. Historical Backtest Audit (Advanced Mode)
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-[#11241C] p-3"><p className="text-[10px] text-[#7F9C8E] uppercase">Window</p><p className="font-mono font-black text-white mt-0.5">2 Years Daily</p></div>
              <div className="rounded-xl bg-[#11241C] p-3"><p className="text-[10px] text-[#7F9C8E] uppercase">Sample Setups</p><p className="font-mono font-black text-white mt-0.5">64 (Illustrative)</p></div>
              <div className="rounded-xl bg-[#11241C] p-3"><p className="text-[10px] text-[#7F9C8E] uppercase">Target Precision</p><p className="font-mono font-black text-[#00D09C] mt-0.5">58.0% Sample</p></div>
              <div className="rounded-xl bg-[#11241C] p-3"><p className="text-[10px] text-[#7F9C8E] uppercase">Sample Check</p><p className="font-mono font-black text-amber-300 mt-0.5">Verify Cost Drag</p></div>
            </div>
            <div className="flex items-start gap-2 text-[11px] text-[#9AB0A5] pt-1">
              <Info className="w-4 h-4 shrink-0 text-[#00D09C] mt-0.5" aria-hidden="true" />
              <span>
                Backtests are out-of-sample educational audits subject to slippage, statutory fees, and survivorship
                bias. Low sample counts are flagged explicitly as inconclusive.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
