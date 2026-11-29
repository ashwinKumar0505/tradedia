import fs from 'node:fs';
import path from 'node:path';
import { getPatternCatalogEntries } from '../../src/features/quiz/utils/patternCatalog';
import {
  anatomySvg,
  candleSvg,
  patternSvg,
  supportResistanceSvg,
} from './illustrations';
import {
  CHART_PATTERNS,
  MULTI_CANDLE_PATTERNS,
  SINGLE_CANDLE_PATTERNS,
  SYMMETRICAL_TRIANGLE,
  type CandlePatternDoc,
  type ChartPatternDoc,
} from './patternData';
import { PDF_CSS } from './styles';

export const SITE = 'https://www.tradedia.in';
const UTM = '?utm_source=chart-patterns-pdf&utm_medium=pdf&utm_campaign=cheat-sheet';

export const PDF_TITLE = 'Tradedia Chart Patterns Cheat Sheet';
export const PDF_PAGE_COUNT = 10;

const link = (route: string, label: string): string => `<a href="${SITE}${route}${UTM}">${label}</a>`;

function logoDataUri(): string {
  const file = path.resolve(import.meta.dirname, '../../public/images/landing/logo-96.png');
  return `data:image/png;base64,${fs.readFileSync(file).toString('base64')}`;
}

function footer(page: number): string {
  return `<footer class="page-foot"><span>${PDF_TITLE} · tradedia.in</span><span>Educational use only · Not investment advice</span><span>Page ${page} of ${PDF_PAGE_COUNT}</span></footer>`;
}

function page(content: string, pageNumber: number, extraClass = ''): string {
  return `<section class="page ${extraClass}" aria-label="Page ${pageNumber}">${content}${footer(pageNumber)}</section>`;
}

function badge(text: string, tone: 'bull' | 'bear' | 'neutral' | 'type'): string {
  return `<span class="badge badge-${tone}">${text}</span>`;
}

function candleCard(doc: CandlePatternDoc): string {
  const tone = doc.bias === 'Bullish' ? 'bull' : doc.bias === 'Bearish' ? 'bear' : 'neutral';
  return `<article class="card horizontal">
    <div class="figure">${candleSvg(doc.spec)}</div>
    <div>
      <h3>${doc.name}</h3>
      <p class="badges">${badge(doc.bias, tone)}${badge(doc.kind, 'type')}</p>
      <p><strong>Identify:</strong> ${doc.identify}</p>
      <p><strong>Confirm:</strong> ${doc.confirm}</p>
    </div>
  </article>`;
}

function chartCard(doc: ChartPatternDoc): string {
  const entry = getPatternCatalogEntries().find((item) => item.slug === doc.slug);
  if (!entry) throw new Error(`Learn Charts pattern not found for slug ${doc.slug}`);
  const { entryRule, stopLossRule, targetRule } = entry.template;
  const tone = doc.group === 'Bullish' ? 'bull' : 'bear';
  return `<article class="card">
    <div class="figure">${patternSvg(doc.spec)}</div>
    <h3>${doc.name}</h3>
    <p class="badges">${badge(doc.group, tone)}${badge(doc.role, 'type')}</p>
    <p><strong>Identify:</strong> ${doc.identify}</p>
    <ul class="rules">
      <li><strong>Entry idea:</strong> ${entryRule}</li>
      <li><strong>Invalidation:</strong> ${stopLossRule}</li>
      <li><strong>Measured target:</strong> ${targetRule}</li>
    </ul>
  </article>`;
}

function cover(): string {
  const bars = [30, 44, 36, 58, 50, 72, 64, 88, 78, 100]
    .map((h, i) => `<i class="${i % 3 === 1 ? 'down' : 'up'}" style="height:${h}%"></i>`)
    .join('');
  return `<section class="page cover" aria-label="Cover">
    <div class="cover-top"><img src="${logoDataUri()}" alt="Tradedia logo" width="44" height="44"/><span>Tradedia</span></div>
    <div class="cover-body">
      <p class="eyebrow">Free educational resource · India</p>
      <h1>Chart Patterns<br/>Cheat Sheet</h1>
      <p class="lead">Candlestick, bullish, bearish, reversal and continuation patterns with original visual examples, identification tips and honest limitations.</p>
      <ul class="chips"><li>13 chart patterns</li><li>16 candlestick patterns</li><li>Support &amp; resistance</li></ul>
    </div>
    <div class="cover-art" aria-hidden="true">${bars}</div>
    <div class="cover-foot"><span>Edition: November 2026</span><a href="${SITE}/chart-patterns-pdf${UTM}">tradedia.in/chart-patterns-pdf</a></div>
  </section>`;
}

