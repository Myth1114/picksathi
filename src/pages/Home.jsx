import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { sanityClient, urlFor } from "../lib/sanity";
import { HOME_QUERY } from "../lib/queries";
import { useCompare } from "../lib/useCompare";
import ProductCard from "../components/ProductCard/ProductCard";
import "./Home.css";
import HeroSection from "../components/Hero/HeroSection";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import { HomeSkeleton } from "../components/Skeleton/Skeleton";

export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const { isCompared, toggleCompare } = useCompare();
  useEffect(() => {
    sanityClient
      .fetch(HOME_QUERY)
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <HomeSkeleton />;
  if (!data) return <p className="state-message">Curating discoveries...</p>;
  const heroProducts =
    data.featuredProducts?.length > 0
      ? data.featuredProducts
      : data.recentProducts;
  return (
    <main>
      <SEO
        title="Discover better products. Make smarter choices."
        description="A calm, curated product discovery companion for everyday shoppers in Nepal. Explore verified finds, collections, and buying guides."
      />
      <HeroSection products={heroProducts} />

      {/* 1. Featured Categories */}
      {data.categories?.length > 0 && (
        <section className="section section--alt">
          <Reveal className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">Shop by department</span>
                <h2 className="heading-lg">Featured Categories</h2>
              </div>
              <Link to="/categories" className="link-editorial">
                All categories <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid-categories">
              {data.categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/category/${cat.slug}`}
                  className="surface-card surface-card--interactive category-chip"
                >
                  {cat.image && (
                    <img
                      src={urlFor(cat.image)
                        .width(120)
                        .height(120)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      alt={cat.name}
                      className="category-chip__img"
                    />
                  )}
                  <span className="heading-md category-chip__name">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* 2. Editor's Picks */}
      {data.featuredProducts?.length > 0 && (
        <section className="section">
          <Reveal className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">Handpicked by PickSathi</span>
                <h2 className="heading-lg">Editor’s Picks</h2>
              </div>
              <Link to="/explore" className="link-editorial">
                View all <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid-products">
              {data.featuredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isCompared={isCompared(product.slug)}
                  onCompareToggle={(item) => toggleCompare(item.slug)}
                />
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* 3. Recent Discoveries */}
      {data.recentProducts?.length > 0 && (
        <section className="section section--alt">
          <Reveal className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">Just added</span>
                <h2 className="heading-lg">Recent Discoveries</h2>
              </div>
              <Link to="/explore" className="link-editorial">
                Explore catalogue <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid-products">
              {data.recentProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isCompared={isCompared(product.slug)}
                  onCompareToggle={(item) => toggleCompare(item.slug)}
                />
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* 4. Curated Collections */}
      {data.collections?.length > 0 && (
        <section className="section">
          <Reveal className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">Themed lists</span>
                <h2 className="heading-lg">Curated Collections</h2>
              </div>
              <Link to="/collections" className="link-editorial">
                All collections <ArrowRight size={15} />
              </Link>
            </div>
            <div className="home-editorial-grid">
              {data.collections.map((col) => (
                <Link
                  key={col._id}
                  to={`/collection/${col.slug}`}
                  className="surface-card surface-card--interactive home-editorial-card"
                >
                  {col.coverImage && (
                    <img
                      src={urlFor(col.coverImage)
                        .width(640)
                        .height(400)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      alt={col.title}
                      className="home-editorial-card__img"
                    />
                  )}
                  <div className="home-editorial-card__body">
                    <span className="eyebrow">
                      {col.category?.name || "Collection"}
                    </span>
                    <h3 className="heading-md">{col.title}</h3>
                    {col.description && (
                      <p className="body-sm">{col.description}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* 5. Buying Guides */}
      {data.guides?.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <div className="section__header">
              <div>
                <span className="eyebrow">Editorial</span>
                <h2 className="heading-lg">Buying Guides</h2>
              </div>
              <Link to="/guides" className="link-editorial">
                All guides <ArrowRight size={15} />
              </Link>
            </div>
            <div className="home-editorial-grid">
              {data.guides.map((guide) => (
                <Link
                  key={guide._id}
                  to={`/guides/${guide.slug}`}
                  className="surface-card surface-card--interactive home-editorial-card"
                >
                  {guide.featuredImage && (
                    <img
                      src={urlFor(guide.featuredImage)
                        .width(640)
                        .height(400)
                        .fit("crop")
                        .auto("format")
                        .url()}
                      alt={guide.title}
                      className="home-editorial-card__img"
                    />
                  )}
                  <div className="home-editorial-card__body">
                    <span className="eyebrow">Guide</span>
                    <h3 className="heading-md">{guide.title}</h3>
                    {guide.excerpt && (
                      <p className="body-sm">{guide.excerpt}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
