import {
  isTrackingEligible,
  openAnalyticsPreferences,
  trackProductNavigation,
} from '../../lib/analytics';
import { AppLink, usePathname } from '../../lib/navigation';
import { BrandLogo } from '../BrandLogo';
import { EducationalDisclaimer } from '../common/EducationalDisclaimer';
export function LandingFooter() {
const trackingEligible = isTrackingEligible();
const pathname = usePathname();
const trackFooterGuide = (targetPage: string) =>
  trackProductNavigation({ sourcePage: pathname, targetPage, navLocation: 'footer' });
return (
<footer className="bg-white dark:bg-[#0E1713] border-t border-emerald-900/10 dark:border-[#20332A] py-12 px-4 sm:px-6 lg:px-8 text-xs text-[#5B7066] dark:text-[#9AB0A5] text-left">
        <div className="w-full max-w-[1880px] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-emerald-900/10 dark:border-[#20332A]">
            <div
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="cursor-pointer shrink-0"
              title="Tradedia Homepage"
            >
              <BrandLogo />
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold">
              <AppLink href="/screener" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Swing Screener
              </AppLink>
              <AppLink href="/screener/intraday" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Intraday Screener
              </AppLink>
              <AppLink href="/screener/analysis" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Stock Analysis
              </AppLink>
              <AppLink href="/trade" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Paper Trading
              </AppLink>
              <AppLink href="/learn" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Learn Patterns
              </AppLink>
              <AppLink href="/quiz" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Guess the Chart
              </AppLink>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#5B7066] dark:text-[#7F9C8E]">
              Product Guides:
            </span>
            <AppLink
              href="/paper-trading-india"
              onClick={() => trackFooterGuide('/paper-trading-india')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Paper Trading India
            </AppLink>
            <AppLink
              href="/stock-screener"
              onClick={() => trackFooterGuide('/stock-screener')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Stock Screener
            </AppLink>
            <AppLink
              href="/swing-trading-stock-screener"
              onClick={() => trackFooterGuide('/swing-trading-stock-screener')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Swing Screener Guide
            </AppLink>
            <AppLink
              href="/intraday-stock-screener"
              onClick={() => trackFooterGuide('/intraday-stock-screener')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Intraday Screener Guide
            </AppLink>
            <AppLink
              href="/stock-technical-analysis"
              onClick={() => trackFooterGuide('/stock-technical-analysis')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Stock Technical Analysis
            </AppLink>
            <AppLink
              href="/guess-the-chart"
              onClick={() => trackFooterGuide('/guess-the-chart')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Guess the Chart Quiz
            </AppLink>
            <AppLink
              href="/learn"
              onClick={() => trackFooterGuide('/learn')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Chart Pattern Library
            </AppLink>
            <AppLink
              href="/pricing"
              onClick={() => trackFooterGuide('/pricing')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Pricing &amp; Plans
            </AppLink>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#5B7066] dark:text-[#7F9C8E]">
              Help &amp; Free Tools:
            </span>
            <AppLink
              href="/help"
              onClick={() => trackFooterGuide('/help')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Help Center
            </AppLink>
            <AppLink
              href="/help/first-paper-trade"
              onClick={() => trackFooterGuide('/help/first-paper-trade')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              First Paper Trade
            </AppLink>
            <AppLink
              href="/help/cnc-vs-mis"
              onClick={() => trackFooterGuide('/help/cnc-vs-mis')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              CNC vs MIS
            </AppLink>
            <AppLink
              href="/help/paper-trading-charges"
              onClick={() => trackFooterGuide('/help/paper-trading-charges')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Simulated Charges
            </AppLink>
            <AppLink
              href="/tools/stock-profit-calculator"
              onClick={() => trackFooterGuide('/tools/stock-profit-calculator')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Stock Profit Calculator
            </AppLink>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <span className="font-extrabold uppercase tracking-wider text-[10px] text-[#5B7066] dark:text-[#7F9C8E]">
              Resources &amp; Learn:
            </span>
            <AppLink
              href="/study"
              onClick={() => trackFooterGuide('/study')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Stock Market Course (11 Books)
            </AppLink>
            <AppLink
              href="/study/stock-market-fundamentals"
              onClick={() => trackFooterGuide('/study/stock-market-fundamentals')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Stock Market Fundamentals
            </AppLink>
            <AppLink
              href="/study/paper-trading-to-live-markets-blueprint"
              onClick={() => trackFooterGuide('/study/paper-trading-to-live-markets-blueprint')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              90-Day Paper Trading Blueprint
            </AppLink>
            <AppLink
              href="/study/swing-trading-playbook"
              onClick={() => trackFooterGuide('/study/swing-trading-playbook')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Swing Trading Playbook
            </AppLink>
            <AppLink
              href="/study/systematic-strategy-design-and-backtesting"
              onClick={() => trackFooterGuide('/study/systematic-strategy-design-and-backtesting')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Backtesting Guide
            </AppLink>
            <AppLink
              href="/study/technical-analysis"
              onClick={() => trackFooterGuide('/study/technical-analysis')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Technical Analysis Book
            </AppLink>
            <AppLink
              href="/study/fundamental-analysis"
              onClick={() => trackFooterGuide('/study/fundamental-analysis')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Fundamental Analysis Book
            </AppLink>
            <AppLink
              href="/study/risk-management-and-psychology"
              onClick={() => trackFooterGuide('/study/risk-management-and-psychology')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Risk &amp; Psychology Book
            </AppLink>
            <AppLink
              href="/chart-patterns-pdf"
              onClick={() => trackFooterGuide('/chart-patterns-pdf')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Chart Patterns PDF
            </AppLink>
            <AppLink
              href="/blog"
              onClick={() => trackFooterGuide('/blog')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Blog
            </AppLink>
            <AppLink
              href="/blog/best-paper-trading-platforms-in-india"
              onClick={() => trackFooterGuide('/blog/best-paper-trading-platforms-in-india')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Best Paper Trading Platforms
            </AppLink>
            <AppLink
              href="/blog/complete-guide-to-paper-trading-in-india"
              onClick={() => trackFooterGuide('/blog/complete-guide-to-paper-trading-in-india')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Learn Paper Trading Guide
            </AppLink>
            <AppLink
              href="/blog/best-free-stock-screeners-in-india"
              onClick={() => trackFooterGuide('/blog/best-free-stock-screeners-in-india')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Best Free Stock Screeners
            </AppLink>
            <AppLink
              href="/blog/chart-patterns-cheat-sheet-guide"
              onClick={() => trackFooterGuide('/blog/chart-patterns-cheat-sheet-guide')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Chart Patterns Cheat Sheet
            </AppLink>
            <AppLink
              href="/blog/practise-stock-trading-without-real-money"
              onClick={() => trackFooterGuide('/blog/practise-stock-trading-without-real-money')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Paper Trading Guide
            </AppLink>
            <AppLink
              href="/blog/ai-stock-screener-for-swing-trading"
              onClick={() => trackFooterGuide('/blog/ai-stock-screener-for-swing-trading')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Swing Trading Screener Guide
            </AppLink>
            <AppLink
              href="/blog/intraday-stock-screener-guide"
              onClick={() => trackFooterGuide('/blog/intraday-stock-screener-guide')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Intraday Stock Screener Guide
            </AppLink>
            <AppLink
              href="/blog/how-to-read-candlestick-charts"
              onClick={() => trackFooterGuide('/blog/how-to-read-candlestick-charts')}
              className="font-semibold hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors"
            >
              Candlestick Chart Guide
            </AppLink>
          </div>

          <EducationalDisclaimer variant="footer" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-emerald-900/10 dark:border-[#20332A] text-[11px]">
            <div>© {new Date().getFullYear()} Tradedia. One place to learn trading — Paper Trading, Stock Screener &amp; Chart Patterns.</div>
            <div className="flex flex-wrap items-center justify-center gap-4 font-semibold">
              <AppLink href="/terms" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Terms of Service
              </AppLink>
              <AppLink href="/privacy" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Privacy Policy
              </AppLink>
              <AppLink href="/refund-policy" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Refund Policy
              </AppLink>
              <AppLink href="/disclaimer" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                SEBI Disclaimer
              </AppLink>
              <AppLink href="/contact" className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors">
                Contact
              </AppLink>
              {trackingEligible && (
                <button
                  type="button"
                  onClick={openAnalyticsPreferences}
                  className="hover:text-[#00B386] dark:hover:text-[#00D09C] transition-colors cursor-pointer"
                >
                  Cookie Preferences
                </button>
              )}
            </div>
            <div>Educational Research &amp; Paper Trading Sandbox · Virtual Capital: ₹1,00,000 – ₹50,00,000</div>
          </div>
        </div>
      </footer>
);
}
