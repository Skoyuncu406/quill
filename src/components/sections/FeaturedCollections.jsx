import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import {
  featuredCollections,
  getCollectionUrl,
} from "@/data/collections";

import CollectionQuoteButton from
  "@/components/ui/CollectionQuoteButton";

import styles from "./Collections.module.css";

/* =========================================
   QUILL HOME — FEATURED COLLECTIONS
========================================= */

export default function FeaturedCollections() {
  return (
    <section
      id="koleksiyonlar"
      className={styles.featuredSection}
      aria-labelledby="featured-collections-heading"
    >
      <div
        className="site-container"
        data-reveal-content
      >

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <header className={styles.sectionHeader}>

          <div className={styles.eyebrow}>
            <span aria-hidden="true" />

            QUILL HOME

            <span aria-hidden="true" />
          </div>

          <h2
            id="featured-collections-heading"
            className={styles.sectionTitle}
          >
            Öne Çıkan

            <span>
              Koleksiyonlar
            </span>
          </h2>

          <p className={styles.sectionDescription}>
            Her detayda özgünlük,
            her tasarımda zarafet.
          </p>

        </header>

        {/* =====================================
            FEATURED COLLECTIONS
        ===================================== */}

        <div className={styles.featuredGrid}>

          {featuredCollections.map(
            (collection) => (

              <article
                key={collection.id}
                className="min-w-0"
              >

                {/* =================================
                    COLLECTION DETAIL LINK
                ================================= */}

                <Link
                  href={getCollectionUrl(
                    collection.slug
                  )}
                  className={styles.collectionItem}
                  aria-label={`${collection.name} koleksiyonunu keşfet`}
                >

                  {/* COLLECTION IMAGE */}

                  <div
                    className={styles.collectionImage}
                  >
                    <Image
                      src={collection.image}
                      alt={collection.imageAlt}
                      width={1600}
                      height={1200}
                      sizes="
                        (max-width: 767px) 100vw,
                        (max-width: 1200px) 50vw,
                        800px
                      "
                      quality={85}
                      className={styles.image}
                    />
                  </div>

                  {/* COLLECTION INFORMATION */}

                  <div
                    className={styles.collectionInfo}
                  >

                    <div
                      className={styles.collectionCopy}
                    >

                      <span
                        className={
                          styles.collectionCategory
                        }
                      >
                        {collection.category}
                      </span>

                      <h3
                        className={
                          styles.collectionName
                        }
                      >
                        {collection.name}
                      </h3>

                    </div>

                    {/* PREMIUM ARROW */}

                    <div
                      className={
                        styles.collectionArrow
                      }
                      aria-hidden="true"
                    >
                      <ArrowUpRight
                        size={28}
                        strokeWidth={1.2}
                      />
                    </div>

                  </div>

                  {/* PREMIUM DIVIDER */}

                  <div
                    className={
                      styles.collectionDivider
                    }
                  />

                </Link>

                {/* =================================
                    WHATSAPP PRICE QUOTE
                ================================= */}

                <CollectionQuoteButton
                  collectionName={collection.name}
                />

              </article>
            )
          )}

        </div>

        {/* =====================================
            ALL COLLECTIONS LINK
        ===================================== */}

        <div className={styles.sectionBottom}>

          <Link
            href="/koleksiyonlar"
            className={styles.allCollectionsLink}
          >
            <span>
              Tüm Koleksiyonları Gör
            </span>

            <ArrowUpRight
              size={19}
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </Link>

        </div>

      </div>
    </section>
  );
}