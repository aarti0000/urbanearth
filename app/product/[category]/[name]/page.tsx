import { notFound } from "next/navigation";
import ProductDetail from "@/components/products/ProductDetail";
import { productFromSlugs } from "@/lib/shop-slugs";

/**
 * Canonical product route: /product/Mattresses/Forest
 *
 * Validate on the server so unknown categories/products return a real 404
 * instead of rendering the client-side "Product Not Found" state with a 200.
 */
export default async function ProductCategoryNamePage({
  params,
}: {
  params: Promise<{ category: string; name: string }>;
}) {
  const { category, name } = await params;

  if (!productFromSlugs(category, name)) notFound();

  return <ProductDetail />;
}
