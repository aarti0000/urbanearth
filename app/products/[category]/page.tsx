import { redirect } from "next/navigation";
import { categoryFromSlug, categoryHref } from "@/lib/shop-slugs";

/**
 * Legacy category URL, kept for old bookmarks:
 * "/products/mattresses" -> "/product/Mattresses".
 */
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = categoryFromSlug(slug);

  redirect(category ? categoryHref(category) : "/product");
}
