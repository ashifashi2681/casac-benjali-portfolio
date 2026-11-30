"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Business Portfolio";
const TITLE = "Diverse Ventures. One Entrepreneurial Vision.";
const SHORT_DESCRIPTION =
  "Casac Benjali's entrepreneurial portfolio spans business consulting, education, professional development, and travel. Each venture represents a different area of business activity, shaped by practical experience and a focus on creating value.";
const CLOSING_LINE = "One entrepreneurial vision, many ventures.";
const CTA_HREF = "#contact";
const CTA_PRIMARY = "Explore Our Ventures";

const VENTURES = [
  {
    id: "sanme-deco",
    name: "Sanme Deco",
    descriptor: "Founder & CEO",
    description:
      "A business consulting and ventures company founded and led by Casac Benjali.",
    link: null,
  },
  {
    id: "benjali-business-school",
    name: "Benjali Business School",
    descriptor: "Business Education",
    description:
      "Business education and development programmes for professionals and entrepreneurs.",
    link: null,
  },
  {
    id: "future-academy",
    name: "Future Academy",
    descriptor: "Professional Development",
    description:
      "Education and professional development programmes across disciplines.",
    link: null,
  },
  {
    id: "canbis-consulting",
    name: "Canbis Consulting",
    descriptor: "Business Consulting, Qatar",
    description:
      "Business consulting services supporting organisations in Qatar and beyond.",
    link: null,
  },
  {
    id: "transbiz-consulting",
    name: "Transbiz Consulting",
    descriptor: "Business Growth & Transformation",
    description:
      "Business growth and transformation advisory for scaling organisations.",
    link: null,
  },
  {
    id: "travel-holidays",
    name: "Travel & Holidays",
    descriptor: "Travel & Tourism",
    description:
      "Travel and tourism services for leisure and business travellers.",
    link: null,
  },
  {
    id: "travel-dubai",
    name: "Travel & Dubai",
    descriptor: "Dubai-Focused Travel Services",
    description:
      "Dubai-focused travel services connecting visitors with the city's experiences.",
    link: null,
  },
  {
    id: "benarc-benfexal",
    name: "Benarc & Benfexal",
    descriptor: "Business Ventures",
    description: "",
    link: null,
  },
];

