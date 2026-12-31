import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { COLLECTION_DETAIL_QUERY } from "../lib/queries";
import ProductCard from "../components/ProductCard/ProductCard";
import "./CollectionDetail.css";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";

export default function CollectionDetail() {
  const { slug } = useParams();
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    sanityClient
      .fetch(COLLECTION_DETAIL_QUERY, { slug })
      .then(setCollection)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p className="state-message">Loading collection...</p>;
  if (!collection) {
    return (
      <main className="section">
        <SEO
          title={collection?.title || "Collection"}
          description={
            collection?.introduction ||
            "A curated product collection on PickSathi."
          }
          image={
            collection?.coverImage
              ? urlFor(collection.coverImage)
                  .width(1200)
                  .height(630)
                  .fit("crop")
                  .url()
              : undefined
          }
        />
        <div className="container state-message">
          <p>Collection not found.</p>
          <Link to="/collections" className="btn btn--outline">
            Back to Collections
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <Reveal className="container">
        <Link to="/collections" className="collection-detail__back">
          <ArrowLeft size={16} /> All Collections
        </Link>

        <div className="collection-detail__hero">
          <div className="collection-detail__copy">
            <span className="eyebrow">
              {collection.category?.name || "Curated Collection"}
            </span>
            <h1 className="heading-lg collection-detail__title">
              {collection.title}
            </h1>
            {(collection.intro || collection.description) && (
              <p className="body-lead">
                {collection.intro || collection.description}
              </p>
            )}
          </div>
          {collection.coverImage && (
            <div className="collection-detail__cover">
              <img
                src={urlFor(collection.coverImage)
                  .width(800)
                  .height(520)
                  .fit("crop")
                  .auto("format")
                  .url()}
                alt={collection.title}
              />
            </div>
          )}
        </div>

        {collection.products?.length > 0 ? (
          <div className="grid-products">
            {collection.products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <p className="state-message">
            No products have been added to this collection yet.
          </p>
        )}
      </Reveal>
    </main>
  );
}
