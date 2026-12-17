import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { categoryHref, productHref } from "@/lib/shop-slugs";
import FooterNewsletter from "./FooterNewsletter";
import styles from "./Footer.module.css";

const groups = [
  { title: "Mattresses", links: [
    ["All mattresses", categoryHref("Mattresses")],
    ...["Earth", "Forest Suite", "Spine Guard", "Stone and Silk", "Grand Hotelier"].map(
      name => [name, productHref({ category: "Mattresses", name })]
    ),
  ] },
  { title: "Flooring", links: [
    "Laminate Flooring", "SPC Flooring", "Engineered Flooring", "Vinyl Flooring", "Parquet", "Artificial Grass",
  ].map(name => [name, categoryHref(name)]) },
  { title: "Useful links", links: [
    ["About Urban Earth", "/about"],
    ["Contact us", "/contact"],
    ["Visit our showroom", "#showroom"],
    ["Delivery & returns", "/contact"],
    ["Installation", "/contact"],
    ["All products", "/product"],
  ] },
  { title: "My account", links: [
    ["My profile", "/profile"],
    ["My orders", "/orders"],
    ["Shopping cart", "/cart"],
    ["Sign in", "/login"],
    ["Create account", "/register"],
  ] },
];

const categories = ["Mattresses", "Carpets & Rugs", "Carpets", "Rugs", "Doormats", "Furniture"];

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="Urban Earth home">
              <Image src="/images/logo.png" alt="Urban Earth" fill sizes="160px" className="object-contain" />
            </Link>
            <address id="showroom">
              <a className={styles.map} href="https://www.google.com/maps/search/?api=1&query=Kupondole%2C%20Lalitpur%2C%20Nepal" target="_blank" rel="noopener noreferrer">
              Kupondole, Lalitpur, Nepal <ArrowUpRight size={16} aria-hidden="true" />
            </a>
              <a href="tel:+9779851234567">+977 985-1234567</a>
              <a href="mailto:hello@urbanearth.com.np">hello@urbanearth.com.np</a>
            </address>
            <details id="showroom-hours" className={styles.hours}>
              <summary>Showroom hours</summary>
              <p>Sunday &ndash; Friday: 10 am &ndash; 6 pm</p>
              <p>Saturday: 10 am &ndash; 4 pm</p>
              <p>Closed on public holidays</p>
            </details>
            <div className={styles.socials}>
            <a href="https://www.instagram.com/urban.earth.nepal/" target="_blank" rel="noopener noreferrer" aria-label="Urban Earth on Instagram (opens in new tab)"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></a>
            <a href="https://www.facebook.com/urbanearthnepal/" target="_blank" rel="noopener noreferrer" aria-label="Urban Earth on Facebook (opens in new tab)"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7H17V2.5c-.8-.1-1.7-.2-2.5-.2-2.6 0-4.4 1.6-4.4 4.6v2.6H7V13h3.1v9h3.4Z" /></svg></a>
            </div>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, href]) => (
                <li key={label}><Link href={href}>{label}</Link></li>
              ))}</ul>
            </nav>
          ))}
        </div>
        <nav className={styles.popular} aria-label="Popular searches">
          <h2>Popular searches</h2>
          <ul>{categories.map(name => (
            <li key={name}><Link href={categoryHref(name)}>{name}</Link></li>
          ))}</ul>
        </nav>
        <FooterNewsletter />
      </div>
      <div className={styles.base}>
        <div className={styles.wrap}>
          <span>&copy; {new Date().getFullYear()} Urban Earth. All rights reserved.</span>

          <a href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
