import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PortableText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { GUIDE_DETAIL_QUERY } from "../lib/queries";
import ProductCard from "../components/ProductCard/ProductCard";

import "./GuideDetail.css";
import { GuideDetailSkeleton } from "../components/Skeleton/Skeleton";

export default function GuideDetail() {
  const { slug } = useParams();
  const [guide, setGuide] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    sanityClient
      .fetch(GUIDE_DETAIL_QUERY, { slug })
      .then(setGuide)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <GuideDetailSkeleton />;
  if (!guide) {
    return (
      <main className="section">
        <div className="container state-message">
          <p>Guide not found.</p>
          <Link to="/guides" className="btn btn--outline">
            Back to Guides
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <article className="container guide-detail__article">
        <Link to="/guides" className="guide-detail__back">
          <ArrowLeft size={16} /> All Guides
        </Link>

        <span className="eyebrow">
          Buying Guide
          {guide.publishedAt &&
            ` • ${new Date(guide.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`}
        </span>
        <h1 className="heading-lg guide-detail__title">{guide.title}</h1>
        {guide.excerpt && (
          <p className="body-lead guide-detail__excerpt">{guide.excerpt}</p>
        )}

        {guide.featuredImage && (
          <div className="guide-detail__hero">
            <img
              src={urlFor(guide.featuredImage)
                .width(1100)
                .height(620)
                .fit("crop")
                .auto("format")
                .url()}
              alt={guide.title}
            />
          </div>
        )}

        <div className="guide-detail__prose">
          <PortableText value={guide.body || []} />
        </div>
      </article>

      {guide.relatedProducts?.length > 0 && (
        <section className="container guide-detail__related">
          <span className="eyebrow">Mentioned in this guide</span>
          <h2 className="heading-lg guide-detail__related-title">
            Related Finds
          </h2>
          <div className="grid-products">
            {guide.relatedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
