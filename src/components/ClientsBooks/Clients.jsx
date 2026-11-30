"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Trusted By Businesses & Organisations";
const TITLE = "Building Trust Through Experience";
const CTA_HREF = "#experience";
const CTA_PRIMARY = "Explore My Experience";

const INTRO =
  "Over the years, Casac Benjali has worked with businesses, organisations, and professionals across multiple industries in India and the GCC. These selected organisations reflect a breadth of business consulting experience, corporate training clients, leadership development, and sales coaching engagements \u2014 built on a shared journey of learning and performance.";

const CLOSING =
  "Different industries. Diverse challenges. A shared journey of learning, leadership, and performance.";

const CLIENTS = [
  "Lulu",
  "Popular Hyundai",
  "Popular Mega",
  "EVM Skoda",
  "SBI",
  "SBI Life",
  "LIC",
  "Auto Pack",
];

// Asymmetrical editorial positions for the signature wall (desktop).
// Expressed as percentages of the wall container.
const WALL_POSITIONS = [
  { top: "6%", left: "4%", scale: 1 },
  { top: "2%", left: "26%", scale: 1.15 },
  { top: "16%", left: "48%", scale: 1 },
  { top: "2%", left: "74%", scale: 1.05 },
  { top: "30%", left: "6%", scale: 1 },
  { top: "24%", left: "62%", scale: 1 },
  { top: "42%", left: "38%", scale: 0.95 },
  { top: "36%", left: "80%", scale: 1 },
];

function Clients() {
  const rootRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      /* Entrance reveal � every reveal target settles in with a soft
       * slide-up and fade, staggered for individual timing. */
      const revealItems = gsap.utils.toArray("[data-reveal]", root);
      let revealTween;
      if (revealItems.length) {
        revealTween = gsap.from(revealItems, {
          y: reducedMotion ? 0 : 34,
          opacity: reducedMotion ? 1 : 0,
          duration: reducedMotion ? 0.01 : 0.95,
          ease: "power3.out",
          stagger: reducedMotion ? 0 : 0.12,
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Connecting lines between client identities � drawn on section enter. */
      const lines = gsap.utils.toArray("[data-connect-line]", root);
      const lineTweens = [];
      if (lines.length && !reducedMotion) {
        lines.forEach((line) => {
          const length = line.getTotalLength() || 0;
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
          lineTweens.push(
            gsap.to(line, {
              strokeDashoffset: 0,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: root,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            })
          );
        });
      }

      return () => {
        revealTween?.scrollTrigger?.kill();
        revealTween?.kill();
        lineTweens.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
      };
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative z-1 w-full overflow-hidden bg-background px-[clamp(24px,7vw,120px)] py-[clamp(96px,12vw,180px)]"
    >
      {/* Ambient brand glow � matches the Trusted section treatment. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[-12%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.06)_0%,rgba(217,154,50,0.03)_45%,transparent_70%)]"
      />

      <div className="relative z-1 mx-auto grid w-full max-w-[72rem] gap-[clamp(48px,6vw,80px)]">
        <SectionTitle subtitle={EYEBROW} title={TITLE} align="start" />

        {/* LEFT � editorial introduction */}
        <div className="col-span-12 lg:col-span-5">
          <p
            data-reveal
            className="text-[clamp(17px,2vw,21px)] leading-[1.7] text-foreground-secondary mb-6"
          >
            {INTRO}
          </p>

          <p
            data-reveal
            className="mt-4 text-[clamp(16px,1.9vw,20px)] leading-[1.6] text-foreground/90 font-medium italic"
          >
            {CLOSING}
          </p>

          <div data-reveal className="mt-[clamp(40px,6vw,72px)]">
            <a
              href={CTA_HREF}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-blue text-black font-semibold text-[clamp(15px,1.8vw,18px)] hover:bg-brand-blue hover:shadow-[0_0_24px_rgba(0,163,255,0.45)] hover:-translate-y-[2px] transition-all duration-300 ease-out"
            >
              {CTA_PRIMARY}
            </a>
          </div>
        </div>

        {/* RIGHT � The Client Signature Wall */}
        <div className="col-span-12 lg:col-span-7">
          <p
            data-reveal
            className="mb-[clamp(16px,3vw,24px)] text-[clamp(13px,1.5vw,16px)] font-bold uppercase tracking-widest text-foreground-tertiary"
          >
            Selected Organisations
          </p>

          {/* Signature wall container.
               Desktop: fixed-height absolute asymmetrical composition.
               Mobile: responsive two-column grid, all names visible. */}
          <div
            className="relative w-full grid grid-cols-2 gap-y-[clamp(24px,4vw,40px)] gap-x-[clamp(24px,5vw,64px)] justify-items-center lg:block lg:h-[clamp(420px,56vw,700px)]"
          >
            {CLIENTS.map((name, index) => {
              const pos = WALL_POSITIONS[index];
              const isHovered = hoveredIndex === index;
              return (
                <div
                  key={name}
                  data-reveal
                  data-client
                  data-index={index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`
                    group relative text-center transition-transform duration-300 ease-out
                    ${isHovered ? "scale-[1.08] z-10" : "scale-100"}
                    lg:w-[clamp(110px,16vw,170px)]
                    lg:absolute lg:top-[${pos.top}] lg:left-[${pos.left}] lg:scale-[${pos.scale}]
                  `}
                >
                  {/*
                   * Authorised brand logo goes here. Drop the asset into
                   * /public/images/clients/, then uncomment the <img>
                   * below and remove the <span>. Keep logos monochrome.
                   *
                   * <img
                   *   src={`/images/clients/${name.toLowerCase().replace(/\s+/g, '-')}.svg`}
                   *   alt={`${name} logo`}
                   *   width={150}
                   *   height={40}
                   *   loading="lazy"
                   *   className="h-8 w-auto max-w-[75%] object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none"
                   * />
                   */}
                  <span
                    data-client-name
                    aria-label={name}
                    className={`block text-[clamp(13px,1.7vw,17px)] font-bold uppercase leading-[1.4] tracking-[0.18em] transition-all duration-300 ease-out ${isHovered ? "text-brand-blue" : hoveredIndex === null ? "text-foreground-tertiary" : "text-foreground-tertiary/40"}`}
                  >
                    {name}
                  </span>
                </div>
              );
            })}

            {/* Connecting lines � thin brand accent weaving between identities. */}
            <svg
              data-connect-lines
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {WALL_POSITIONS.slice(0, -1).map((p, i) => {
                const next = WALL_POSITIONS[i + 1];
                const x1 = `${parseFloat(p.left) + 6}%`;
                const y1 = `${parseFloat(p.top) + 4}%`;
                const x2 = `${parseFloat(next.left) + 6}%`;
                const y2 = `${parseFloat(next.top) + 4}%`;
                return (
                  <line
                    key={i}
                    data-connect-line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(0,163,255,0.2)"
                    strokeWidth={1}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Clients;
