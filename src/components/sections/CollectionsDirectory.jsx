import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import {
  orderedCollections,
  getCollectionBySlug,
  getCollectionUrl,
} from "@/data/collections";

import CollectionQuoteButton from
  "@/components/ui/CollectionQuoteButton";

import styles from "./Collections.module.css";

/* =========================================
   QUILL HOME — COLLECTIONS DIRECTORY
========================================= */

export default function CollectionsDirectory({
  selectedSlug = "",
}) {

  /* =========================================
     SELECTED COLLECTION
  ========================================= */

  const selectedCollection =
    getCollectionBySlug(selectedSlug);

  const visibleCollections = selectedCollection
    ? [selectedCollection]
    : orderedCollections;

  const activeSlug =
    selectedCollection?.slug || "";

  /* =========================================
     COLLECTION FILTERS
  ========================================= */

  const filters = [
    {
      slug: "",
      name: "Tüm Koleksiyonlar",
    },

    ...orderedCollections.map(
      (collection) => ({
        slug: collection.slug,
        name: collection.name,
      })
    ),
  ];

  return (
    <section
      className={styles.directorySection}
      aria-labelledby="collections-heading"
    >
      <div className="site-container">

        {/* =====================================
            PAGE HEADER
        ===================================== */}

        <header className={styles.directoryHeader}>

          <div className={styles.eyebrow}>
            <span aria-hidden="true" />

            QUILL HOME

            <span aria-hidden="true" />
          </div>

          <h1
            id="collections-heading"
            className={styles.directoryTitle}
          >
            Koleksiyonlarımız
          </h1>

          <p className={styles.sectionDescription}>
            Zamansız tasarımlarla şekillenen
            özgün yaşam alanları.
          </p>

        </header>

        {/* =====================================
            COLLECTION FILTERS
        ===================================== */}

        <nav
          className={styles.collectionFilters}
          aria-label="Koleksiyon filtreleri"
        >

          {filters.map((filter) => {
            const isActive =
              filter.slug === activeSlug;

            return (
              <Link
                key={filter.slug || "all"}
                href={getCollectionUrl(
                  filter.slug
                )}
                scroll={false}
                aria-current={
                  isActive ? "page" : undefined
                }
                className={[
                  styles.filterLink,

                  isActive
                    ? styles.filterActive
                    : "",
                ].join(" ")}
              >
                {filter.name}
              </Link>
            );
          })}

        </nav>

        {/* =====================================
            COLLECTION DIRECTORY
        ===================================== */}

        <div
          key={activeSlug || "all"}
          className={styles.directoryList}
        >

          {visibleCollections.map(
            (collection) => (

              <article
                key={collection.id}
                className={[
                  styles.directoryEntry,

                  selectedCollection
                    ? styles.directoryEntrySingle
                    : "",
                ].join(" ")}
              >

                {/* =================================
                    COLLECTION IMAGE
                ================================= */}

                <div
                  className={styles.directoryImage}
                >
                  <Image
                    src={collection.image}
                    alt={collection.imageAlt}
                    width={1600}
                    height={1200}
                    sizes={
                      selectedCollection

                        ? "(max-width: 1200px) 100vw, 1200px"

                        : "(max-width: 767px) 100vw, 65vw"
                    }
                    quality={85}
                    className={styles.image}
                  />
                </div>

                {/* =================================
                    COLLECTION CONTENT
                ================================= */}

                <div
                  className={styles.directoryContent}
                >

                  <span
                    className={
                      styles.collectionCategory
                    }
                  >
                    {collection.category} Koleksiyonu
                  </span>

                  <h2
                    className={
                      styles.directoryCollectionName
                    }
                  >
                    {collection.name}
                  </h2>

                  <div
                    className={
                      styles.directoryAccent
                    }
                    aria-hidden="true"
                  />

                  {/* =================================
                      DISCOVER COLLECTION
                  ================================= */}

                  {!selectedCollection && (

                    <Link
                      href={getCollectionUrl(
                        collection.slug
                      )}
                      className={
                        styles.allCollectionsLink
                      }
                    >

                      <span>
                        Koleksiyonu Keşfet
                      </span>

                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                    </Link>
                  )}

                  {/* =================================
                      WHATSAPP PRICE QUOTE
                  ================================= */}

                  <CollectionQuoteButton
                    collectionName={collection.name}
                  />

                </div>

              </article>
            )
          )}

        </div>

      </div>
    </section>
  );
}