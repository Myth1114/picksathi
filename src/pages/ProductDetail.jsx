import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowLeft,
  Heart,
  Star,
  Store,
  Truck,
  ShieldCheck,
  Plus,
  Check,
  Share2,
} from "lucide-react";
import { useCompare } from "../lib/useCompare";
import { sanityClient, urlFor } from "../lib/sanity";
import { PRODUCT_DETAIL_QUERY } from "../lib/queries";
import { analytics } from "../lib/analytics";
import { useSaved } from "../lib/useSaved";
import { useToast } from "../components/Toast/Toast";

import {
  getOfferFreshness,
  getDiscountPercent,
  formatMoney,
} from "../lib/freshness";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./ProductDetail.css";
import { ProductDetailSkeleton } from "../components/Skeleton/Skeleton";

function getToneIcon(tone) {
  if (tone === "success") return CheckCircle2;
  if (tone === "neutral") return Clock;
  return AlertCircle;
}

function getSafeExternalUrl(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { isSaved, toggleSave } = useSaved();
  const { isCompared, toggleCompare, isFull } = useCompare();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    sanityClient
      .fetch(PRODUCT_DETAIL_QUERY, { slug })
      .then((data) => {
        if (!active) return;
        setProduct(data);
        setActiveImage(0);

        if (data) {
          analytics.productView({
            productId: data._id,
            productName: data.name,
            category: data.category?.name || null,
            brand: data.brand || null,
            market: "NP",
          });
        }
      })
      .catch(() => {
        if (!active) return;
        setError("Could not load this product right now. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const handleSaveClick = () => {
    const alreadySaved = isSaved(slug);
    toggleSave(slug);
    showToast(
      alreadySaved ? "Removed from Saved Finds" : "Saved to Finds",
      alreadySaved ? "info" : "success"
    );
  };

  const handleCompareClick = () => {
    const alreadyCompared = isCompared(slug);
    if (!alreadyCompared && isFull) {
      showToast("Compare limit reached (3 items max)", "error");
      return;
    }
    toggleCompare(slug);
    showToast(
      alreadyCompared ? "Removed from Compare" : "Added to Compare",
      alreadyCompared ? "info" : "success"
    );
  };

  const handleShareClick = async () => {
    const shareUrl = window.location.href;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = shareUrl;
        textarea.setAttribute("readonly", "");
        textarea.className = "sr-only";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      showToast("Link copied! Ready to share.", "success");
    } catch {
      showToast("Could not copy link right now.", "error");
    }
  };

  if (loading) return <ProductDetailSkeleton />;

  if (error) {
    return (
      <div className="detail-status">
        <p>{error}</p>
        <Link to="/explore" className="back-link">
          <ArrowLeft size={16} /> Browse Explore
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="detail-status">
        <p>Product not found.</p>
        <Link to="/explore" className="back-link">
          <ArrowLeft size={16} /> Back to PickSathi
        </Link>
      </div>
    );
  }

  const images = product.images || [];
  const mainImage = images[activeImage];
  const ogImage = images[0]
    ? urlFor(images[0]).width(1200).height(630).fit("crop").url()
    : undefined;

  const saved = isSaved(slug);
  const compared = isCompared(slug);
  const compareDisabled = !compared && isFull;
  const offers = product.offers || [];
  const specs = product.specs || [];
  const highlights = product.highlights || [];
  const hasSpecs = specs.length > 0;
  const hasSocialProof =
    typeof product.rating === "number" ||
    typeof product.ratingCount === "number" ||
    Boolean(product.totalSold);

  const badgeLabel = product.isFeatured
    ? "Editor's Pick"
    : product.isNew
    ? "New"
    : null;

  const bestFreshOffer = offers
    .map((offer) => {
      const normalized = {
        ...offer,
        status: offer.status || "active",
        lastPriceCheck: offer.lastPriceChecked || offer.lastPriceCheck,
      };
      const freshness = getOfferFreshness(normalized);
      const discount = freshness.showDiscount
        ? getDiscountPercent(normalized)
        : null;
      return { normalized, freshness, discount };
    })
    .find((entry) => entry.discount);

  return (
    <main className="product-detail">
      <SEO
        title={product.name}
        description={
          product.description ||
          `Check verified details, specifications, and current Nepal merchant offers for ${product.name} on PickSathi.`
        }
        image={ogImage}
        type="product"
      />

      <Link to="/explore" className="back-link">
        <ArrowLeft size={16} /> Back to Discoveries
      </Link>

      {/* Top Comparison-Ticket Hero Card */}
      <Reveal className="detail-hero">
        <div className="gallery">
          <div className="gallery__main">
            {mainImage ? (
              <img
                src={urlFor(mainImage)
                  .width(900)
                  .height(900)
                  .fit("crop")
                  .auto("format")
                  .url()}
                alt={mainImage.alt || product.name}
                className="gallery__image"
              />
            ) : (
              <div className="gallery__placeholder">No image available</div>
            )}
          </div>

          {images.length > 1 && (
            <div className="gallery__thumbs">
              {images.map((img, i) => (
                <button
                  key={img._key || i}
                  type="button"
                  className={`gallery__thumb ${
                    i === activeImage ? "is-active" : ""
                  }`.trim()}
                  onClick={() => setActiveImage(i)}
                  aria-label={`View image ${i + 1} of ${product.name}`}
                >
                  <img
                    src={urlFor(img)
                      .width(160)
                      .height(160)
                      .fit("crop")
                      .auto("format")
                      .url()}
                    alt={img.alt || `${product.name} view ${i + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-hero__info">
          <div className="info__meta">
            <span>{product.category?.name || "Discovery"}</span>
            {product.brand && <span>· {product.brand}</span>}
          </div>

          <div className="info__title-row">
            <h1 className="info__title">{product.name}</h1>
            <button
              type="button"
              className="detail-share-icon-btn"
              onClick={handleShareClick}
              aria-label="Share this find"
              title="Share link"
            >
              <Share2 size={18} />
            </button>
          </div>

          {hasSocialProof && (
            <div className="detail-social-proof">
              {typeof product.rating === "number" && (
                <span className="detail-rating">
                  <Star size={14} className="detail-rating__star" />
                  <strong>{product.rating.toFixed(1)}</strong>
                  <span className="detail-rating__outof">/ 5</span>
                </span>
              )}
              {typeof product.ratingCount === "number" && (
                <span className="detail-social-proof__item">
                  {product.ratingCount}{" "}
                  {product.ratingCount === 1 ? "rating" : "ratings"}
                </span>
              )}
              {product.totalSold && (
                <span className="detail-social-proof__sold">
                  {product.totalSold}
                </span>
              )}
            </div>
          )}

          {product.description && (
            <p className="info__desc">{product.description}</p>
          )}

          {(badgeLabel || bestFreshOffer?.discount) && (
            <div className="detail-badges">
              {badgeLabel && (
                <span
                  className={`detail-badge ${
                    product.isNew && !product.isFeatured
                      ? "detail-badge--new"
                      : ""
                  }`.trim()}
                >
                  {badgeLabel}
                </span>
              )}
              {bestFreshOffer?.discount && (
                <span className="detail-badge detail-badge--discount">
                  -{bestFreshOffer.discount}% off
                </span>
              )}
            </div>
          )}

          {highlights.length > 0 && (
            <div className="detail-highlights">
              <h2 className="detail-highlights__title">Key Highlights</h2>
              <ul className="highlights-list">
                {highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="detail-actions">
            <button
              type="button"
              className={`detail-save-btn ${
                saved ? "detail-save-btn--active" : ""
              }`.trim()}
              aria-pressed={saved}
              onClick={handleSaveClick}
            >
              <Heart size={16} className="detail-save-btn__icon" />
              <span>{saved ? "Saved to Finds" : "Save Find"}</span>
            </button>
            <button
              type="button"
              className={`detail-compare-btn ${
                compared ? "detail-compare-btn--active" : ""
              }`.trim()}
              aria-pressed={compared}
              title={
                compareDisabled
                  ? "Compare drawer is full (max 3 items)"
                  : compared
                  ? "Remove from comparison"
                  : "Add to comparison"
              }
              onClick={handleCompareClick}
            >
              {compared ? <Check size={16} /> : <Plus size={16} />}
              <span>{compared ? "In Compare" : "Compare"}</span>
            </button>
          </div>
        </div>
      </Reveal>

      {/* Ticket-style Dashed Divider */}
      <div className="detail-divider" aria-hidden="true" />

      {/* Bottom Side-by-Side Cards: Offers & Specifications */}
      <Reveal
        className={`detail-panels ${
          !hasSpecs ? "detail-panels--single" : ""
        }`.trim()}
        delay={1}
      >
        {/* Left: Verified Store Offers */}
        <section className="detail-panel" aria-labelledby="offers-heading">
          <div className="detail-panel__header">
            <h2 id="offers-heading" className="detail-panel__title">
              Verified Store Offers
            </h2>
            {offers.length > 0 && (
              <span className="detail-panel__count">
                {offers.length} {offers.length === 1 ? "store" : "stores"}
              </span>
            )}
          </div>

          {offers.length > 0 ? (
            <div className="offers__list">
              {offers.map((offer) => {
                const normalizedOffer = {
                  ...offer,
                  status: offer.status || "active",
                  lastPriceCheck:
                    offer.lastPriceChecked || offer.lastPriceCheck,
                };
                const freshness = getOfferFreshness(normalizedOffer);
                const discount = freshness.showDiscount
                  ? getDiscountPercent(normalizedOffer)
                  : null;
                const formattedPrice = freshness.showPrice
                  ? formatMoney(offer.price, offer.currency || "NPR")
                  : null;
                const previousPrice =
                  discount && typeof offer.previousPrice === "number"
                    ? formatMoney(offer.previousPrice, offer.currency || "NPR")
                    : null;
                const safeUrl = getSafeExternalUrl(offer.affiliateUrl);
                const FreshIcon = getToneIcon(freshness.tone);
                const hasMetaNotes =
                  Boolean(offer.sellerName) ||
                  Boolean(offer.deliveryInfo) ||
                  Boolean(offer.returnPolicy);

                return (
                  <div key={offer._id} className="offer-card">
                    <div className="offer-row">
                      <div className="offer-row__info">
                        <div className="offer-row__merchant">
                          {offer.merchant?.name || "Merchant"}
                        </div>

                        <div
                          className={`offer-row__freshness is-${freshness.tone}`}
                        >
                          <FreshIcon size={13} />
                          <span>{freshness.label}</span>
                        </div>
                      </div>

                      <div className="offer-row__right">
                        <div className="offer-row__pricing-stack">
                          <div className="offer-row__pricing">
                            {formattedPrice ? (
                              <>
                                <span className="offer-row__price">
                                  {formattedPrice}
                                </span>
                                {discount && (
                                  <span className="offer-row__discount">
                                    -{discount}%
                                  </span>
                                )}
                              </>
                            ) : (
                              <span className="offer-row__price offer-row__price--muted">
                                Check store
                              </span>
                            )}
                          </div>
                          {previousPrice && (
                            <span className="offer-row__prev-price">
                              {previousPrice}
                            </span>
                          )}
                        </div>

                        {freshness.canBuy && safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="sponsored nofollow noopener"
                            className="offer-row__cta"
                            onClick={() =>
                              analytics.affiliateClick({
                                productId: product._id,
                                productName: product.name,
                                merchantId: offer.merchant?._id,
                                merchantName: offer.merchant?.name,
                                price: offer.price,
                                currency: offer.currency || "NPR",
                                placement: "product_detail_offer_list",
                                market: offer.market || "NP",
                              })
                            }
                          >
                            <span>Visit Store</span>
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <span
                            className="offer-row__cta is-disabled"
                            aria-disabled="true"
                          >
                            Unavailable
                          </span>
                        )}
                      </div>
                    </div>

                    {hasMetaNotes && (
                      <div className="offer-meta">
                        {offer.sellerName && (
                          <span className="offer-meta__item">
                            <Store size={13} />
                            <span>Sold by {offer.sellerName}</span>
                          </span>
                        )}
                        {offer.deliveryInfo && (
                          <span className="offer-meta__item">
                            <Truck size={13} />
                            <span>{offer.deliveryInfo}</span>
                          </span>
                        )}
                        {offer.returnPolicy && (
                          <span className="offer-meta__item">
                            <ShieldCheck size={13} />
                            <span>{offer.returnPolicy}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="offers__empty">
              No active offers available right now.
            </p>
          )}

          <p className="offers__disclosure">
            PickSathi connects you directly to merchants and may earn a small
            commission on qualifying purchases at no extra cost to you.
          </p>
        </section>

        {/* Right: Full Specifications */}
        {hasSpecs && (
          <section className="detail-panel" aria-labelledby="specs-heading">
            <div className="detail-panel__header">
              <h2 id="specs-heading" className="detail-panel__title">
                Full Specifications
              </h2>
            </div>

            <dl className="specs-table">
              {specs.map((spec, i) => (
                <div key={spec._key || i} className="specs-table__row">
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </Reveal>
    </main>
  );
}
