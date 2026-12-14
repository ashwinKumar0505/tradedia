import type { StudyBookDocument, StudyBookSlug } from '../types';

const bookCache = new Map<StudyBookSlug, StudyBookDocument>();

/**
 * Dynamically imports an individual workbook's full page dataset so non-study routes
 * download zero bytes of study content and opening one book never downloads the others.
 */
export async function loadStudyBookDocument(slug: StudyBookSlug): Promise<StudyBookDocument> {
  const cached = bookCache.get(slug);
  if (cached) return cached;

  let doc: StudyBookDocument;
  switch (slug) {
    case 'stock-market-fundamentals': {
      const mod = await import('./books/stockMarketFundamentals');
      doc = mod.STOCK_MARKET_FUNDAMENTALS_BOOK;
      break;
    }
    case 'technical-analysis': {
      const mod = await import('./books/technicalAnalysis');
      doc = mod.TECHNICAL_ANALYSIS_BOOK;
      break;
    }
    case 'fundamental-analysis': {
      const mod = await import('./books/fundamentalAnalysis');
      doc = mod.FUNDAMENTAL_ANALYSIS_BOOK;
      break;
    }
    case 'risk-management-and-psychology': {
      const mod = await import('./books/riskManagementPsychology');
      doc = mod.RISK_MANAGEMENT_PSYCHOLOGY_BOOK;
      break;
    }
  }

  bookCache.set(slug, doc);
  return doc;
}
