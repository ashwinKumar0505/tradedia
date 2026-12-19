/**
 * Lightweight inline SVG textbook diagrams for the /study workbooks.
 * Pure vector graphics keep bundle size tiny and render razor-sharp at any zoom level.
 */
import React from 'react';
import type { StudyDiagramId } from '../types';
import { renderExtendedDiagramSvg } from './StudyDiagramExtended';

interface StudyDiagramProps {
  diagramId: StudyDiagramId;
  caption: string;
}

function renderDiagramSvg(id: StudyDiagramId): React.ReactNode {
  switch (id) {
    case 'market-ecosystem':
      return (
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Indian stock market ecosystem flow">
          <defs>
            <marker id="st-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.65" />
            </marker>
          </defs>
          <rect x="8" y="14" width="444" height="24" rx="6" fill="#008F6B" fillOpacity="0.12" stroke="#008F6B" strokeOpacity="0.45" />
          <text x="230" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">SEBI — Regulator &amp; Investor Protection Oversight</text>
          {[
            { x: 14, label: 'Investor', sub: 'Bank Account' },
            { x: 126, label: 'Stock Broker', sub: 'Trading A/c (DP)' },
            { x: 238, label: 'NSE / BSE', sub: 'Order Matching' },
            { x: 350, label: 'NSDL / CDSL', sub: 'Demat Custody' },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x} y="62" width="96" height="52" rx="8" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeOpacity="0.28" />
              <text x={node.x + 48} y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">{node.label}</text>
              <text x={node.x + 48} y="100" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.72">{node.sub}</text>
            </g>
          ))}
          <line x1="110" y1="88" x2="124" y2="88" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" markerEnd="url(#st-arr)" />
          <line x1="222" y1="88" x2="236" y2="88" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" markerEnd="url(#st-arr)" />
          <line x1="334" y1="88" x2="348" y2="88" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" markerEnd="url(#st-arr)" />
          <text x="230" y="138" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.72">
            Clearing Corp (NCL / ICCL) guarantees T+1 settlement of funds &amp; electronic shares
          </text>
        </svg>
      );

    case 'order-lifecycle':
      return (
        <svg viewBox="0 0 460 130" className="w-full h-auto" role="img" aria-label="NSE trading timings and T+1 settlement timeline">
          <line x1="24" y1="62" x2="436" y2="62" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
          {[
            { x: 46, time: '9:00–9:15', title: 'Pre-Open', color: '#0F6CBD' },
            { x: 162, time: '9:15–3:30', title: 'Live Market', color: '#008F6B' },
            { x: 278, time: '3:15–3:20', title: 'MIS Square-Off', color: '#C25E00' },
            { x: 394, time: 'T+1 Day', title: 'Demat Credit', color: '#7C3AED' },
          ].map((step) => (
            <g key={step.title}>
              <circle cx={step.x} cy="62" r="8" fill={step.color} />
              <text x={step.x} y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">{step.title}</text>
              <text x={step.x} y="90" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={step.color}>{step.time}</text>
            </g>
          ))}
          <text x="230" y="114" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.72">
            After-Market Orders (AMO) queue outside 9:15 AM – 3:30 PM IST for the next session open
          </text>
        </svg>
      );

    case 'market-structure':
      return (
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Bullish HH HL market structure and CHoCH">
          <polyline
            points="24,132 76,84 114,104 176,52 214,76 280,28 322,64 360,48 418,116"
            fill="none"
            stroke="#008F6B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <line x1="214" y1="76" x2="430" y2="76" stroke="#DC2626" strokeDasharray="4 4" strokeWidth="1.2" />
          {[
            { x: 76, y: 74, t: 'HH' },
            { x: 114, y: 118, t: 'HL' },
            { x: 176, y: 42, t: 'HH' },
            { x: 214, y: 92, t: 'HL (Key Floor)' },
            { x: 280, y: 19, t: 'HH' },
            { x: 360, y: 40, t: 'LH' },
            { x: 418, y: 132, t: 'LL' },
          ].map((pt) => (
            <text key={`${pt.x}-${pt.t}`} x={pt.x} y={pt.y} textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">{pt.t}</text>
          ))}
          <text x="355" y="70" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#DC2626">CHoCH Break</text>
        </svg>
      );

    case 'candlestick-anatomy':
      return (
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Bullish and bearish candlestick OHLC anatomy">
          <g>
            <line x1="110" y1="22" x2="110" y2="132" stroke="#008F6B" strokeWidth="2" />
            <rect x="92" y="48" width="36" height="58" rx="3" fill="#008F6B" />
            <text x="110" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#008F6B">Bullish Candle</text>
            <text x="142" y="27" fontSize="8.5" fill="currentColor">High (Upper Wick)</text>
            <text x="142" y="52" fontSize="8.5" fontWeight="700" fill="currentColor">Close</text>
            <text x="142" y="106" fontSize="8.5" fontWeight="700" fill="currentColor">Open</text>
            <text x="142" y="132" fontSize="8.5" fill="currentColor">Low (Lower Wick)</text>
          </g>
          <g>
            <line x1="312" y1="22" x2="312" y2="132" stroke="#DC2626" strokeWidth="2" />
            <rect x="294" y="48" width="36" height="58" rx="3" fill="#DC2626" />
            <text x="312" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">Bearish Candle</text>
            <text x="344" y="27" fontSize="8.5" fill="currentColor">High</text>
            <text x="344" y="52" fontSize="8.5" fontWeight="700" fill="currentColor">Open</text>
            <text x="344" y="106" fontSize="8.5" fontWeight="700" fill="currentColor">Close</text>
            <text x="344" y="132" fontSize="8.5" fill="currentColor">Low</text>
          </g>
        </svg>
      );

    case 'support-resistance':
      return (
        <svg viewBox="0 0 460 155" className="w-full h-auto" role="img" aria-label="Resistance breakout and polarity retest">
          <rect x="20" y="72" width="420" height="18" fill="#0F6CBD" fillOpacity="0.14" stroke="#0F6CBD" strokeOpacity="0.45" strokeDasharray="3 3" />
          <text x="34" y="84" fontSize="8.5" fontWeight="700" fill="#0F6CBD">Prior Resistance Zone → Flips to New Support</text>
          <polyline
            points="24,132 72,82 114,124 164,80 206,112 262,40 314,76 376,26 432,20"
            fill="none"
            stroke="#008F6B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="262" cy="40" r="4" fill="#008F6B" />
          <text x="262" y="30" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor">Breakout</text>
          <circle cx="314" cy="76" r="4.5" fill="#C25E00" />
          <text x="320" y="108" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#C25E00">Polarity Retest</text>
        </svg>
      );

    case 'financial-statements-flow':
      return (
        <svg viewBox="0 0 460 135" className="w-full h-auto" role="img" aria-label="Three financial statements connection">
          {[
            { x: 18, title: 'Profit & Loss', l1: 'Revenue → EBITDA → PAT', l2: 'Performance over FY', color: '#7C3AED' },
            { x: 168, title: 'Cash Flow', l1: 'CFO − Capex = FCF', l2: 'Real cash verification', color: '#008F6B' },
            { x: 318, title: 'Balance Sheet', l1: 'Assets = Debt + Equity', l2: 'Health on Mar 31', color: '#0F6CBD' },
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y="24" width="124" height="78" rx="8" fill={box.color} fillOpacity="0.09" stroke={box.color} strokeOpacity="0.5" />
              <text x={box.x + 62} y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill={box.color}>{box.title}</text>
              <text x={box.x + 62} y="67" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="currentColor">{box.l1}</text>
              <text x={box.x + 62} y="85" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.72">{box.l2}</text>
            </g>
          ))}
          <text x="155" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">→</text>
          <text x="305" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">→</text>
          <text x="230" y="122" textAnchor="middle" fontSize="8.5" fill="currentColor" opacity="0.72">
            Retained Profit builds Equity while Cash Flow confirms earnings quality
          </text>
        </svg>
      );

    case 'valuation-ratios-grid':
      return (
        <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label="Valuation multiples by sector">
          {[
            { x: 16, y: 14, sector: 'IT / FMCG / Consumer', metric: 'P/E & PEG + ROCE', color: '#008F6B' },
            { x: 238, y: 14, sector: 'Banks & NBFCs', metric: 'P/B + ROE + GNPA', color: '#0F6CBD' },
            { x: 16, y: 74, sector: 'Metals / Telecom / Hotels', metric: 'EV / EBITDA + Net Debt', color: '#7C3AED' },
            { x: 238, y: 74, sector: 'High-Growth / Capex', metric: 'CFO / PAT + Forward P/E', color: '#C25E00' },
          ].map((item) => (
            <g key={item.sector}>
              <rect x={item.x} y={item.y} width="206" height="48" rx="7" fill={item.color} fillOpacity="0.09" stroke={item.color} strokeOpacity="0.45" />
              <text x={item.x + 12} y={item.y + 20} fontSize="9.5" fontWeight="700" fill={item.color}>{item.sector}</text>
              <text x={item.x + 12} y={item.y + 37} fontSize="8.5" fontWeight="600" fill="currentColor">Focus: {item.metric}</text>
            </g>
          ))}
        </svg>
      );

    case 'drawdown-recovery':
      return (
        <svg viewBox="0 0 460 148" className="w-full h-auto" role="img" aria-label="Drawdown versus recovery gain required chart">
          {[
            { label: '−10%', gain: '+11%', h: 16, x: 46, color: '#008F6B' },
            { label: '−20%', gain: '+25%', h: 30, x: 124, color: '#0F6CBD' },
            { label: '−33%', gain: '+50%', h: 52, x: 202, color: '#D97706' },
            { label: '−50%', gain: '+100%', h: 82, x: 280, color: '#DC2626' },
            { label: '−75%', gain: '+300%', h: 106, x: 358, color: '#991B1B' },
          ].map((bar) => (
            <g key={bar.label}>
              <rect x={bar.x} y={118 - bar.h} width="46" height={bar.h} rx="4" fill={bar.color} fillOpacity="0.85" />
              <text x={bar.x + 23} y={112 - bar.h} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={bar.color}>{bar.gain}</text>
              <text x={bar.x + 23} y="134" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">{bar.label}</text>
            </g>
          ))}
          <line x1="28" y1="118" x2="432" y2="118" stroke="currentColor" strokeOpacity="0.3" />
        </svg>
      );

    case 'risk-reward-expectancy':
      return (
        <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label="Breakeven win rate vs risk reward ratio">
          <line x1="48" y1="20" x2="48" y2="112" stroke="currentColor" strokeOpacity="0.35" />
          <line x1="48" y1="112" x2="430" y2="112" stroke="currentColor" strokeOpacity="0.35" />
          <polyline points="90,46 196,62 302,74 404,88" fill="none" stroke="#008F6B" strokeWidth="2.5" />
          {[
            { x: 90, y: 46, rr: '1:1', wr: '50%' },
            { x: 196, y: 62, rr: '1:1.5', wr: '40%' },
            { x: 302, y: 74, rr: '1:2', wr: '33.3%' },
            { x: 404, y: 88, rr: '1:3', wr: '25%' },
          ].map((pt) => (
            <g key={pt.rr}>
              <circle cx={pt.x} cy={pt.y} r="4.5" fill="#008F6B" />
              <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#008F6B">{pt.wr} BE</text>
              <text x={pt.x} y="128" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">R:R {pt.rr}</text>
            </g>
          ))}
          <text x="16" y="68" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.7" transform="rotate(-90 16 68)">Breakeven Win %</text>
        </svg>
      );

    case 'options-payoff':
      return (
        <svg viewBox="0 0 460 142" className="w-full h-auto" role="img" aria-label="Long Call and Long Put expiry payoff curves">
          <g>
            <line x1="28" y1="74" x2="210" y2="74" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
            <polyline points="34,98 118,98 196,26" fill="none" stroke="#008F6B" strokeWidth="2.4" />
            <circle cx="144" cy="74" r="3.5" fill="#C25E00" />
            <text x="118" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor">Strike</text>
            <text x="118" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#008F6B">Long Call (CE) Payoff</text>
            <text x="68" y="92" fontSize="8" fill="#DC2626">Max Loss = Premium</text>
          </g>
          <g>
            <line x1="250" y1="74" x2="432" y2="74" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" />
            <polyline points="264,26 342,98 426,98" fill="none" stroke="#0F6CBD" strokeWidth="2.4" />
            <circle cx="316" cy="74" r="3.5" fill="#C25E00" />
            <text x="342" y="114" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor">Strike</text>
            <text x="342" y="130" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F6CBD">Long Put (PE) Payoff</text>
            <text x="360" y="92" fontSize="8" fill="#DC2626">Max Loss = Prem.</text>
          </g>
        </svg>
      );

    default:
      return renderExtendedDiagramSvg(id);
  }
}

export const StudyDiagram: React.FC<StudyDiagramProps> = ({ diagramId, caption }) => (
  <figure className="my-2.5 rounded-lg border border-current/15 bg-current/[0.025] p-2.5">
    <div className="w-full overflow-hidden">{renderDiagramSvg(diagramId)}</div>
    <figcaption className="mt-1.5 text-center text-[10.5px] font-medium opacity-75">
      {caption}
    </figcaption>
  </figure>
);
