import { consumeLandingOrigin } from './attribution';
import { trackEvent } from './ga4';
import { containsSensitiveValue, sanitizePagePath, toAnalyticsSlug } from './sanitize';
import type {
  AuthAnalyticsMethod,
  BlogArticleViewPayload,
  BlogCategoryFilterPayload,
  BlogCtaClickPayload,
  BlogListViewPayload,
  BlogReadProgressPayload,
  BlogSearchPayload,
  BlogSharePayload,
  CalculatorUsedPayload,
  ChartPatternLearningPayload,
  FeatureCtaClickPayload,
  PaperDemoActivityPayload,
  PaperDemoInteractionPayload,
  PaperTradeActivityPayload,
  ProductNavigationPayload,
  QuizCompletionPayload,
  ResourceDownloadPayload,
  ScreenerUsagePayload,
  SubscriptionCompletedPayload,
} from './types';

export function trackSignUp(method: AuthAnalyticsMethod): boolean {
  const landingOrigin = consumeLandingOrigin();
  return trackEvent('sign_up', {
    method,
    landing_page: landingOrigin ? toAnalyticsSlug(landingOrigin) : undefined,
  });
}

export function trackLogin(method: AuthAnalyticsMethod): boolean {
  return trackEvent('login', { method });
}

export function trackFeatureCtaClick(payload: FeatureCtaClickPayload): boolean {
  return trackEvent('feature_cta_click', {
    source_page: sanitizePagePath(payload.sourcePage),
    cta_id: toAnalyticsSlug(payload.ctaId),
    destination_path: sanitizePagePath(payload.destinationPath),
    placement: payload.placement,
  });
}

export function trackProductNavigation(payload: ProductNavigationPayload): boolean {
  return trackEvent('product_navigation', {
    source_page: sanitizePagePath(payload.sourcePage),
    target_page: sanitizePagePath(payload.targetPage),
    nav_location: payload.navLocation,
  });
}

/**
 * Engagement-only event for free educational downloads. It is deliberately named `resource_download`
 * so it never collides with GA4 Enhanced Measurement's automatic `file_download` event, and it is
 * never treated as a signup or Google Ads conversion.
 */
