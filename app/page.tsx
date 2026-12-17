import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./home.module.css";
import HomeCollections from "@/components/home/HomeCollections";
import HomeMotion from "@/components/home/HomeMotion";


export default function HomePage() {
  return (
    <HomeMotion>
      <section className={styles.hero} aria-labelledby="hero-title">
        <picture className={styles.heroImage}>
          <source media="(max-width: 700px)" srcSet="/images/mobilehero.png" />
          <Image src="/images/urbanw.png" alt="" fill fetchPriority="high" loading="eager" unoptimized className={styles.cover} />
        </picture>
        <div className={styles.heroContent}>
          <h1 id="hero-title" className={styles.heroTitle}>
            <span className={styles.heroTitleIntro}>THE ART OF EXCEPTIONAL</span>{" "}
            <span className={styles.heroTitleMain}>Sleep &amp; Living</span>
          </h1>
          <p className={styles.heroDescription}>Refined comfort. Timeless style.</p>
          <div className={styles.heroActions}>
            <Link href="#collections" className={`${styles.button} ${styles.outlineButton}`}>
              Explore our collection <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.visitLink}>Visit showroom</Link>
          </div>
        </div>
      </section>
      <HomeCollections />
    </HomeMotion>
  );
}
