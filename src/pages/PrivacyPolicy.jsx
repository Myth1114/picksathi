import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./EditorialPage.css";

export default function PrivacyPolicy() {
  return (
    <main className="section">
      <SEO
        title="Privacy Policy"
        description="Read how PickSathi handles privacy and non-personal analytics."
      />
      <Reveal className="container editorial-page__container">
        <span className="eyebrow">Legal</span>
        <h1 className="heading-lg editorial-page__title">Privacy Policy</h1>
        <p className="body-lead editorial-page__lead">
          How PickSathi handles basic site analytics and visitor privacy.
        </p>

        <Reveal delay={1} className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">No accounts or payment data</h2>
            <p className="body-sm">
              PickSathi does not require you to create an account, and we do not
              collect or store payment details, shipping addresses, or order
              histories.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Third-party merchants</h2>
            <p className="body-sm">
              When you click through to a merchant website (such as Daraz or
              another partner store), that purchase takes place directly on
              their platform and is governed by their own privacy policy and
              terms.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Basic analytics</h2>
            <p className="body-sm">
              We may use lightweight, privacy-friendly analytics to understand
              which categories, collections, and products are most helpful so we
              can improve what we curate.
            </p>
          </div>
        </Reveal>
      </Reveal>
    </main>
  );
}
