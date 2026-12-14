/**
 * Static educational dataset for Series I: Stock Market Fundamentals (28 textbook pages).
 * Retained as a cohesive per-book dataset and dynamically imported on demand.
 */
import type { StudyBookDocument } from '../../types';
import { buildBackMatterPages, buildChapterPages, buildFrontMatterPages } from './bookBuilder';

export const STOCK_MARKET_FUNDAMENTALS_BOOK: StudyBookDocument = {
  slug: 'stock-market-fundamentals',
  pages: [
    ...buildFrontMatterPages({
      seriesCode: 'Series I',
      bookTitle: 'Stock Market Fundamentals',
      subtitle: 'Complete Beginner’s Workbook for Indian Equities (NSE & BSE)',
      whoIsItFor:
        'Written for first-time Indian learners who want a clear, structured foundation in equity markets, SEBI regulations, order execution, indices, and real trading costs.',
      studyTips: [
        'Read one chapter per sitting (15–18 minutes) and answer the self-check at the end.',
        'Use the interactive links at the end of each chapter to observe concepts in Tradedia’s virtual NSE desk.',
        'Switch between 2-page Book View and continuous Scroll View anytime from the top toolbar.',
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 1,
      chapterSlug: 'introduction-to-equity-and-markets',
      chapterTitle: 'Introduction to Equity, Debt & Capital Markets',
      startPage: 3,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish between equity capital and debt capital',
              'Understand shareholder ownership rights and limited liability',
              'Recognize how capital markets enable price discovery and liquidity',
              'Compare risk and return characteristics across major asset classes',
            ],
          },
          {
            kind: 'section',
            number: '1.1',
            heading: 'Introduction to Equity and Debt',
            paragraphs: [
              'Every growing business needs capital to build factories, hire talent, launch products, or expand across cities. A firm can fund its operations through two primary sources: contribution by owners (Equity Capital) or borrowing from lenders (Debt Capital).',
              'Founders—known in India as promoters—bring in the initial equity capital. When the company scales further, it may invite public investors to become part-owners by issuing equity shares, or raise loans by issuing bonds and debentures.',
            ],
            bullets: [
              'Equity holders are owners who share in business profits and long-term appreciation.',
              'Debt holders are lenders entitled to scheduled interest and principal repayment.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.2',
            heading: 'Rights, Time Horizon & Cost of Capital',
            paragraphs: [
              'Equity capital is perpetual—you cannot ask the company to refund your share capital unless the business liquidates or announces a buyback. Instead, you exit by selling your shares to another investor on a stock exchange.',
              'Debt carries a fixed maturity (short-term under 1 year, or long-term spanning 3 to 20+ years) and obligates the company to pay interest regardless of business conditions. Because equity investors absorb business risk first, they demand a higher long-term expected return.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 1.1 — Core Comparison: Equity vs Debt Capital',
            headers: ['Parameter', 'Equity Shares', 'Debt / Bonds'],
            rows: [
              ['Investor Role', 'Part-owner (Shareholder)', 'Lender (Creditor)'],
              ['Return Type', 'Price growth + Dividends (variable)', 'Fixed or floating interest (coupon)'],
              ['Maturity', 'Perpetual (traded on exchange)', 'Defined maturity date'],
              ['Claim Priority', 'Residual claim after all debts', 'Paid before equity holders'],
              ['Voting Rights', 'Yes, on key corporate resolutions', 'No voting rights in routine affairs'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.3',
            heading: 'Limited Liability & Why Stock Markets Exist',
            paragraphs: [
              'Equity shares carry limited liability: if a company goes bankrupt and cannot repay its creditors, shareholders can lose at most the amount they invested in the shares—their personal assets remain protected.',
              'Without a stock market, owning a small slice of a company would be illiquid. Stock exchanges solve two critical problems simultaneously: continuous price discovery (what the market believes a business is worth today) and instant liquidity.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Ownership & Compounding in ₹',
            body: [
              'Suppose Bharat Precision Ltd. has 1,00,00,000 (1 crore) equity shares trading at ₹250 each. Its Market Capitalization is ₹250 crore.',
              'If you buy 100 shares for ₹25,000, you own 0.001% of the business. If earnings grow steadily over 5 years and the market re-rates the share to ₹450 while paying ₹20 total dividend per share, your stake is worth ₹45,000 plus ₹2,000 in dividends.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '1.4',
            heading: 'Common Beginner Misconceptions',
            paragraphs: [
              'Many beginners equate a low share price with a "cheap" stock. Share price alone means nothing without knowing the total number of shares and earnings per share. A ₹50 stock can be far more expensive than a ₹2,500 stock.',
              'Similarly, remember that stock prices fluctuate every second due to sentiment, news, and liquidity, even though underlying business fundamentals change over quarters and years.',
            ],
          },
          {
            kind: 'check',
            question: 'If a listed company defaults on its bank loans and liquidates, what is the maximum loss an equity shareholder can face?',
            options: [
              'Unlimited loss, including personal bank savings',
              'Up to 100% of the amount invested in the shares',
              'Zero loss, because SEBI guarantees equity capital',
              '50% of the share purchase price',
            ],
            correctIndex: 1,
            explanation:
              'Equity shares carry limited liability. Your downside is capped at the capital invested in those shares, while creditors are paid ahead of shareholders during liquidation.',
          },
          {
            kind: 'practice',
            title: 'Apply Chapter 1 Without Financial Risk',
            description: 'Explore live NSE stock prices and practice buying virtual equity shares with simulated INR capital.',
            href: '/paper-trading-india',
            ctaLabel: 'Explore Paper Trading',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 2,
      chapterSlug: 'market-participants-and-sebi',
      chapterTitle: 'NSE, BSE, Depositories & Role of SEBI',
      startPage: 7,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Differentiate between Bank, Trading, and Demat accounts',
              'Understand how NSE, BSE, and Clearing Corporations settle trades safely',
              'Explain the electronic custody role of NSDL and CDSL',
              'Recognize how SEBI regulates intermediaries and protects retail investors',
            ],
          },
          {
            kind: 'section',
            number: '2.1',
            heading: 'The Three-Account Architecture in India',
            paragraphs: [
              'To buy or sell listed Indian equities in live markets, every investor relies on three connected accounts working together: a Bank Account (holds your money), a Trading Account (places buy/sell orders with your SEBI-registered stock broker), and a Demat Account (stores your shares electronically).',
              'Even if your stock broker shuts down tomorrow, your fully paid shares remain safely held in your name directly at the central depository (NSDL or CDSL), not on the broker’s balance sheet.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'market-ecosystem',
            caption: 'Figure 2.1 — Flow of Funds, Orders & Electronic Shares in the Indian Market Ecosystem',
          },
          {
            kind: 'section',
            number: '2.2',
            heading: 'Exchanges, Clearing Corporations & Depositories',
            paragraphs: [
              'The National Stock Exchange (NSE) and Bombay Stock Exchange (BSE) provide the regulated electronic trading platforms where buy and sell orders match strictly by price–time priority.',
              'Behind the scenes, Clearing Corporations (such as NCL and ICCL) act as the central counterparty to every trade, eliminating counterparty default risk. Depositories (NSDL and CDSL) maintain the digital ledger of share ownership through Depository Participants (DPs).',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.3',
            heading: 'Role of SEBI (Securities and Exchange Board of India)',
            paragraphs: [
              'Established under the SEBI Act, 1992, SEBI serves three statutory mandates: protecting investor interests, promoting market development, and regulating securities market intermediaries.',
              'SEBI enforces strict rules on margin collection, insider trading prohibition, quarterly financial disclosures, KYC verification, and segregation of client funds so brokers cannot misuse customer deposits.',
            ],
            bullets: [
              'SCORES Portal: Official SEBI grievance redressal mechanism for investor complaints.',
              'Upfront Margin & Peak Margin rules: Prevent systemic over-leveraging by brokers.',
              'Disclosures: Listed firms must report shareholding, board outcomes, and audited results promptly.',
            ],
          },
          {
            kind: 'callout',
            tone: 'tip',
            title: 'Verify Your Intermediary First',
            body: [
              'Before transferring money to any broker, investment adviser, or research analyst in India, always verify their SEBI registration number on sebi.gov.in. Beware of unregistered Telegram/WhatsApp "guaranteed return" tip channels.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '2.4',
            heading: 'Institutional vs Retail Participants',
            paragraphs: [
              'Indian equity volume is driven by four main groups: Domestic Institutional Investors (DIIs such as mutual funds, LIC, and pension funds), Foreign Portfolio Investors (FPIs/FIIs), Proprietary Desks, and Retail Individuals.',
              'Understanding institutional participation matters because large funds accumulate or distribute positions over days and weeks—leaving visible volume footprints on charts.',
            ],
          },
          {
            kind: 'check',
            question: 'Where are your fully paid equity shares actually stored in electronic form after settlement?',
            options: [
              'Inside the stock broker’s private database',
              'Inside your savings bank account',
              'At the central depository (NSDL or CDSL) in your Demat account',
              'On the NSE trading terminal',
            ],
            correctIndex: 2,
            explanation:
              'Your broker acts as a Depository Participant (DP), but legal electronic custody of your shares sits with NSDL or CDSL.',
          },
          {
            kind: 'practice',
            title: 'Understand Indian Market Rules & Paper Trading',
            description: 'Learn how educational paper trading simulators differ from live SEBI-regulated brokerage execution.',
            href: '/help/is-paper-trading-legal-in-india',
            ctaLabel: 'Read Compliance Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 3,
      chapterSlug: 'primary-and-secondary-markets',
      chapterTitle: 'Primary Markets (IPOs) vs Secondary Market Trading',
      startPage: 11,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Distinguish primary market capital raising from secondary market trading',
              'Understand Fresh Issue vs Offer for Sale (OFS) in an Indian IPO',
              'Interpret an exchange order book, bid-ask spread, and liquidity',
              'Recognize how circuit limits protect markets from extreme volatility',
            ],
          },
          {
            kind: 'section',
            number: '3.1',
            heading: 'The Primary Market & Book-Built IPOs',
            paragraphs: [
              'In the primary market, a company sells shares directly to investors for the first time via an Initial Public Offering (IPO). Money raised through a "Fresh Issue" enters the company’s bank account to retire debt or fund expansion.',
              'By contrast, an "Offer for Sale (OFS)" allows existing promoters or early venture investors to sell part of their stake—those proceeds go to the selling shareholders, not the company.',
            ],
            bullets: [
              'DRHP / RHP: Draft and Red Herring Prospectuses detail financials, risks, and use of proceeds.',
              'ASBA (UPI Mandate): Funds stay blocked in your bank account and are debited only if shares are allotted.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.2',
            heading: 'The Secondary Market & Order Book Mechanics',
            paragraphs: [
              'Once shares list on NSE or BSE, all subsequent buying and selling happens in the secondary market between investors. The company receives no new cash when you buy its stock on the exchange.',
              'Every listed stock has a live electronic Order Book displaying the top 5 Bids (highest prices buyers are willing to pay) and top 5 Asks/Offers (lowest prices sellers are willing to accept).',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 3.1 — Sample NSE Market Depth (Top 3 Levels)',
            headers: ['Bid Qty', 'Bid Price (Buyers)', 'Ask Price (Sellers)', 'Ask Qty'],
            rows: [
              ['1,420', '₹1,000.20', '₹1,000.35', '980'],
              ['2,850', '₹1,000.10', '₹1,000.45', '1,640'],
              ['4,100', '₹1,000.00', '₹1,000.55', '3,200'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.3',
            heading: 'Bid-Ask Spread, Slippage & Circuit Filters',
            paragraphs: [
              'The gap between the Best Ask (₹1,000.35) and Best Bid (₹1,000.20) is the Bid-Ask Spread (₹0.15). Highly liquid Nifty 50 stocks typically have razor-thin spreads of 0.01%–0.05%, whereas thinly traded small-caps can have wide spreads exceeding 1%.',
              'To curb panic crashes or speculative spikes, Indian exchanges enforce daily price bands (circuit filters of 2%, 5%, 10%, or 20%) on stocks without derivatives, and dynamic cooling-off bands on F&O stocks.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Hidden Cost of Low Liquidity',
            body: [
              'Suppose a thinly traded small-cap has Best Bid ₹198 and Best Ask ₹202 (a 2% spread). If you place a Market Buy order and immediately place a Market Sell order, you lose ₹4 per share (2%) before brokerage even applies.',
              'Rule of thumb: Always prefer liquid stocks and use Limit orders when spreads widen.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '3.4',
            heading: 'Evaluating IPOs Beyond Listing Hype',
            paragraphs: [
              'Many retail investors apply to IPOs solely by watching grey-market chatter or oversubscription multiples. Smart learners inspect three RHP fundamentals first: revenue & profit consistency over 3 years, whether the issue is mostly Fresh Issue or OFS, and how the IPO P/E multiple compares to listed peers.',
            ],
          },
          {
            kind: 'check',
            question: 'In an IPO consisting 100% of an Offer for Sale (OFS), who receives the money raised from investors?',
            options: [
              'The company’s expansion reserve account',
              'The existing selling shareholders (promoters or early investors)',
              'The National Stock Exchange (NSE)',
              'SEBI’s Investor Protection Fund',
            ],
            correctIndex: 1,
            explanation:
              'In an OFS, existing shareholders sell their own shares to the public; no fresh capital flows into the company itself.',
          },
          {
            kind: 'practice',
            title: 'Observe Real NSE Stock Liquidity',
            description: 'Browse liquid Nifty 500 stocks and practice entering orders inside Tradedia’s virtual trading desk.',
            href: '/trade',
            ctaLabel: 'Open Paper Trading Desk',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 4,
      chapterSlug: 'order-types-and-trade-execution',
      chapterTitle: 'Order Types, CNC vs MIS & T+1 Settlement',
      startPage: 15,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Choose accurately between Market, Limit, Stop-Loss (SL), and SL-M orders',
              'Understand Delivery (CNC) vs Intraday (MIS) leverage and auto square-off',
              'Know NSE trading timings: Pre-Open, Normal Market, and After-Market Orders',
              'Trace India’s T+1 rolling settlement cycle from order execution to Demat credit',
            ],
          },
          {
            kind: 'section',
            number: '4.1',
            heading: 'Core Exchange Order Types',
            paragraphs: [
              'Placing an order is giving precise instructions to the exchange matching engine. Choosing the wrong order type can result in painful slippage or unintended fills.',
              'A Market Order executes immediately at the best available price in the order book—prioritizing speed over price certainty. A Limit Order executes only at your specified price or better—prioritizing price certainty over guaranteed fill.',
            ],
            bullets: [
              'Buy Limit at ₹500: Fills at ₹500 or lower.',
              'Sell Limit at ₹550: Fills at ₹550 or higher.',
              'Stop-Loss Limit (SL): Activates a limit order once price touches your Trigger Price.',
            ],
          },
        ],
        [
          {
            kind: 'diagram',
            diagramId: 'order-lifecycle',
            caption: 'Figure 4.1 — NSE Session Timings & Order Execution Lifecycle (IST)',
          },
          {
            kind: 'table',
            caption: 'Table 4.1 — Delivery (CNC) vs Intraday (MIS) in India',
            headers: ['Feature', 'Delivery (CNC)', 'Intraday (MIS)'],
            rows: [
              ['Holding Period', 'Overnight to multi-year', 'Must close same trading day'],
              ['Margin Required', '100% full trade value', 'Up to 5x leverage (~20% margin)'],
              ['Short Selling', 'Cannot short overnight', 'Allowed intraday (must cover)'],
              ['Auto Square-Off', 'None', 'Broker squares off ~3:15–3:20 PM'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.2',
            heading: 'Stop-Loss Orders & Gap Protection',
            paragraphs: [
              'A Stop-Loss order sits dormant until the stock hits your Trigger Price. In a Stop-Loss Limit (SL) sell order on a long position, set your Limit Price slightly below your Trigger Price (e.g., Trigger ₹490, Limit ₹488.50) to leave a small execution buffer during fast dips.',
              'Remember: if a stock gaps down overnight from ₹500 to ₹470, a Sell SL order with Limit ₹488.50 will trigger but remain unfilled until price rebounds to ₹488.50.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 5x Intraday Margin & Risk',
            body: [
              'With ₹20,000 capital in MIS (5x leverage), you can buy ₹1,00,000 worth of shares (100 shares at ₹1,000).',
              'If the stock drops just 4% to ₹960, your loss is ₹4,000—which is a 20% drawdown on your ₹20,000 margin! Leverage magnifies losses identically to gains.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '4.3',
            heading: 'NSE Market Timings & T+1 Settlement',
            paragraphs: [
              'Indian equity markets run Monday–Friday (excluding exchange holidays): Pre-Open call auction (9:00–9:15 AM IST), Continuous Trading (9:15 AM–3:30 PM IST), and Closing Session (3:40–4:00 PM IST). Orders queued outside hours are After-Market Orders (AMO) sent at next market open.',
              'India operates on a T+1 settlement cycle: if you buy Delivery shares on Monday (T), the shares are credited to your Demat account on Tuesday (T+1).',
            ],
          },
          {
            kind: 'check',
            question: 'You hold 100 shares bought at ₹500 and want to exit if the stock drops to ₹480. Which order parameters are valid for a Sell SL (Stop-Loss Limit) order?',
            options: [
              'Trigger ₹480, Limit ₹485',
              'Trigger ₹480, Limit ₹478.50',
              'Trigger ₹510, Limit ₹505',
              'Buy Limit ₹480',
            ],
            correctIndex: 1,
            explanation:
              'For a Sell SL order, the Limit Price must be equal to or slightly below the Trigger Price so the sell order can fill immediately once triggered.',
          },
          {
            kind: 'practice',
            title: 'Master NSE Order Types Hands-On',
            description: 'Read our step-by-step order guide and practice Market, Limit, SL, and AMO orders risk-free.',
            href: '/help/order-types-explained',
            ctaLabel: 'Open Order Types Guide',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 5,
      chapterSlug: 'market-indices-and-corporate-actions',
      chapterTitle: 'Market Indices & Corporate Actions',
      startPage: 19,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Understand how Nifty 50 and BSE Sensex track Indian market sentiment',
              'Explain Free-Float Market Capitalization weighting',
              'Distinguish Dividends, Stock Splits, Bonus Issues, and Rights Issues',
              'Read Ex-Date and Record Date correctly to avoid pricing confusion',
            ],
          },
          {
            kind: 'section',
            number: '5.1',
            heading: 'How Nifty 50 & Sensex Are Constructed',
            paragraphs: [
              'A stock market index measures the collective performance of a curated basket of companies. India’s two flagship benchmarks are the Nifty 50 (50 large, liquid NSE companies across sectors) and the BSE Sensex (30 prominent BSE leaders).',
              'Both indices use Free-Float Market Capitalization weighting: only shares readily available for public trading (excluding locked-in promoter holdings) determine each company’s weight in the index.',
            ],
            bullets: [
              'Broader Indices: Nifty Next 50, Nifty Midcap 150, Nifty Smallcap 250, and Nifty 500.',
              'Sectoral Indices: Nifty Bank, Nifty IT, Nifty Pharma, Nifty Auto, and Nifty FMCG.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.2',
            heading: 'Dividends, Ex-Date & Record Date',
            paragraphs: [
              'A dividend is a portion of profits distributed in cash directly to shareholders’ bank accounts. Under India’s T+1 settlement regime, the Ex-Date and Record Date generally coincide on the same trading day.',
              'To be eligible for a dividend, you must buy the stock at least one trading day BEFORE the Ex-Date. On the Ex-Date morning, the stock price typically adjusts downward by roughly the dividend amount.',
            ],
          },
          {
            kind: 'table',
            caption: 'Table 5.1 — Common Corporate Actions & Portfolio Impact',
            headers: ['Corporate Action', 'Share Count', 'Share Price', 'Total Value'],
            rows: [
              ['Cash Dividend (₹20)', 'Unchanged', 'Adjusts down ~₹20 on Ex-Date', 'Cash + Stock ≈ Same'],
              ['Stock Split (1:5)', 'Increases 5×', 'Divides by 5', 'Unchanged'],
              ['Bonus Issue (1:1)', 'Doubles (2×)', 'Halves (~0.5×)', 'Unchanged'],
              ['Rights Issue', 'Optional new shares', 'Adjusts to TERP', 'Depends on subscription'],
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.3',
            heading: 'Stock Splits vs Bonus Issues',
            paragraphs: [
              'Both splits and bonuses increase share count and lower the per-share price to improve retail affordability and liquidity—neither magically creates instant wealth on Ex-Date.',
              'The accounting difference is subtle: a Stock Split divides the Face Value of the share (for example, ₹10 face value split into five ₹2 shares), whereas a Bonus Issue capitalizes the company’s free reserves into new shares while keeping Face Value unchanged.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: 1:1 Bonus Issue Math',
            body: [
              'You hold 50 shares of Horizon Tech trading at ₹1,200 (Total value = ₹60,000). The board approves a 1:1 Bonus Issue.',
              'On the Ex-Bonus date, the price adjusts to ~₹600, and 50 bonus shares are credited to your Demat account. You now own 100 shares × ₹600 = ₹60,000—unchanged on day one, though improved liquidity can aid future participation.',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '5.4',
            heading: 'Corporate Action Traps to Avoid',
            paragraphs: [
              'Never buy a fundamentally weak stock purely to "capture" a high dividend or bonus announcement—the Ex-Date price adjustment offsets the payout, and dividends are taxable at your income tax slab rate.',
              'Instead, treat consistent multi-year dividend growth and sensible share buybacks as supporting clues of healthy cash generation.',
            ],
          },
          {
            kind: 'check',
            question: 'If a company announces a ₹15 dividend with Ex-Date on Thursday, what is the last day you can buy the stock to remain eligible?',
            options: [
              'Thursday before 3:30 PM',
              'Friday morning',
              'Wednesday (one trading day before Ex-Date)',
              'Any day in the same calendar month',
            ],
            correctIndex: 2,
            explanation:
              'Under T+1 settlement, buying on Wednesday ensures shares settle into your Demat by Thursday’s Record Date. Buying on the Ex-Date itself makes you ineligible.',
          },
          {
            kind: 'practice',
            title: 'Scan Nifty 500 Leaders by Sector',
            description: 'Explore technical and fundamental profiles across major Nifty indices on Tradedia.',
            href: '/stock-screener',
            ctaLabel: 'Explore Stock Screener',
          },
        ],
      ],
    }),
    ...buildChapterPages({
      chapterNumber: 6,
      chapterSlug: 'charges-taxes-and-first-trade-checklist',
      chapterTitle: 'Brokerage, Statutory Charges & Capital Gains Tax',
      startPage: 23,
      pages: [
        [
          {
            kind: 'objectives',
            items: [
              'Decode every fee line item on an Indian stock broker’s contract note',
              'Calculate true net P&L and breakeven price for Delivery and Intraday trades',
              'Understand equity STCG, LTCG, and intraday speculative tax categories',
              'Follow a 7-step pre-trade discipline checklist before risking real capital',
            ],
          },
          {
            kind: 'section',
            number: '6.1',
            heading: 'Anatomy of Indian Trading Charges',
            paragraphs: [
              'Even with "zero-brokerage" delivery accounts, trading in India is never completely free. Statutory levies collected by the Government of India, exchanges, and SEBI apply to every transaction.',
              'Overtrading tiny price ticks without accounting for statutory charges quietly erodes beginner accounts—especially in high-frequency intraday scalping.',
            ],
            bullets: [
              'Brokerage: Flat fee (e.g., ₹20/order) or percentage charged by your broker.',
              'STT (Securities Transaction Tax): Central government levy on equity turnover.',
              'Exchange Transaction Charges, SEBI Turnover Fee, Stamp Duty (buy-side), DP Charges (sell delivery), and 18% GST on services.',
            ],
          },
        ],
        [
          {
            kind: 'table',
            caption: 'Table 6.1 — Typical Statutory Cost Profile (Illustrative Indian Equities)',
            headers: ['Charge Component', 'Equity Delivery (CNC)', 'Equity Intraday (MIS)'],
            rows: [
              ['Brokerage', '₹0 – ₹20 / order', 'Up to ₹20 or 0.03% / order'],
              ['STT', '0.1% on Buy & Sell', '0.025% on Sell side only'],
              ['Stamp Duty', '0.015% on Buy side', '0.003% on Buy side'],
              ['NSE Transaction + SEBI', '~0.003% + ₹10/Cr', '~0.003% + ₹10/Cr'],
              ['GST (18%)', 'On Brokerage + Exchange + SEBI', 'On Brokerage + Exchange + SEBI'],
              ['DP Charge (Sell)', 'Fixed per ISIN (~₹13–₹16)', 'Not applicable'],
            ],
          },
          {
            kind: 'callout',
            tone: 'formula',
            title: 'Net Profit & Breakeven Formula',
            body: [
              'Gross P&L = (Sell Price − Buy Price) × Quantity',
              'Net P&L = Gross P&L − Total Charges (Buy + Sell leg)',
              'Breakeven Sell Price = Buy Price + (Total Charges ÷ Quantity)',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.2',
            heading: 'Equity Taxation Overview (India)',
            paragraphs: [
              'Indian tax law classifies equity profits based on holding period and trading style (verify current Union Budget rates with a Chartered Accountant when filing):',
            ],
            bullets: [
              'Short-Term Capital Gains (STCG): Delivery equity sold within 12 months of purchase.',
              'Long-Term Capital Gains (LTCG): Delivery equity held longer than 12 months (with an annual exemption threshold under Section 112A).',
              'Intraday Equity Profit: Treated as Speculative Business Income and taxed at your applicable income tax slab rate.',
            ],
          },
          {
            kind: 'callout',
            tone: 'example',
            title: 'Worked Example: Why Charges Matter on Small Moves',
            body: [
              'Suppose you buy 100 intraday shares at ₹500 (₹50,000) and sell at ₹501 (₹50,100). Your Gross Profit is ₹100.',
              'After ₹40 round-trip brokerage, STT (~₹12.50), exchange fees, stamp duty, and GST (~₹65 total), your Net Profit drops to ~₹35—over 65% went to transaction costs!',
            ],
          },
        ],
        [
          {
            kind: 'section',
            number: '6.3',
            heading: 'Your 7-Point First-Trade Readiness Checklist',
            paragraphs: [
              'Before risking real rupees, complete at least 20–30 documented paper trades using this routine:',
            ],
            bullets: [
              '1. Confirm stock liquidity and reasonable bid-ask spread.',
              '2. Choose CNC (Delivery) or MIS (Intraday) consciously—never by default.',
              '3. Define exact Entry, Stop-Loss, and Target BEFORE clicking Buy.',
              '4. Verify breakeven after charges and cap max loss at 1–2% of capital.',
              '5. Log the reason for the trade in a journal and review outcomes weekly.',
            ],
          },
          {
            kind: 'check',
            question: 'How are profits from same-day Equity Intraday (MIS) trades classified under Indian income tax rules?',
            options: [
              'Long-Term Capital Gains (LTCG)',
              'Tax-free agricultural income',
              'Speculative Business Income taxed at your slab rate',
              'Dividend income',
            ],
            correctIndex: 2,
            explanation:
              'Non-delivery equity intraday profits are treated as Speculative Business Income, whereas delivery holdings fall under STCG (≤12 months) or LTCG (>12 months).',
          },
          {
            kind: 'practice',
            title: 'Calculate Exact Breakeven & Net P&L',
            description: 'Test real INR brokerage and tax scenarios instantly using Tradedia’s free calculator.',
            href: '/tools/stock-profit-calculator',
            ctaLabel: 'Open Stock Profit Calculator',
          },
        ],
      ],
    }),
    ...buildBackMatterPages({
      bookTitle: 'Stock Market Fundamentals',
      formulaTitle: 'Series I — Essential Market Formulas & Rules',
      formulaRows: [
        ['Market Capitalization', 'Current Share Price × Total Outstanding Shares'],
        ['Dividend Yield (%)', '(Annual Dividend per Share ÷ Current Share Price) × 100'],
        ['Bid–Ask Spread', 'Lowest Ask Price − Highest Bid Price'],
        ['Net P&L (INR)', '(Sell Price − Buy Price) × Qty − Total Charges'],
        ['Settlement Cycle (India)', 'T+1 Rolling Settlement (Trade Day + 1 Business Day)'],
        ['NSE Continuous Session', '9:15 AM – 3:30 PM IST (Pre-Open: 9:00 – 9:15 AM)'],
      ],
      nextBookTitle: 'Series II: Technical Analysis & Price Action',
      nextBookHref: '/study/technical-analysis',
      nextBookNote:
        'Now that you understand market infrastructure, order execution, indices, and charges, move on to reading price trends, candlesticks, support/resistance, and indicators.',
    }),
  ],
  glossary: [
    { term: 'Equity Capital', definition: 'Ownership capital raised by issuing shares; perpetual with limited liability.' },
    { term: 'Demat Account', definition: 'Electronic account held with NSDL or CDSL that stores your listed shares.' },
    { term: 'CNC (Cash & Carry)', definition: 'Delivery product code for holding shares beyond one trading day with 100% upfront cash.' },
    { term: 'MIS (Margin Intraday Square-Off)', definition: 'Intraday leveraged order code that must be closed before market close.' },
    { term: 'STT', definition: 'Securities Transaction Tax levied by the Government of India on exchange equity trades.' },
    { term: 'Ex-Date', definition: 'The trading day from which a stock trades without eligibility for an upcoming corporate action.' },
  ],
};
