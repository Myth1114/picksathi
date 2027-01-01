import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Search, Menu, X, ArrowUpRight, ArrowRight, Heart } from "lucide-react";
import "./Layout.css";
import { analytics } from "../../lib/analytics";
import { SITE_CONFIG } from "../../lib/siteConfig";

import { useSaved } from "../../lib/useSaved";

const PRIMARY_LINKS = [
  { to: "/explore", label: "Explore", num: "01" },
  { to: "/categories", label: "Categories", num: "02" },
  { to: "/collections", label: "Collections", num: "03" },
  { to: "/guides", label: "Guides", num: "04" },
  { to: "/about", label: "About", num: "05" },
];

export default function Layout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { savedSlugs } = useSaved();
  const savedCount = savedSlugs.length;
  const navigate = useNavigate();
  const location = useLocation();
  // Scroll to top smoothly on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    analytics.pageView({ path: location.pathname, title: document.title });
  }, [location.pathname]);
  const closeDrawer = () => setDrawerOpen(false);

  // Lock body scroll & close on Escape while drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    setSearch("");
    closeDrawer();
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-logo" onClick={closeDrawer}>
            PickSathi<span className="site-logo__dot">.</span>
          </Link>

          <nav className="site-nav" aria-label="Primary">
            {PRIMARY_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} className="site-nav__link">
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <form onSubmit={handleSearch} className="header-search">
              <Search size={15} className="header-search__icon" />
              <input
                type="search"
                className="header-search__input"
                placeholder="Search finds..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </form>
            <Link
              to="/saved"
              className="nav-saved-link"
              aria-label={`Saved finds (${savedCount})`}
            >
              <Heart size={16} className="nav-saved-link__icon" />
              <span className="nav-saved-link__label">Saved</span>
              {savedCount > 0 && (
                <span className="nav-saved-badge">{savedCount}</span>
              )}
            </Link>
            <button
              type="button"
              className="drawer-trigger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-In Right Drawer */}
      <div
        className={`drawer-backdrop ${drawerOpen ? "is-open" : ""}`}
        onClick={closeDrawer}
        aria-hidden={!drawerOpen}
      />

      <aside
        id="mobile-nav-drawer"
        className={`side-drawer ${drawerOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="side-drawer__header">
          <Link to="/" className="site-logo" onClick={closeDrawer}>
            PickSathi<span className="site-logo__dot">.</span>
          </Link>
          <button
            type="button"
            className="side-drawer__close"
            onClick={closeDrawer}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSearch} className="drawer-search">
          <Search size={16} className="drawer-search__icon" />
          <input
            type="search"
            className="drawer-search__input"
            placeholder="Search products, brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />
        </form>

        <nav className="drawer-nav" aria-label="Drawer navigation">
          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="drawer-nav__link"
              onClick={closeDrawer}
            >
              <span className="drawer-nav__num">{item.num}</span>
              <span className="drawer-nav__label">{item.label}</span>
              <ArrowRight size={18} className="drawer-nav__arrow" />
            </NavLink>
          ))}

          <NavLink
            to="/saved"
            className="drawer-nav__link"
            onClick={closeDrawer}
          >
            <span className="drawer-nav__num">06</span>
            <span className="drawer-nav__label drawer-nav__label--saved">
              Saved
              {savedCount > 0 && (
                <span className="nav-saved-badge">{savedCount}</span>
              )}
            </span>
            <ArrowRight size={18} className="drawer-nav__arrow" />
          </NavLink>
        </nav>

        <div className="side-drawer__footer">
          <span className="footer-col__label">Info &amp; Trust</span>
          <div className="drawer-secondary-links">
            <Link to="/contact" onClick={closeDrawer}>
              Contact
            </Link>
            <Link to="/advertise" onClick={closeDrawer}>
              Advertise
            </Link>
            <Link to="/affiliate-disclosure" onClick={closeDrawer}>
              Disclosure
            </Link>
            <Link to="/privacy-policy" onClick={closeDrawer}>
              Privacy
            </Link>
            <Link to="/terms" onClick={closeDrawer}>
              Terms
            </Link>
          </div>
          <p className="drawer-tagline">
            Discover. Compare. Choose. — Curated in Nepal.
          </p>
        </div>
      </aside>

      <div className="site-main" key={location.pathname}>
        {children}
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__top">
            <div className="footer-brand">
              <Link to="/" className="site-logo site-logo--footer">
                PickSathi<span className="site-logo__dot">.</span>
              </Link>
              <p className="footer-brand__tagline">
                Discover. Compare. Choose. A calm, curated product discovery
                companion for everyday shoppers in Nepal.
              </p>
              <div className="footer-socials" aria-label="Social links">
                {SITE_CONFIG.social.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="footer-social-link"
                >
                  Email
                </a>
              </div>
            </div>

            <div className="footer-col">
              <span className="footer-col__label">Discover</span>
              <ul className="footer-links">
                <li>
                  <Link to="/explore">Explore All</Link>
                </li>
                <li>
                  <Link to="/categories">Categories</Link>
                </li>
                <li>
                  <Link to="/collections">Collections</Link>
                </li>

                <li>
                  <Link to="/guides">Buying Guides</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col__label">Company</span>
              <ul className="footer-links">
                <li>
                  <Link to="/about">About PickSathi</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/advertise">Advertise &amp; Partner</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col__label">Transparency</span>
              <ul className="footer-links">
                <li>
                  <Link to="/affiliate-disclosure">Affiliate Disclosure</Link>
                </li>
                <li>
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/terms">Terms of Use</Link>
                </li>
                <li>
                  <Link to="/explore" className="footer-cta-link">
                    Latest Finds <ArrowUpRight size={14} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p className="footer-disclosure">
              PickSathi may earn a commission when you purchase through
              affiliate links at no extra cost to you.
            </p>
            <span className="footer-copy">
              © {new Date().getFullYear()} PickSathi • Curated in Nepal
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
