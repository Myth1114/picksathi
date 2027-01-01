import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { sanityClient } from "../lib/sanity";
import { CATEGORY_DETAIL_QUERY } from "../lib/queries";
import ProductCard from "../components/ProductCard/ProductCard";
import "./CategoryDetail.css";
import SEO from "../components/SEO/SEO";
import { ProductCardSkeletonGrid } from "../components/Skeleton/Skeleton";
import { useCompare } from "../lib/useCompare";
export default function CategoryDetail() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isCompared, toggleCompare } = useCompare();
  useEffect(() => {
    setLoading(true);
    sanityClient
      .fetch(CATEGORY_DETAIL_QUERY, { slug })
      .then(setCategory)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <ProductCardSkeletonGrid count="{6}" />;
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
    <main className="section">
      <SEO
        title={category?.name || "Category"}
        description={
          category?.description ||
          `Explore curated ${category?.name || ""} finds on PickSathi.`
        }
      />
      <div className="container">
        <Link to="/categories" className="category-detail__back">
          <ArrowLeft size={16} /> All Categories
        </Link>

        <span className="eyebrow">Category</span>
        <h1 className="heading-lg category-detail__title">{category.name}</h1>
        {category.description && (
          <p className="body-lead category-detail__lead">
            {category.description}
          </p>
        )}

        {category.products?.length > 0 ? (
          <div className="grid-products">
            {category.products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isCompared={isCompared(product.slug)}
                onCompareToggle={(item) => toggleCompare(item.slug)}
              />
            ))}
          </div>
        ) : (
          <p className="state-message">No products in {category.name} yet.</p>
        )}
      </div>
    </main>
  );
}
