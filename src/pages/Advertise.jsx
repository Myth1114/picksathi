import { Link } from "react-router-dom";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./EditorialPage.css";

export default function Advertise() {
  return (
    <main className="section">
      <SEO
        title="Advertise & Partner"
        description="Partner with PickSathi for transparent product discovery campaigns."
      />
      <Reveal className="container editorial-page__container">
        <span className="eyebrow">Partnerships</span>
        <h1 className="heading-lg editorial-page__title">
          Advertise &amp; Partner
        </h1>
        <p className="body-lead editorial-page__lead">
          Brand partnerships, featured collections, and sponsored shopping
          guides built for shoppers in Nepal.
        </p>

        <Reveal delay={1} className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">Ways to collaborate</h2>
            <ul className="editorial-page__list">
              <li>Featured product placements in curated collections</li>
              <li>
                Sponsored buying guides written with clear value for shoppers
              </li>
              <li>
                Multi-channel highlights across PickSathi web, Instagram,
                Facebook, and TikTok
              </li>
            </ul>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Our sponsorship rule</h2>
            <p className="body-sm">
              All sponsored placements are clearly labeled. Paid partnerships
              never secretly influence our editorial picks.
            </p>
          </div>

          <div className="editorial-page__actions">
            <Link to="/contact" className="btn btn--primary">
              Get in Touch
            </Link>
            <Link to="/about" className="btn btn--outline">
              About PickSathi
            </Link>
          </div>
        </Reveal>
      </Reveal>
    </main>
  );
}
