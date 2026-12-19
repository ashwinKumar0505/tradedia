/**
 * Extended inline SVG textbook diagrams for Series V–XI workbooks.
 * Pure vector graphics keep bundle size small and avoid raster allocations or global state.
 */
import React from 'react';

export type ExtendedStudyDiagramId =
  | 'chart-patterns-taxonomy'
  | 'swing-ema-pullback'
  | 'intraday-session-orb'
  | 'ninety-day-roadmap'
  | 'walk-forward-splits'
  | 'order-book-depth'
  | 'sector-rotation-cycle';

export function renderExtendedDiagramSvg(id: ExtendedStudyDiagramId): React.ReactNode {
  switch (id) {
    case 'chart-patterns-taxonomy':
      return (
        <svg viewBox="0 0 460 138" className="w-full h-auto" role="img" aria-label="Chart pattern categories: reversal, continuation, and bilateral">
          {[
            { x: 14, title: 'Reversal', sub: 'Double Top/Bottom', sub2: 'H&S · Morning Star', pts: '32,96 58,52 78,76 98,50 126,102', color: '#DC2626' },
            { x: 168, title: 'Continuation', sub: 'Bull/Bear Flags', sub2: 'Pennants · Cup & Handle', pts: '186,102 214,62 232,74 248,66 278,38', color: '#008F6B' },
            { x: 322, title: 'Bilateral', sub: 'Symmetrical Triangle', sub2: 'Wait for close + volume', pts: '340,94 362,56 382,82 400,66 426,52', color: '#0F6CBD' },
          ].map((card) => (
            <g key={card.title}>
              <rect x={card.x} y="10" width="124" height="118" rx="8" fill={card.color} fillOpacity="0.08" stroke={card.color} strokeOpacity="0.45" />
              <text x={card.x + 62} y="27" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={card.color}>{card.title}</text>
              <polyline points={card.pts} fill="none" stroke={card.color} strokeWidth="2.2" strokeLinejoin="round" />
              <text x={card.x + 62} y="112" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="currentColor">{card.sub}</text>
              <text x={card.x + 62} y="123" textAnchor="middle" fontSize="7.3" fill="currentColor" opacity="0.72">{card.sub2}</text>
            </g>
          ))}
        </svg>
      );

    case 'swing-ema-pullback':
      return (
        <svg viewBox="0 0 460 148" className="w-full h-auto" role="img" aria-label="EMA 20, 50, and 200 golden alignment with pullback bounce">
          <path d="M 22 132 Q 210 120 434 94" fill="none" stroke="#7C3AED" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M 22 118 Q 220 96 434 62" fill="none" stroke="#0F6CBD" strokeWidth="1.8" />
          <path d="M 22 104 Q 210 74 434 38" fill="none" stroke="#008F6B" strokeWidth="2" />
          <polyline points="28,100 84,78 128,84 188,52 232,68 300,34 344,50 416,22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="232" cy="68" r="4.5" fill="#D97706" />
          <text x="232" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="#D97706">EMA 20 Pullback</text>
          <text x="436" y="40" textAnchor="end" fontSize="8" fontWeight="700" fill="#008F6B">EMA 20</text>
          <text x="436" y="60" textAnchor="end" fontSize="8" fontWeight="700" fill="#0F6CBD">EMA 50</text>
          <text x="436" y="92" textAnchor="end" fontSize="8" fontWeight="700" fill="#7C3AED">EMA 200</text>
        </svg>
      );

    case 'intraday-session-orb':
      return (
        <svg viewBox="0 0 460 145" className="w-full h-auto" role="img" aria-label="NSE 15-minute Opening Range Breakout and Session VWAP timeline">
          <rect x="28" y="44" width="68" height="46" fill="#D97706" fillOpacity="0.16" stroke="#D97706" strokeDasharray="3 2" />
          <line x1="28" y1="44" x2="388" y2="44" stroke="#D97706" strokeOpacity="0.55" strokeDasharray="4 3" />
          <path d="M 32 70 Q 190 68 388 46" fill="none" stroke="#0F6CBD" strokeWidth="1.8" />
          <polyline points="34,72 56,50 76,82 94,52 132,36 172,46 230,28 296,34 366,24" fill="none" stroke="#008F6B" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="340" y1="18" x2="340" y2="112" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.2" />
          <text x="62" y="38" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#D97706">ORB (9:15–9:45)</text>
          <text x="394" y="49" fontSize="7.8" fontWeight="700" fill="#0F6CBD">VWAP</text>
          <text x="340" y="124" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#DC2626">Entry Cutoff 14:45</text>
          <text x="62" y="124" textAnchor="middle" fontSize="7.8" fill="currentColor" opacity="0.72">Opening Range</text>
          <text x="200" y="124" textAnchor="middle" fontSize="7.8" fill="currentColor" opacity="0.72">Trend / Pullback Phase</text>
          <text x="418" y="124" textAnchor="middle" fontSize="7.5" fill="currentColor" opacity="0.72">3:15 MIS Exit</text>
        </svg>
      );

    case 'ninety-day-roadmap':
      return (
        <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label="90-day paper trading to live markets roadmap">
          {[
            { x: 14, tag: 'DAYS 1–30', title: 'Mechanics', l1: 'Order types & fees', l2: '0 rule-break drill', color: '#0F6CBD' },
            { x: 168, tag: 'DAYS 31–60', title: 'One Setup', l1: '30+ logged samples', l2: 'Fixed 1% risk / trade', color: '#008F6B' },
            { x: 322, tag: 'DAYS 61–90', title: 'Readiness', l1: 'Audit drawdown & R', l2: 'Micro-size transition', color: '#7C3AED' },
          ].map((phase) => (
            <g key={phase.tag}>
              <rect x={phase.x} y="18" width="124" height="90" rx="8" fill={phase.color} fillOpacity="0.1" stroke={phase.color} strokeOpacity="0.5" />
              <text x={phase.x + 62} y="38" textAnchor="middle" fontSize="8" fontWeight="800" fill={phase.color}>{phase.tag}</text>
              <text x={phase.x + 62} y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">{phase.title}</text>
              <text x={phase.x + 62} y="76" textAnchor="middle" fontSize="8.2" fill="currentColor" opacity="0.8">{phase.l1}</text>
              <text x={phase.x + 62} y="92" textAnchor="middle" fontSize="8.2" fill="currentColor" opacity="0.8">{phase.l2}</text>
            </g>
          ))}
          <text x="153" y="66" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">→</text>
          <text x="307" y="66" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">→</text>
        </svg>
      );

    case 'walk-forward-splits':
      return (
        <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label="Chronological walk-forward in-sample and out-of-sample folds">
          {[0, 1, 2].map((row) => {
            const y = 20 + row * 32;
            const offset = 58 + row * 56;
            return (
              <g key={row}>
                <text x="14" y={y + 15} fontSize="8.5" fontWeight="700" fill="currentColor">Fold {row + 1}</text>
                <rect x={offset} y={y} width="160" height="22" rx="4" fill="#0F6CBD" fillOpacity="0.18" stroke="#0F6CBD" strokeOpacity="0.55" />
                <text x={offset + 80} y={y + 14} textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F6CBD">In-Sample (Study)</text>
                <rect x={offset + 164} y={y} width="96" height="22" rx="4" fill="#008F6B" fillOpacity="0.22" stroke="#008F6B" strokeOpacity="0.6" />
                <text x={offset + 212} y={y + 14} textAnchor="middle" fontSize="8" fontWeight="700" fill="#008F6B">Out-of-Sample</text>
              </g>
            );
          })}
          <text x="230" y="124" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.72">
            Metrics are reported strictly on unseen chronological Out-of-Sample trades — never mixed with In-Sample
          </text>
        </svg>
      );

    case 'order-book-depth':
      return (
        <svg viewBox="0 0 460 136" className="w-full h-auto" role="img" aria-label="Level 2 bid and ask order book depth visualization">
          <text x="112" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#008F6B">BID (Buyers · Support Queue)</text>
          <text x="348" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#DC2626">ASK (Sellers · Supply Queue)</text>
          {[
            { p: '₹499.90', q: '1,200', w: 58, ap: '₹500.05', aq: '950', aw: 48, y: 28 },
            { p: '₹499.80', q: '2,400', w: 96, ap: '₹500.15', aq: '1,800', aw: 76, y: 48 },
            { p: '₹499.70', q: '3,100', w: 122, ap: '₹500.25', aq: '2,900', aw: 112, y: 68 },
            { p: '₹499.50', q: '4,800', w: 162, ap: '₹500.50', aq: '4,200', aw: 148, y: 88 },
          ].map((lvl) => (
            <g key={lvl.p}>
              <rect x={218 - lvl.w} y={lvl.y} width={lvl.w} height="15" rx="2" fill="#008F6B" fillOpacity="0.22" />
              <text x="212" y={lvl.y + 11} textAnchor="end" fontSize="7.8" fontWeight="600" fill="currentColor">{lvl.p} ({lvl.q})</text>
              <rect x="242" y={lvl.y} width={lvl.aw} height="15" rx="2" fill="#DC2626" fillOpacity="0.22" />
              <text x="248" y={lvl.y + 11} fontSize="7.8" fontWeight="600" fill="currentColor">{lvl.ap} ({lvl.aq})</text>
            </g>
          ))}
          <text x="230" y="122" textAnchor="middle" fontSize="8" fontWeight="700" fill="#D97706">
            Bid–Ask Spread = ₹0.15 (0.03%) · Large market orders walk down multiple levels (impact cost)
          </text>
        </svg>
      );

    case 'sector-rotation-cycle':
      return (
        <svg viewBox="0 0 460 138" className="w-full h-auto" role="img" aria-label="Economic cycle sector rotation illustrative map">
          <path d="M 24 88 C 110 18, 210 18, 290 78 C 350 120, 404 114, 438 68" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2.2" />
          {[
            { x: 70, y: 40, phase: 'Early Recovery', sectors: 'Banks · Auto · Realty', color: '#008F6B' },
            { x: 185, y: 24, phase: 'Mid Expansion', sectors: 'IT · Capital Goods · Industrials', color: '#0F6CBD' },
            { x: 300, y: 66, phase: 'Late Cycle', sectors: 'Energy · Metals · Commodities', color: '#D97706' },
            { x: 392, y: 98, phase: 'Slowdown', sectors: 'FMCG · Pharma · Utilities', color: '#7C3AED' },
          ].map((node) => (
            <g key={node.phase}>
              <circle cx={node.x} cy={node.y + 14} r="5" fill={node.color} />
              <text x={node.x} y={node.y} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={node.color}>{node.phase}</text>
              <text x={node.x} y={node.y + 28} textAnchor="middle" fontSize="7.4" fill="currentColor" opacity="0.8">{node.sectors}</text>
            </g>
          ))}
          <text x="230" y="132" textAnchor="middle" fontSize="7.6" fill="currentColor" opacity="0.68">
            Illustrative educational model — actual sector leadership varies with earnings, valuations &amp; policy
          </text>
        </svg>
      );
  }
}
