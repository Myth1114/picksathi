import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { PRODUCT_DETAIL_QUERY } from "../lib/queries";
import { analytics } from "../lib/analytics";
import {
  getOfferFreshness,
  getDiscountPercent,
  formatMoney,
} from "../lib/freshness";

import Reveal from "../components/Reveal/Reveal";
import "./ProductDetail.css";
import SEO from "../components/SEO/SEO";

function getToneIcon(tone) {
  if (tone === "success") return CheckCircle2;
  if (tone === "neutral") return Clock;
  return AlertCircle;
}

export default function ProductDetail() {
  const { slug } = useParams();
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

  if (loading) return <p className="detail-status">Loading product...</p>;

  if (error) {
    return (
      <div className="detail-status">
        <p>{error}</p>
        <Link to="/explore" className="back-link">
          ← Browse Explore
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="detail-status">
        <p>Product not found.</p>
        <Link to="/explore" className="back-link">
          ← Back to PickSathi
        </Link>
      </div>
    );
  }

  const images = product.images || [];
  const mainImage = images[activeImage];
  const ogImage = images[0]
    ? urlFor(images[0]).width(1200).height(630).fit("crop").url()
    : undefined;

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

      <div className="product-detail__grid">
        {/* Left: Image Gallery */}
        <Reveal className="gallery">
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
                  }`}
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
        </Reveal>

        {/* Right: Info & Offers */}
        <Reveal className="info" delay={1}>
          <div className="info__meta">
            <span>{product.category?.name || "Discovery"}</span>
            {product.brand && <span>• {product.brand}</span>}
          </div>

          <h1 className="info__title">{product.name}</h1>
          {product.description && (
            <p className="info__desc">{product.description}</p>
          )}

          {/* Merchant Offers */}
          <div className="offers">
            <h2 className="offers__heading">Where to buy</h2>
            {product.offers && product.offers.length > 0 ? (
              <div className="offers__list">
                {product.offers.map((offer) => {
                  // Match Sanity field name (lastPriceChecked) with freshness helper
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
                  const FreshIcon = getToneIcon(freshness.tone);

                  return (
                    <div key={offer._id} className="offer-row">
                      <div>
                        <div className="offer-row__merchant">
                          {offer.merchant?.name || "Merchant"}
                        </div>

                        {formattedPrice ? (
                          <div className="offer-row__price">
                            {formattedPrice}
                            {discount && (
                              <span className="offer-row__discount">
                                {" "}
                                (-{discount}%)
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="offer-row__price">
                            Check store for live price
                          </div>
                        )}

                        <div
                          className={`offer-row__freshness is-${freshness.tone}`}
                        >
                          <FreshIcon size={13} />
                          <span>{freshness.label}</span>
                        </div>
                      </div>

                      {freshness.canBuy && offer.affiliateUrl ? (
                        <a
                          href={offer.affiliateUrl}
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
                          Visit Store <ExternalLink size={15} />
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
                  );
                })}
              </div>
            ) : (
              <p className="offers__empty">
                No active offers available right now.
              </p>
            )}
            <p className="offers__disclosure">
              PickSathi may earn a commission when you purchase through certain
              links on this website. This does not add any extra cost to you.
            </p>
          </div>

          {/* Highlights */}
          {product.highlights && product.highlights.length > 0 && (
            <div className="detail-block">
              <h2>Key Highlights</h2>
              <ul className="highlights-list">
                {product.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Specs */}
          {product.specs && product.specs.length > 0 && (
            <div className="detail-block">
              <h2>Specifications</h2>
              <dl className="specs-table">
                {product.specs.map((spec, i) => (
                  <div key={spec._key || i} className="specs-table__row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Reveal>
      </div>
    </main>
  );
}
