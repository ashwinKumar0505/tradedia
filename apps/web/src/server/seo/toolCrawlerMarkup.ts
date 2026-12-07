export function renderStockProfitCalculatorBody(
  escapeHtml: (value: string) => string
): string {
  return [
    '<main>',
    '<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/paper-trading-india">Paper Trading India</a> / Stock Profit Calculator</nav>',
    '<h1>Stock Profit &amp; Loss Calculator India</h1>',
    '<p>Calculate gross P&amp;L, net INR profit or loss after brokerage and taxes, percentage return, and breakeven exit price for NSE delivery or intraday equity trades directly in your browser.</p>',
    '<section><h2>Formula &amp; Worked INR Example</h2><p>Gross P&amp;L = (Sell Price − Buy Price) × Quantity. Net P&amp;L = Gross P&amp;L − Entered Total Fees. Breakeven Exit Price = Buy Price + (Total Fees ÷ Quantity) for Long trades.</p><p>Example: Buying 50 shares at ₹440 (₹22,000) and selling at ₹466.40 (₹23,320) with ₹105 total fees yields +₹1,320 gross profit, +₹1,215 net profit (+5.52% Net ROI), and a ₹442.10 breakeven exit price.</p></section>',
    `<section><h2>Next Practice Steps</h2><ul><li><a href="/paper-trading-india#demo">Try Free Trading Demo</a></li><li><a href="/help/paper-trading-charges">Simulated NSE Trading Charges, Brokerage &amp; STT Explained</a></li><li><a href="/help/cnc-vs-mis">${escapeHtml('CNC vs MIS: Delivery vs 5x Intraday Explained')}</a></li></ul></section>`,
    '</main>',
  ].join('');
}
