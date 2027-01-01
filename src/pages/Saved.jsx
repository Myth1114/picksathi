import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { sanityClient } from "../lib/sanity";
import { ALL_PRODUCTS_QUERY } from "../lib/queries";
import { useSaved } from "../lib/useSaved";
import ProductCard from "../components/ProductCard/ProductCard";
import SEO from "../components/SEO/SEO";
import Reveal from "../components/Reveal/Reveal";
import { ProductCardSkeletonGrid } from "../components/Skeleton/Skeleton";
import { useCompare } from "../lib/useCompare";
export default function Saved() {
  const { savedSlugs, clearSaved } = useSaved();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isCompared, toggleCompare } = useCompare();
  useEffect(() => {
    let active = true;
    sanityClient
      .fetch(ALL_PRODUCTS_QUERY)
      .then((data) => {
        if (!active) return;
        setProducts(Array.isArray(data) ? data : []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const savedProducts = products.filter((p) => savedSlugs.includes(p.slug));

  return (
    <main className="section">
      <SEO
        title="Saved Finds"
        description="Your bookmarked PickSathi products saved on this device."
      />
      <Reveal className="container">
        <span className="eyebrow">Your List</span>
        <h1 className="heading-lg">Saved Finds</h1>
        <p className="body-lead" style={{ marginBottom: "1.5rem" }}>
          Products you&apos;ve bookmarked on this device. No account needed.
        </p>

        {loading ? (
          <ProductCardSkeletonGrid count="{6}" />
        ) : savedProducts.length === 0 ? (
          <div className="state-message">
            <p>You haven&apos;t saved any finds yet.</p>
            <Link
              to="/explore"
              className="btn btn--primary"
              style={{ marginTop: "1rem" }}
            >
              Explore Discoveries
            </Link>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "1rem",
              }}
            >
              <p className="body-sm">
                {savedProducts.length} saved{" "}
                {savedProducts.length === 1 ? "item" : "items"}
              </p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={clearSaved}
              >
                Clear all
              </button>
            </div>
            <div className="grid-products">
              {savedProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isCompared={isCompared(product.slug)}
                  onCompareToggle={(item) => toggleCompare(item.slug)}
                />
              ))}
            </div>
          </>
        )}
      </Reveal>
    </main>
  );
}
