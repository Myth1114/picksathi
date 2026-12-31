import { Link } from "react-router-dom";
import { urlFor } from "../../lib/sanity";
import {
  getOfferFreshness,
  getDiscountPercent,
  formatMoney,
} from "../../lib/freshness";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const {
    name,
    slug,
    brand,
    category,
    image,
    highlight,
    lowestOffer,
    offerCount,
    isFeatured,
    isNew,
  } = product;

  const normalizedOffer = lowestOffer
    ? {
        ...lowestOffer,
        status: lowestOffer.status || "active",
        lastPriceCheck:
          lowestOffer.lastPriceChecked || lowestOffer.lastPriceCheck,
      }
    : null;

  const freshness = normalizedOffer ? getOfferFreshness(normalizedOffer) : null;
  const formattedPrice = freshness?.showPrice
    ? formatMoney(normalizedOffer.price, normalizedOffer.currency || "NPR")
    : null;
  const discount = freshness?.showDiscount
    ? getDiscountPercent(normalizedOffer)
    : null;
  const previousPrice =
    discount && typeof normalizedOffer?.previousPrice === "number"
      ? formatMoney(
          normalizedOffer.previousPrice,
          normalizedOffer.currency || "NPR"
        )
      : null;

  const badgeLabel = isFeatured ? "Editor's Pick" : isNew ? "New" : null;
  const merchantLabel =
    offerCount && offerCount > 1
      ? `${offerCount} stores`
      : normalizedOffer?.merchant
      ? `via ${normalizedOffer.merchant}`
      : null;

  return (
    <Link
      to={`/product/${slug}`}
      className="product-card surface-card--interactive"
    >
      <div className="product-card__media">
        {badgeLabel && (
          <span
            className={`product-card__badge ${
              isNew && !isFeatured ? "product-card__badge--new" : ""
            }`.trim()}
          >
            {badgeLabel}
          </span>
        )}
        {discount && (
          <span className="product-card__discount-badge">-{discount}%</span>
        )}
        {image ? (
          <img
            src={urlFor(image)
              .width(600)
              .height(600)
              .fit("crop")
              .auto("format")
              .url()}
            alt={image.alt || name}
            loading="lazy"
          />
        ) : (
          <div className="product-card__placeholder">No image</div>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{category?.name || "Discovery"}</span>
          {brand && <span>• {brand}</span>}
        </div>

        <h3 className="product-card__title">{name}</h3>
        {highlight && <p className="product-card__highlight">{highlight}</p>}

        <div className="product-card__footer">
          {formattedPrice ? (
            <div className="product-card__pricing">
              <span className="product-card__price">{formattedPrice}</span>
              {previousPrice && (
                <span className="product-card__prev-price">
                  {previousPrice}
                </span>
              )}
            </div>
          ) : (
            <span className="product-card__price product-card__price--muted">
              Check store price
            </span>
          )}
          <span className="product-card__merchant">
            {merchantLabel || "View details"}
          </span>
        </div>
      </div>
    </Link>
  );
}
