import { Link } from "react-router-dom";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./EditorialPage.css";

export default function About() {
  return (
    <main className="section">
      <SEO
        title="About PickSathi"
        description="Learn how PickSathi curates and verifies products for shoppers in Nepal."
      />
      <Reveal className="container editorial-page__container">
        <span className="eyebrow">Our Story</span>
        <h1 className="heading-lg editorial-page__title">About PickSathi</h1>
        <p className="body-lead editorial-page__lead">
          PickSathi means a shopping friend. We help everyday shoppers in Nepal
          discover useful, worthwhile products without digging through endless
          store listings.
        </p>

        <Reveal delay={1} className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">How we curate</h2>
            <p className="body-sm">
              Every product featured on PickSathi is selected for practical
              value, clarity, and relevance for shoppers in Nepal. We link
              directly to verified merchant listings so you can check live
              availability and complete your purchase safely.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">What guides us</h2>
            <ul className="editorial-page__list">
              <li>Discovery over noisy discount advertising</li>
              <li>Trust and transparency over commission rates</li>
              <li>Clear details and honest context before you click</li>
              <li>Curation over quantity</li>
            </ul>
          </div>

          <div className="editorial-page__actions">
            <Link to="/explore" className="btn btn--primary">
              Explore Finds
            </Link>
            <Link to="/affiliate-disclosure" className="btn btn--outline">
              Read Disclosure
            </Link>
          </div>
        </Reveal>
      </Reveal>
    </main>
  );
}
