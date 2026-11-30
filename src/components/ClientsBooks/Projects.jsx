"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { counterUpAll } from "@/animations/counter";

const EYEBROW = "Consulting & Project Experience";
const TITLE = "Turning Business Challenges Into Progress";
const PROJECT_COUNT = "2500";
const CTA_HREF = "#projects";
const CTA_PRIMARY = "Discuss Your Project";

const INTRO =
  "With 2,500+ consulting projects across India and the GCC, Casac Benjali brings strategic thinking and practical business experience to organisations seeking better performance and sustainable growth.";

const SUPPORTING =
  "Experience shaped by diverse business challenges, industries, and organisational goals.";

const FOCUS_AREAS = [
  {
    name: "Business Strategy & Growth",
    phrase: "Strategic planning and sustainable growth frameworks.",
  },
  {
    name: "Sales & Marketing Performance",
    phrase: "Sales strategy and marketing performance programmes.",
  },
  {
    name: "Leadership & Organisational Development",
    phrase: "Leadership coaching and organisational capability building.",
  },
  {
    name: "Operational Efficiency",
    phrase: "Operational improvement and process optimisation.",
  },
  {
    name: "Business Transformation",
    phrase: "End-to-end business transformation and change management.",
  },
];

// Editorial node positions for the blueprint map (desktop).
const NODE_POSITIONS = [
  { top: "8%", left: "0%", scale: 1 },
  { top: "26%", left: "10%", scale: 1.05 },
  { top: "44%", left: "0%", scale: 1 },
  { top: "62%", left: "12%", scale: 1 },
  { top: "80%", left: "0%", scale: 1 },
];

function Projects() {
  const rootRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      /* Blueprint grid � subtle technical grid drawn on section enter. */
      const grid = root.querySelector("[data-blueprint-grid]");
      if (grid && !reducedMotion) {
        gsap.fromTo(
          grid,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      /* Connecting lines between focus nodes � drawn on section enter. */
      const lines = gsap.utils.toArray("[data-blueprint-line]", root);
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

      /* Sequential reveal of focus nodes and supporting copy. */
      const revealItems = gsap.utils.toArray("[data-reveal]", root);
      let revealTween;
      if (revealItems.length) {
        revealTween = gsap.from(revealItems, {
          y: reducedMotion ? 0 : 24,
          opacity: reducedMotion ? 1 : 0,
          duration: reducedMotion ? 0.01 : 0.9,
          ease: "power3.out",
          stagger: reducedMotion ? 0 : 0.12,
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Count up the project figure once on section enter. */
      const killCounters = counterUpAll(root, {
        duration: 2.2,
        delay: 0.2,
      });

      return () => {
        revealTween?.scrollTrigger?.kill();
        revealTween?.kill();
        lineTweens.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
        killCounters();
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

      {/* Blueprint technical grid */}
      <div
        data-blueprint-grid
        className="absolute inset-0 z-0 pointer-events-none bg-[repeating-linear-gradient(0deg,rgba(0,163,255,0.03)_0px,rgba(0,163,255,0.03)_1px,transparent_1px,transparent_24px),repeating-linear-gradient(90deg,rgba(0,163,255,0.03)_0px,rgba(0,163,255,0.03)_1px,transparent_1px,transparent_24px)]"
      />

      <div className="relative z-1 mx-auto grid w-full max-w-[72rem] gap-[clamp(48px,6vw,80px)]">
        <SectionTitle subtitle={EYEBROW} title={TITLE} align="start" />

        <div data-reveal className="text-[clamp(17px,2vw,21px)] leading-[1.7] text-foreground-secondary mb-[clamp(24px,4vw,40px)]">
          {INTRO}
        </div>

        {/* Left column � project figure + CTA */}
        <div className="col-span-12 lg:col-span-5">
          <div
            data-reveal
            className="flex items-baseline gap-2 mb-6"
          >
            <span
              data-count={PROJECT_COUNT}
              className="text-[clamp(40px,8vw,80px)] font-extrabold leading-none text-foreground tracking-[-0.02em] tabular-nums"
            >
              {PROJECT_COUNT}
            </span>
            <span className="text-[clamp(16px,2vw,22px)] font-bold text-brand-blue tracking-tighter uppercase">
              consulting projects
            </span>
          </div>

          <div data-reveal className="mt-[clamp(16px,3vw,28px)] text-[clamp(15px,1.8vw,18px)] leading-relaxed text-foreground-secondary mb-[clamp(32px,5vw,56px)]">
            {SUPPORTING}
          </div>

          <div data-reveal>
            <a
              href={CTA_HREF}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-blue text-black font-semibold text-[clamp(15px,1.8vw,18px)] hover:bg-brand-blue hover:shadow-[0_0_24px_rgba(0,163,255,0.45)] hover:-translate-y-[2px] transition-all duration-300 ease-out"
            >
              {CTA_PRIMARY}
            </a>
          </div>
        </div>

        {/* Right column � connected blueprint nodes */}
        <div className="col-span-12 lg:col-span-7">
          <div className="relative w-full lg:h-[clamp(500px,70vw,760px)]">
            {FOCUS_AREAS.map((area, index) => {
              const pos = NODE_POSITIONS[index];
              const isHovered = hoveredIndex === index;
              return (
                <div
                  key={area.name}
                  data-reveal
                  data-focus-node
                  data-index={index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative flex items-start gap-3 px-4 py-[clamp(16px,3vw,24px)] rounded-xl transition-all duration-300 ease-out w-[clamp(220px,40vw,420px)] ${
                    isHovered
                      ? "bg-surface-soft/50 border border-brand-blue/50 z-10"
                      : "border-transparent hover:border-border-subtle hover:bg-surface-soft/30"
                  } lg:absolute lg:top-[${pos.top}] lg:left-[${pos.left}] lg:scale-[${pos.scale}]`}
                >
                  {/* Node marker */}
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className={`w-[clamp(10px,1.4vw,14px)] h-[clamp(10px,1.4vw,14px)] rounded-full transition-all duration-300 ease-out ${
                        isHovered
                          ? "bg-brand-blue ring-2 ring-brand-blue/30"
                          : "bg-brand-blue/20"
                      }`}
                    />
                  </div>

                  <div>
                    <h4
                      className={`mb-1 font-bold tracking-tight leading-[1.2] ${
                        isHovered ? "text-foreground" : "text-foreground-secondary"
                      } text-[clamp(15px,1.8vw,18px)]`}
                    >
                      {area.name}
                    </h4>
                    <p className="text-[clamp(13px,1.5vw,15px)] leading-relaxed text-foreground-tertiary">
                      {area.phrase}
                    </p>

                    {/* Short description revealed on hover */}
                    {isHovered && (
                      <p className="mt-2 text-[clamp(12px,1.4vw,14px)] leading-relaxed text-foreground-secondary/80 italic">
                        Focus area for consulting engagements across India and the GCC.
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Connecting lines between nodes */}
            <svg
              data-blueprint-lines
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {FOCUS_AREAS.slice(0, -1).map((_, i) => {
                const p1 = NODE_POSITIONS[i];
                const p2 = NODE_POSITIONS[i + 1];
                const x1 = `${parseFloat(p1.left) + 4}%`;
                const y1 = `${parseFloat(p1.top) + 6}%`;
                const x2 = `${parseFloat(p2.left) + 4}%`;
                const y2 = `${parseFloat(p2.top) + 6}%`;
                return (
                  <line
                    key={i}
                    data-blueprint-line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(0,163,255,0.15)"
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

export default Projects;
