import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./EditorialPage.css";

export default function AffiliateDisclosure() {
  return (
    <main className="section">
      <SEO
        title="Affiliate Disclosure"
        description="How PickSathi earns commission through affiliate links at no extra cost to you."
      />
      <Reveal className="container editorial-page__container">
        <span className="eyebrow">Transparency</span>
        <h1 className="heading-lg editorial-page__title">
          Affiliate Disclosure
        </h1>
        <p className="body-lead editorial-page__lead">
          PickSathi is a reader-supported product discovery platform built on
          honesty and clarity.
        </p>

        <Reveal delay={1} className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">How affiliate links work</h2>
            <p className="body-sm">
              When you click a merchant link on PickSathi—such as a Visit Store
              button—and complete a qualifying purchase, PickSathi may earn a
              small affiliate commission. This does not add any extra cost to
              you.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Editorial independence</h2>
            <p className="body-sm">
              Commission rates do not dictate what we feature. Products are
              chosen because they are useful, interesting, or worth checking out
              for shoppers in Nepal.
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Pricing accuracy</h2>
            <p className="body-sm">
              Prices shown on PickSathi are checked periodically, but merchants
              frequently update discounts, stock, and delivery fees. Always
              verify the final price on the retailer’s checkout page before
              purchasing.
            </p>
          </div>
        </Reveal>
      </Reveal>
    </main>
  );
}