function contents(): string {
  const rows: Array<[string, number]> = [
    ['Reading a candlestick and single-candle patterns', 3],
    ['Multi-candle patterns', 4],
    ['Support and resistance', 5],
    ['Bullish chart patterns', 6],
    ['Bearish chart patterns', 7],
    ['Reversal vs continuation vs breakout, and how to identify patterns', 8],
    ['Confirmation, limitations and quick reference', 9],
    ['Practise with Tradedia and disclaimer', 10],
  ];
  const list = rows.map(([label, n]) => `<li><span>${label}</span><b>${n}</b></li>`).join('');
  return page(`<h2>Contents</h2><ol class="toc">${list}</ol>
    <h2>How to use this sheet</h2>
    <ol class="steps">
      <li><b>Spot the shape.</b> Match the candles or price swings to the pattern description.</li>
      <li><b>Check the location.</b> Patterns near clear support or resistance carry more context than patterns in the middle of nowhere.</li>
      <li><b>Wait for confirmation.</b> A close beyond the neckline, trendline or pattern extreme matters more than the shape alone.</li>
      <li><b>Define the risk first.</b> Know where the idea is invalidated before thinking about a target.</li>
    </ol>
    <h2>Legend</h2>
    <p class="legend"><i class="sw up"></i> Green: upward or bullish move <i class="sw down"></i> Red: downward or bearish move <i class="sw dash"></i> Dashed line: support, resistance, neckline or trendline. Shaded box: candles that form the pattern.</p>
    <p class="note">Every illustration is an original, simplified drawing made for this sheet. Real charts are noisier, so use these as a visual guide to recognise structure rather than a template to match exactly.</p>`, 2);
}

function candlesPageOne(): string {
  return page(`<h2>1. Reading a candlestick</h2>
    <div class="split">
      <div class="figure wide">${anatomySvg()}</div>
      <div><p>Each candle summarises one period (a minute, a day, a week) using four prices: <b>open, high, low and close</b>. The real body spans open to close; wicks show how far price travelled beyond it. Long wicks mean price was pushed away from that level.</p>
      <p>The same pattern can mean different things on different timeframes. Patterns on daily and weekly charts are generally given more weight than patterns on very short intraday charts.</p></div>
    </div>
    <h2>Single-candle patterns</h2>
    <div class="grid">${SINGLE_CANDLE_PATTERNS.map(candleCard).join('')}</div>`, 3);
}

function candlesPageTwo(): string {
  return page(`<h2>2. Multi-candle patterns</h2>
    <p class="intro">Two- and three-candle formations compare how successive candles close relative to each other. They matter most after a clear prior trend and near support or resistance.</p>
    <div class="grid">${MULTI_CANDLE_PATTERNS.map(candleCard).join('')}</div>`, 4);
}

