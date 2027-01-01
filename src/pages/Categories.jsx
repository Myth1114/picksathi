import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { ALL_CATEGORIES_QUERY } from "../lib/queries";
import { formatMoney } from "../lib/freshness";
import "./Categories.css";
import SEO from "../components/SEO/SEO";
import { CategoriesSkeleton } from "../components/Skeleton/Skeleton";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [activeSlug, setActiveSlug] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(ALL_CATEGORIES_QUERY)
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setCategories(list);
        if (list.length > 0) {
          setActiveSlug((prev) =>
            prev && list.some((c) => c.slug === prev) ? prev : list[0].slug
          );
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const activeCategory =
    categories.find((c) => c.slug === activeSlug) || categories[0];
  const previews = activeCategory?.previewProducts || [];

  return (
    <main className="cat-page">
      <SEO
        title="Categories"
        description="Explore PickSathi product categories to discover curated picks tailored to your needs."
      />

      <header className="cat-header">
        <span className="cat-header__eyebrow">Browse by Department</span>
        <h1 className="cat-header__title">All Categories</h1>
      </header>

      {loading ? (
        <CategoriesSkeleton count={6} />
      ) : categories.length === 0 ? (
        <p className="cat-status">No categories published yet.</p>
      ) : (
        <section className="cat-split" aria-label="Category browser">
          {/* Left Vertical Department Rail */}
          <aside className="cat-rail" role="tablist" aria-label="Departments">
            {categories.map((cat) => {
              const isActive = cat.slug === activeCategory.slug;
              return (
                <button
                  key={cat._id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cat-rail__item ${
                    isActive ? "is-active" : ""
                  }`.trim()}
                  onClick={() => setActiveSlug(cat.slug)}
                >
                  <div className="cat-rail__thumb">
                    {cat.image ? (
                      <img
                        src={urlFor(cat.image)
                          .width(120)
                          .height(120)
                          .fit("crop")
                          .auto("format")
                          .url()}
                        alt={cat.name}
                        loading="lazy"
                      />
                    ) : (
                      <span className="cat-rail__icon">
                        {cat.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <span className="cat-rail__label">{cat.name}</span>
                </button>
              );
            })}
          </aside>

          {/* Right Content Panel */}
          <div className="cat-panel" role="tabpanel">
            <Link
              to={`/category/${activeCategory.slug}`}
              className="cat-banner"
            >
              {activeCategory.image ? (
                <img
                  src={urlFor(activeCategory.image)
                    .width(900)
                    .height(420)
                    .fit("crop")
                    .auto("format")
                    .url()}
                  alt={activeCategory.name}
                  className="cat-banner__img"
                />
              ) : (
                <div className="cat-banner__fallback" />
              )}
              <div className="cat-banner__overlay" />
              <div className="cat-banner__content">
                <h2 className="cat-banner__title">{activeCategory.name}</h2>
                <span className="cat-banner__count">
                  {activeCategory.productCount || 0} finds
                </span>
                {activeCategory.description && (
                  <p className="cat-banner__desc">
                    {activeCategory.description}
                  </p>
                )}
                <span className="cat-banner__cta">
                  <span>Explore {activeCategory.name}</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {previews.length > 0 && (
              <div className="cat-previews">
                <h3 className="cat-previews__heading">
                  Popular in {activeCategory.name}
                </h3>
                <div className="cat-previews__grid">
                  {previews.map((item) => (
                    <Link
                      key={item._id}
                      to={`/product/${item.slug}`}
                      className="cat-tile"
                    >
                      <div className="cat-tile__media">
                        {item.image ? (
                          <img
                            src={urlFor(item.image)
                              .width(360)
                              .height(360)
                              .fit("crop")
                              .auto("format")
                              .url()}
                            alt={item.image.alt || item.name}
                            loading="lazy"
                          />
                        ) : (
                          <div className="cat-tile__placeholder">No image</div>
                        )}
                      </div>
                      <div className="cat-tile__info">
                        <span className="cat-tile__name">{item.name}</span>
                        {typeof item.price === "number" && (
                          <span className="cat-tile__price">
                            {formatMoney(item.price, item.currency || "NPR")}
                          </span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <Link
              to={`/category/${activeCategory.slug}`}
              className="cat-panel__all-btn"
            >
              <span>
                View All {activeCategory.name} Finds (
                {activeCategory.productCount || 0})
              </span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
