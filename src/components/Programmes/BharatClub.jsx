"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Pan-India Business Community";
const TITLE = "Bharat Business Club";
const LANGUAGES = ["Hindi", "English"];
const SHORT_DESCRIPTION =
  "Bharat Business Club is a business platform for entrepreneurs and professionals across India, bringing people together through business learning, networking, and business development opportunities.";
const TAGLINE = "Connect Across India. Learn. Grow.";
const CTA_HREF = "#bharat-club";
const CTA_PRIMARY = "Explore Bharat Business Club";
const CTA_SECONDARY = "Join Now";

const FOCUS_AREAS = [
  {
    title: "Business Learning",
    phrase: "Practical frameworks and insights for Indian markets.",
  },
  {
    title: "Professional Networking",
    phrase: "Connect with entrepreneurs and professionals across India.",
  },
  {
    title: "Knowledge Sharing",
    phrase: "Exchange region-specific business strategies and insights.",
  },
  {
    title: "Business Development",
    phrase: "Access development opportunities across sectors and states.",
  },
  {
    title: "Growth Opportunities",
    phrase: "Unlock pan-India growth and collaboration potential.",
  },
];

const MAP_VIEWBOX = "0 0 100 100";

/* Minimalist stylised outline of India (0–100 viewbox). */
const INDIA_OUTLINE =
  "M 38,10 L 58,8 L 72,12 L 86,22 L 94,34 L 96,50 L 90,66 L 80,76 L 70,80 L 60,78 L 50,70 L 44,62 L 38,52 L 34,40 L 36,28 Z";

/* Key city nodes for the network map. */
const LOCATIONS = [
  { x: 50, y: 30, label: "Delhi" },
  { x: 68, y: 48, label: "Kolkata" },
  { x: 45, y: 62, label: "Mumbai" },
  { x: 72, y: 72, label: "Chennai" },
  { x: 58, y: 78, label: "Bengaluru" },
];