function supportResistancePage(): string {
  return page(`<h2>3. Support and resistance</h2>
    <div class="split">
      <div class="figure wide">${supportResistanceSvg()}</div>
      <div>
        <p><b>Support</b> is a price area where buying has repeatedly appeared. <b>Resistance</b> is a price area where selling has repeatedly appeared. They are better treated as zones than exact prices.</p>
        <p>When price closes decisively beyond a level, the old level often flips role: broken resistance may later act as support, and broken support may later act as resistance.</p>
      </div>
    </div>
    <h3 class="section">Key ideas</h3>
    <ul class="bullets">
      <li><b>More touches, more attention.</b> Levels tested several times are noticed by more participants, but each extra test can also weaken a level.</li>
      <li><b>Round numbers and previous swing highs or lows</b> are common reference zones on Indian stock charts.</li>
      <li><b>Trendlines</b> join rising lows (an uptrend support line) or falling highs (a downtrend resistance line) and act as sloping support or resistance.</li>
      <li><b>Moving averages</b> such as the 20 EMA are sometimes used as dynamic support in trends.</li>
      <li><b>Volume</b> that expands on a breakout adds confidence. A breakout on thin volume is more likely to fail.</li>
    </ul>
    <h3 class="section">Breakout checklist</h3>
    <ol class="steps compact">
      <li>Price <b>closes</b> beyond the level; an intraday wick alone is not a breakout.</li>
      <li>The breakout candle is strong, not a tiny body with a huge wick.</li>
      <li>Volume is above its recent average.</li>
      <li>Price holds the broken level on a retest, if one occurs.</li>
    </ol>
    <p class="note">Practise spotting levels on live charts in ${link('/learn', 'Learn Charts')} and test your calls in ${link('/guess-the-chart', 'Guess the Chart')}.</p>`, 5);
}

function chartPatternPage(group: 'Bullish' | 'Bearish', pageNumber: number): string {
  const docs = CHART_PATTERNS.filter((item) => item.group === group);
  const word = group === 'Bullish' ? 'upward' : 'downward';
  return page(`<h2>${pageNumber - 2}. ${group} chart patterns</h2>
    <p class="intro">${group} patterns hint at a possible ${word} move. Rules come from ${link('/learn', 'Learn Charts')}; they are not signals.</p>
    <div class="grid">${docs.map(chartCard).join('')}</div>`, pageNumber);
}

function comparisonPage(): string {
  return page(`<h2>6. Reversal, continuation and breakout patterns</h2>
    <table class="table">
      <thead><tr><th>Type</th><th>What it suggests</th><th>Examples on this sheet</th></tr></thead>
      <tbody>
        <tr><td><b>Reversal</b></td><td>A prior trend may be running out of momentum and could change direction.</td><td>Double Top/Bottom, Head and Shoulders (and inverse), Rising/Falling Wedge, Hammer, Engulfing, Morning/Evening Star</td></tr>
        <tr><td><b>Continuation</b></td><td>A pause inside a trend, after which the trend may resume.</td><td>Rectangles, Pennants, Three White Soldiers, Three Black Crows</td></tr>
        <tr><td><b>Breakout (bilateral)</b></td><td>Price is compressing; the direction of the break decides the bias.</td><td>Ascending, Descending and Symmetrical Triangles</td></tr>
      </tbody>
    </table>
    <div class="split">
      <div class="figure wide">${patternSvg(SYMMETRICAL_TRIANGLE)}</div>
      <div><h3 class="section">Symmetrical Triangle</h3><p>Lower highs and higher lows squeeze price into a narrowing range. It has no built-in direction: wait for a close outside either trendline. In Tradedia Learn Charts, Symmetrical Triangle is classified as a bilateral breakout pattern.</p></div>
    </div>
    <h2>How to identify a pattern</h2>
    <ol class="steps">
      <li><b>Zoom out first.</b> Identify the prior trend on the daily chart before labelling a pattern.</li>
      <li><b>Mark swing highs and lows.</b> Patterns are made of swings; marking them removes noise.</li>
      <li><b>Draw the boundaries.</b> Horizontal levels, necklines and trendlines should touch several swings.</li>
      <li><b>Check proportion and time.</b> Very small or very rushed formations are less reliable than well-formed ones.</li>
      <li><b>Look at volume.</b> Contracting volume inside the pattern and expanding volume on the break is the textbook sign.</li>
      <li><b>Note what would invalidate it.</b> Decide the failure level before the trade, not after.</li>
    </ol>`, 8);
}

