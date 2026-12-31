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
import "./ProductDetail.css";

function getPriceFreshness(dateString) {
  if (!dateString)
    return {
      label: "Check merchant for latest price",
      tone: "stale",
      icon: AlertCircle,
    };
  const hoursAgo =
    (Date.now() - new Date(dateString).getTime()) / (1000 * 60 * 60);
  if (hoursAgo <= 24)
    return {
      label: "Price verified within 24h",
      tone: "fresh",
      icon: CheckCircle2,
    };
  if (hoursAgo <= 168) {
    return {
      label: `Checked ${new Date(dateString).toLocaleDateString()}`,
      tone: "recent",
      icon: Clock,
    };
  }
  return {
    label: "Price may be outdated — verify on store",
    tone: "stale",
    icon: AlertCircle,
  };
}

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    sanityClient
      .fetch(PRODUCT_DETAIL_QUERY, { slug })
      .then((data) => {
        setProduct(data);
        setActiveImage(0);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p className="detail-status">Loading product...</p>;
  if (!product) {
    return (
      <div className="detail-status">
        <p>Product not found.</p>
        <Link to="/" className="back-link">
          ← Back to PickSathi
        </Link>
      </div>
    );
  }

  const images = product.images || [];
  const mainImage = images[activeImage];

  return (
    <main className="product-detail">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to Discoveries
      </Link>

      <div className="product-detail__grid">
        {/* Left: Image Gallery */}
        <section className="gallery">
          <div className="gallery__main">
            {mainImage ? (
              <img
                src={urlFor(mainImage)
                  .width(900)
                  .height(900)
                  .fit("crop")
                  .auto("format")
                  .url()}
                alt={product.name}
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
                >
                  <img
                    src={urlFor(img)
                      .width(160)
                      .height(160)
                      .fit("crop")
                      .auto("format")
                      .url()}
                    alt={`${product.name} view ${i + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Right: Info & Offers */}
        <section className="info">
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
                  const freshness = getPriceFreshness(offer.lastPriceChecked);
                  const FreshIcon = freshness.icon;
                  return (
                    <div key={offer._id} className="offer-row">
                      <div>
                        <div className="offer-row__merchant">
                          {offer.merchant?.name}
                        </div>
                        <div className="offer-row__price">
                          {offer.currency || "NPR"}{" "}
                          {offer.price.toLocaleString()}
                        </div>
                        <div
                          className={`offer-row__freshness is-${freshness.tone}`}
                        >
                          <FreshIcon size={13} />
                          <span>{freshness.label}</span>
                        </div>
                      </div>
                      <a
                        href={offer.affiliateUrl}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        className="offer-row__cta"
                      >
                        Visit Store <ExternalLink size={15} />
                      </a>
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
        </section>
      </div>
    </main>
  );
}
