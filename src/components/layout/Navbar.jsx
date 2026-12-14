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
} from "lucide-react";

import styles from "./Navbar.module.css";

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

  const dialogRef = useRef(null);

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
     MOBILE MENU CONTROL
  ========================================= */

  const openMenu = () => {
    if (
      dialogRef.current &&
      !dialogRef.current.open
    ) {
      dialogRef.current.showModal();

      setMenuOpen(true);
    }
  };

  const closeMenu = () => {
    dialogRef.current?.close();

    setMenuOpen(false);
  };

  /* =========================================
     PREVENT BACKGROUND SCROLLING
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
     CLOSE MOBILE MENU ON DESKTOP
  ========================================= */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1200px)"
    );

    const handleResize = (event) => {
      if (event.matches) {
        dialogRef.current?.close();

        setMenuOpen(false);
      }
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
     ACTIVE NAVIGATION
  ========================================= */

  const isActive = (href) => {
    return (
      pathname === href ||
      pathname?.startsWith(`${href}/`)
    );
  };

  const renderNavLink = (item) => (
    <Link
      key={item.href}
      href={item.href}
      className={[
        styles.desktopLink,
        isActive(item.href)
          ? styles.activeLink
          : "",
      ].join(" ")}
      aria-current={
        isActive(item.href)
          ? "page"
          : undefined
      }
    >
      {item.label}
    </Link>
  );

  return (
    <>
      {/* =====================================
          MAIN NAVBAR
      ===================================== */}

      <header
        className={[
          styles.header,

          isHome
            ? styles.homeHeader
            : "",

          isSolid
            ? styles.solid
            : styles.transparent,

          menuOpen
            ? styles.menuOpen
            : "",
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

          {/* CENTER — NAVIGATION */}

          <nav
            className={styles.centerNav}
            aria-label="Ana navigasyon"
          >

            {/* LEFT LINKS */}

            <div className={styles.navGroupLeft}>
              {navigation
                .slice(0, 2)
                .map(renderNavLink)}
            </div>

            {/* CENTER LOGO */}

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

            {/* RIGHT LINKS */}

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
        onClose={() => setMenuOpen(false)}
      >
        <div className={styles.mobileMenuInner}>

          {/* MOBILE MENU HEADER */}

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
              {navigation.map((item) => (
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
              ))}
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