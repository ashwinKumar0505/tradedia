import type { Candle, CandleSpec, PatternSpec, Point } from './illustrations';

/** Builds a short run of trend-context candles (they are not part of the pattern itself). */
function trend(direction: 'down' | 'up', count: number, from: number): Candle[] {
  const result: Candle[] = [];
  let level = from;
  for (let i = 0; i < count; i += 1) {
    if (direction === 'down') {
      result.push([level, level + 2, level - 9, level - 7]);
      level -= 8;
    } else {
      result.push([level, level + 9, level - 2, level + 7]);
      level += 8;
    }
  }
  return result;
}

export interface CandlePatternDoc {
  name: string;
  bias: 'Bullish' | 'Bearish' | 'Neutral';
  kind: 'Single candle' | 'Two candles' | 'Three candles';
  spec: CandleSpec;
  identify: string;
  confirm: string;
}

function candleDoc(
  id: string,
  name: string,
  bias: CandlePatternDoc['bias'],
  kind: CandlePatternDoc['kind'],
  context: readonly Candle[],
  pattern: readonly Candle[],
  alt: string,
  identify: string,
  confirm: string
): CandlePatternDoc {
  return {
    name,
    bias,
    kind,
    identify,
    confirm,
    spec: { id, candles: [...context, ...pattern], highlightFrom: context.length, alt },
  };
}

export const SINGLE_CANDLE_PATTERNS: readonly CandlePatternDoc[] = [
  candleDoc('doji', 'Doji', 'Neutral', 'Single candle', [...trend('up', 2, 40)], [[58, 72, 44, 58.5]],
    'Doji candle with open and close almost equal and wicks on both sides',
    'Open and close are almost equal, leaving a very small body with wicks on both sides.',
    'Signals indecision only. Wait for the next candle to close away from the Doji range.'),
  candleDoc('hammer', 'Hammer', 'Bullish', 'Single candle', [...trend('down', 3, 78)], [[36, 41, 14, 40]],
    'Hammer candle with a small body near the top and a long lower wick after a decline',
    'After a decline: small body near the top and a lower wick at least twice the body, with little or no upper wick.',
    'Treat as a possible reversal only if the next candle closes above the Hammer high.'),
  candleDoc('hanging-man', 'Hanging Man', 'Bearish', 'Single candle', [...trend('up', 3, 30)], [[60, 64, 36, 63]],
    'Hanging Man candle with a small body near the top and a long lower wick after a rally',
    'Same shape as a Hammer, but it appears after an advance, near a resistance area.',
    'Needs a bearish follow-through candle closing below its body before it carries weight.'),
  candleDoc('shooting-star', 'Shooting Star', 'Bearish', 'Single candle', [...trend('up', 3, 30)], [[58, 82, 54, 55]],
    'Shooting Star candle with a small body near the bottom and a long upper wick after a rally',
    'After a rally: small body near the low and an upper wick at least twice the body, with little or no lower wick.',
    'Look for a close below the Shooting Star low on the next candle, ideally near resistance.'),
  candleDoc('inverted-hammer', 'Inverted Hammer', 'Bullish', 'Single candle', [...trend('down', 3, 78)], [[28, 56, 27, 32]],
    'Inverted Hammer candle with a small body near the bottom and a long upper wick after a decline',
    'Same shape as a Shooting Star, but it appears after a decline near a support area.',
    'Requires a bullish candle closing above its high on the next session.'),
  candleDoc('marubozu', 'Marubozu', 'Bullish', 'Single candle', [...trend('down', 2, 62)], [[30, 31, 29.5, 70]],
    'Bullish Marubozu candle with a long green body and almost no wicks',
    'A long real body with little or no wicks. A green Marubozu shows buyers in control from open to close; a red one shows sellers in control.',
    'Strong candles can still be exhausted moves; check volume and nearby resistance or support.'),
];

