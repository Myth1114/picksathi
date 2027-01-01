import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { ALL_COLLECTIONS_QUERY } from "../lib/queries";
import "./Collections.css";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import { EditorialListSkeleton } from "../components/Skeleton/Skeleton";

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(ALL_COLLECTIONS_QUERY)
      .then(setCollections)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="section">
      <SEO
        title="Collections"
        description="Handpicked product collections organized by theme, occasion, and NPR budget."
      />
      <Reveal className="container">
        <span className="eyebrow">Curated Lists</span>
        <h1 className="heading-lg collections-page__title">Collections</h1>
        <p className="body-lead collections-page__lead">
          Hand-picked product sets built around real budgets, setups, and
          everyday needs in Nepal.
        </p>

        {loading ? (
          <EditorialListSkeleton count="{3}" />
        ) : collections.length === 0 ? (
          <p className="state-message">
            No collections published yet. Add your first one in Sanity Studio.
          </p>
        ) : (
          <div className="collections-grid">
            {collections.map((col) => (
              <Link
                key={col._id}
                to={`/collection/${col.slug}`}
                className="surface-card surface-card--interactive collection-card"
              >
                <div className="collection-card__media">
                  {col.coverImage ? (
                    <img
                      src={urlFor(col.coverImage)
                        .width(700)
                        .height(440)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      alt={col.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="collection-card__placeholder">
                      {col.title.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="collection-card__body">
                  <div className="collection-card__meta">
                    <span>{col.category?.name || "Curated List"}</span>
                    <span className="badge badge--soft">
                      {col.productCount || 0} picks
                    </span>
                  </div>
                  <h2 className="heading-md">{col.title}</h2>
                  {col.description && (
                    <p className="body-sm">{col.description}</p>
                  )}
                  <span className="collection-card__cta">
                    View collection <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Reveal>
    </main>
  );
}
