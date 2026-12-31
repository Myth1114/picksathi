/**
 * PickSathi Offer Freshness Rules (PRD §11.2 & §12.3)
 */

const MS_PER_HOUR = 1000 * 60 * 60;
const MS_PER_DAY = MS_PER_HOUR * 24;

export function getOfferFreshness(offer) {
  if (!offer) {
    return {
      status: "unavailable",
      label: "Unavailable",
      tone: "muted",
      showPrice: false,
      showDiscount: false,
      canBuy: false,
      lastCheckedLabel: null,
      warning: "No active offer available right now.",
    };
  }

  const hasValidUrl = Boolean(offer.affiliateUrl || offer.originalUrl);
  const isAvailable =
    offer.status === "active" &&
    offer.availability !== "out_of_stock" &&
    offer.availability !== "unavailable" &&
    hasValidUrl;

  if (!isAvailable) {
    return {
      status: "unavailable",
      label:
        offer.availability === "out_of_stock" ? "Out of stock" : "Unavailable",
      tone: "danger",
      showPrice: Boolean(offer.price),
      showDiscount: false,
      canBuy: false,
      lastCheckedLabel: formatCheckedDate(offer.lastPriceCheck),
      warning: hasValidUrl
        ? "Currently unavailable at this retailer."
        : "Purchase link is temporarily unavailable pending verification.",
    };
  }

  const checkedAt = offer.lastPriceCheck
    ? new Date(offer.lastPriceCheck).getTime()
    : null;
  if (!checkedAt || Number.isNaN(checkedAt)) {
    return {
      status: "unverified",
      label: "Price unverified",
      tone: "warning",
      showPrice: false,
      showDiscount: false,
      canBuy: true,
      lastCheckedLabel: null,
      warning: "Check the retailer directly for the current price.",
    };
  }

  const ageMs = Date.now() - checkedAt;
  const ageHours = ageMs / MS_PER_HOUR;
  const ageDays = ageMs / MS_PER_DAY;
  const lastCheckedLabel = formatCheckedDate(offer.lastPriceCheck);

  if (ageHours <= 24) {
    return {
      status: "fresh",
      label: "Recently checked",
      tone: "success",
      showPrice: Boolean(offer.price),
      showDiscount: hasValidDiscount(offer),
      canBuy: true,
      lastCheckedLabel,
      warning: null,
    };
  }

  if (ageDays <= 7) {
    return {
      status: "recent",
      label: `Checked ${Math.floor(ageDays)}d ago`,
      tone: "neutral",
      showPrice: Boolean(offer.price),
      showDiscount: hasValidDiscount(offer),
      canBuy: true,
      lastCheckedLabel,
      warning: null,
    };
  }

  if (ageDays <= 30) {
    return {
      status: "stale",
      label: "Price may have changed",
      tone: "warning",
      showPrice: Boolean(offer.price),
      showDiscount: false,
      canBuy: true,
      lastCheckedLabel,
      warning: `Last checked ${lastCheckedLabel}. Confirm the current price at the store.`,
    };
  }

  return {
    status: "expired",
    label: "Needs verification",
    tone: "warning",
    showPrice: false,
    showDiscount: false,
    canBuy: true,
    lastCheckedLabel,
    warning:
      "Price data is over 30 days old. Visit the store for live pricing.",
  };
}

function hasValidDiscount(offer) {
  return (
    typeof offer.previousPrice === "number" &&
    typeof offer.price === "number" &&
    offer.previousPrice > offer.price
  );
}

export function getDiscountPercent(offer) {
  if (!hasValidDiscount(offer)) return null;
  return Math.round(
    ((offer.previousPrice - offer.price) / offer.previousPrice) * 100
  );
}

export function formatCheckedDate(dateInput) {
  if (!dateInput) return null;
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-NP", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatMoney(price, currency = "NPR") {
  if (typeof price !== "number" || Number.isNaN(price)) return null;
  return `${currency} ${price.toLocaleString("en-NP")}`;
}
