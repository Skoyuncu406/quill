"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Search,
  UserRound,
  Heart,
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import {
  orderedCollections,
  getCollectionUrl,
} from "@/data/collections";

import styles from "./Navbar.module.css";
import collectionStyles from "./CollectionNavigation.module.css";

const navigation = [
  { label: "Ürünler", href: "/urunler" },
  { label: "Koleksiyonlar", href: "/koleksiyonlar" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [collectionsOpen, setCollectionsOpen] =
    useState(false);

  const [
    mobileCollectionsOpen,
    setMobileCollectionsOpen,
  ] = useState(false);

  const dialogRef = useRef(null);
  const collectionRef = useRef(null);
  const collectionToggleRef = useRef(null);

  const isHome = pathname === "/";
  const isSolid = !isHome || scrolled;

  const isDarkMenu = isHome && !scrolled;

  /* =========================================
     SCROLL DETECTION
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  /* =========================================
     MOBILE MENU
  ========================================= */

  const openMenu = () => {
    if (
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      setCollectionsOpen(false);
      setMobileCollectionsOpen(false);

      dialogRef.current.showModal();

      setMenuOpen(true);
    }
  };

  const closeMenu = () => {
    dialogRef.current?.close();

    setMenuOpen(false);
    setCollectionsOpen(false);
    setMobileCollectionsOpen(false);
  };

  const handleDialogClose = () => {
    setMenuOpen(false);
    setMobileCollectionsOpen(false);
  };

  /* =========================================
     LOCK BACKGROUND SCROLL
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [menuOpen]);

  /* =========================================
     RESPONSIVE MENU RESET
  ========================================= */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1200px)"
    );

    const handleResize = () => {
      dialogRef.current?.close();

      setMenuOpen(false);
      setCollectionsOpen(false);
      setMobileCollectionsOpen(false);
    };

    media.addEventListener(
      "change",
      handleResize
    );

    return () => {
      media.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* =========================================
     CLOSE DROPDOWN ON OUTSIDE CLICK
  ========================================= */

  useEffect(() => {
    if (!collectionsOpen) return;

    const handleOutsideClick = (event) => {
      if (
        collectionRef.current &&
        !collectionRef.current.contains(event.target)
      ) {
        setCollectionsOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [collectionsOpen]);

  /* =========================================
     ACTIVE NAVIGATION
  ========================================= */

  const isActive = (href) => {
    return (
      pathname === href ||
      pathname?.startsWith(`${href}/`)
    );
  };

  /* =========================================
     DESKTOP NAVIGATION
  ========================================= */

  const renderNavLink = (item) => {
    const active = isActive(item.href);

    if (item.href === "/koleksiyonlar") {
      return (
        <div
          key={item.href}
          ref={collectionRef}
          className={collectionStyles.collectionNav}

          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              setCollectionsOpen(true);
            }
          }}

          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") {
              setCollectionsOpen(false);
            }
          }}

          onBlur={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setCollectionsOpen(false);
            }
          }}

          onKeyDown={(event) => {
            if (
              event.key === "Escape" &&
              collectionsOpen
            ) {
              event.preventDefault();

              collectionToggleRef.current?.focus();

              setCollectionsOpen(false);
            }
          }}
        >
          <div
            className={
              collectionStyles.collectionTrigger
            }
          >

            {/* MAIN COLLECTIONS LINK */}

            <Link
              href="/#koleksiyonlar"
              onClick={() =>
                setCollectionsOpen(false)
              }
              className={[
                styles.desktopLink,
                active ? styles.activeLink : "",
              ].join(" ")}
            >
              Koleksiyonlar
            </Link>

            {/* DROPDOWN ARROW */}

            <button
              ref={collectionToggleRef}
              type="button"
              onClick={() =>
                setCollectionsOpen(
                  (previous) => !previous
                )
              }
              className={[
                collectionStyles.collectionToggle,

                collectionsOpen
                  ? collectionStyles.collectionToggleOpen
                  : "",
              ].join(" ")}
              aria-label="Koleksiyon menüsünü aç veya kapat"
              aria-expanded={collectionsOpen}
              aria-controls="desktop-collections"
            >
              <ChevronDown
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>

          </div>

          {/* COLLECTIONS DROPDOWN */}

          <div
            id="desktop-collections"
            hidden={!collectionsOpen}
            className={
              collectionStyles.collectionDropdown
            }
          >
            <div
              className={
                collectionStyles.collectionPanel
              }
            >

              <div
                className={
                  collectionStyles.dropdownEyebrow
                }
              >
                <span aria-hidden="true" />

                QUILL HOME
              </div>

              {orderedCollections.map(
                (collection) => (
                  <Link
                    key={collection.id}
                    href={getCollectionUrl(
                      collection.slug
                    )}
                    onClick={() =>
                      setCollectionsOpen(false)
                    }
                    className={
                      collectionStyles.dropdownLink
                    }
                  >
                    <span>{collection.name}</span>

                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.3}
                      aria-hidden="true"
                    />
                  </Link>
                )
              )}

              {/* ALL COLLECTIONS */}

              <Link
                href="/koleksiyonlar"
                onClick={() =>
                  setCollectionsOpen(false)
                }
                className={
                  collectionStyles.dropdownAllLink
                }
              >
                <span>Tüm Koleksiyonlar</span>

                <ArrowRight
                  size={16}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              </Link>

            </div>
          </div>
        </div>
      );
    }

    /* STANDARD NAVIGATION LINK */

    return (
      <Link
        key={item.href}
        href={item.href}
        className={[
          styles.desktopLink,
          active ? styles.activeLink : "",
        ].join(" ")}
        aria-current={active ? "page" : undefined}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <>
      {/* =====================================
          MAIN NAVBAR
      ===================================== */}

      <header
        className={[
          styles.header,
          isHome ? styles.homeHeader : "",
          isSolid
            ? styles.solid
            : styles.transparent,
          menuOpen ? styles.menuOpen : "",
        ].join(" ")}
      >
        <div
          className={`site-container ${styles.inner}`}
        >

          {/* LEFT — SEARCH */}

          <div className={styles.leftArea}>
            <form
              action="/urunler"
              method="GET"
              role="search"
              className={styles.searchForm}
            >
              <button
                type="submit"
                className={styles.searchButton}
                aria-label="Ürün ara"
              >
                <Search
                  size={19}
                  strokeWidth={1.5}
                />
              </button>

              <input
                type="search"
                name="q"
                placeholder="Ürün ara..."
                aria-label="Aranacak ürün"
                autoComplete="off"
                required
                className={styles.searchInput}
              />
            </form>
          </div>

          {/* CENTER NAVIGATION */}

          <nav
            className={styles.centerNav}
            aria-label="Ana navigasyon"
          >

            <div className={styles.navGroupLeft}>
              {navigation
                .slice(0, 2)
                .map(renderNavLink)}
            </div>

            {/* BRAND LOGO */}

            <Link
              href="/"
              className={styles.logoLink}
              aria-label="QUILL HOME — Anasayfa"
            >
              <Image
                src="/images/brand/quill-logo-light.png"
                alt=""
                width={1308}
                height={445}
                loading="eager"
                className={`${styles.logoImage} ${styles.logoLight}`}
              />

              <Image
                src="/images/brand/quill-logo-dark.png"
                alt=""
                width={1308}
                height={445}
                loading="eager"
                className={`${styles.logoImage} ${styles.logoDark}`}
              />
            </Link>

            <div className={styles.navGroupRight}>
              {navigation
                .slice(2)
                .map(renderNavLink)}
            </div>
          </nav>

          {/* RIGHT — ACCOUNT & FAVORITES */}

          <div className={styles.rightArea}>

            <div className={styles.desktopActions}>
              <Link
                href="/giris"
                className={`${styles.iconLink} ${styles.accountLink}`}
                aria-label="Siteye giriş"
                title="Giriş Yap"
              >
                <UserRound
                  size={24}
                  strokeWidth={1.4}
                />
              </Link>

              <Link
                href="/favoriler"
                className={`${styles.iconLink} ${styles.favoriteLink}`}
                aria-label="Favorilerim"
                title="Favorilerim"
              >
                <Heart
                  size={24}
                  strokeWidth={1.4}
                />
              </Link>
            </div>

            {/* MOBILE HAMBURGER */}

            <button
              type="button"
              onClick={openMenu}
              className={styles.mobileMenuButton}
              aria-label="Menüyü aç"
              aria-expanded={menuOpen}
              aria-controls="qh-mobile-menu"
              aria-haspopup="dialog"
            >
              <Menu
                size={27}
                strokeWidth={1.4}
              />
            </button>

          </div>
        </div>
      </header>

      {/* =====================================
          TRANSPARENT MOBILE MENU
      ===================================== */}

      <dialog
        ref={dialogRef}
        id="qh-mobile-menu"
        className={[
          styles.mobileDialog,
          isDarkMenu
            ? styles.mobileDialogDark
            : styles.mobileDialogLight,
        ].join(" ")}
        aria-label="Mobil navigasyon"
        onClose={handleDialogClose}
      >
        <div className={styles.mobileMenuInner}>

          {/* MOBILE HEADER */}

          <div className={styles.mobileMenuHeader}>
            <span aria-hidden="true" />

            <Link
              href="/"
              onClick={closeMenu}
              className={styles.mobileBrand}
              aria-label="QUILL HOME — Anasayfa"
            >
              <Image
                src={
                  isDarkMenu
                    ? "/images/brand/quill-logo-light.png"
                    : "/images/brand/quill-logo-dark.png"
                }
                alt=""
                width={1308}
                height={445}
              />
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              className={styles.closeButton}
              aria-label="Menüyü kapat"
              autoFocus
            >
              <X
                size={28}
                strokeWidth={1.4}
              />
            </button>
          </div>

          {/* MOBILE MENU CONTENT */}

          <div className={styles.mobileMenuContent}>

            <div className={styles.mobileEyebrow}>
              <span aria-hidden="true" />

              QUILL HOME
            </div>

            <nav
              className={styles.mobileNavigation}
              aria-label="Mobil menü bağlantıları"
            >
              {navigation.map((item) => {

                /* MOBILE COLLECTIONS */

                if (item.href === "/koleksiyonlar") {
                  return (
                    <div
                      key={item.href}
                      className={
                        collectionStyles.mobileCollectionGroup
                      }
                    >
                      <div
                        className={
                          collectionStyles.mobileCollectionRow
                        }
                      >
                        {/* MAIN ANCHOR LINK */}

                        <Link
                          href="/#koleksiyonlar"
                          onClick={closeMenu}
                          className={[
                            styles.mobileNavLink,
                            collectionStyles.mobileCollectionMain,
                          ].join(" ")}
                        >
                          <span
                            className={
                              styles.mobileNavLabel
                            }
                          >
                            Koleksiyonlar
                          </span>
                        </Link>

                        {/* MOBILE DROPDOWN BUTTON */}

                        <button
                          type="button"
                          onClick={() =>
                            setMobileCollectionsOpen(
                              (previous) => !previous
                            )
                          }
                          className={[
                            collectionStyles.mobileCollectionToggle,

                            mobileCollectionsOpen
                              ? collectionStyles.mobileCollectionToggleOpen
                              : "",
                          ].join(" ")}
                          aria-label="Alt koleksiyonları aç veya kapat"
                          aria-expanded={
                            mobileCollectionsOpen
                          }
                          aria-controls="mobile-collections"
                        >
                          <ChevronDown
                            size={23}
                            strokeWidth={1.3}
                            aria-hidden="true"
                          />
                        </button>

                      </div>

                      {/* MOBILE COLLECTION LIST */}

                      <div
                        id="mobile-collections"
                        hidden={!mobileCollectionsOpen}
                        className={
                          collectionStyles.mobileCollectionDropdown
                        }
                      >
                        {orderedCollections.map(
                          (collection) => (
                            <Link
                              key={collection.id}
                              href={getCollectionUrl(
                                collection.slug
                              )}
                              onClick={closeMenu}
                              className={
                                collectionStyles.mobileCollectionLink
                              }
                            >
                              <span>
                                {collection.name}
                              </span>

                              <ArrowUpRight
                                size={16}
                                strokeWidth={1.3}
                                aria-hidden="true"
                              />
                            </Link>
                          )
                        )}

                        <Link
                          href="/koleksiyonlar"
                          onClick={closeMenu}
                          className={
                            collectionStyles.mobileAllLink
                          }
                        >
                          Tüm Koleksiyonları Gör

                          <ArrowRight
                            size={15}
                            strokeWidth={1.3}
                            aria-hidden="true"
                          />
                        </Link>

                      </div>
                    </div>
                  );
                }

                /* STANDARD MOBILE LINK */

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={styles.mobileNavLink}
                    aria-current={
                      isActive(item.href)
                        ? "page"
                        : undefined
                    }
                  >
                    <span
                      className={styles.mobileNavLabel}
                    >
                      {item.label}
                    </span>

                    <ArrowUpRight
                      size={23}
                      strokeWidth={1.2}
                      className={styles.mobileArrow}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            {/* MOBILE ACCOUNT & FAVORITES */}

            <div className={styles.mobileActions}>

              <Link
                href="/giris"
                onClick={closeMenu}
                className={`${styles.iconLink} ${styles.accountLink}`}
                aria-label="Siteye giriş"
              >
                <UserRound
                  size={28}
                  strokeWidth={1.3}
                />

                <span>Giriş Yap</span>
              </Link>

              <span
                className={styles.actionDivider}
                aria-hidden="true"
              />

              <Link
                href="/favoriler"
                onClick={closeMenu}
                className={`${styles.iconLink} ${styles.favoriteLink}`}
                aria-label="Favorilerim"
              >
                <Heart
                  size={28}
                  strokeWidth={1.3}
                />

                <span>Favorilerim</span>
              </Link>

            </div>
          </div>

          {/* MOBILE MENU FOOTER */}

          <div className={styles.mobileMenuFooter}>
            <span>İNEGÖL — TÜRKİYE</span>

            <span>DESIGN & LIVING</span>
          </div>

        </div>
      </dialog>
    </>
  );
}