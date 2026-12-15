"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";

import { heroSlides } from "@/data/hero";

import styles from "./HeroSection.module.css";

const SLIDE_DURATION = 7000;

/* =========================================
   REDUCED MOTION PREFERENCE
========================================= */

function subscribeToMotion(callback) {
  const media = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  media.addEventListener("change", callback);

  return () => {
    media.removeEventListener("change", callback);
  };
}

function getMotionSnapshot() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
}

function getServerMotionSnapshot() {
  return true;
}

/* =========================================
   HERO SECTION
========================================= */

export default function HeroSection() {
  const [slider, setSlider] = useState({
    active: 0,
    previous: null,
  });

  const [isPlaying, setIsPlaying] = useState(true);

  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    getMotionSnapshot,
    getServerMotionSnapshot
  );

  /* Automatic Slideshow */

  useEffect(() => {
    if (
      !isPlaying ||
      reducedMotion ||
      heroSlides.length <= 1
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSlider((current) => ({
        previous: current.active,
        active:
          (current.active + 1) %
          heroSlides.length,
      }));
    }, SLIDE_DURATION);

    return () => {
      window.clearTimeout(timer);
    };
  }, [slider.active, isPlaying, reducedMotion]);

  /* Manual Slide Selection */

  const changeSlide = (index) => {
    setSlider((current) => {
      if (current.active === index) {
        return current;
      }

      return {
        previous: current.active,
        active: index,
      };
    });
  };

  return (
    <section
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      {/* BACKGROUND IMAGES */}

      <div
        className={styles.background}
        aria-hidden="true"
      >
        {heroSlides.map((slide, index) => {
          const isActive = index === slider.active;

          const isPrevious =
            index === slider.previous;

          return (
            <div
              key={slide.id}
              className={[
                styles.slide,
                isActive ? styles.slideActive : "",
                isPrevious
                  ? styles.slidePrevious
                  : "",
              ].join(" ")}
              style={{
                "--desktop-position":
                  slide.desktopPosition,

                "--mobile-position":
                  slide.mobilePosition,
              }}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                sizes="100vw"
                quality={85}
                loading="eager"
                fetchPriority={
                  index === 0 ? "high" : "low"
                }
                draggable={false}
                className={styles.slideImage}
                data-qh-hero-primary={
  index === 0 ? "true" : undefined
}
              />
            </div>
          );
        })}
      </div>

      {/* CINEMATIC OVERLAYS */}

      <div
        className={styles.topOverlay}
        aria-hidden="true"
      />

      <div
        className={styles.bottomOverlay}
        aria-hidden="true"
      />

      {/* HERO CONTENT */}

      <div
        className={`site-container ${styles.content}`}
      >
        <div className={styles.copy}>

          {/* BRAND SIGNATURE */}

          <div className={styles.eyebrow}>
            <span aria-hidden="true" />

            QUILL HOME
          </div>

          {/* MAIN HEADING */}

          <h1
            id="hero-heading"
            className={styles.title}
          >
            Zarafetin en
            <span>doğal hali.</span>
          </h1>

          {/* DESCRIPTION */}

          <p className={styles.description}>
            Yaşamınıza dokunan zamansız tasarımlar.
          </p>

          {/* COLLECTION LINK */}

          <Link
            href="/koleksiyonlar"
            className={styles.cta}
          >
            <span>
              Koleksiyonları Keşfet
            </span>

            <ArrowUpRight
              size={18}
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </Link>

        </div>

        {/* SLIDER CONTROLS */}

        <div
          className={styles.controls}
          role="group"
          aria-label="Hero görsel kontrolleri"
        >
          <div className={styles.indicators}>
            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => changeSlide(index)}
                aria-label={`${slide.label} görselini göster`}
                aria-pressed={
                  index === slider.active
                }
                className={[
                  styles.indicator,
                  index === slider.active
                    ? styles.indicatorActive
                    : "",
                ].join(" ")}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>

          {/* PLAY / PAUSE */}

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => {
                setIsPlaying(
                  (previous) => !previous
                );
              }}
              className={styles.playButton}
              aria-label={
                isPlaying
                  ? "Slayt gösterisini duraklat"
                  : "Slayt gösterisini başlat"
              }
            >
              {isPlaying ? (
                <Pause
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <Play
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
            </button>
          )}

        </div>
      </div>
    </section>
  );
}