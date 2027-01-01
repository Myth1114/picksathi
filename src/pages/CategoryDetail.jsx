import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Plus, Star, Store } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { CATEGORY_DETAIL_QUERY } from "../lib/queries";
import { formatMoney } from "../lib/freshness";
import { useCompare } from "../lib/useCompare";
import { useToast } from "../components/Toast/Toast";
import { ProductCardSkeletonGrid } from "../components/Skeleton/Skeleton";
import SEO from "../components/SEO/SEO";
import "./CategoryDetail.css";

const FILTER_TABS = [
  { id: "all", label: "All Finds" },
  { id: "top-rated", label: "Top Rated" },
  { id: "best-price", label: "Lowest Price" },
];

export default function CategoryDetail() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const { isCompared, toggleCompare, isFull } = useCompare();
  const { showToast } = useToast();

  useEffect(() => {
    setLoading(true);
    setActiveFilter("all");
    sanityClient
      .fetch(CATEGORY_DETAIL_QUERY, { slug })
      .then(setCategory)
      .finally(() => setLoading(false));
  }, [slug]);

  const products = category?.products || [];

  const filteredProducts = useMemo(() => {
    const list = [...products];
    if (activeFilter === "top-rated") {
      return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    if (activeFilter === "best-price") {
      return list.sort((a, b) => {
        const priceA = typeof a.price === "number" ? a.price : Infinity;
        const priceB = typeof b.price === "number" ? b.price : Infinity;
        return priceA - priceB;
      });
    }
    return list;
  }, [products, activeFilter]);

  const editorPick = useMemo(() => {
    if (products.length === 0) return null;
    return [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];
  }, [products]);

  const feedProducts = useMemo(() => {
    if (!editorPick || activeFilter !== "all") return filteredProducts;
    return filteredProducts.filter((p) => p._id !== editorPick._id);
  }, [filteredProducts, editorPick, activeFilter]);

  const handleCompareClick = (itemSlug) => {
    const alreadyCompared = isCompared(itemSlug);
    if (!alreadyCompared && isFull) {
      showToast("Compare limit reached (3 items max)", "error");
      return;
    }
    toggleCompare(itemSlug);
    showToast(
      alreadyCompared ? "Removed from compare" : "Added to compare",
      alreadyCompared ? "info" : "success"
    );
  };

  if (loading) {
    return (
      <main className="cd-page">
        <div className="container">
          <ProductCardSkeletonGrid count={6} />
        </div>
      </main>
    );
  }

  if (!category) {
    return (
      <main className="section">
        <div className="container state-message">
          <p>Category not found.</p>
          <Link to="/categories" className="btn btn--outline">
            Back to Categories
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cd-page">
      <SEO
        title={category?.name || "Category"}
        description={
          category?.description ||
          `Explore curated ${category?.name || ""} finds on PickSathi.`
        }
      />

      <div className="container">
        <Link to="/categories" className="cd-back">
          <ArrowLeft size={16} />
          <span>All Categories</span>
        </Link>

        {/* Option 1: Editorial Department Banner */}
        <header className="cd-banner">
          {category.image ? (
            <img
              src={urlFor(category.image)
                .width(1200)
                .height(480)
                .fit("crop")
                .auto("format")
                .url()}
              alt={category.name}
              className="cd-banner__img"
            />
          ) : (
            <div className="cd-banner__fallback" />
          )}
          <div className="cd-banner__overlay" />
          <div className="cd-banner__content">
            <span className="cd-banner__eyebrow">
              Department • {products.length}{" "}
              {products.length === 1 ? "Verified Find" : "Verified Finds"}
            </span>
            <h1 className="cd-banner__title">{category.name}</h1>
            {category.description && (
              <p className="cd-banner__desc">{category.description}</p>
            )}
          </div>
        </header>

        {/* Quick Filter Strip */}
        {products.length > 0 && (
          <div className="cd-filters" role="tablist" aria-label="Sort finds">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cd-filter-pill ${
                    isActive ? "is-active" : ""
                  }`.trim()}
                  onClick={() => setActiveFilter(tab.id)}
                >
                  {tab.label}
                  {tab.id === "all" && ` (${products.length})`}
                </button>
              );
            })}
          </div>
        )}

        {/* Editor's Top Choice — Scalloped Paper-Cut Ticket */}
        {editorPick && activeFilter === "all" && (
          <article
            className="cd-editor-ticket"
            aria-label="Editor's Top Choice"
          >
            <div className="cd-editor-ticket__top">
              <div className="cd-editor-ticket__media">
                {editorPick.images?.[0] || editorPick.image ? (
                  <img
                    src={urlFor(editorPick.images?.[0] || editorPick.image)
                      .width(260)
                      .height(260)
                      .fit("crop")
                      .auto("format")
                      .url()}
                    alt={editorPick.name}
                  />
                ) : (
                  <div className="cd-ticket__placeholder">No image</div>
                )}
              </div>

              <div className="cd-editor-ticket__body">
                <span className="cd-editor-ticket__eyebrow">
                  <Star size={12} className="cd-ticket__star" />
                  Editor&apos;s Top Choice • Highest Rated
                </span>
                <Link
                  to={`/product/${editorPick.slug}`}
                  className="cd-editor-ticket__title"
                >
                  {editorPick.name}
                </Link>

                <div className="cd-ticket__meta">
                  {typeof editorPick.rating === "number" && (
                    <span className="cd-ticket__rating">
                      <Star size={13} className="cd-ticket__star" />
                      <span>{editorPick.rating.toFixed(1)}</span>
                    </span>
                  )}
                  {editorPick.ratingCount && (
                    <span>({editorPick.ratingCount} reviews)</span>
                  )}
                  {editorPick.totalSold && (
                    <span>• {editorPick.totalSold} sold</span>
                  )}
                </div>

                <div className="cd-editor-ticket__price-row">
                  {typeof editorPick.price === "number" ? (
                    <span className="cd-editor-ticket__price">
                      {formatMoney(
                        editorPick.price,
                        editorPick.currency || "NPR"
                      )}
                    </span>
                  ) : (
                    <span className="cd-ticket__price-muted">Check price</span>
                  )}
                  {editorPick.sellerName && (
                    <span className="cd-editor-ticket__badge">
                      {editorPick.sellerName}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="cd-editor-ticket__footer">
              <button
                type="button"
                className={`cd-editor-ticket__compare ${
                  isCompared(editorPick.slug) ? "is-active" : ""
                }`.trim()}
                aria-pressed={isCompared(editorPick.slug)}
                onClick={() => handleCompareClick(editorPick.slug)}
              >
                {isCompared(editorPick.slug) ? (
                  <Check size={14} />
                ) : (
                  <Plus size={14} />
                )}
                <span>{isCompared(editorPick.slug) ? "Added" : "Compare"}</span>
              </button>

              <Link
                to={`/product/${editorPick.slug}`}
                className="cd-editor-ticket__link"
              >
                View Details →
              </Link>
            </div>
          </article>
        )}

        {/* Option 2: Ticket-Stack Feed */}
        {feedProducts.length > 0 ? (
          <section className="cd-ticket-list" aria-label="Category products">
            {feedProducts.map((product) => {
              const compared = isCompared(product.slug);
              const img = product.images?.[0] || product.image;
              const price = product.price;
              const currency = product.currency || "NPR";

              return (
                <article key={product._id} className="cd-ticket">
                  <Link
                    to={`/product/${product.slug}`}
                    className="cd-ticket__main"
                  >
                    <div className="cd-ticket__media">
                      {img ? (
                        <img
                          src={urlFor(img)
                            .width(240)
                            .height(240)
                            .fit("crop")
                            .auto("format")
                            .url()}
                          alt={img.alt || product.name}
                          loading="lazy"
                        />
                      ) : (
                        <div className="cd-ticket__placeholder">No image</div>
                      )}
                    </div>

                    <div className="cd-ticket__info">
                      <h2 className="cd-ticket__title">{product.name}</h2>

                      <div className="cd-ticket__meta">
                        {typeof product.rating === "number" && (
                          <span className="cd-ticket__rating">
                            <Star size={13} className="cd-ticket__star" />
                            <span>{product.rating.toFixed(1)}</span>
                          </span>
                        )}
                        {product.totalSold && (
                          <span className="cd-ticket__sold">
                            ({product.totalSold} sold)
                          </span>
                        )}
                      </div>

                      {product.sellerName && (
                        <span className="cd-ticket__seller">
                          <Store size={12} />
                          <span>{product.sellerName}</span>
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="cd-ticket__stub">
                    <div className="cd-ticket__price-wrap">
                      {typeof price === "number" ? (
                        <span className="cd-ticket__price">
                          {formatMoney(price, currency)}
                        </span>
                      ) : (
                        <span className="cd-ticket__price-muted">
                          Check price
                        </span>
                      )}
                      {activeFilter === "best-price" &&
                        product === feedProducts[0] &&
                        typeof price === "number" && (
                          <span className="cd-ticket__tag">Lowest Price</span>
                        )}
                    </div>

                    <button
                      type="button"
                      className={`cd-ticket__compare-btn ${
                        compared ? "is-active" : ""
                      }`.trim()}
                      aria-pressed={compared}
                      onClick={() => handleCompareClick(product.slug)}
                    >
                      {compared ? <Check size={14} /> : <Plus size={14} />}
                      <span>{compared ? "Added" : "Compare"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          products.length === 0 && (
            <p className="state-message">No products in {category.name} yet.</p>
          )
        )}
      </div>
    </main>
  );
}
