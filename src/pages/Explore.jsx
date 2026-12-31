import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { sanityClient } from "../lib/sanity";
import { ALL_PRODUCTS_QUERY } from "../lib/queries";
import ProductCard from "../components/ProductCard/ProductCard";
import "./Explore.css";

export default function Explore() {
  const { slug: categorySlug } = useParams();
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [activeCategory, setActiveCategory] = useState(categorySlug || "all");
  const [sort, setSort] = useState("recent");

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    setActiveCategory(categorySlug || "all");
  }, [categorySlug]);

  useEffect(() => {
    sanityClient
      .fetch(ALL_PRODUCTS_QUERY)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      if (p.category?.slug) map.set(p.category.slug, p.category.name);
    });
    return Array.from(map.entries());
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category?.slug === activeCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.category?.name?.toLowerCase().includes(q)
      );
    }
    if (sort === "price_asc") {
      list.sort(
        (a, b) =>
          (a.lowestOffer?.price ?? Infinity) -
          (b.lowestOffer?.price ?? Infinity)
      );
    } else if (sort === "price_desc") {
      list.sort(
        (a, b) => (b.lowestOffer?.price ?? 0) - (a.lowestOffer?.price ?? 0)
      );
    }
    return list;
  }, [products, activeCategory, query, sort]);

  return (
    <main className="section">
      <div className="container">
        <span className="eyebrow">Catalogue</span>
        <h1 className="heading-lg explore__title">
          {activeCategory === "all"
            ? "Explore Discoveries"
            : activeCategory.replace(/-/g, " ")}
        </h1>
        <p className="body-lead explore__lead">
          Filter by category, search by name or brand, and sort by verified
          price.
        </p>

        <div className="explore-controls">
          <input
            type="search"
            className="input-editorial explore-controls__search"
            placeholder="Filter by name, brand, or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="input-editorial explore-controls__sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recent">Sort: Recently Added</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          <button
            type="button"
            className={`btn btn--outline ${
              activeCategory === "all" ? "is-active" : ""
            }`}
            onClick={() => setActiveCategory("all")}
          >
            All
          </button>
          {categories.map(([slug, name]) => (
            <button
              key={slug}
              type="button"
              className={`btn btn--outline ${
                activeCategory === slug ? "is-active" : ""
              }`}
              onClick={() => setActiveCategory(slug)}
            >
              {name}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="state-message">Loading products...</p>
        ) : filtered.length === 0 ? (
          <p className="state-message">
            No products matched your filters. Try clearing your search.
          </p>
        ) : (
          <div className="grid-products">
            {filtered.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
