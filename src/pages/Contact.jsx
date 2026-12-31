import { Link } from "react-router-dom";
import { Mail, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "../lib/siteConfig";
import Reveal from "../components/Reveal/Reveal";
import SEO from "../components/SEO/SEO";
import "./EditorialPage.css";

export default function Contact() {
  return (
    <main className="section">
      <SEO
        title="Contact"
        description="Get in touch with PickSathi for questions, feedback, or partnerships."
      />
      <Reveal className="container editorial-page__container">
        <span className="eyebrow">Get in Touch</span>
        <h1 className="heading-lg editorial-page__title">Contact PickSathi</h1>
        <p className="body-lead editorial-page__lead">
          Have a product worth featuring, spotted an outdated price, or want to
          collaborate?
        </p>

        <Reveal delay={1} className="surface-card editorial-page__card">
          <div className="editorial-page__block">
            <h2 className="heading-md">Email</h2>
            <p className="body-sm">
              For general questions, price corrections, or feedback, send us an
              email directly:
            </p>
            <p style={{ marginTop: "0.75rem" }}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="btn btn--outline"
              >
                <Mail size={16} /> {SITE_CONFIG.email}
              </a>
            </p>
          </div>

          <div className="editorial-page__block">
            <h2 className="heading-md">Social Channels</h2>
            <p className="body-sm">
              You can also reach us directly through our official PickSathi
              pages for quick feedback, product tips, and questions.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                marginTop: "0.75rem",
              }}
            >
              {SITE_CONFIG.social.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  {item.label} <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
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
        </Reveal>
      </Reveal>
    </main>
  );
}
