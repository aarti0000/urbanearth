"use client";

import Image from "next/image";
import styles from "./Header.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  X,
  Leaf,
  ArrowRight,
} from "lucide-react";

import { useEffect, useState } from "react";


import { useCart } from "@/components/cart/CartContext";
import AccountMenu from "@/components/auth/AccountMenu";
import products from "@/data/products.json";
import {
  categoryHref,
  mattressCollections,
  productHref,
} from "@/lib/shop-slugs";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Shop", href: "/product" },
  { label: "Mattresses", href: categoryHref("Mattresses") },
  { label: "Flooring", href: categoryHref("Laminate Flooring") },
  { label: "Carpets & Rugs", href: categoryHref("Carpets & Rugs") },
  { label: "Furniture", href: categoryHref("Furniture") },
];

const menus = {
  Mattresses: {
    image: "/images/home-urbban.png",
    links: mattressCollections.map(name => ({ name, href: categoryHref("Mattresses") })),
    footer: "Shop all mattresses",
    href: categoryHref("Mattresses"),
  },
  Flooring: {
    image: "/images/why-laminate-flooring.jpg",
    links: [
      { name: "Everclick Laminate", href: categoryHref("Laminate Flooring") },
      { name: "Urban AquaSafe", href: categoryHref("Laminate Flooring") },
      { name: "Urban SPC", href: categoryHref("SPC Flooring") },
      { name: "Artificial Grass", href: categoryHref("Artificial Grass") },
    ],
    footer: "Shop all products",
    href: "/product",
  },
};

function CollectionMenu({ title, close }: { title: keyof typeof menus; close: () => void }) {
  const menu = menus[title];
  return (
    <>
      <div className={styles.menuHeading}>
        <Image src={menu.image} alt="" fill sizes="400px" unoptimized={title === "Mattresses"} />
        <h2>{title}</h2>
      </div>
      <div className={styles.collectionGrid}>
        {menu.links.map(({ name, href }) => (
          <Link key={name} href={href} onClick={close}>
            {name}
            {name === "Artificial Grass" && <Leaf size={15} aria-hidden="true" />}
            <ArrowRight size={16} strokeWidth={1.4} aria-hidden="true" />
          </Link>
        ))}
      </div>
      <Link className={styles.menuFooter} href={menu.href} onClick={close}>
        {menu.footer} <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </Link>
    </>
  );
}

