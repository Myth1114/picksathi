import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./EditorialPage.css";

export default function Terms() {
  return (
    <main className="section">
      <SEO
        title="Terms of Use"
        description="Terms and conditions for using PickSathi."
      />
      <Reveal className="container editorial-page__container">
        <span className="eyebrow">Legal</span>
        <h1 className="heading-lg editorial-page__title">Terms of Use</h1>
        <p className="body-lead editorial-page__lead">
          Basic terms for browsing and using PickSathi.
        </p>

        <Reveal delay={1} className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">Product information</h2>
            <p className="body-sm">
              PickSathi provides curated product discovery content for
              informational purposes. Prices, specifications, and stock
              availability can change on merchant websites without notice.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">External links</h2>
            <p className="body-sm">
              Orders, warranties, returns, and customer support are handled
              solely by the third-party retailer where you complete your
              purchase.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Updates</h2>
            <p className="body-sm">
              We may update these terms as PickSathi grows and introduces new
              collections, guides, or features.
            </p>
          </div>
        </Reveal>
      </Reveal>
    </main>
  );
}
