import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("[PickSathi ErrorBoundary]", error, info);
    }
  }

  handleReload = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="section">
          <div
            className="container"
            style={{
              maxWidth: "560px",
              textAlign: "center",
              padding: "4rem 1.5rem",
            }}
          >
            <span className="eyebrow">Something went wrong</span>
            <h1 className="heading-lg" style={{ margin: "0.75rem 0 1rem" }}>
              We hit an unexpected snag
            </h1>
            <p className="body-lead" style={{ marginBottom: "2rem" }}>
              This page couldn&apos;t load properly. Refresh or head back to the
              homepage to keep exploring PickSathi.
            </p>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                onClick={this.handleReload}
                className="btn btn--primary"
              >
                Go to Homepage
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn btn--outline"
              >
                Reload Page
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
