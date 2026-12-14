export const CHART_PATTERNS_PDF_ROUTE = '/chart-patterns-pdf';
export const CHART_PATTERNS_PDF_FILE = '/downloads/tradedia-chart-patterns-cheat-sheet.pdf';
export const CHART_PATTERNS_PDF_ID = 'chart_patterns_cheat_sheet';
export const CHART_PATTERNS_PDF_OG_IMAGE = '/images/resources/chart-patterns-pdf-og.jpg';

export interface ResourceCardItem {
  title: string;
  description: string;
  badge?: string;
}

export interface ResourceFaqItem {
  q: string;
  a: string;
}

export interface ResourceLinkItem {
  href: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface PdfPreviewImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const CHART_PATTERNS_PDF_CONTENT = {
  eyebrow: 'Free Educational Resource',
  h1: 'Free Trading Chart Patterns PDF',
  heroDescription:
    'Download the Tradedia Chart Patterns Cheat Sheet: a free, printable PDF with candlestick patterns, bullish and bearish chart patterns, reversal and continuation setups, support and resistance basics, and original visual examples. No registration is required.',
  heroBullets: [
    '10 pages, about 0.5 MB, readable on desktop, mobile and in print',
    '16 candlestick patterns and 13 chart patterns with original illustrations',
    'Identification tips, confirmation checklist and honest limitations',
  ],
  downloadLabel: 'Download Free PDF',
  introTitle: 'What Is a Chart Patterns Cheat Sheet?',
  introParagraphs: [
    'Chart patterns are recurring shapes that price makes on a chart, from single candlesticks such as the Hammer and Doji to multi-week formations such as the Double Bottom or Head and Shoulders. Learners use them to describe what buyers and sellers have been doing and to plan where an idea would be proven wrong.',
    'This cheat sheet condenses those shapes into a visual reference you can keep beside your charts. It groups patterns by bias (bullish or bearish) and by role (reversal, continuation or breakout), and it pairs every pattern with how to identify it and what usually counts as confirmation. Entry, invalidation and measured-target notes for the chart patterns come from the Tradedia Learn Charts library.',
    'Patterns are subjective and can fail, so the PDF also explains confirmation and limitations. It is educational material, not a trading signal or investment advice.',
  ],
  previewTitle: 'Preview the Cheat Sheet',
  previewSubtitle: 'Three of the ten pages. Every illustration is an original Tradedia drawing, not a copy of a third-party chart.',
  previews: [
    {
      src: '/images/resources/chart-patterns-pdf-cover.webp',
      alt: 'Cover page of the Tradedia Chart Patterns Cheat Sheet PDF with rising green and red bars on a dark background',
      caption: 'Cover page',
      width: 560,
      height: 792,
    },
    {
      src: '/images/resources/chart-patterns-pdf-candlesticks.webp',
      alt: 'Cheat sheet page showing candlestick anatomy and Doji, Hammer, Hanging Man, Shooting Star, Inverted Hammer and Marubozu candlestick patterns',
      caption: 'Candlestick anatomy and single-candle patterns',
      width: 560,
      height: 792,
    },
    {
      src: '/images/resources/chart-patterns-pdf-bullish.webp',
      alt: 'Cheat sheet page showing bullish chart patterns such as Double Bottom, Inverse Head and Shoulders, Falling Wedge, Ascending Triangle, Rectangle and Pennant',
      caption: 'Bullish chart patterns',
      width: 560,
      height: 792,
    },
  ] as readonly PdfPreviewImage[],
  includedTitle: 'Patterns and Topics Included',
  includedSubtitle: 'Reference material for candlestick, bullish, bearish, reversal and continuation patterns.',
  included: [
    {
      title: 'Candlestick Patterns',
      badge: '16 patterns',
      description:
        'Doji, Hammer, Hanging Man, Shooting Star, Inverted Hammer, Marubozu, Bullish and Bearish Engulfing, Bullish and Bearish Harami, Piercing Line, Dark Cloud Cover, Morning Star, Evening Star, Three White Soldiers and Three Black Crows.',
    },
    {
      title: 'Bullish Chart Patterns',
      badge: '6 patterns',
      description:
        'Double Bottom, Inverse Head and Shoulders, Falling Wedge, Ascending Triangle, Bullish Rectangle and Bullish Pennant, each with an illustration and entry, invalidation and target notes.',
    },
    {
      title: 'Bearish Chart Patterns',
      badge: '6 patterns',
      description:
        'Double Top, Head and Shoulders, Rising Wedge, Descending Triangle, Bearish Rectangle and Bearish Pennant, each with an illustration and entry, invalidation and target notes.',
    },
    {
      title: 'Reversal, Continuation and Breakout Patterns',
      badge: 'Pattern types',
      description:
        'A comparison of reversal, continuation and bilateral breakout patterns, including the Symmetrical Triangle, so you know what each shape is trying to tell you.',
    },
    {
      title: 'Support and Resistance',
      badge: 'Core concept',
      description:
        'How support and resistance zones form, why broken levels can flip roles, how trendlines and volume fit in, and a four-point breakout checklist.',
    },
    {
      title: 'Confirmation and Limitations',
      badge: 'Risk aware',
      description:
        'A pattern identification routine, what counts as confirmation, why false breakouts happen, and a one-page quick reference table.',
    },
  ] as readonly ResourceCardItem[],
  howToTitle: 'How to Use the Cheat Sheet',
  howToSubtitle: 'Turn the PDF into a repeatable chart-reading routine.',
  howTo: [
    {
      step: '01',
      title: 'Download and Keep It Handy',
      description: 'Save the PDF on your phone or laptop, or print it on A4 paper. The pages work in light print as well as on screen.',
    },
    {
      step: '02',
      title: 'Practise on Real Charts',
      description: 'Open the Tradedia Learn Charts library to see each pattern drawn on interactive example charts with plain-English rules.',
    },
    {
      step: '03',
      title: 'Test Your Recognition',
      description: 'Use Guess the Chart to check whether you can read a developing setup, then rehearse trade management with virtual money.',
    },
  ] as ReadonlyArray<{ step: string; title: string; description: string }>,
  faqsTitle: 'Chart Patterns PDF — Frequently Asked Questions',
  faqs: [
    {
      q: 'Is the Tradedia chart patterns PDF really free?',
      a: 'Yes. The cheat sheet is free to download and you do not need to create an account or enter an email address. Use the Download Free PDF button on this page.',
    },
    {
      q: 'Which chart patterns are in the PDF?',
      a: 'It covers 16 candlestick patterns, 12 bullish and bearish chart patterns (Double Bottom and Top, Head and Shoulders and its inverse, wedges, triangles, rectangles and pennants), the Symmetrical Triangle, and a section on support and resistance.',
    },
    {
      q: 'Can I read the PDF on my phone or print it?',
      a: 'Yes. It is a standard A4 PDF with selectable text and vector illustrations, so you can zoom in on a phone or tablet and it prints cleanly on a normal printer. The dark cover page is the only dark page; interior pages use a white background.',
    },
    {
      q: 'Are the illustrations copied from other cheat sheets or books?',
      a: 'No. Every illustration was drawn by Tradedia for this sheet and shows simplified, idealised shapes. Real charts are noisier than any diagram.',
    },
    {
      q: 'Do chart patterns predict where a stock price will go?',
      a: 'No. Chart patterns describe what price has done and can help you plan risk, but they can fail and are interpreted differently by different people. The PDF explains confirmation and limitations, and nothing in it is investment advice or a recommendation to buy or sell.',
    },
    {
      q: 'What should I do after downloading the PDF?',
      a: 'Study the patterns on interactive charts in Learn Charts, test your recognition in Guess the Chart, and, if you want to rehearse decisions with virtual money, try Tradedia Paper Trading. Tradedia is a web application that works in desktop and mobile browsers.',
    },
  ] as readonly ResourceFaqItem[],
  relatedTitle: 'Keep Learning with Tradedia',
  relatedLinks: [
    {
      href: '/learn',
      title: 'Learn Charts',
      description: 'Interactive chart pattern library with entry, stop-loss and target rules for each setup.',
      ctaLabel: 'Open Learn Charts',
    },
    {
      href: '/guess-the-chart',
      title: 'Guess the Chart',
      description: 'A chart pattern quiz that tests whether you can recognise a setup before the move plays out.',
      ctaLabel: 'Explore Guess the Chart',
    },
    {
      href: '/blog/chart-patterns-cheat-sheet-guide',
      title: 'Chart Patterns Cheat Sheet Guide',
      description: 'Read our complete Dec 2026 web cheat sheet covering reversal, continuation, and breakout confirmation rules.',
      ctaLabel: 'Read the cheat sheet guide',
    },
    {
      href: '/blog/how-to-read-candlestick-charts',
      title: 'How to Read Candlestick Charts',
      description: 'A beginner article covering OHLC anatomy, Doji, Hammer, Engulfing and Star patterns.',
      ctaLabel: 'Read the beginner guide',
    },
  ] as readonly ResourceLinkItem[],
  finalCta: {
    title: 'Ready to Practise What You Learned?',
    description:
      'Rehearse chart-based decisions with virtual money. Tradedia Paper Trading runs in your browser and starts with a free account.',
    primary: { label: 'Start Paper Trading', href: '/trade', ctaId: 'chart_pdf_start_paper_trading' },
    disclaimer:
      'Educational Disclaimer: The Chart Patterns Cheat Sheet is general educational material and not investment advice. Tradedia is an educational paper trading and stock screening platform and is not registered with SEBI as a broker, investment adviser or research analyst. Chart patterns can fail and past behaviour does not guarantee future results.',
  },
} as const;
