import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { ALL_CATEGORIES_QUERY } from "../lib/queries";
import "./Categories.css";
import SEO from "../components/SEO/SEO";
import { CategoriesSkeleton } from "../components/Skeleton/Skeleton";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(ALL_CATEGORIES_QUERY)
      .then(setCategories)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="section">
      <SEO
        title="Categories"
        description="Explore PickSathi product categories to discover curated picks tailored to your needs."
      />
      <div className="container">
        <span className="eyebrow">Browse by Department</span>
        <h1 className="heading-lg categories-page__title">All Categories</h1>
        <p className="body-lead categories-page__lead">
          Explore curated finds organized by everyday needs—from desk gadgets to
          home essentials.
        </p>

        {loading ? (
          <CategoriesSkeleton count="{6}" />
        ) : categories.length === 0 ? (
          <p className="state-message">No categories published yet.</p>
        ) : (
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/category/${cat.slug}`}
                className="surface-card surface-card--interactive category-card"
              >
                <div className="category-card__media">
                  {cat.image ? (
                    <img
                      src={urlFor(cat.image)
                        .width(600)
                        .height(380)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      alt={cat.name}
                      loading="lazy"
                    />
                  ) : (
                    <div className="category-card__placeholder">
                      {cat.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="category-card__body">
                  <div className="category-card__top">
                    <h2 className="heading-md">{cat.name}</h2>
                    <span className="badge badge--soft">
                      {cat.productCount || 0} finds
                    </span>
                  </div>
                  {cat.description && (
                    <p className="body-sm">{cat.description}</p>
                  )}
                  <span className="category-card__cta">
                    Explore {cat.name} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
