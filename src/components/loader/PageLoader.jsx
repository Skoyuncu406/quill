"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import styles from "./PageLoader.module.css";

/* =========================================
   QUILL HOME — LOADER CONFIGURATION
========================================= */

const SESSION_KEY = "quill-home-intro-seen-v1";

const LOADING_DURATION = 1800;
const FILL_DURATION = 350;
const DOOR_DURATION = 2800;
const MAX_IMAGE_WAIT = 7000;

let seenInDocument = false;

/* =========================================
   PRE-HYDRATION SESSION CHECK

   Prevents loader flashing on refresh.
========================================= */

const bootstrapScript = `
  (function () {
    var shell = document.getElementById("qh-loader-shell");

    if (!shell) return;

    var seen = false;

    try {
      seen = sessionStorage.getItem("${SESSION_KEY}") === "true";
    } catch (error) {}

    var reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    shell.dataset.intro =
      seen || reducedMotion ? "skip" : "show";
  })();
`;

/* =========================================
   QUILL HOME — PREMIUM PAGE LOADER
========================================= */

export default function PageLoader() {
  const shellRef = useRef(null);

  const [phase, setPhase] = useState("loading");

  const isOpening = phase === "opening";

  const isReady =
    phase === "ready" || phase === "opening";

  useEffect(() => {
    const shell = shellRef.current;

    if (!shell) return;

    /* =====================================
       SESSION CONTROL
    ===================================== */

    let alreadySeen = seenInDocument;

    try {
      alreadySeen =
        alreadySeen ||
        sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {}

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (alreadySeen || reducedMotion) {
      shell.dataset.intro = "skip";

      setPhase("done");

      return;
    }

    shell.dataset.intro = "show";

    /* =====================================
       BODY SCROLL LOCK
    ===================================== */

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    let scrollLocked = true;
    let cancelled = false;

    const timers = new Set();

    const releaseScroll = () => {
      if (!scrollLocked) return;

      document.body.style.overflow =
        previousOverflow;

      scrollLocked = false;
    };

    /* =====================================
       CONTROLLED DELAY
    ===================================== */

    const delay = (duration) =>
      new Promise((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);

          resolve();
        }, duration);

        timers.add(timer);
      });

    /* =====================================
       WAIT FOR THE HERO IMAGE

       Prevents revealing an unloaded hero.
    ===================================== */

    const waitForHeroImage = async () => {
      const heroImage = document.querySelector(
        'img[data-qh-hero-primary="true"]'
      );

      if (!heroImage) return;

      if (typeof heroImage.decode === "function") {
        await Promise.race([
          heroImage.decode().catch(() => {}),
          delay(MAX_IMAGE_WAIT),
        ]);
      }
    };

    /* =====================================
       LOADER ANIMATION SEQUENCE
    ===================================== */

    const runLoader = async () => {

      /* Minimum loading time + image readiness */

      await Promise.all([
        delay(LOADING_DURATION),
        waitForHeroImage(),
      ]);

      if (cancelled) return;

      /* Complete the loading line */

      setPhase("ready");

      await delay(FILL_DURATION);

      if (cancelled) return;

      /* Start opening both doors */

      shell.dataset.intro = "opening";

      setPhase("opening");

      await delay(DOOR_DURATION + 80);

      if (cancelled) return;

      /* Save the session state */

      seenInDocument = true;

      try {
        sessionStorage.setItem(
          SESSION_KEY,
          "true"
        );
      } catch {}

      /* Remove loader completely */

      shell.dataset.intro = "skip";

      setPhase("done");

      releaseScroll();
    };

    runLoader();

    /* =====================================
       CLEANUP
    ===================================== */

    return () => {
      cancelled = true;

      timers.forEach((timer) => {
        window.clearTimeout(timer);
      });

      timers.clear();

      releaseScroll();
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      ref={shellRef}
      id="qh-loader-shell"
      data-intro="pending"
      className={styles.shell}
      suppressHydrationWarning
    >

      {/* SESSION CHECK BEFORE HYDRATION */}

      <script
        dangerouslySetInnerHTML={{
          __html: bootstrapScript,
        }}
      />

      <div
        className={[
          styles.loader,

          isReady
            ? styles.loaderReady
            : "",

          isOpening
            ? styles.loaderOpening
            : "",
        ].join(" ")}
        style={{
          "--loading-duration":
            `${LOADING_DURATION}ms`,

          "--fill-duration":
            `${FILL_DURATION}ms`,

          "--door-duration":
            `${DOOR_DURATION}ms`,
        }}
        role="status"
        aria-label="QUILL HOME yükleniyor"
      >

        {/* =================================
            LEFT PREMIUM DOOR
        ================================= */}

        <div className={styles.doors}>

          <div
            className={[
              styles.door,
              styles.leftDoor,
            ].join(" ")}
            aria-hidden="true"
          >
            <div className={styles.doorSurface}>

              <div className={styles.outerFrame} />

              <div className={styles.innerFrame} />

              <div className={styles.upperPanel} />

              <div className={styles.lowerPanel} />

              <div className={styles.handlePlate}>
                <span className={styles.handle} />
              </div>

            </div>
          </div>

          {/* =================================
              RIGHT PREMIUM DOOR
          ================================= */}

          <div
            className={[
              styles.door,
              styles.rightDoor,
            ].join(" ")}
            aria-hidden="true"
          >
            <div className={styles.doorSurface}>

              <div className={styles.outerFrame} />

              <div className={styles.innerFrame} />

              <div className={styles.upperPanel} />

              <div className={styles.lowerPanel} />

              <div className={styles.handlePlate}>
                <span className={styles.handle} />
              </div>

            </div>
          </div>

        </div>

        {/* =================================
            CENTER LOGO AND LOADING LINE
        ================================= */}

        <div className={styles.centerContent}>

          <div className={styles.logoWrap}>

            <div
              className={styles.logoAura}
              aria-hidden="true"
            />

            <Image
              src="/images/brand/quill-logo-dark.png"
              alt="QUILL HOME"
              width={1308}
              height={445}
              sizes="(max-width: 767px) 76vw, 520px"
              quality={85}
              loading="eager"
              fetchPriority="high"
              draggable={false}
              className={styles.logo}
            />

          </div>

          {/* PREMIUM LOADING LINE */}

          <div
            className={styles.loadingBlock}
            aria-hidden="true"
          >

            <div className={styles.loadingTrack}>

              <span className={styles.loadingFill} />

            </div>

            <div className={styles.loadingCaption}>

              DESIGN & LIVING

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}