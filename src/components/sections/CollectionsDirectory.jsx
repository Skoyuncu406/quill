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

import CollectionGallery from
  "@/components/sections/CollectionGallery";

import styles from "./CollectionsDirectory.module.css";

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

  const activeSlug =
    selectedCollection?.slug || "";

  const visibleCollections = selectedCollection
    ? [selectedCollection]
    : orderedCollections;

  /* =========================================
     COLLECTION FILTERS
  ========================================= */

  const filters = [
    {
      slug: "",
      name: "Tümü",
    },

    ...orderedCollections.map((collection) => ({
      slug: collection.slug,
      name: collection.name,
    })),
  ];

  return (
    <section
      className={styles.directory}
      aria-labelledby="collections-heading"
    >
      <div className="site-container">

        <div className={styles.container}>

          {/* =====================================
              PAGE HEADER
          ===================================== */}

          <header className={styles.header}>

            <div className={styles.eyebrow}>
              <span aria-hidden="true" />

              QUILL HOME

              <span aria-hidden="true" />
            </div>

            <h1
              id="collections-heading"
              className={styles.title}
            >
              Koleksiyonlar
            </h1>

            <p className={styles.description}>
              Yaşam alanlarına zarafet katan
              zamansız tasarımlar.
            </p>

          </header>

          {/* =====================================
              COLLECTION FILTERS
          ===================================== */}

          <nav
            className={styles.filters}
            aria-label="Koleksiyon filtreleri"
          >

            {filters.map((filter) => {
              const isActive =
                filter.slug === activeSlug;

              return (
                <Link
                  key={filter.slug || "all"}
                  href={getCollectionUrl(filter.slug)}
                  scroll={false}
                  aria-current={
                    isActive ? "page" : undefined
                  }
                  className={[
                    styles.filter,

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
              COLLECTION GRID
          ===================================== */}

          <div
            key={activeSlug || "all"}
            className={[
              styles.grid,

              selectedCollection
                ? styles.singleGrid
                : "",
            ].join(" ")}
          >

            {visibleCollections.map((collection) => {

              const collectionUrl =
                getCollectionUrl(collection.slug);

              /* COLLECTION COVER IMAGE */

              const collectionImage = (
                <Image
                  src={collection.image}
                  alt={collection.imageAlt}
                  fill
                  sizes={
                    selectedCollection
                      ? "(max-width: 767px) 100vw, 1000px"
                      : "(max-width: 767px) 100vw, (max-width: 1400px) 50vw, 700px"
                  }
                  quality={85}
                  className={styles.image}
                />
              );

              return (
                <article
                  key={collection.id}
                  className={[
                    styles.collection,

                    selectedCollection
                      ? styles.singleCollection
                      : "",
                  ].join(" ")}
                >

                  {/* =================================
                      COLLECTION COVER
                  ================================= */}

                  {selectedCollection ? (

                    <div
                      className={styles.imageWrapper}
                    >
                      {collectionImage}
                    </div>

                  ) : (

                    <Link
                      href={collectionUrl}
                      className={[
                        styles.imageWrapper,
                        styles.imageLink,
                      ].join(" ")}
                      aria-label={`${collection.name} koleksiyonunu keşfet`}
                    >

                      {collectionImage}

                      <span
                        className={styles.imageArrow}
                        aria-hidden="true"
                      >
                        <ArrowUpRight
                          size={23}
                          strokeWidth={1.3}
                        />
                      </span>

                    </Link>

                  )}

                  {/* =================================
                      COLLECTION DETAILS
                  ================================= */}

                  <div className={styles.details}>

                    <div className={styles.copy}>

                      <span className={styles.category}>
                        {collection.category}
                      </span>

                      <h2 className={styles.collectionName}>

                        {selectedCollection ? (

                          collection.name

                        ) : (

                          <Link
                            href={collectionUrl}
                            className={styles.nameLink}
                          >

                            <span>
                              {collection.name}
                            </span>

                            <ArrowUpRight
                              size={21}
                              strokeWidth={1.3}
                              aria-hidden="true"
                            />

                          </Link>

                        )}

                      </h2>

                    </div>

                    {/* WHATSAPP PRICE QUOTE */}

                    <div className={styles.quoteSlot}>

                      <CollectionQuoteButton
                        collectionName={collection.name}
                      />

                    </div>

                  </div>

                  {/* =================================
                      COLLECTION GALLERY

                      Only visible when a collection
                      is selected.
                  ================================= */}

                  {selectedCollection && (
                    <CollectionGallery
                      collection={collection}
                    />
                  )}

                </article>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}