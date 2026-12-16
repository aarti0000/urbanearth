import products from "@/data/products.json";

export const categories = Array.from(
  new Set([
    ...products.map((product) => product.category),
    "Carpets & Rugs",
    "Furniture",
  ])
);

export const mattressCollections = [
  "Organic",
  "Orthopaedic",
  "Luxury",
  "Hospitality",
] as const;

/**
 * Route params arrive encoded when read by the router. Decode them defensively
 * so both "/product/Mattresses/Forest" and legacy slug URLs resolve.
 */
const safeDecode = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

/**
 * "Carpets & Rugs" -> "carpets-and-rugs", "Mattresses" -> "mattresses".
 * Kept so old slug-style bookmarks continue to resolve.
 */
export const toSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const normalize = (value: string) =>
  value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

/**
 * Resolves any slug variant back to the canonical category, e.g.
 * "Laminate Flooring", "laminate-flooring" and the legacy "LaminateFlooring"
 * all resolve to "Laminate Flooring".
 */
export const categoryFromSlug = (slug: string = "") => {
  const value = safeDecode(slug);

  return value
    ? categories.find(
        (category) => normalize(category) === normalize(value)
      ) ?? ""
    : "";
};

export const collectionFromSlug = (slug: string = "") => {
  const value = safeDecode(slug);

  return value
    ? mattressCollections.find(
        (collection) => normalize(collection) === normalize(value)
      ) ?? ""
    : "";
};

/**
 * "/product/Mattresses", or "/product" for All products.
 * Category names use readable hyphenated URLs, e.g.
 * "/product/laminate-flooring".
 */
export const categoryHref = (category: string) =>
  category && category !== "All"
    ? `/product/${toSlug(category)}`
    : "/product";

/** Resolves "/product/Mattresses/Forest" style segments to a product. */
export const productFromSlugs = (
  categorySlug: string = "",
  nameSlug: string = ""
) => {
  const category = toSlug(safeDecode(categorySlug));
  const name = toSlug(safeDecode(nameSlug));

  return products.find(
    (product) =>
      toSlug(product.category) === category && toSlug(product.name) === name
  );
};

/** "/product/mattresses/forest" for every product. */
export const productHref = (product: {
  id?: number | string;
  name?: string;
  category?: string;
}) =>
  product?.name && product?.category
    ? `/product/${toSlug(product.category)}/${toSlug(product.name)}`
    : product?.id
      ? `/product/${product.id}`
      : "/product";
