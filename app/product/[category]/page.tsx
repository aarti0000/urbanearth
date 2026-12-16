import { notFound, redirect } from "next/navigation";
import ProductsSection from "@/components/products/ProductsSection";
import products from "@/data/products.json";
import {
  categoryFromSlug,
  productHref,
  toSlug,
} from "@/lib/shop-slugs";

/**
 * Category listing lives at "/product/Mattresses".
 *
 * The same segment also keeps legacy product links working
 * ("/product/38" or "/product/forest") by redirecting them to
 * "/product/Mattresses/Forest".
 */
export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: segment } = await params;

  const category = categoryFromSlug(segment);

  if (category) {
    return (
      <main className="min-h-screen bg-white">
        <ProductsSection key={category} />
      </main>
    );
  }

  const byId = products.find((product) => String(product.id) === segment);

  if (byId) redirect(productHref(byId));

  const byName = products.filter(
    (product) => toSlug(product.name) === toSlug(segment)
  );

  if (byName.length === 1) redirect(productHref(byName[0]));

  notFound();
}
