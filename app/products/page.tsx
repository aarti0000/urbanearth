import { redirect } from "next/navigation";

/** Legacy shop URL. All products now live at "/product". */
export default function ProductsPage() {
  redirect("/product");
}