export const MULTI_CANDLE_PATTERNS: readonly CandlePatternDoc[] = [
  candleDoc('bullish-engulfing', 'Bullish Engulfing', 'Bullish', 'Two candles', [...trend('down', 2, 78)], [[58, 60, 46, 48], [44, 66, 43, 64]],
    'Bullish Engulfing: a green candle whose body fully covers the previous red body after a decline',
    'After a decline, a green real body completely covers the previous red real body.',
    'Stronger near support and with higher volume. Confirm with a close above the pattern high.'),
  candleDoc('bearish-engulfing', 'Bearish Engulfing', 'Bearish', 'Two candles', [...trend('up', 2, 34)], [[44, 58, 43, 56], [60, 62, 38, 40]],
    'Bearish Engulfing: a red candle whose body fully covers the previous green body after a rally',
    'After a rally, a red real body completely covers the previous green real body.',
    'Stronger near resistance. Confirm with a close below the pattern low.'),
  candleDoc('bullish-harami', 'Bullish Harami', 'Bullish', 'Two candles', [...trend('down', 1, 80)], [[70, 72, 40, 42], [50, 56, 48, 54]],
    'Bullish Harami: a small green candle contained inside the body of a large red candle',
    'A large red candle is followed by a small candle whose body stays inside the first body.',
    'Shows slowing selling pressure only. Wait for a close above the first candle high.'),
  candleDoc('bearish-harami', 'Bearish Harami', 'Bearish', 'Two candles', [...trend('up', 1, 20)], [[40, 72, 38, 70], [60, 64, 56, 58]],
    'Bearish Harami: a small red candle contained inside the body of a large green candle',
    'A large green candle is followed by a small candle whose body stays inside the first body.',
    'Shows slowing buying pressure only. Wait for a close below the first candle low.'),
  candleDoc('piercing-line', 'Piercing Line', 'Bullish', 'Two candles', [...trend('down', 2, 80)], [[70, 71, 48, 50], [44, 66, 42, 62]],
    'Piercing Line: a green candle opening lower and closing above the midpoint of the previous red candle',
    'A green candle opens below the prior low and closes above the midpoint of the prior red body.',
    'Closing above the prior red open is a stronger sign; confirm on the next candle.'),
  candleDoc('dark-cloud-cover', 'Dark Cloud Cover', 'Bearish', 'Two candles', [...trend('up', 2, 30)], [[48, 70, 47, 68], [74, 75, 50, 54]],
    'Dark Cloud Cover: a red candle opening higher and closing below the midpoint of the previous green candle',
    'A red candle opens above the prior high and closes below the midpoint of the prior green body.',
    'Confirm with a close below the red candle low, ideally near resistance.'),
  candleDoc('morning-star', 'Morning Star', 'Bullish', 'Three candles', [...trend('down', 1, 84)], [[72, 73, 48, 50], [44, 46, 38, 42], [46, 70, 45, 68]],
    'Morning Star: a long red candle, a small star candle and a long green candle closing into the first body',
    'Long red candle, then a small-bodied star candle, then a long green candle closing well into the first body.',
    'The third candle is the confirmation. Volume expansion on it adds weight.'),
  candleDoc('evening-star', 'Evening Star', 'Bearish', 'Three candles', [...trend('up', 1, 14)], [[40, 66, 39, 64], [68, 74, 66, 70], [66, 67, 42, 44]],
    'Evening Star: a long green candle, a small star candle and a long red candle closing into the first body',
    'Long green candle, then a small-bodied star candle, then a long red candle closing well into the first body.',
    'The third candle is the confirmation. Check that it happens near resistance.'),
  candleDoc('three-white-soldiers', 'Three White Soldiers', 'Bullish', 'Three candles', [...trend('down', 1, 40)], [[30, 45, 29, 43], [38, 58, 37, 56], [50, 70, 49, 68]],
    'Three White Soldiers: three consecutive long green candles each closing higher than the last',
    'Three long green candles in a row, each opening inside the previous body and closing higher.',
    'Can already be an extended move; look for a pullback that holds above the first candle.'),
  candleDoc('three-black-crows', 'Three Black Crows', 'Bearish', 'Three candles', [...trend('up', 1, 62)], [[70, 71, 55, 57], [62, 63, 42, 44], [50, 51, 30, 32]],
    'Three Black Crows: three consecutive long red candles each closing lower than the last',
    'Three long red candles in a row, each opening inside the previous body and closing lower.',
    'Can already be an extended move; look for a bounce that fails below the first candle.'),
];

export type ChartGroup = 'Bullish' | 'Bearish';

export interface ChartPatternDoc {
  /** Matches a Learn Charts catalogue slug so rules can be reused verbatim. */
  slug: string;
  name: string;
  group: ChartGroup;
  role: 'Reversal' | 'Continuation' | 'Breakout (bilateral)';
  spec: PatternSpec;
  identify: string;
}