export default function Header() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const { cart } = useCart();

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const query = searchQuery.toLowerCase().trim();

  const filteredProducts = query
    ? products
        .filter(
          (product) =>
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        )
        .slice(0, 8)
    : [];

  const closePanels = () => {
    setSearchOpen(false);
    setMenuOpen(false);
    setOpenDropdown(null);
    setSearchQuery("");
  };

  const toggleSearch = () => {
    setSearchOpen((open) => !open);
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleMenu = () => {
    setMenuOpen((open) => !open);
    setSearchOpen(false);
    setOpenDropdown(null);
  };

  /*
   * Prevent background scrolling while mobile menu is open.
   */
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /*
   * Close open panels with Escape.
   */
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(false);
        setOpenDropdown(null);
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        closePanels();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isNavigationActive = (href: string) => href === "/" ? pathname === "/" : pathname === href;

  return (

    <header className={styles.header} data-home={pathname === "/"}
      data-clear={pathname === "/" && !scrolled && !menuOpen && !searchOpen}>
      <div className={styles.bar}>
        <button className={styles.menuToggle} onClick={toggleMenu} aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <Link href="/" onClick={closePanels} className={styles.brand} aria-label="Urban Earth home">
          <Image src="/images/logo.png" alt="Urban Earth" fill sizes="(max-width: 639px) 120px, 160px" className="object-contain" />
        </Link>
        <nav aria-label="Primary navigation" className={styles.links}>
            {navigation.map((item) => (item.label === "Mattresses" || item.label === "Flooring") ? (
              <div key={item.label} className={styles.mattressMenu}
                onMouseEnter={() => setOpenDropdown(item.label)} onMouseLeave={() => setOpenDropdown(null)}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null); }}>
                <button type="button" className={styles.mattressTrigger} aria-expanded={openDropdown === item.label} aria-controls={`${item.label.toLowerCase()}-menu`} onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}>
                  {item.label} <ChevronDown size={12} aria-hidden="true" />
                </button>
                {openDropdown === item.label && <div id={`${item.label.toLowerCase()}-menu`} className={styles.megaMenu}>
                  <CollectionMenu title={item.label} close={closePanels} />
                </div>}
              </div>
            ) : <Link key={item.label} href={item.href} onClick={closePanels} className="relative flex items-center" aria-current={isNavigationActive(item.href) ? "page" : undefined}>{item.label}</Link>)}

          <Link href="/contact" onClick={closePanels}>Contact Us</Link>
        </nav>
        <div className={styles.actions}>
          <button className={styles.searchToggle} onClick={toggleSearch}
            aria-label={searchOpen ? "Close search" : "Search products"}
            aria-expanded={searchOpen} aria-keyshortcuts="Control+K Meta+K">
            {searchOpen ? <X /> : <Search />}
            <span>Search products</span>
          </button>
          <AccountMenu onNavigate={closePanels} />
          <Link href="/cart" onClick={closePanels} aria-label={"Shopping cart with " + cartCount + " items"}>
            <ShoppingBag />
            {cartCount > 0 && <span className={styles.count}>{cartCount > 99 ? "99+" : cartCount}</span>}
          </Link>
        </div>
      </div>

      {/* =====================================================
          SEARCH PANEL
      ====================================================== */}

      {searchOpen && (
        <div
          className="
            absolute
            left-0
            top-full
            w-full
            border-b
            border-[#e8e8e8]
            bg-white
            shadow-[0_18px_40px_rgba(0,0,0,0.1)]
          "
        >
          <div
            className="
              mx-auto
              max-w-4xl
              px-3
              py-4

              sm:px-6
              sm:py-5

              md:px-8
              md:py-6
            "
          >
            {/* Search Input */}
            <div
              className="
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-[#d8d8d8]
                bg-[#fafafa]
                px-3
                transition

                focus-within:border-[#000000]
                focus-within:bg-white

                sm:gap-3
                sm:px-4
              "
            >
              <Search
                size={20}
                strokeWidth={1.7}
                className="shrink-0 text-[#000000]"
              />

              <label
                htmlFor="header-search"
                className="sr-only"
              >
                Search products
              </label>

              <input
                id="header-search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search products..."
                autoFocus
                className="
                  h-12
                  min-w-0
                  flex-1
                  bg-transparent
                  text-sm
                  text-[#222]
                  outline-none
                  placeholder:text-[#888]

                  sm:h-14
                "
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="
                    shrink-0
                    text-[#888]
                    transition
                    hover:text-[#222]
                  "
                >
                  <X size={19} />
                </button>
              )}
            </div>

            {/* Search Results */}
            {query && (
              <div
                className="
                  mt-3
                  max-h-[60vh]
                  overflow-y-auto
                  overscroll-contain

                  sm:mt-4
                  sm:max-h-[420px]
                "
              >
                {filteredProducts.length ? (
                  <>
                    <div className="grid gap-1 sm:grid-cols-2 sm:gap-2">
                      {filteredProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={productHref(product)}
                          onClick={closePanels}
                          className="
                            flex
                            items-center
                            gap-3
                            rounded-xl
                            border
                            border-transparent
                            p-2
                            transition

                            hover:border-[#ececec]
                            hover:bg-[#fafafa]

                            sm:gap-4
                            sm:p-2.5
                          "
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="
                              h-14
                              w-14
                              shrink-0
                              rounded-lg
                              object-cover

                              sm:h-16
                              sm:w-16
                            "
                          />

                          <div className="min-w-0 flex-1">
                            <p
                              className="
                                truncate
                                text-[0.8125rem]
                                font-semibold
                                text-[#222]

                                sm:text-sm
                              "
                            >
                              {product.name}
                            </p>

                            <p className="mt-1 text-xs capitalize text-[#777]">
                              {product.category}
                            </p>

                            <p
                              className="
                                mt-1
                                text-[0.8125rem]
                                font-bold
                                text-[#000000]

                                sm:text-sm
                              "
                            >
                              Rs.{" "}
                              {product.price.toLocaleString()}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <Link
                      href="/product"
                      onClick={closePanels}
                      className="
                        mt-4
                        flex
                        items-center
                        justify-center
                        rounded-lg
                        border
                        border-[#000000]
                        px-4
                        py-2.5
                        text-[0.8125rem]
                        font-semibold
                        text-[#000000]
                        transition

                        hover:bg-[#000000]
                        hover:text-white

                        sm:px-5
                        sm:py-3
                        sm:text-sm
                      "
                    >
                      Browse all products
                    </Link>
                  </>
                ) : (
                  <div className="py-6 text-center sm:py-8">
                    <p className="text-sm font-medium text-[#333]">
                      No products found for “{searchQuery}”
                    </p>

                    <p className="mt-1 text-xs text-[#777]">
                      Try carpets, rugs, laminate or SPC.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =====================================================
          MOBILE / TABLET NAVIGATION
      ====================================================== */}

      {menuOpen && (
        <div
          className="
            absolute
            left-0
            top-full
            h-[calc(100dvh-100%)]
            max-h-[calc(100dvh-96px)]
            w-full
            overflow-y-auto
            overscroll-contain
            border-b
            border-[#e8e8e8]
            bg-white
            shadow-xl

            min-[1200px]:hidden
          "
        >
          <nav
            aria-label="Mobile navigation"
            className="
              mx-auto
              max-w-7xl
              px-4
              py-3

              sm:px-6
              sm:py-5

              md:px-8
            "
          >
            {navigation.map((item) => <div key={item.label} className="border-b border-black/10">
              {(item.label === "Mattresses" || item.label === "Flooring") ? <>
                <button type="button" className={styles.mobileMattressTrigger} aria-expanded={openDropdown === item.label} aria-controls={`mobile-${item.label.toLowerCase()}-menu`} onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}>{item.label} <ChevronDown size={16} /></button>
                {openDropdown === item.label && <div id={`mobile-${item.label.toLowerCase()}-menu`} className={styles.mobileCollections}><CollectionMenu title={item.label} close={closePanels} /></div>}
              </> : <Link href={item.href} onClick={closePanels} className="block py-4 text-sm font-semibold text-black">{item.label}</Link>}
            </div>)}
            {/* Mobile Help Card */}
            <div
              className="
                mt-4
                rounded-xl
                bg-[#f7f7f7]
                p-4

                sm:mt-5
              "
            >
              <p
                className="
                  text-[0.8125rem]
                  font-bold
                  text-[#000000]

                  sm:text-sm
                "
              >
                Need help choosing flooring?
              </p>

              <p
                className="
                  mt-1
                  max-w-md
                  text-xs
                  leading-5
                  text-[#666]
                "
              >
                Contact Urban Earth for product guidance and
                installation support.
              </p>

              <Link
                href="/contact"
                onClick={closePanels}
                className="
                  mt-3
                  inline-flex
                  items-center
                  gap-2
                  rounded-lg
                  bg-[#000000]
                  px-4
                  py-2.5
                  text-[0.8125rem]
                  font-bold
                  text-white
                  transition

                  hover:bg-[#000000]

                  sm:mt-4
                  sm:px-5
                  sm:py-3
                  sm:text-sm
                "
              >
                <MapPin size={16} />

                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
