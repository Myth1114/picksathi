// Shared projection for product cards across Home, Explore, and Categories
const PRODUCT_CARD_PROJECTION = `{
    _id,
    name,
    "slug": slug.current,
    isFeatured,
    "brand": brand->name,
    "category": category->{ name, "slug": slug.current },
    "image": images[0],
    "lowestOffer": *[_type == "merchantOffer" && product._ref == ^._id && status == "active"] | order(price asc)[0] {
      price,
      "currency": market->currency,
      "merchant": merchant->name,
      lastPriceChecked
    }
  }`;

export const HOME_QUERY = `{
    "categories": *[_type == "category"] | order(name asc)[0...6] {
      _id,
      name,
      "slug": slug.current,
      description,
      image
    },
    "featuredProducts": *[_type == "product" && isFeatured == true] | order(_createdAt desc)[0...6] ${PRODUCT_CARD_PROJECTION},
    "recentProducts": *[_type == "product"] | order(_createdAt desc)[0...8] ${PRODUCT_CARD_PROJECTION},
    "collections": *[_type == "collection"] | order(_createdAt desc)[0...3] {
      _id,
      title,
      "slug": slug.current,
      description,
      coverImage,
      "category": category->{ name },
      "productCount": count(products)
    },
    "guides": *[_type == "guide"] | order(publishedAt desc)[0...3] {
      _id,
      title,
      "slug": slug.current,
      excerpt,
      featuredImage,
      publishedAt
    }
  }`;

export const ALL_PRODUCTS_QUERY = `*[_type == "product"] | order(_createdAt desc) ${PRODUCT_CARD_PROJECTION}`;

export const PRODUCT_DETAIL_QUERY = `*[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    highlights,
    specs,
    images,
    seoTitle,
    seoDescription,
    "brand": brand->name,
    "category": category->{ name, "slug": slug.current },
    "offers": *[_type == "merchantOffer" && product._ref == ^._id && status == "active"] | order(price asc) {
      _id,
      price,
      "currency": market->currency,
      affiliateUrl,
      availability,
      lastPriceChecked,
      "merchant": merchant->{ name, logo }
    }
  }`;
export const ALL_CATEGORIES_QUERY = `*[_type == "category"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    "productCount": count(*[_type == "product" && references(^._id)])
  }`;

export const CATEGORY_DETAIL_QUERY = `*[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    description,
    image,
    "products": *[_type == "product" && category._ref == ^._id] | order(_createdAt desc) ${PRODUCT_CARD_PROJECTION}
  }`;

export const SEARCH_PRODUCTS_QUERY = `*[_type == "product" && (
    name match $term ||
    brand->name match $term ||
    category->name match $term ||
    description match $term
  )] | order(_createdAt desc) ${PRODUCT_CARD_PROJECTION}`;
export const ALL_COLLECTIONS_QUERY = `*[_type == "collection"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    description,
    coverImage,
    "category": category->{ name, "slug": slug.current },
    "productCount": count(products)
  }`;

export const COLLECTION_DETAIL_QUERY = `*[_type == "collection" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    intro,
    coverImage,
    "category": category->{ name, "slug": slug.current },
    "products": products[]-> ${PRODUCT_CARD_PROJECTION}
  }`;

export const ALL_GUIDES_QUERY = `*[_type == "guide"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage,
    publishedAt
  }`;

export const GUIDE_DETAIL_QUERY = `*[_type == "guide" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage,
    body,
    publishedAt,
    "relatedProducts": relatedProducts[]-> ${PRODUCT_CARD_PROJECTION}
  }`;
