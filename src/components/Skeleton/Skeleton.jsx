import "./Skeleton.css";

export function ProductCardSkeletonGrid({ count = 6 }) {
  return (
    <div
      className="skeleton-grid"
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-block skeleton-card__media" />
          <div className="skeleton-card__body">
            <div className="skeleton-block skeleton-card__meta" />
            <div className="skeleton-block skeleton-card__title" />
            <div className="skeleton-block skeleton-card__desc" />
            <div className="skeleton-card__footer">
              <div className="skeleton-block skeleton-card__price" />
              <div className="skeleton-block skeleton-card__btn" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <main className="skeleton-page" aria-busy="true" aria-label="Loading home">
      <section className="skeleton-hero">
        <div className="skeleton-hero__copy">
          <div className="skeleton-block skeleton-page__eyebrow" />
          <div className="skeleton-block skeleton-hero__headline" />
          <div className="skeleton-block skeleton-hero__headline skeleton-hero__headline--short" />
          <div className="skeleton-block skeleton-page__subtitle" />
          <div className="skeleton-hero__cta-row">
            <div className="skeleton-block skeleton-hero__cta" />
            <div className="skeleton-block skeleton-hero__cta" />
          </div>
        </div>
        <div className="skeleton-block skeleton-hero__visual" />
      </section>

      <section className="skeleton-section">
        <div className="skeleton-section__head">
          <div className="skeleton-block skeleton-section__title" />
          <div className="skeleton-block skeleton-section__link" />
        </div>
        <ProductCardSkeletonGrid count={3} />
      </section>

      <section className="skeleton-section">
        <div className="skeleton-section__head">
          <div className="skeleton-block skeleton-section__title" />
          <div className="skeleton-block skeleton-section__link" />
        </div>
        <div className="skeleton-categories">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-category-card">
              <div className="skeleton-block skeleton-category-card__img" />
              <div className="skeleton-block skeleton-category-card__name" />
              <div className="skeleton-block skeleton-category-card__count" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export function ExploreSkeleton({ count = 6 }) {
  return (
    <main
      className="skeleton-page"
      aria-busy="true"
      aria-label="Loading discoveries"
    >
      <div className="skeleton-page__header">
        <div className="skeleton-block skeleton-page__eyebrow" />
        <div className="skeleton-block skeleton-page__title" />
        <div className="skeleton-block skeleton-page__subtitle" />
      </div>

      <div className="skeleton-filters">
        <div className="skeleton-block skeleton-filters__search" />
        <div className="skeleton-block skeleton-filters__pill" />
        <div className="skeleton-block skeleton-filters__pill" />
        <div className="skeleton-block skeleton-filters__pill" />
      </div>

      <ProductCardSkeletonGrid count={count} />
    </main>
  );
}

export function ProductDetailSkeleton() {
  return (
    <main
      className="skeleton-page"
      aria-busy="true"
      aria-label="Loading product details"
    >
      <div className="skeleton-block skeleton-detail__back" />

      <div className="skeleton-detail__hero">
        <div className="skeleton-block skeleton-detail__image" />
        <div className="skeleton-detail__info">
          <div className="skeleton-block skeleton-detail__meta" />
          <div className="skeleton-block skeleton-detail__title" />
          <div className="skeleton-block skeleton-detail__rating" />
          <div className="skeleton-block skeleton-detail__line" />
          <div className="skeleton-block skeleton-detail__line skeleton-detail__line--short" />
          <div className="skeleton-detail__actions">
            <div className="skeleton-block skeleton-detail__pill" />
            <div className="skeleton-block skeleton-detail__pill" />
          </div>
        </div>
      </div>

      <div className="skeleton-detail__divider" aria-hidden="true" />

      <div className="skeleton-detail__panels">
        <div className="skeleton-block skeleton-detail__panel" />
        <div className="skeleton-block skeleton-detail__panel" />
      </div>
    </main>
  );
}

export function CategoriesSkeleton({ count = 6 }) {
  return (
    <main
      className="skeleton-page"
      aria-busy="true"
      aria-label="Loading categories"
    >
      <div className="skeleton-page__header">
        <div className="skeleton-block skeleton-page__eyebrow" />
        <div className="skeleton-block skeleton-page__title" />
        <div className="skeleton-block skeleton-page__subtitle" />
      </div>

      <div className="skeleton-categories">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="skeleton-category-card">
            <div className="skeleton-block skeleton-category-card__img" />
            <div className="skeleton-block skeleton-category-card__name" />
            <div className="skeleton-block skeleton-category-card__count" />
          </div>
        ))}
      </div>
    </main>
  );
}

export function EditorialListSkeleton({ count = 3 }) {
  return (
    <main className="skeleton-page" aria-busy="true" aria-label="Loading list">
      <div className="skeleton-page__header">
        <div className="skeleton-block skeleton-page__eyebrow" />
        <div className="skeleton-block skeleton-page__title" />
        <div className="skeleton-block skeleton-page__subtitle" />
      </div>

      <div className="skeleton-editorial-grid">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="skeleton-editorial-card">
            <div className="skeleton-block skeleton-editorial-card__cover" />
            <div className="skeleton-editorial-card__body">
              <div className="skeleton-block skeleton-editorial-card__meta" />
              <div className="skeleton-block skeleton-editorial-card__title" />
              <div className="skeleton-block skeleton-editorial-card__excerpt" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export function GuideDetailSkeleton() {
  return (
    <main
      className="skeleton-article"
      aria-busy="true"
      aria-label="Loading guide"
    >
      <div className="skeleton-block skeleton-detail__back" />
      <div className="skeleton-block skeleton-page__eyebrow" />
      <div className="skeleton-block skeleton-page__title" />
      <div className="skeleton-block skeleton-article__cover" />
      <div className="skeleton-block skeleton-article__line" />
      <div className="skeleton-block skeleton-article__line" />
      <div className="skeleton-block skeleton-article__line skeleton-article__line--short" />
      <div className="skeleton-block skeleton-article__line" />
    </main>
  );
}