function BharatClub() {
  const rootRef = useRef(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      /*
       * Intro copy — settles in after the heading reveal
       * (SectionTitle handles the heading itself).
       */
      const narrativeItems = gsap.utils.toArray("[data-reveal]", root);
      let narrativeTween;
      if (narrativeItems.length) {
        narrativeTween = gsap.from(narrativeItems, {
          y: 34,
          opacity: 0,
          duration: reducedMotion ? 0.01 : 0.95,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: {
            trigger: root,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /*
       * India outline — draws in as the section enters.
       */
      const mapOutline = root.querySelector("[data-map-outline]");
      let outlineTween;
      if (mapOutline && !reducedMotion) {
        const length = mapOutline.getTotalLength();
        gsap.set(mapOutline, { strokeDasharray: length, strokeDashoffset: length });
        outlineTween = gsap.to(mapOutline, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 2.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /*
       * Connection lines between nodes — draw in sequentially.
       */
      const mapLines = root.querySelectorAll("[data-map-line]");
      let linesTween;
      if (mapLines.length && !reducedMotion) {
        mapLines.forEach((line) => {
          const len = line.getTotalLength();
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        });
        linesTween = gsap.to(mapLines, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 1.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /*
       * Glowing location points — scale up on entry.
       */
      const mapPoints = gsap.utils.toArray("[data-map-point]", root);
      let pointsTween;
      if (mapPoints.length) {
        pointsTween = gsap.fromTo(
          mapPoints,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 1,
            ease: "back.out(1.4)",
            stagger: 0.12,
            scrollTrigger: {
              trigger: root,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      /*
       * Focus areas beneath the map — horizontal progression,
       * revealed one by one as the section enters.
       */
      const focusItems = gsap.utils.toArray("[data-focus-area]", root);
      let focusTween;
      if (focusItems.length) {
        focusTween = gsap.fromTo(
          focusItems,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.85,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.12,
            scrollTrigger: {
              trigger: root,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      return () => {
        narrativeTween?.kill();
        outlineTween?.kill();
        linesTween?.kill();
        pointsTween?.kill();
        focusTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(mapOutline);
        gsap.killTweensOf(mapLines);
        gsap.killTweensOf(mapPoints);
        gsap.killTweensOf(focusItems);
      };
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
      <SectionTitle subtitle={EYEBROW} title={TITLE} className="max-w-3xl" />

      {/* Body — content left, India map visual right. */}
      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-12"
      >
        {/* LEFT — language tags, title, short description */}
        <div className="col-span-12 lg:col-span-5 grid gap-[clamp(16px,2.5vw,28px)]">
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => (
              <span
                key={lang}
                data-reveal=""
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface/50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground-secondary"
              >
                {lang}
              </span>
            ))}
          </div>
          <h1
            data-reveal=""
            className="m-0 text-[clamp(3rem,8vw,9rem)] font-black leading-none tracking-tighter text-foreground"
          >
            Bharat Business Club
          </h1>
          <p
            data-reveal=""
            className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]"
          >
            {SHORT_DESCRIPTION}
          </p>
        </div>

        {/* RIGHT — minimalist India network map */}
        <div className="col-span-12 lg:col-span-7 relative flex flex-col items-center">
          <div
            className="relative w-full max-w-[420px] aspect-square"
            aria-label="Minimalist outline map of India"
          >
            <svg
              viewBox={MAP_VIEWBOX}
              className="w-full h-full overflow-visible"
              aria-hidden="true"
              fill="none"
              stroke="border-brand-blue"
              strokeWidth="1.5"
            >
              <path
                data-map-outline=""
                d={INDIA_OUTLINE}
                stroke="border-brand-blue"
                strokeWidth="1.5"
                fill="none"
                className="transition-all duration-300 hover:stroke-brand-blue/60"
              />
              {/* Connection lines between location nodes */}
              {LOCATIONS.map((loc, i) => (
                <line
                  key={`line-${i}`}
                  data-map-line=""
                  x1={LOCATIONS[0].x}
                  y1={LOCATIONS[0].y}
                  x2={loc.x}
                  y2={loc.y}
                  stroke="border-brand-gold"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                  className="transition-all duration-300 hover:stroke-brand-gold/80"
                />
              ))}
            </svg>

            {/* Glowing location points */}
            <div className="absolute inset-0 pointer-events-none">
              {LOCATIONS.map((loc) => (
                <div
                  key={loc.label}
                  data-map-point=""
                  className={`absolute left-[${loc.x}%] top-[${loc.y}%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand-blue shadow-[0_0_12px_rgba(0,163,255,0.6)] transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:shadow-[0_0_20px_rgba(0,163,255,0.8)]`}
                  aria-label={loc.label}
                />
              ))}
            </div>
          </div>

          {/* Focus areas — horizontal progression beneath map */}
          <div
            data-reveal=""
            className="mt-[clamp(24px,4vw,40px)] w-full max-w-[420px]"
          >
            <p className="m-0 mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
              Key Focus Areas
            </p>
            <div className="flex flex-col sm:flex-row gap-[clamp(12px,2vw,16px)]">
              {FOCUS_AREAS.map((area) => (
                <div
                  key={area.title}
                  data-focus-area=""
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface/50 px-4 py-3 transition-all duration-300 hover:border-brand-blue/50 hover:bg-surface-hover group"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 rounded-full bg-brand-blue group-hover:bg-brand-gold transition-colors"
                  />
                  <h4
                    className="m-0 text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground group-hover:text-brand-blue transition-colors"
                  >
                    {area.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Closing — tagline + CTA */}
      <div className="mx-auto mt-[clamp(48px,6vw,80px)] grid max-w-240 gap-6 items-center text-center">
        <p className="m-0 text-[clamp(1.1rem,1rem+0.4vw,1.5rem)] font-extrabold leading-none tracking-[-0.02em] italic text-foreground">
          {TAGLINE}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={CTA_HREF}
            className="group inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          >
            {CTA_PRIMARY}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
            >
              →
            </span>
          </a>
          <a
            href={CTA_HREF}
            className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-border-strong bg-surface px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground transition-all duration-300 hover:bg-surface-hover hover:border-border-strong motion-reduce:transition-none"
          >
            {CTA_SECONDARY}
          </a>
        </div>
      </div>

      {/* Image placeholder — no stock photography required; the custom vector map
           above serves as the central visual. Uncomment and set src if a custom
           map image is needed later. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/bharat-club-map.svg"
            alt="Interactive India network map"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default BharatClub;
