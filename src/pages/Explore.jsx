import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { sanityClient } from "../lib/sanity";
import { ALL_PRODUCTS_QUERY } from "../lib/queries";
import { analytics } from "../lib/analytics";
import ProductCard from "../components/ProductCard/ProductCard";
import SEO from "../components/SEO/SEO";
import Reveal from "../components/Reveal/Reveal";
import { useCompare } from "../lib/useCompare";
import "./Explore.css";
import { ExploreSkeleton } from "../components/Skeleton/Skeleton";

const PRICE_RANGES = [
  { value: "all", label: "Price: Any" },
  { value: "0-1500", label: "Under NPR 1,500" },
  { value: "1500-5000", label: "NPR 1,500 – 5,000" },
  { value: "5000-15000", label: "NPR 5,000 – 15,000" },
  { value: "15000-plus", label: "Above NPR 15,000" },
];

export default function Explore() {
  const { slug: categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const query = searchParams.get("q") || "";
  const activeCategory = searchParams.get("category") || categorySlug || "all";
  const activeMerchant = searchParams.get("merchant") || "all";
  const priceRange = searchParams.get("price") || "all";
  const sort = searchParams.get("sort") || "recent";
  const { isCompared, toggleCompare } = useCompare();
  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    const trimmed = typeof value === "string" ? value.trim() : value;

    if (
      !trimmed ||
      trimmed === "all" ||
      (key === "sort" && trimmed === "recent")
    ) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setSearchParams(next, { replace: true });
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    sanityClient
      .fetch(ALL_PRODUCTS_QUERY)
      .then((data) => {
        if (!active) return;
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!active) return;
        setError("Could not load products right now. Please try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      if (p.category?.slug) map.set(p.category.slug, p.category.name);
    });
    return Array.from(map.entries());
  }, [products]);

  const merchants = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.lowestOffer?.merchant) set.add(p.lowestOffer.merchant);
    });
    return Array.from(set).sort();
  }, [products]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (activeCategory !== "all") {
      list = list.filter((p) => p.category?.slug === activeCategory);
    }

    if (activeMerchant !== "all") {
      list = list.filter((p) => p.lowestOffer?.merchant === activeMerchant);
    }

    if (priceRange !== "all") {
      list = list.filter((p) => {
        const price = p.lowestOffer?.price;
        if (typeof price !== "number") return false;
        if (priceRange === "0-1500") return price < 1500;
        if (priceRange === "1500-5000") return price >= 1500 && price <= 5000;
        if (priceRange === "5000-15000") return price > 5000 && price <= 15000;
        if (priceRange === "15000-plus") return price > 15000;
        return true;
      });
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
  }, [products, activeCategory, activeMerchant, priceRange, query, sort]);

  // Track non-empty search queries (debounced)
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed || loading) return;
    const timer = setTimeout(() => {
      analytics.search({ query: trimmed, resultCount: filtered.length });
    }, 600);
    return () => clearTimeout(timer);
  }, [query, filtered.length, loading]);

  const hasActiveFilters =
    activeCategory !== "all" ||
    activeMerchant !== "all" ||
    priceRange !== "all" ||
    query.trim() !== "";

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const pageTitle =
    activeCategory === "all"
      ? "Explore Discoveries"
      : categories.find(([s]) => s === activeCategory)?.[1] ||
        activeCategory.replace(/-/g, " ");

  return (
    <main className="section">
      <SEO
        title={activeCategory === "all" ? "Explore Finds" : pageTitle}
        description="Browse curated everyday products, gadgets, and lifestyle finds verified for shoppers in Nepal."
      />
      <Reveal className="container">
        <span className="eyebrow">Catalogue</span>
        <h1 className="heading-lg explore__title">{pageTitle}</h1>
        <p className="body-lead explore__lead">
          Filter by category, merchant, or budget, and sort by verified price.
        </p>

        <div className="explore-controls">
          <input
            type="search"
            className="input-editorial explore-controls__search"
            placeholder="Filter by name, brand, or category..."
            value={query}
            onChange={(e) => updateFilter("q", e.target.value)}
            aria-label="Search products"
          />

          <select
            className="input-editorial explore-controls__sort"
            value={activeMerchant}
            onChange={(e) => updateFilter("merchant", e.target.value)}
            aria-label="Filter by merchant"
          >
            <option value="all">Merchant: All</option>
            {merchants.map((merchant) => (
              <option key={merchant} value={merchant}>
                {merchant}
              </option>
            ))}
          </select>

          <select
            className="input-editorial explore-controls__sort"
            value={priceRange}
            onChange={(e) => updateFilter("price", e.target.value)}
            aria-label="Filter by price range"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>

          <select
            className="input-editorial explore-controls__sort"
            value={sort}
            onChange={(e) => updateFilter("sort", e.target.value)}
            aria-label="Sort products"
          >
            <option value="recent">Sort: Recently Added</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        <div className="explore-controls" style={{ marginTop: "0.75rem" }}>
          <button
            type="button"
            className={`btn btn--outline ${
              activeCategory === "all" ? "is-active" : ""
            }`}
            onClick={() => updateFilter("category", "all")}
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
              onClick={() => updateFilter("category", slug)}
            >
              {name}
            </button>
          ))}
          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn--outline"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <ExploreSkeleton count="{6}" />
        ) : error ? (
          <p className="state-message">{error}</p>
        ) : filtered.length === 0 ? (
          <div className="state-message">
            <p>No products matched your filters.</p>
            <button
              type="button"
              className="btn btn--outline"
              onClick={clearFilters}
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <p
              className="body-lead"
              style={{ marginBottom: "1rem", fontSize: "0.9rem" }}
            >
              Showing {filtered.length}{" "}
              {filtered.length === 1 ? "discovery" : "discoveries"}
            </p>
            <div className="grid-products">
              {filtered.map((product) => (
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
