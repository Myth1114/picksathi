import { Link } from "react-router-dom";
import "./EditorialPage.css";

export default function Contact() {
  return (
    <main className="section">
      <div className="container editorial-page__container">
        <span className="eyebrow">Get in Touch</span>
        <h1 className="heading-lg editorial-page__title">Contact PickSathi</h1>
        <p className="body-lead editorial-page__lead">
          Have a product worth featuring, spotted an outdated price, or want to
          collaborate?
        </p>

        <div className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">Social Channels</h2>
            <p className="body-sm">
              You can reach us directly through our official PickSathi pages on
              Instagram, Facebook, and TikTok for quick feedback, product tips,
              and questions.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Brand &amp; Partnership Enquiries</h2>
            <p className="body-sm">
              For featured collections, product submissions, or brand
              collaborations, visit our partnerships page to learn how we work
              with merchants and brands.
            </p>
          </div>

          <div className="editorial-page__actions">
            <Link to="/advertise" className="btn btn--primary">
              Partnerships
            </Link>
            <Link to="/explore" className="btn btn--outline">
              Back to Explore
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
