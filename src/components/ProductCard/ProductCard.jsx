import { Link } from "react-router-dom";
import { urlFor } from "../../lib/sanity";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { name, slug, brand, category, image, lowestOffer, isFeatured } =
    product;

  return (
    <Link to={`/product/${slug}`} className="product-card">
      <div className="product-card__media">
        {isFeatured && (
          <span className="product-card__badge">Editor's Pick</span>
        )}
        {image ? (
          <img
            src={urlFor(image)
              .width(600)
              .height(600)
              .fit("crop")
              .auto("format")
              .url()}
            alt={name}
            loading="lazy"
          />
        ) : (
          <div className="product-card__placeholder">No image</div>
        )}
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{category?.name || "Discovery"}</span>
          {brand && <span>• {brand}</span>}
        </div>

        <h3 className="product-card__title">{name}</h3>

        <div className="product-card__footer">
          {lowestOffer ? (
            <>
              <span className="product-card__price">
                {lowestOffer.currency || "NPR"}{" "}
                {lowestOffer.price.toLocaleString()}
              </span>
              <span className="product-card__merchant">
                via {lowestOffer.merchant}
              </span>
            </>
          ) : (
            <span className="product-card__merchant">View details</span>
          )}
        </div>
      </div>
    </Link>
  );
}