function Venture() {
  const rootRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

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
       * Constellation line — draws progressively as the section enters view.
       */
      const lines = gsap.utils.toArray("[data-constellation-line]", root);
      let lineTween;
      if (lines.length) {
        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });
        lineTween = gsap.to(lines, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 2.2,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /*
       * Venture bubbles — appear in sequence as the section enters view.
       */
      const bubbles = gsap.utils.toArray("[data-venture-bubble]", root);
      bubbles.forEach((bubble) => {
        gsap.fromTo(
          bubble,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: reducedMotion ? 0.01 : 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bubble,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => {
        narrativeTween?.kill();
        lineTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(lines);
        bubbles.forEach((bubble) => gsap.killTweensOf(bubble));
      };
    },
    { scope: rootRef }
  );

  const selectedVenture = selectedIndex !== null ? VENTURES[selectedIndex] : null;

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Subtle radial brand-accent glow behind the constellation — neutral canvas. */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
        aria-hidden="true"
      />

      <SectionTitle
        subtitle={EYEBROW}
        title={TITLE}
        align="center"
        className="max-w-3xl mx-auto"
      />

      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(48px,8vw,96px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-12"
      >
        {/* LEFT — short description */}
        <div className="col-span-12 lg:col-span-5 grid gap-[clamp(24px,4vw,40px)]">
          <p
            data-reveal=""
            className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]"
          >
            {SHORT_DESCRIPTION}
          </p>
        </div>

        {/* RIGHT — venture constellation */}
        <div className="col-span-12 lg:col-span-7 flex flex-col items-center">
          <div
            className="relative w-full max-w-[720px] aspect-[4/3]"
            aria-label="Venture constellation showing Casac Benjali's business portfolio"
          >
            {/* Animated connecting line across business areas */}
            <svg
              data-constellation-line=""
              className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <polyline
                points="22,38 48,52 74,62 52,84 26,90"
                stroke="border-border-subtle"
                strokeWidth="1.5"
                className="transition-all duration-300"
              />
            </svg>

            {/* Asymmetrical typographic composition of ventures */}
            <div
              className="relative z-10 grid w-full h-full gap-[clamp(12px,2vw,20px)] p-[clamp(8px,2vw,16px)]"
              style={{
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                gridTemplateRows: "repeat(4, minmax(0, 1fr))",
              }}
            >
              {VENTURES.map((v, i) => {
                const isLarge =
                  i === 0 || i === 3 || i === 5;
                const isSelected = selectedIndex === i;
                return (
                  <div
                    key={v.id}
                    data-venture-bubble=""
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(i)}
                    className={`flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface p-4 text-center transition-all duration-300 group cursor-pointer ${isSelected ? "border-brand-blue bg-surface/90 shadow-[0_0_30px_rgba(0,163,255,0.2)] z-10" : "hover:border-border-strong hover:bg-surface-hover"}`}
                    style={{
                      gridColumn:
                        i === 0 ? "1 / 4" : i === 3 ? "3 / 5" : i === 5 ? "2 / 4" : undefined,
                      gridRow: i === 0 ? "1 / 3" : undefined,
                    }}
                  >
                    <span
                      className="block text-xs font-bold uppercase tracking-wider text-foreground-secondary mb-1"
                    >
                      {v.descriptor}
                    </span>
                    <h3
                      className={`m-0 leading-tight tracking-[-0.02em] text-foreground group-hover:text-brand-blue transition-colors ${isLarge ? "text-[clamp(1.1rem,2.2vw,1.75rem)] font-extrabold" : "text-[clamp(0.9rem,1.6vw,1.25rem)] font-semibold"}`}
                    >
                      {v.name}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected venture info panel */}
          {selectedVenture && (
            <div
              data-venture-panel=""
              className="mt-[clamp(24px,4vw,40px)] w-full max-w-[720px] grid grid-cols-1 sm:grid-cols-2 gap-[clamp(24px,4vw,40px)] p-6 rounded-2xl border border-border-strong bg-surface shadow-xl animate-[fadeIn_0.4s_ease-out]"
            >
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
                  Selected Venture
                </span>
                <h3 className="m-0 text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold leading-none tracking-[-0.01em] text-foreground mb-2">
                  {selectedVenture.name}
                </h3>
                <p className="m-0 text-[clamp(0.9rem,0.85rem+0.15vw,1.05rem)] leading-relaxed text-foreground-secondary">
                  {selectedVenture.description ||
                    "Business details coming soon — industry and overview to be confirmed."}
                </p>
              </div>
              {selectedVenture.link && (
                <a
                  href={selectedVenture.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-blue bg-brand-blue px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover mt-6"
                >
                  Visit venture
                  <span aria-hidden="true" className="text-xs">→</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Closing — tagline + CTA */}
      <div className="mx-auto mt-[clamp(48px,6vw,80px)] grid max-w-240 gap-6 items-center text-center">
        <p className="m-0 text-[clamp(1.1rem,1rem+0.4vw,1.5rem)] font-extrabold leading-none tracking-[-0.02em] italic text-foreground">
          {CLOSING_LINE}
        </p>
        <a
          href={CTA_HREF}
          className="mx-auto inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        >
          {CTA_PRIMARY}
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
          >
            →
          </span>
        </a>
      </div>

      {/* Image placeholder — genuine venture logos can be added here later.
           Use official brand logos for each business; avoid inventing logos
           or using unrelated stock photography. */}

      {/*
        <div className="absolute right-[-8%] bottom-[-8%] md:right-[-4%] md:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/venture-constellation.svg"
            alt="Venture constellation visual"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default Venture;

