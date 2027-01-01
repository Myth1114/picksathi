import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Star,
  ExternalLink,
  Scale,
  Store,
  Truck,
  ShieldCheck,
} from "lucide-react";
import { sanityClient, urlFor } from "../../lib/sanity";
import { ALL_PRODUCTS_QUERY } from "../../lib/queries";
import { useCompare } from "../../lib/useCompare";
import {
  getOfferFreshness,
  getDiscountPercent,
  formatMoney,
} from "../../lib/freshness";
import "./CompareDrawer.css";

function getSafeExternalUrl(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

export default function CompareDrawer() {
  const { compareSlugs, maxCompare, removeCompare, clearCompare } =
    useCompare();
  const [isOpen, setIsOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Close drawer automatically if all items are removed
  useEffect(() => {
    if (compareSlugs.length === 0) {
      setIsOpen(false);
    }
  }, [compareSlugs.length]);

  // Fetch product details only when there are items to compare
  useEffect(() => {
    if (compareSlugs.length === 0) return;
    let active = true;
    setLoading(true);

    sanityClient
      .fetch(ALL_PRODUCTS_QUERY)
      .then((data) => {
        if (!active) return;
        setProducts(Array.isArray(data) ? data : []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [compareSlugs.length]);

  // Lock body scroll while expanded
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const items = useMemo(() => {
    return compareSlugs
      .map((slug) => products.find((p) => p.slug === slug))
      .filter(Boolean);
  }, [compareSlugs, products]);

  const lowestPriceValue = useMemo(() => {
    const prices = items
      .map((p) => p.lowestOffer?.price)
      .filter((val) => typeof val === "number");
    return prices.length > 1 ? Math.min(...prices) : null;
  }, [items]);

  const highestRatingValue = useMemo(() => {
    const ratings = items
      .map((p) => p.rating)
      .filter((val) => typeof val === "number");
    return ratings.length > 1 ? Math.max(...ratings) : null;
  }, [items]);

  if (compareSlugs.length === 0) return null;

  return (
    <>
      {/* Collapsed Floating Bar */}
      {!isOpen && (
        <div
          className="compare-bar"
          role="region"
          aria-label="Product comparison bar"
        >
          <div className="compare-bar__info">
            <Scale size={16} className="compare-bar__icon" />
            <span className="compare-bar__count">
              Compare ({compareSlugs.length}/{maxCompare})
            </span>
          </div>

          <div className="compare-bar__actions">
            <button
              type="button"
              className="compare-bar__clear"
              onClick={clearCompare}
            >
              Clear
            </button>
            <button
              type="button"
              className="compare-bar__open"
              onClick={() => setIsOpen(true)}
            >
              View Comparison
            </button>
          </div>
        </div>
      )}

      {/* Expanded Bottom Slide-Up Drawer */}
      {isOpen && (
        <div
          className="compare-backdrop"
          onClick={() => setIsOpen(false)}
          role="presentation"
        >
          <section
            className="compare-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="compare-drawer-title"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="compare-drawer__header">
              <div className="compare-drawer__heading">
                <h2 id="compare-drawer-title" className="compare-drawer__title">
                  Compare Finds ({items.length}/{maxCompare})
                </h2>
                <span className="compare-drawer__hint">
                  Up to {maxCompare} products side by side
                </span>
              </div>

              <div className="compare-drawer__controls">
                <button
                  type="button"
                  className="compare-drawer__clear"
                  onClick={clearCompare}
                >
                  Clear All
                </button>
                <button
                  type="button"
                  className="compare-drawer__close"
                  aria-label="Close comparison drawer"
                  onClick={() => setIsOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
            </header>

            <div className="compare-drawer__body">
              {loading && items.length === 0 ? (
                <p className="compare-drawer__status">Loading comparison...</p>
              ) : (
                <div className="compare-grid">
                  {items.map((product) => {
                    const normalizedOffer = product.lowestOffer
                      ? {
                          ...product.lowestOffer,
                          status: product.lowestOffer.status || "active",
                          lastPriceCheck:
                            product.lowestOffer.lastPriceChecked ||
                            product.lowestOffer.lastPriceCheck,
                        }
                      : null;

                    const freshness = normalizedOffer
                      ? getOfferFreshness(normalizedOffer)
                      : null;
                    const formattedPrice = freshness?.showPrice
                      ? formatMoney(
                          normalizedOffer.price,
                          normalizedOffer.currency || "NPR"
                        )
                      : null;
                    const discount = freshness?.showDiscount
                      ? getDiscountPercent(normalizedOffer)
                      : null;
                    const safeUrl = getSafeExternalUrl(
                      normalizedOffer?.affiliateUrl
                    );

                    const isLowestPrice =
                      lowestPriceValue !== null &&
                      normalizedOffer?.price === lowestPriceValue;
                    const isTopRated =
                      highestRatingValue !== null &&
                      product.rating === highestRatingValue;

                    const badgeLabel = product.isFeatured
                      ? "Editor's Pick"
                      : product.isNew
                      ? "New"
                      : null;

                    return (
                      <article key={product._id} className="compare-col">
                        <div className="compare-col__media">
                          <button
                            type="button"
                            className="compare-col__remove"
                            aria-label={`Remove ${product.name} from comparison`}
                            onClick={() => removeCompare(product.slug)}
                          >
                            <X size={14} />
                          </button>

                          {product.image ? (
                            <img
                              src={urlFor(product.image)
                                .width(400)
                                .height(300)
                                .fit("crop")
                                .auto("format")
                                .url()}
                              alt={product.image.alt || product.name}
                              className="compare-col__image"
                            />
                          ) : (
                            <div className="compare-col__placeholder">
                              No image
                            </div>
                          )}
                        </div>

                        <Link
                          to={`/product/${product.slug}`}
                          className="compare-col__title"
                          onClick={() => setIsOpen(false)}
                        >
                          {product.name}
                        </Link>

                        <div className="compare-col__badges">
                          {badgeLabel && (
                            <span
                              className={`compare-col__badge ${
                                product.isNew && !product.isFeatured
                                  ? "compare-col__badge--new"
                                  : ""
                              }`.trim()}
                            >
                              {badgeLabel}
                            </span>
                          )}
                          {isLowestPrice && (
                            <span className="compare-col__best">
                              Lowest Price
                            </span>
                          )}
                          {isTopRated && (
                            <span className="compare-col__best">Top Rated</span>
                          )}
                        </div>

                        <div className="compare-col__price-row">
                          {formattedPrice ? (
                            <>
                              <span className="compare-col__price">
                                {formattedPrice}
                              </span>
                              {discount && (
                                <span className="compare-col__discount">
                                  -{discount}%
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="compare-col__price compare-col__price--muted">
                              Check store
                            </span>
                          )}
                        </div>

                        <div className="compare-col__specs">
                          {typeof product.rating === "number" && (
                            <div className="compare-col__spec">
                              <Star size={13} className="compare-col__star" />
                              <span>
                                <strong>{product.rating.toFixed(1)}</strong> / 5
                                {typeof product.ratingCount === "number"
                                  ? ` (${product.ratingCount})`
                                  : ""}
                              </span>
                            </div>
                          )}

                          {product.totalSold && (
                            <div className="compare-col__spec">
                              <span>{product.totalSold}</span>
                            </div>
                          )}

                          {(normalizedOffer?.merchant ||
                            normalizedOffer?.sellerName) && (
                            <div className="compare-col__spec">
                              <Store size={13} />
                              <span>
                                {normalizedOffer.merchant || "Merchant"}
                                {normalizedOffer.sellerName
                                  ? ` · ${normalizedOffer.sellerName}`
                                  : ""}
                              </span>
                            </div>
                          )}

                          {normalizedOffer?.deliveryInfo && (
                            <div className="compare-col__spec">
                              <Truck size={13} />
                              <span>{normalizedOffer.deliveryInfo}</span>
                            </div>
                          )}

                          {normalizedOffer?.returnPolicy && (
                            <div className="compare-col__spec">
                              <ShieldCheck size={13} />
                              <span>{normalizedOffer.returnPolicy}</span>
                            </div>
                          )}
                        </div>

                        <div className="compare-col__footer">
                          {safeUrl ? (
                            <a
                              href={safeUrl}
                              target="_blank"
                              rel="sponsored nofollow noopener"
                              className="compare-col__cta"
                            >
                              <span>Visit Store</span>
                              <ExternalLink size={14} />
                            </a>
                          ) : (
                            <Link
                              to={`/product/${product.slug}`}
                              className="compare-col__cta"
                              onClick={() => setIsOpen(false)}
                            >
                              <span>View Details</span>
                            </Link>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
