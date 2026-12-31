import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { urlFor } from "../../lib/sanity";
import "./HeroSection.css";

export default function HeroSection({ products = [] }) {
  const navigate = useNavigate();
  const stackItems = products.slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 10, y: py * -10 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handlePrev = () => {
    if (stackItems.length < 2) return;
    setActiveIndex(
      (prev) => (prev - 1 + stackItems.length) % stackItems.length
    );
  };

  const handleNext = () => {
    if (stackItems.length < 2) return;
    setActiveIndex((prev) => (prev + 1) % stackItems.length);
  };

  const getSlotClass = (index) => {
    const total = stackItems.length;
    if (total === 0) return "is-front";
    const offset = (index - activeIndex + total) % total;
    if (offset === 0) return "is-front";
    if (offset === 1) return "is-mid";
    if (offset === 2) return "is-back";
    return "is-hidden";
  };

  const handleCardClick = (product, index) => {
    const slot = getSlotClass(index);
    if (slot === "is-front") {
      navigate(`/product/${product.slug}`);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="home-hero">
      <div className="container home-hero__inner">
        {/* Left: Editorial Copy */}
        <div className="home-hero__copy">
          <span className="eyebrow">
            <Sparkles size={13} className="home-hero__eyebrow-icon" />
            Curated for Nepal • Discover. Compare. Choose.
          </span>
          <h1 className="heading-xl home-hero__title">
            Good finds. Better choices.
          </h1>
          <p className="body-lead home-hero__lead">
            A calm, editorial product discovery companion. Explore worthwhile
            finds, check verified prices across trusted retailers, and buy with
            confidence.
          </p>
          <div className="home-hero__actions">
            <Link to="/explore" className="btn btn--primary">
              Explore Products <ArrowRight size={16} />
            </Link>
            <Link to="/collections" className="btn btn--outline">
              Browse Collections
            </Link>
          </div>
        </div>

        {/* Right: Interactive 3D Floating Product Stack */}
        {stackItems.length > 0 && (
          <div
            className="hero-stack-wrap"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="hero-stack"
              style={{
                "--tilt-x": `${tilt.x}deg`,
                "--tilt-y": `${tilt.y}deg`,
              }}
            >
              {stackItems.map((product, index) => {
                const slot = getSlotClass(index);
                const price = product.lowestOffer?.price;
                const currency = product.lowestOffer?.currency || "NPR";

                return (
                  <button
                    key={product._id}
                    type="button"
                    className={`hero-stack__card surface-card ${slot}`}
                    onClick={() => handleCardClick(product, index)}
                    aria-label={
                      slot === "is-front"
                        ? `View ${product.name}`
                        : `Bring ${product.name} to front`
                    }
                  >
                    <div className="hero-stack__media">
                      {product.isFeatured && (
                        <span className="badge badge--plum hero-stack__badge">
                          Editor’s Pick
                        </span>
                      )}
                      {product.image ? (
                        <img
                          src={urlFor(product.image)
                            .width(640)
                            .height(640)
                            .fit("crop")
                            .auto("format")
                            .url()}
                          alt={product.name}
                        />
                      ) : (
                        <div className="hero-stack__placeholder">No image</div>
                      )}
                    </div>

                    <div className="hero-stack__body">
                      <span className="hero-stack__meta">
                        {product.category?.name || "Discovery"}
                        {product.lowestOffer?.merchant
                          ? ` • ${product.lowestOffer.merchant}`
                          : ""}
                      </span>
                      <h2 className="heading-md hero-stack__title">
                        {product.name}
                      </h2>
                      <div className="hero-stack__footer">
                        <span className="hero-stack__price">
                          {price
                            ? `${currency} ${price.toLocaleString()}`
                            : "View details"}
                        </span>
                        <span className="hero-stack__cta">
                          View find <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {stackItems.length > 1 && (
              <div className="hero-stack__controls">
                <button
                  type="button"
                  className="hero-stack__nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous featured product"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="hero-stack__counter">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(stackItems.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="hero-stack__nav-btn"
                  onClick={handleNext}
                  aria-label="Next featured product"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
