"use client";

import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/* =========================================
   GSAP PLUGIN REGISTRATION
========================================= */

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger
);

/* =========================================
   QUILL HOME — PREMIUM SECTION REVEAL
========================================= */

export default function SectionReveal({
  children,
  duration = 1.8,
  distance = 45,
  start = "top 88%",
  delay = 0,
}) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      /* =====================================
         ANIMATION TARGET
      ===================================== */

      const content =
        section.querySelector(
          "[data-reveal-content]"
        ) ||
        section.firstElementChild;

      if (!content) return;

      /* =====================================
         RESPONSIVE & ACCESSIBLE MOTION
      ===================================== */

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {

          /* Keep already visible content visible */

          if (
            section.getBoundingClientRect().top <
            window.innerHeight * 0.88
          ) {
            return;
          }

          /* =================================
             PREMIUM SCROLL REVEAL
          ================================= */

          gsap.fromTo(
            content,

            {
              opacity: 0,

              y: distance,
            },

            {
              opacity: 1,

              y: 0,

              duration: duration,

              delay: delay,

              ease: "power2.out",

              clearProps: "opacity,transform",

              scrollTrigger: {
                trigger: section,

                start: start,

                once: true,

                toggleActions:
                  "play none none none",

                markers: false,
              },
            }
          );
        }
      );

      /* =====================================
         CLEANUP
      ===================================== */

      return () => {
        media.revert();
      };
    },

    {
      scope: sectionRef,

      dependencies: [
        duration,
        distance,
        start,
        delay,
      ],

      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={sectionRef}
      className="relative w-full min-w-0"
    >
      {children}
    </div>
  );
}