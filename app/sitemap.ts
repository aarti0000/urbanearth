import type { MetadataRoute } from "next";
import products from "@/data/products.json";
import { getSiteUrl } from "@/lib/site-url";
import { categoryHref, productHref } from "@/lib/shop-slugs";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const publicPaths = [
    "/",
    "/about",
    "/contact",
    "/product",
    ...Array.from(
      new Set(products.map((product) => product.category).filter(Boolean)),
      categoryHref
    ),
    // The catalog explicitly combines these two product groups on this page.
    categoryHref("Carpets & Rugs"),
    ...products.map(productHref),
  ];

  return Array.from(new Set(publicPaths)).map((path) => ({
    url: new URL(path, siteUrl).toString(),
  }));
}
