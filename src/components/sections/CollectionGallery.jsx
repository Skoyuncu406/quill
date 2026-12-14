"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import SectionReveal from
  "@/components/animations/SectionReveal";

import styles from "./CollectionGallery.module.css";

/* =========================================
   QUILL HOME — COLLECTION GALLERY
========================================= */

export default function CollectionGallery({
  collection,
}) {
  const gallery = collection?.gallery || [];

  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  const [activeIndex, setActiveIndex] =
    useState(null);

  const isLightboxOpen = activeIndex !== null;

  const activeItem = isLightboxOpen
    ? gallery[activeIndex]
    : null;

  /* =========================================
     OPEN LIGHTBOX
  ========================================= */

  const openLightbox = (index, event) => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    openerRef.current = event.currentTarget;

    setActiveIndex(index);

    dialog.showModal();
  };

  /* =========================================
     CLOSE LIGHTBOX
  ========================================= */

  const closeLightbox = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  };

  const handleDialogClose = () => {
    setActiveIndex(null);

    openerRef.current?.focus({
      preventScroll: true,
    });
  };

  /* =========================================
     PREVIOUS IMAGE
  ========================================= */

  const showPrevious = () => {
    setActiveIndex((previous) => {
      if (
        previous === null ||
        gallery.length === 0
      ) {
        return previous;
      }

      return (
        previous - 1 + gallery.length
      ) % gallery.length;
    });
  };

  /* =========================================
     NEXT IMAGE
  ========================================= */

  const showNext = () => {
    setActiveIndex((previous) => {
      if (
        previous === null ||
        gallery.length === 0
      ) {
        return previous;
      }

      return (previous + 1) % gallery.length;
    });
  };

  /* =========================================
     KEYBOARD NAVIGATION
  ========================================= */

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();

      showPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();

      showNext();
    }
  };

  /* =========================================
     BODY SCROLL LOCK
  ========================================= */

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isLightboxOpen]);

  if (gallery.length === 0) {
    return null;
  }

  return (
    <>
      {/* =====================================
          COLLECTION GALLERY
      ===================================== */}

      <section
        className={styles.gallery}
        aria-labelledby={`gallery-${collection.slug}`}
      >

        {/* GALLERY HEADER */}

        <SectionReveal
          duration={1.8}
          distance={30}
          start="top 92%"
        >
          <header className={styles.header}>

            <div className={styles.eyebrow}>
              <span aria-hidden="true" />

              TASARIM & DETAYLAR

              <span aria-hidden="true" />
            </div>

            <h2
              id={`gallery-${collection.slug}`}
              className={styles.title}
            >
              Koleksiyonu{" "}

              <span>Keşfedin</span>
            </h2>

            <p className={styles.description}>
              {collection.name} koleksiyonunun
              detaylarını yakından inceleyin.
            </p>

          </header>
        </SectionReveal>

        {/* =====================================
            GALLERY GRID
        ===================================== */}

        <div className={styles.grid}>

          {gallery.map((item, index) => (

            <SectionReveal
              key={item.id}
              duration={1.8}
              distance={35}
              start="top 92%"
            >

              <figure className={styles.figure}>

                {/* PREMIUM FRAME */}

                <div className={styles.frame}>

                  <div className={styles.imageWrapper}>

                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      quality={85}
                      loading="lazy"
                      draggable={false}
                      className={styles.image}
                    />

                    {/* ZOOM BUTTON */}

                    <button
                      type="button"
                      className={styles.zoomButton}
                      onClick={(event) =>
                        openLightbox(index, event)
                      }
                      aria-label={`${item.alt} — tam ekran aç`}
                      aria-haspopup="dialog"
                    >
                      <ZoomIn
                        size={21}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>

                  </div>

                </div>

              </figure>

            </SectionReveal>

          ))}

        </div>

      </section>

      {/* =====================================
          NATIVE FULLSCREEN LIGHTBOX

          Browser top layer.
          Independent of parent transforms.
      ===================================== */}

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={`${collection.name} koleksiyon galerisi`}
        onClose={handleDialogClose}
        onKeyDown={handleKeyDown}
      >

        <div className={styles.viewer}>

          {/* =================================
              LIGHTBOX HEADER
          ================================= */}

          <header className={styles.lightboxHeader}>

            <div className={styles.lightboxBrand}>

              <span className={styles.lightboxEyebrow}>
                QUILL HOME
              </span>

              <h2 className={styles.lightboxTitle}>
                {collection.name}
              </h2>

            </div>

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className={styles.closeButton}
              onClick={closeLightbox}
              aria-label="Tam ekran görünümü kapat"
            >
              <X
                size={27}
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </button>

          </header>

          {/* =================================
              FULLSCREEN IMAGE AREA
          ================================= */}

          <div className={styles.lightboxBody}>

            {/* PREVIOUS IMAGE */}

            {gallery.length > 1 && (

              <button
                type="button"
                className={[
                  styles.navButton,
                  styles.prevButton,
                ].join(" ")}
                onClick={showPrevious}
                aria-label="Önceki görsel"
              >
                <ChevronLeft
                  size={30}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </button>

            )}

            {/* ACTIVE IMAGE */}

            <div className={styles.imageStage}>

              {activeItem && (

                <Image
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="100vw"
                  quality={85}
                  loading="eager"
                  draggable={false}
                  className={styles.lightboxImage}
                />

              )}

            </div>

            {/* NEXT IMAGE */}

            {gallery.length > 1 && (

              <button
                type="button"
                className={[
                  styles.navButton,
                  styles.nextButton,
                ].join(" ")}
                onClick={showNext}
                aria-label="Sonraki görsel"
              >
                <ChevronRight
                  size={30}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </button>

            )}

          </div>

          {/* =================================
              LIGHTBOX FOOTER
          ================================= */}

          <footer className={styles.lightboxFooter}>

            <span>
              QUILL HOME
            </span>

            <span className={styles.footerDivider} />

            <span>
              COLLECTION GALLERY
            </span>

          </footer>

          {/* ACCESSIBLE IMAGE ANNOUNCEMENT */}

          <span
            className={styles.srOnly}
            aria-live="polite"
          >
            {activeItem?.alt}
          </span>

        </div>

      </dialog>

    </>
  );
}