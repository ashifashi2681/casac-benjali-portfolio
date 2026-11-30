"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "The Entrepreneurial Journey";
const TITLE = "From Sales to Strategy. From Experience to Entrepreneurship.";
const SHORT_DESCRIPTION =
  "Casac Benjali's entrepreneurial journey has evolved through years of experience in sales, corporate coaching, strategic consulting, and business development. Each stage has shaped his practical approach to building businesses, developing people, and creating opportunities.";
const CLOSING_LINE =
  "A journey shaped by experience, continuous learning, and execution.";
const CTA_HREF = "#ventures";
const CTA_PRIMARY = "Explore My Business Ventures";

const MILESTONES = [
  {
    year: "2007",
    title: "Corporate & Leadership Coaching",
    description: "Entered the field of corporate and leadership coaching.",
  },
  {
    year: "2011",
    title: "Strategic Consulting",
    description: "Began his consulting journey in Dubai.",
  },
  {
    year: "2016",
    title: "Entrepreneurship & Business Coaching",
    description:
      "Shifted significant focus towards entrepreneurship and business coaching.",
  },
];

function EntrepreneurialJourney() {
  const rootRef = useRef(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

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

      const lines = gsap.utils.toArray("[data-timeline-line]", root);
      let lineTween;
      if (lines.length) {
        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });
        lineTween = gsap.to(lines, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 2,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const cards = gsap.utils.toArray("[data-milestone-card]", root);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: reducedMotion ? 0.01 : 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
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
        cards.forEach((card) => gsap.killTweensOf(card));
      };
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Subtle radial brand-accent glow behind the timeline — warm canvas. */}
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

        {/* RIGHT — horizontal timeline */}
        <div className="col-span-12 lg:col-span-7 flex flex-col items-center">
          <div
            className="relative w-full max-w-[700px]"
            aria-label="Entrepreneurial journey timeline with milestones from 2007, 2011, and 2016"
          >
            {/* Desktop horizontal timeline line */}
            <svg
              className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] pointer-events-none md:block hidden"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <line
                data-timeline-line=""
                x1="0"
                y1="50"
                x2="100"
                y2="50"
                stroke="border-border-subtle"
                strokeWidth="2"
                className="transition-all duration-300"
              />
            </svg>

            {/* Mobile vertical timeline line */}
            <svg
              className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-[2px] pointer-events-none block md:hidden"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <line
                data-timeline-line=""
                x1="50"
                y1="0"
                x2="50"
                y2="100"
                stroke="border-border-subtle"
                strokeWidth="2"
                className="transition-all duration-300"
              />
            </svg>
            {/* Milestone cards */}
            <div
              className="relative z-10 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-12 mt-[clamp(32px,5vw,64px)]"
            >
              {MILESTONES.map((m) => (
                <div
                  key={m.year}
                  data-milestone-card=""
                  className="shrink-0 w-full md:w-[220px] flex flex-col items-center px-4 md:px-0 transition-all duration-300 group cursor-pointer hover:scale-105"
                >
                  <span
                    className="block text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-tight text-brand-blue mb-3"
                  >
                    {m.year}
                  </span>
                  <h4
                    className="m-0 text-center text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground mb-2 group-hover:text-brand-blue transition-colors"
                  >
                    {m.title}
                  </h4>
                  <p
                    className="m-0 text-center text-xs leading-relaxed text-foreground-secondary/70"
                  >
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Closing — closing line + CTA */}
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

      {/* Image placeholder — chronological photos can be added later beside milestones.
           Use small archival-style images rather than generic stock photography. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] md:right-[-4%] md:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/entrepreneurial-journey.svg"
            alt="Entrepreneurial journey timeline"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default EntrepreneurialJourney;
