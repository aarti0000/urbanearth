import { redirect } from "next/navigation";
import { categoryFromSlug, categoryHref } from "@/lib/shop-slugs";

/**
 * Legacy category URL kept for old bookmarks:
 * "/products/category/LaminateFlooring" -> "/product/Laminate%20Flooring".
 */
export default async function LegacyCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = categoryFromSlug(slug);

  redirect(category ? categoryHref(category) : "/product");
}
