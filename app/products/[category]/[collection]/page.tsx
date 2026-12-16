import { redirect } from "next/navigation";
import { categoryFromSlug, categoryHref } from "@/lib/shop-slugs";

/**
 * Legacy collection URL. Collections are now filters on the category page,
 * so "/products/mattresses/organic" -> "/product/Mattresses".
 */
export default async function CategoryCollectionPage({
  params,
}: {
  params: Promise<{ category: string; collection: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = categoryFromSlug(categorySlug);

  redirect(category ? categoryHref(category) : "/product");
}
