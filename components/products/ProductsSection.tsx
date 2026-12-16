
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import products from "@/data/products.json";
import { useCart } from "@/components/cart/CartContext";
import ShopHero from "./ShopHero";
import MattressCollections from "./MattressCollections";
import {
  categoryFromSlug,
  categoryHref,
  categories,
  productHref,
} from "@/lib/shop-slugs";
import styles from "./Catalog.module.css";

const priceCeiling =
  Math.ceil(Math.max(...products.map((product) => product.price)) / 1000) *
  1000;

const money = (price: number) =>
  `Rs. ${price.toLocaleString("en-IN")}`;

export default function ProductsSection() {
  const router = useRouter();
  const routeParams = useParams<{ category?: string }>();
  const { addToCart } = useCart();

  // Category comes from the canonical route: /product or /product/Mattresses
  const routeCategory = categoryFromSlug(routeParams?.category ?? "");
  const category = routeCategory || "All";

  // Refinements stay in component state so the URL never needs query params.
  const [maxPrice, setMaxPrice] = useState(priceCeiling);
  const [query, setQuery] = useState("");
  const [mattressCollection, setMattressCollection] = useState("");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);

  const resetRefinements = () => {
    setMaxPrice(priceCeiling);
    setQuery("");
    setMattressCollection("");
    setPage(1);
  };

  const goToCategory = (nextCategory: string) => {
    resetRefinements();
    router.push(categoryHref(nextCategory));
  };

  const clearFilters = () => {
    resetRefinements();

    if (routeCategory) {
      router.push("/product");
    }
  };

  const collection = products
    .filter(
      (product) =>
        (category === "All" ||
          product.category === category ||
          (category === "Carpets & Rugs" &&
            ["Carpets", "Rugs"].includes(product.category))) &&
        (!mattressCollection ||
          product.collection === mattressCollection) &&
        product.price <= maxPrice &&
        (!query ||
          product.name.toLowerCase().includes(query.toLowerCase()))
    )
    .sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "name") return a.name.localeCompare(b.name);

      if (sort === "price-low" || sort === "price-high") {
        if (!a.price || !b.price) {
          return Number(!a.price) - Number(!b.price);
        }

        return sort === "price-low"
          ? a.price - b.price
          : b.price - a.price;
      }

      return a.id - b.id;
    });

  const totalPages = Math.max(1, Math.ceil(collection.length / 12));

  const currentPage = Math.min(page, totalPages);

  const visible = collection.slice(
    (currentPage - 1) * 12,
    currentPage * 12
  );

  const filtered =
    category !== "All" ||
    maxPrice < priceCeiling ||
    !!query ||
    !!mattressCollection;

  return (
    <div className={styles.catalog}>
      <ShopHero category={category} />

      <div className={styles.body} id="product-collection">
        <section className={styles.filters} aria-label="Product filters">
          <div className={styles.filterHeading}>
            <h2>
              <span aria-hidden="true">—</span> <span>Refine results</span>
            </h2>
            <span>{filtered ? "Filtered" : "All collections"}</span>
          </div>

          <div className={styles.filterContent}>
            <div className={styles.priceFilter}>
              <div>
                <label htmlFor="maximum-price">Price</label>
                <output htmlFor="maximum-price">
                  {money(0)} — {money(maxPrice)}
                </output>
              </div>

              <input
                id="maximum-price"
                type="range"
                min={0}
                max={priceCeiling}
                step={100}
                value={maxPrice}
                onChange={(event) => {
                  setMaxPrice(Number(event.target.value));
                  setPage(1);
                }}
              />

              <small>Enquiry-only products included</small>
            </div>

            <div className={styles.searchFilter}>
              <label htmlFor="product-search">Search</label>

              <div className={styles.searchFilterBox}>
                <Search size={13} aria-hidden="true" />

                <input
                  id="product-search"
                  type="search"
                  value={query}
                  placeholder="Find a product"
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setPage(1);
                  }}
                />

                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      setPage(1);
                    }}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>

            <div className={styles.collections}>
              <h3>Collections</h3>

              <div className={styles.chips}>
                {["All", ...categories].map((item) => (
                  <button
                    type="button"
                    key={item}
                    aria-pressed={category === item}
                    onClick={() => goToCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className={styles.clear}
              disabled={!filtered}
              onClick={clearFilters}
            >
              <X size={12} /> Clear
            </button>
          </div>
        </section>

        {category === "Mattresses" && (
          <MattressCollections
            selected={mattressCollection}
            onSelect={(collection) => {
              setMattressCollection(collection);
              setQuery("");
              setMaxPrice(priceCeiling);
              setPage(1);
            }}
          />
        )}

        {query && (
          <p className={styles.search}>
            Results for “{query}”{" "}
            <button
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
            >
              Clear search <X size={12} />
            </button>
          </p>
        )}

        <div className={styles.toolbar}>
          <p role="status" aria-live="polite">
            <b>{collection.length}</b>{" "}
            {mattressCollection
              ? `${mattressCollection} series`
              : category === "All"
                ? "All products"
                : category}
          </p>

          <div className={styles.sort}>
            <ArrowDownUp size={14} aria-hidden="true" />
            <label className="sr-only" htmlFor="product-sort">
              Sort products
            </label>

            <select
              id="product-sort"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {visible.length ? (
          <div className={styles.grid}>
            {visible.map((product) => (
              <article key={product.id} className={styles.card}>
                <Link
                  href={productHref(product)}
                  className={styles.image}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 260px"
                  />
                </Link>

                <div className={styles.cardCopy}>
                  <p className={styles.category}>
                    {product.collection
                      ? `${product.collection} series`
                      : product.category}
                  </p>

                  <Link href={productHref(product)}>
                    <h2>{product.name}</h2>
                  </Link>

                  {product.size && (
                    <p className={styles.size}>{product.size}</p>
                  )}

                  <p className={styles.price}>
                    {product.price > 0
                      ? money(product.price)
                      : "Contact for price"}
                  </p>

                  {product.price > 0 ? (
                    <button
                      className={styles.cart}
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <ShoppingCart size={13} /> Add to cart
                    </button>
                  ) : (
                    <Link
                      className={styles.cart}
                      href={productHref(product)}
                    >
                      View details
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <h2>
              {mattressCollection
                ? `${mattressCollection} collection`
                : "No products match your filters"}
            </h2>

            <p>
              {mattressCollection
                ? "No mattresses are currently listed in this collection. Our team can help you explore the options."
                : "Try another collection or increase the price range."}
            </p>

            <button
              onClick={() => {
                if (mattressCollection) {
                  setMattressCollection("");
                  setPage(1);
                  return;
                }

                clearFilters();
              }}
            >
              {mattressCollection
                ? "View all mattresses"
                : category === "All"
                  ? "Clear filters"
                  : "View all products"}
            </button>

            {(query || mattressCollection) && (
              <Link href="/contact">Contact us for availability</Link>
            )}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            className={styles.pagination}
            aria-label="Product pagination"
          >
            <button
              aria-label="Previous page"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                aria-current={currentPage === index + 1 ? "page" : undefined}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              aria-label="Next page"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
