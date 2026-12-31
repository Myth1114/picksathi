export default function InfoPage({ eyebrow, title, lead, children }) {
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 780 }}>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="heading-lg" style={{ marginBottom: "1rem" }}>
          {title}
        </h1>
        {lead && (
          <p className="body-lead" style={{ marginBottom: "2rem" }}>
            {lead}
          </p>
        )}
        <div className="surface-card" style={{ padding: "1.75rem" }}>
          {children}
        </div>
      </div>
    </main>
  );
}
