/**
 * PickSathi Analytics Utility (PRD §14.2)
 * Sends non-personal structured events for product discovery & affiliate intent.
 */

const isDev = import.meta.env.DEV;

function dispatch(eventName, payload = {}) {
  const cleanPayload = {
    event: eventName,
    market: payload.market || "NP",
    timestamp: new Date().toISOString(),
    ...payload,
  };

  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(cleanPayload);

    // Optional hook if Vercel Analytics custom events are enabled
    if (typeof window.va === "function") {
      window.va("event", { name: eventName, ...payload });
    }
  }

  if (isDev) {
    console.info(`[PickSathi Analytics] ${eventName}`, cleanPayload);
  }
}

export const analytics = {
  pageView: ({ path, title }) =>
    dispatch("page_view", { page_path: path, page_title: title }),

  search: ({ query, resultCount }) =>
    dispatch("search", { search_term: query, result_count: resultCount }),

  categoryView: ({ categoryId, categoryName, slug }) =>
    dispatch("category_view", {
      category_id: categoryId,
      category_name: categoryName,
      category_slug: slug,
    }),

  collectionView: ({ collectionId, title, slug }) =>
    dispatch("collection_view", {
      collection_id: collectionId,
      collection_title: title,
      collection_slug: slug,
    }),

  productView: ({ productId, productName, category, brand, market }) =>
    dispatch("product_view", {
      product_id: productId,
      product_name: productName,
      category,
      brand: brand || null,
      market,
    }),

  affiliateClick: ({
    productId,
    productName,
    merchantId,
    merchantName,
    price,
    currency,
    placement,
    market,
  }) =>
    dispatch("affiliate_click", {
      product_id: productId,
      product_name: productName,
      merchant_id: merchantId,
      merchant_name: merchantName,
      price: price ?? null,
      currency: currency || "NPR",
      placement: placement || "product_detail",
      market,
    }),

  guideView: ({ guideId, title, slug }) =>
    dispatch("guide_view", {
      guide_id: guideId,
      guide_title: title,
      guide_slug: slug,
    }),

  share: ({ contentType, contentId, method }) =>
    dispatch("share", {
      content_type: contentType,
      content_id: contentId,
      method: method || "native",
    }),
};
