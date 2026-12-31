import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./NotFound.css";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";

export default function NotFound() {
  return (
    <main className="section">
      <SEO
        title="Page Not Found"
        description="This page could not be found on PickSathi."
      />
      <Reveal className="container not-found">
        <span className="eyebrow">Error 404</span>
        <h1 className="heading-xl not-found__title">Page not found.</h1>
        <p className="body-lead not-found__lead">
          The page you’re looking for may have moved, been removed, or the link
          might be mistyped.
        </p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            Back to Home <ArrowRight size={16} />
          </Link>
          <Link to="/explore" className="btn btn--outline">
            Explore Finds
          </Link>
        </div>
      </Reveal>
    </main>
  );
}
