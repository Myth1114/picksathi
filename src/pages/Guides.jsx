import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { ALL_GUIDES_QUERY } from "../lib/queries";
import "./Guides.css";
import { EditorialListSkeleton } from "../components/Skeleton/Skeleton";

export default function Guides() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    sanityClient
      .fetch(ALL_GUIDES_QUERY)
      .then(setGuides)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="section">
      <div className="container">
        <span className="eyebrow">Editorial</span>
        <h1 className="heading-lg guides-page__title">Buying Guides</h1>
        <p className="body-lead guides-page__lead">
          Practical, honest guides to help you pick the right products in Nepal
          without guessing.
        </p>

        {loading ? (
          <EditorialListSkeleton count="{3}" />
        ) : guides.length === 0 ? (
          <p className="state-message">
            No buying guides published yet. Add your first one in Sanity Studio.
          </p>
        ) : (
          <div className="guides-grid">
            {guides.map((guide) => (
              <Link
                key={guide._id}
                to={`/guides/${guide.slug}`}
                className="surface-card surface-card--interactive guide-card"
              >
                <div className="guide-card__media">
                  {guide.featuredImage ? (
                    <img
                      src={urlFor(guide.featuredImage)
                        .width(700)
                        .height(440)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      alt={guide.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="guide-card__placeholder">Guide</div>
                  )}
                </div>
                <div className="guide-card__body">
                  {guide.publishedAt && (
                    <span className="guide-card__date">
                      {new Date(guide.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  )}
                  <h2 className="heading-md">{guide.title}</h2>
                  {guide.excerpt && <p className="body-sm">{guide.excerpt}</p>}
                  <span className="guide-card__cta">
                    Read guide <ArrowRight size={14} />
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
