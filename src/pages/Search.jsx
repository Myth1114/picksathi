import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Search as SearchIcon } from "lucide-react";
import { sanityClient } from "../lib/sanity";
import { SEARCH_PRODUCTS_QUERY } from "../lib/queries";
import ProductCard from "../components/ProductCard/ProductCard";
import "./Search.css";
import SEO from "../components/SEO/SEO";

export default function Search() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const q = (searchParams.get("q") || "").trim();

  const [input, setInput] = useState(q);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setInput(q);
    if (!q) {
      setResults([]);
      return;
    }
    setLoading(true);
    sanityClient
      .fetch(SEARCH_PRODUCTS_QUERY, { term: `*${q}*` })
      .then(setResults)
      .finally(() => setLoading(false));
  }, [q]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    navigate(`/search?q=${encodeURIComponent(input.trim())}`);
  };

  return (
    <main className="section">
      <SEO
        title={query ? `Search: ${query}` : "Search Finds"}
        description="Search PickSathi for curated products, brands, and categories in Nepal."
      />
      <div className="container">
        <span className="eyebrow">Search</span>
        <h1 className="heading-lg search-page__title">
          {q ? `Results for “${q}”` : "Search PickSathi"}
        </h1>

        <form onSubmit={handleSubmit} className="search-page__form">
          <div className="search-page__field">
            <SearchIcon size={18} className="search-page__icon" />
            <input
              type="search"
              className="search-page__input"
              placeholder="Search products, brands, or categories..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn--primary">
            Search
          </button>
        </form>

        {!q ? (
          <p className="body-lead">
            Enter a product name, brand, or category to start searching.
          </p>
        ) : loading ? (
          <p className="state-message">Searching discoveries...</p>
        ) : results.length === 0 ? (
          <div className="search-page__empty surface-card">
            <h2 className="heading-md">No matches found for “{q}”</h2>
            <p className="body-sm">
              Try a shorter keyword or browse all curated categories instead.
            </p>
            <div className="search-page__empty-actions">
              <Link to="/explore" className="btn btn--primary">
                Explore All
              </Link>
              <Link to="/categories" className="btn btn--outline">
                Browse Categories
              </Link>
            </div>
          </div>
        ) : (
          <>
            <p className="body-sm search-page__count">
              Showing {results.length}{" "}
              {results.length === 1 ? "result" : "results"}
            </p>
            <div className="grid-products">
              {results.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