function limitationsPage(): string {
  const reference = [
    ...CHART_PATTERNS.map((p) => [p.name, p.group, p.role, p.group === 'Bullish' ? 'Close above the neckline, resistance or upper trendline' : 'Close below the neckline, support or lower trendline']),
    ['Engulfing / Star patterns', 'Bullish or Bearish', 'Reversal', 'Next candle(s) close beyond the pattern high or low'],
  ]
    .map(([name, bias, type, confirm]) => `<tr><td>${name}</td><td>${bias}</td><td>${type}</td><td>${confirm}</td></tr>`)
    .join('');
  return page(`<h2>7. Confirmation and limitations</h2>
    <div class="split two">
      <div><h3 class="section">What counts as confirmation</h3>
        <ul class="bullets">
          <li>A <b>candle close</b> beyond the neckline, trendline or pattern extreme</li>
          <li><b>Volume expansion</b> on the breakout candle</li>
          <li>A <b>successful retest</b> of the broken level</li>
          <li><b>Alignment</b> with the higher-timeframe trend</li>
        </ul></div>
      <div><h3 class="section">Limitations to respect</h3>
        <ul class="bullets">
          <li>Patterns are <b>subjective</b>; two people can label the same chart differently.</li>
          <li><b>False breakouts</b> are common, especially on low volume and near news events.</li>
          <li>Measured targets are <b>reference ideas</b>, not predictions.</li>
          <li>Past pattern behaviour <b>does not guarantee</b> future results.</li>
          <li>Gaps, circuit limits and slippage can make real fills differ from the chart.</li>
        </ul></div>
    </div>
    <h3 class="section">Quick reference</h3>
    <table class="table small"><thead><tr><th>Pattern</th><th>Bias</th><th>Type</th><th>Typical confirmation</th></tr></thead><tbody>${reference}</tbody></table>
    <p class="note">Combine pattern reading with position sizing and a written risk limit. If you are new, rehearse with virtual money in ${link('/paper-trading-india', 'Tradedia Paper Trading')} before risking real capital.</p>`, 9);
}

function closingPage(): string {
  const items: Array<[string, string, string]> = [
    ['/paper-trading-india', 'Paper Trading', 'Practise buying and selling Indian stocks with virtual money in your browser.'],
    ['/ai-stock-screener', 'AI Stock Screener', 'Study rule-based swing and intraday setups across NIFTY 500 stocks using technical indicators and chart patterns.'],
    ['/learn', 'Learn Charts', 'Interactive chart pattern library with entry, stop-loss and target rules for each setup.'],
    ['/guess-the-chart', 'Guess the Chart', 'Test pattern recognition with chart quizzes and instant explanations.'],
    ['/blog/how-to-read-candlestick-charts', 'Candlestick charts guide', 'A beginner article covering OHLC anatomy and core candlestick patterns.'],
  ];
  const cards = items.map(([route, name, text]) => `<li><a href="${SITE}${route}${UTM}">${name}</a><span>${text}</span></li>`).join('');
  return page(`<h2>Practise what you learned</h2>
    <p class="intro">Tradedia is a web application you can use in desktop and mobile browsers. Some learning content is open without an account, other tools need a free account, and some features have plan-based limits.</p>
    <ul class="links">${cards}</ul>
    <div class="disclaimer"><h3>Financial education disclaimer</h3>
      <p>This cheat sheet is provided for general educational purposes only. It does not constitute investment advice, a research report, a recommendation or an offer to buy or sell any security. Tradedia is an educational paper trading, simulation and stock screening platform and is not registered with SEBI as a broker, investment adviser or research analyst. Chart patterns are subjective and can fail. Past patterns, simulated results and historical examples do not guarantee future outcomes. Trading in securities involves risk of loss; consult a SEBI-registered professional before making financial decisions. Illustrations are simplified, original drawings and do not depict real securities.</p>
      <p>Read the full ${link('/disclaimer', 'Tradedia disclaimer')}. © Tradedia. Share this PDF freely in unmodified form.</p></div>`, 10, 'closing');
}

export function buildDocumentHtml(): string {
  const pages = [
    cover(),
    contents(),
    candlesPageOne(),
    candlesPageTwo(),
    supportResistancePage(),
    chartPatternPage('Bullish', 6),
    chartPatternPage('Bearish', 7),
    comparisonPage(),
    limitationsPage(),
    closingPage(),
  ];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><title>${PDF_TITLE}</title>
<meta name="author" content="Tradedia"/><meta name="description" content="Free Tradedia chart patterns cheat sheet covering candlestick, bullish, bearish, reversal and continuation patterns."/>
<style>${PDF_CSS}</style></head><body>${pages.join('')}</body></html>`;
}