const RISING_WEDGE_PATH: Point[] = [[8, 112], [30, 70], [55, 95], [90, 53], [115, 72], [150, 36], [165, 52], [185, 80], [215, 105]];
const ASCENDING_TRIANGLE_PATH: Point[] = [[10, 105], [42, 36], [68, 80], [98, 36], [122, 62], [150, 36], [168, 48], [190, 22], [225, 8]];
const RECTANGLE_PATH: Point[] = [[8, 118], [45, 50], [65, 75], [90, 50], [115, 75], [140, 50], [160, 72], [185, 35], [225, 15]];
const PENNANT_PATH: Point[] = [[8, 118], [60, 30], [80, 62], [100, 38], [118, 58], [132, 44], [145, 54], [170, 26], [215, 10]];
const DOUBLE_BOTTOM_PATH: Point[] = [[8, 25], [35, 60], [60, 100], [85, 60], [110, 98], [135, 58], [165, 32], [200, 15]];
const INVERSE_HS_PATH: Point[] = [[8, 30], [30, 65], [45, 82], [70, 55], [100, 108], [130, 55], [160, 82], [190, 35], [225, 18]];

export const CHART_PATTERNS: readonly ChartPatternDoc[] = [
  {
    slug: 'double-bottom', name: 'Double Bottom', group: 'Bullish', role: 'Reversal',
    identify: 'Two lows at almost the same price after a decline, separated by a rally to a neckline.',
    spec: { id: 'double-bottom', title: 'Double Bottom', path: DOUBLE_BOTTOM_PATH, direction: 'up',
      lines: [{ from: [55, 58], to: [215, 58], label: 'Neckline', labelAt: [135, 52], tone: 'bull' }, { from: [50, 100], to: [125, 100], label: 'Support', labelAt: [60, 114], tone: 'level' }],
      alt: 'Double Bottom: price makes two similar lows then breaks above the neckline' },
  },
  {
    slug: 'inverse-head-and-shoulders', name: 'Inverse Head and Shoulders', group: 'Bullish', role: 'Reversal',
    identify: 'Three lows where the middle low (head) is the deepest and the two outer lows (shoulders) are higher.',
    spec: { id: 'inverse-hs', title: 'Inverse Head and Shoulders', path: INVERSE_HS_PATH, direction: 'up',
      lines: [{ from: [30, 56], to: [215, 56], label: 'Neckline', labelAt: [128, 50], tone: 'bull' }],
      alt: 'Inverse Head and Shoulders: three lows with a deeper middle low and a breakout above the neckline' },
  },
  {
    slug: 'falling-wedge-reversal', name: 'Falling Wedge', group: 'Bullish', role: 'Reversal',
    identify: 'Price falls inside two converging, downward-sloping trendlines as each leg loses momentum.',
    spec: { id: 'falling-wedge', title: 'Falling Wedge', path: RISING_WEDGE_PATH, mirror: true, direction: 'up',
      lines: [{ from: [30, 70], to: [170, 30], tone: 'bull' }, { from: [30, 105], to: [170, 50], tone: 'bull' }],
      alt: 'Falling Wedge: converging downward trendlines followed by an upward breakout' },
  },
  {
    slug: 'ascending-triangle', name: 'Ascending Triangle', group: 'Bullish', role: 'Breakout (bilateral)',
    identify: 'A flat resistance line with a rising support line, so lows climb while highs stall at one level.',
    spec: { id: 'ascending-triangle', title: 'Ascending Triangle', path: ASCENDING_TRIANGLE_PATH, direction: 'up',
      lines: [{ from: [42, 36], to: [200, 36], label: 'Flat resistance', labelAt: [120, 30], tone: 'level' }, { from: [68, 80], to: [180, 44], tone: 'bull' }],
      alt: 'Ascending Triangle: flat resistance, rising support and an upward breakout' },
  },
  {
    slug: 'bullish-rectangle-consolidation', name: 'Bullish Rectangle', group: 'Bullish', role: 'Continuation',
    identify: 'A sideways range between horizontal support and resistance that forms after an advance.',
    spec: { id: 'bullish-rectangle', title: 'Bullish Rectangle', path: RECTANGLE_PATH, direction: 'up',
      lines: [{ from: [45, 50], to: [175, 50], label: 'Resistance', labelAt: [130, 44], tone: 'level' }, { from: [45, 75], to: [175, 75], label: 'Support', labelAt: [130, 89], tone: 'level' }],
      alt: 'Bullish Rectangle: a sideways range after an advance followed by an upward breakout' },
  },
  {
    slug: 'bullish-pennant', name: 'Bullish Pennant', group: 'Bullish', role: 'Continuation',
    identify: 'A sharp rally (the pole) followed by a small, tight triangle that drifts sideways.',
    spec: { id: 'bullish-pennant', title: 'Bullish Pennant', path: PENNANT_PATH, direction: 'up',
      lines: [{ from: [60, 30], to: [150, 48], tone: 'level' }, { from: [60, 66], to: [150, 52], tone: 'level' }],
      alt: 'Bullish Pennant: a sharp rally followed by a small triangle and an upward breakout' },
  },
  {
    slug: 'double-top', name: 'Double Top', group: 'Bearish', role: 'Reversal',
    identify: 'Two highs at almost the same price after an advance, separated by a dip to a neckline.',
    spec: { id: 'double-top', title: 'Double Top', path: DOUBLE_BOTTOM_PATH, mirror: true, direction: 'down',
      lines: [{ from: [55, 58], to: [215, 58], label: 'Neckline', labelAt: [215, 64], tone: 'bear' }, { from: [50, 100], to: [125, 100], label: 'Resistance', labelAt: [60, 114], tone: 'level' }],
      alt: 'Double Top: price makes two similar highs then breaks below the neckline' },
  },
  {
    slug: 'head-and-shoulders', name: 'Head and Shoulders', group: 'Bearish', role: 'Reversal',
    identify: 'Three highs where the middle high (head) is the tallest and the two outer highs (shoulders) are lower.',
    spec: { id: 'head-and-shoulders', title: 'Head and Shoulders', path: INVERSE_HS_PATH, mirror: true, direction: 'down',
      lines: [{ from: [30, 56], to: [215, 56], label: 'Neckline', labelAt: [236, 62], tone: 'bear' }],
      alt: 'Head and Shoulders: three highs with a taller middle high and a breakdown below the neckline' },
  },
  {
    slug: 'rising-wedge-reversal', name: 'Rising Wedge', group: 'Bearish', role: 'Reversal',
    identify: 'Price climbs inside two converging, upward-sloping trendlines as each push loses momentum.',
    spec: { id: 'rising-wedge', title: 'Rising Wedge', path: RISING_WEDGE_PATH, direction: 'down',
      lines: [{ from: [30, 70], to: [170, 30], tone: 'bear' }, { from: [30, 105], to: [170, 50], tone: 'bear' }],
      alt: 'Rising Wedge: converging upward trendlines followed by a downward breakdown' },
  },
  {
    slug: 'descending-triangle', name: 'Descending Triangle', group: 'Bearish', role: 'Breakout (bilateral)',
    identify: 'A flat support line with a falling resistance line, so highs drop while lows stall at one level.',
    spec: { id: 'descending-triangle', title: 'Descending Triangle', path: ASCENDING_TRIANGLE_PATH, mirror: true, direction: 'down',
      lines: [{ from: [42, 36], to: [200, 36], label: 'Flat support', labelAt: [130, 25], tone: 'level' }, { from: [68, 80], to: [180, 44], tone: 'bear' }],
      alt: 'Descending Triangle: flat support, falling resistance and a downward breakdown' },
  },
  {
    slug: 'bearish-rectangle-consolidation', name: 'Bearish Rectangle', group: 'Bearish', role: 'Continuation',
    identify: 'A sideways range between horizontal support and resistance that forms after a decline.',
    spec: { id: 'bearish-rectangle', title: 'Bearish Rectangle', path: RECTANGLE_PATH, mirror: true, direction: 'down',
      lines: [{ from: [45, 50], to: [175, 50], label: 'Support', labelAt: [130, 38], tone: 'level' }, { from: [45, 75], to: [175, 75], label: 'Resistance', labelAt: [130, 79], tone: 'level' }],
      alt: 'Bearish Rectangle: a sideways range after a decline followed by a downward breakdown' },
  },
  {
    slug: 'bearish-pennant', name: 'Bearish Pennant', group: 'Bearish', role: 'Continuation',
    identify: 'A sharp fall (the pole) followed by a small, tight triangle that drifts sideways.',
    spec: { id: 'bearish-pennant', title: 'Bearish Pennant', path: PENNANT_PATH, mirror: true, direction: 'down',
      lines: [{ from: [60, 30], to: [150, 48], tone: 'level' }, { from: [60, 66], to: [150, 52], tone: 'level' }],
      alt: 'Bearish Pennant: a sharp fall followed by a small triangle and a downward breakdown' },
  },
];

/** Symmetrical triangle can break either way, so it is shown once in the bilateral section. */
export const SYMMETRICAL_TRIANGLE: PatternSpec = {
  id: 'symmetrical-triangle', title: 'Symmetrical Triangle', direction: 'up',
  path: [[10, 30], [35, 95], [70, 47], [95, 84], [120, 61], [135, 76], [150, 68], [180, 40], [220, 22]],
  lines: [{ from: [10, 30], to: [150, 70], tone: 'level' }, { from: [10, 100], to: [150, 72], tone: 'level' }],
  alt: 'Symmetrical Triangle: converging trendlines; the breakout can be upward or downward',
};
