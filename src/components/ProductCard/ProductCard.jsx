import { Link } from "react-router-dom";
import { Heart, Plus } from "lucide-react";
import { urlFor } from "../../lib/sanity";
import {
  getOfferFreshness,
  getDiscountPercent,
  formatMoney,
} from "../../lib/freshness";
import { useSaved } from "../../lib/useSaved";
import { useCompare } from "../../lib/useCompare";
import { useToast } from "../Toast/Toast";
import "./ProductCard.css";

export default function ProductCard({ product, onCompareToggle, isCompared }) {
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

  const { isSaved, toggleSave } = useSaved();
  const { isFull } = useCompare();
  const { showToast } = useToast();
  const saved = isSaved(slug);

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
      ? `${offerCount} stores verified`
      : normalizedOffer?.merchant
      ? `via ${normalizedOffer.merchant}`
      : "View details";

  const handleSaveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const alreadySaved = isSaved(slug);
    toggleSave(slug);
    showToast(
      alreadySaved ? "Removed from Saved Finds" : "Saved to Finds",
      alreadySaved ? "info" : "success"
    );
  };

  const handleCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!onCompareToggle) return;

    if (!isCompared && isFull) {
      showToast("Compare limit reached (3 items max)", "error");
      return;
    }

    onCompareToggle(product);
    showToast(
      isCompared ? "Removed from Compare" : "Added to Compare",
      isCompared ? "info" : "success"
    );
  };

  return (
    <Link
      to={`/product/${slug}`}
      className="product-card surface-card--interactive"
    >
      <div className="product-card__media">
        {image ? (
          <img
            src={urlFor(image)
              .width(640)
              .height(480)
              .fit("crop")
              .auto("format")
              .url()}
            alt={image.alt || name}
            loading="lazy"
            className="product-card__image"
          />
        ) : (
          <div className="product-card__placeholder">No image</div>
        )}

        <button
          type="button"
          className={`product-card__save-btn ${
            saved ? "product-card__save-btn--active" : ""
          }`.trim()}
          aria-label={saved ? "Remove from saved finds" : "Save find"}
          aria-pressed={saved}
          onClick={handleSaveClick}
        >
          <Heart size={16} className="product-card__heart-icon" />
        </button>

        {badgeLabel && (
          <span
            className={`product-card__badge ${
              isNew && !isFeatured ? "product-card__badge--new" : ""
            }`.trim()}
          >
            {badgeLabel}
          </span>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{category?.name || "Discovery"}</span>
          {brand && <span>· {brand}</span>}
        </div>

        <h3 className="product-card__title">{name}</h3>
        {highlight && <p className="product-card__highlight">{highlight}</p>}

        <div className="product-card__footer">
          <div className="product-card__price-block">
            <div className="product-card__pricing">
              {formattedPrice ? (
                <>
                  <span className="product-card__price">{formattedPrice}</span>
                  {discount && (
                    <span className="product-card__discount-pill">
                      -{discount}%
                    </span>
                  )}
                </>
              ) : (
                <span className="product-card__price product-card__price--muted">
                  Check store price
                </span>
              )}
            </div>
            {previousPrice && (
              <span className="product-card__prev-price">{previousPrice}</span>
            )}
            <span className="product-card__merchant">{merchantLabel}</span>
          </div>

          {onCompareToggle && (
            <button
              type="button"
              className={`product-card__compare-btn ${
                isCompared ? "product-card__compare-btn--active" : ""
              }`.trim()}
              aria-pressed={Boolean(isCompared)}
              onClick={handleCompareClick}
            >
              <Plus size={14} className="product-card__compare-icon" />
              <span>{isCompared ? "Added" : "Compare"}</span>
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