export function trackResourceDownload(payload: ResourceDownloadPayload): boolean {
  return trackEvent('resource_download', {
    resource_id: toAnalyticsSlug(payload.resourceId),
    file_type: payload.fileType,
    placement: payload.placement,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperTradeActivity(payload: PaperTradeActivityPayload): boolean {
  return trackEvent('paper_trade_activity', {
    activity_type: payload.activityType,
    product_type: payload.productType,
    order_type: payload.orderType,
    order_status: toAnalyticsSlug(payload.orderStatus),
  });
}

export function trackScreenerUsage(payload: ScreenerUsagePayload): boolean {
  return trackEvent('screener_usage', {
    screener_mode: payload.screenerMode,
    action: payload.action,
    trigger: payload.trigger,
    view_mode: payload.viewMode,
  });
}

export function trackChartPatternLearning(payload: ChartPatternLearningPayload): boolean {
  return trackEvent('chart_pattern_learning', {
    action: payload.action,
    pattern_slug: toAnalyticsSlug(payload.patternName),
    pattern_category: toAnalyticsSlug(payload.patternCategory),
    difficulty: toAnalyticsSlug(payload.difficulty),
    is_locked: payload.isLocked,
  });
}

export function trackQuizCompletion(payload: QuizCompletionPayload): boolean {
  return trackEvent('quiz_completed', {
    quiz_mode: payload.quizMode,
    completion_scope: payload.completionScope,
    difficulty: toAnalyticsSlug(payload.difficulty),
    is_correct: payload.isCorrect,
    pattern_category: toAnalyticsSlug(payload.patternCategory),
    rounds_completed: payload.roundsCompleted,
    correct_count: payload.correctCount,
    best_streak: payload.bestStreak,
  });
}

export function trackSubscriptionCompleted(payload: SubscriptionCompletedPayload): boolean {
  return trackEvent('subscription_completed', {
    plan_tier: payload.planTier,
    billing_cycle: payload.billingCycle,
    payment_type: payload.paymentType,
    previous_tier: payload.previousTier,
  });
}

export function trackBlogListView(payload: BlogListViewPayload): boolean {
  return trackEvent('blog_list_view', {
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackBlogArticleView(payload: BlogArticleViewPayload): boolean {
  return trackEvent('blog_article_view', {
    article_slug: toAnalyticsSlug(payload.articleSlug, 80),
    article_title: payload.articleTitle.slice(0, 100),
    category: toAnalyticsSlug(payload.category),
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackBlogSearch(payload: BlogSearchPayload): boolean {
  const safeTerm = containsSensitiveValue(payload.query)
    ? undefined
    : toAnalyticsSlug(payload.query, 48);
  return trackEvent('blog_search', {
    source_page: sanitizePagePath(payload.sourcePage),
    search_term: safeTerm,
    result_count: payload.resultCount,
  });
}

export function trackBlogCategoryFilter(payload: BlogCategoryFilterPayload): boolean {
  return trackEvent('blog_category_filter', {
    category: toAnalyticsSlug(payload.category),
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackBlogCtaClick(payload: BlogCtaClickPayload): boolean {
  return trackEvent('blog_cta_click', {
    article_slug: toAnalyticsSlug(payload.articleSlug, 80),
    category: toAnalyticsSlug(payload.category),
    cta_type: toAnalyticsSlug(payload.ctaType),
    destination_path: sanitizePagePath(payload.destinationPath),
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackBlogShare(payload: BlogSharePayload): boolean {
  return trackEvent('blog_share', {
    article_slug: toAnalyticsSlug(payload.articleSlug, 80),
    article_title: payload.articleTitle.slice(0, 100),
    category: toAnalyticsSlug(payload.category),
    share_method: payload.shareMethod,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackBlogReadProgress(payload: BlogReadProgressPayload): boolean {
  return trackEvent('blog_read_progress', {
    article_slug: toAnalyticsSlug(payload.articleSlug, 80),
    article_title: payload.articleTitle.slice(0, 100),
    category: toAnalyticsSlug(payload.category),
    scroll_percentage: payload.scrollPercentage,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoActivity(payload: PaperDemoActivityPayload): boolean {
  return trackEvent('paper_demo_activity', {
    action: payload.action,
    product_mode: payload.productMode,
    side: payload.side,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoStarted(payload: Pick<PaperDemoInteractionPayload, 'sourcePage'>): boolean {
  return trackEvent('paper_trading_demo_started', {
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoStockSelected(
  payload: Pick<PaperDemoInteractionPayload, 'sector' | 'sourcePage'>
): boolean {
  return trackEvent('paper_trading_demo_stock_selected', {
    sector: toAnalyticsSlug(payload.sector),
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoOrderPlaced(
  payload: Pick<PaperDemoInteractionPayload, 'tradingType' | 'orderSide' | 'sourcePage'>
): boolean {
  return trackEvent('paper_trading_demo_order_placed', {
    trading_type: payload.tradingType,
    order_side: payload.orderSide,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoPriceAdjusted(
  payload: Pick<PaperDemoInteractionPayload, 'tradingType' | 'orderSide' | 'moveDirection' | 'sourcePage'>
): boolean {
  return trackEvent('paper_trading_demo_price_adjusted', {
    trading_type: payload.tradingType,
    order_side: payload.orderSide,
    move_direction: payload.moveDirection,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoReset(
  payload: Pick<PaperDemoInteractionPayload, 'tradingType' | 'sourcePage'>
): boolean {
  return trackEvent('paper_trading_demo_reset', {
    trading_type: payload.tradingType,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackPaperDemoSignupClicked(
  payload: Pick<PaperDemoInteractionPayload, 'ctaPlacement' | 'authenticated' | 'sourcePage'>
): boolean {
  return trackEvent('paper_trading_demo_signup_clicked', {
    cta_placement: payload.ctaPlacement,
    is_authenticated: payload.authenticated,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}

export function trackCalculatorUsed(payload: CalculatorUsedPayload): boolean {
  return trackEvent('calculator_used', {
    tool_id: payload.toolId,
    action: payload.action,
    trade_mode: payload.tradeMode,
    source_page: sanitizePagePath(payload.sourcePage),
  });
}
