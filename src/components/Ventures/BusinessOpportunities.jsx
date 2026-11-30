"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Business Opportunities";
const TITLE = "Exploring Opportunities. Creating Business Possibilities.";
const SHORT_DESCRIPTION =
  "Business opportunities grow through the right ideas, meaningful connections, and practical business experience. Through his entrepreneurial journey across consulting, education, training, and travel, Casac Benjali brings a practical perspective to business development and growth.";
const TAGLINE = "Explore Opportunities. Build Connections. Create Value.";
const CTA_HREF = "#contact";
const CTA_PRIMARY = "Discuss a Business Opportunity";

const CENTER = { x: 50, y: 50 };

const THEMES = [
  {
    id: "ideas",
    title: "Ideas",
    position: { x: 50, y: 22 },
    labelPosition: "top",
    description:
      "The spark that starts every venture — the right idea at the right time changes everything.",
  },
  {
    id: "connections",
    title: "Connections",
    position: { x: 18, y: 82 },
    labelPosition: "left",
    description:
      "Meaningful relationships that open doors, build trust, and create lasting value.",
  },
  {
    id: "growth",
    title: "Business Growth",
    position: { x: 82, y: 82 },
    labelPosition: "right",
    description:
      "Scaling what works into sustainable, lasting business impact.",
  },
];

function BusinessOpportunities() {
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
       * Orbital signal lines — draw in from the centre to each theme
       * as the section scrolls into view.
       */
      const lines = gsap.utils.toArray("[data-orbit-line]", root);
      let linesTween;
      if (lines.length) {
        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });
        linesTween = gsap.to(lines, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 2.5,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /*
       * Moving light dots — travel from the centre to each theme
       * and back, creating the animated signal effect.
       */
      const dots = gsap.utils.toArray("[data-orbit-dot]", root);
      dots.forEach((dot, i) => {
        const theme = THEMES[i];
        gsap.fromTo(
          dot,
          { cx: CENTER.x, cy: CENTER.y },
          {
            cx: theme.position.x,
            cy: theme.position.y,
            repeat: -1,
            yoyo: true,
            duration: reducedMotion ? 0.01 : 3 + i * 0.6,
            ease: "sine.inOut",
          }
        );
      });

      return () => {
        narrativeTween?.kill();
        linesTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(lines);
        dots.forEach((dot) => gsap.killTweensOf(dot));
      };
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Subtle radial brand-accent glow behind the diagram — immersive dark canvas. */}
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

        {/* RIGHT — orbital opportunity signal diagram */}
        <div className="col-span-12 lg:col-span-7 flex flex-col items-center">
          <div
            className="relative w-full max-w-[560px] aspect-square"
            aria-label="Opportunity signal diagram connecting ideas, connections, and business growth"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Fine connecting lines from centre to each theme */}
              <line
                data-orbit-line=""
                x1={CENTER.x}
                y1={CENTER.y}
                x2={THEMES[0].position.x}
                y2={THEMES[0].position.y}
                stroke="border-border-subtle"
                strokeWidth="1"
                className="transition-all duration-300 hover:stroke-brand-blue/60"
              />
              <line
                data-orbit-line=""
                x1={CENTER.x}
                y1={CENTER.y}
                x2={THEMES[1].position.x}
                y2={THEMES[1].position.y}
                stroke="border-border-subtle"
                strokeWidth="1"
                className="transition-all duration-300 hover:stroke-brand-blue/60"
              />
              <line
                data-orbit-line=""
                x1={CENTER.x}
                y1={CENTER.y}
                x2={THEMES[2].position.x}
                y2={THEMES[2].position.y}
                stroke="border-border-subtle"
                strokeWidth="1"
                className="transition-all duration-300 hover:stroke-brand-blue/60"
              />

              {/* Moving signal dots */}
              {THEMES.map((theme) => (
                <circle
                  key={theme.id}
                  data-orbit-dot=""
                  cx={CENTER.x}
                  cy={CENTER.y}
                  r="2.5"
                  fill="brand-blue"
                  className="shadow-[0_0_10px_rgba(0,163,255,0.8)]"
                />
              ))}
            </svg>

            {/* Three theme nodes positioned around the diagram */}
            <div className="flex items-center justify-center gap-[clamp(24px,4vw,48px)] mt-[clamp(32px,5vw,64px)]">
              {THEMES.map((theme) => (
                <div
                  key={theme.id}
                  className="relative flex flex-col items-center gap-2 group cursor-pointer transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-full border border-border-subtle bg-surface flex items-center justify-center text-[clamp(1.25rem,2vw,1.75rem)] transition-all duration-300 group-hover:border-brand-blue group-hover:bg-brand-blue/10 group-hover:scale-110"
                  >
                    <span aria-hidden="true">
                      {theme.id === "ideas" ? "💡" : theme.id === "connections" ? "🤝" : "📈"}
                    </span>
                  </div>
                  <h4
                    className="m-0 text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground group-hover:text-brand-blue transition-colors text-center"
                  >
                    {theme.title}
                  </h4>
                  <p
                    className="m-0 text-[clamp(0.8rem,0.7rem+0.15vw,0.9rem)] leading-relaxed text-foreground-secondary/70 text-center max-w-[20ch] opacity-0 max-h-0 overflow-hidden transition-[opacity,max-height] duration-300 group-hover:opacity-100 group-hover:max-h-[6rem] group-hover:mt-2"
                  >
                    {theme.description}
                  </p>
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

      {/* Image placeholder — motion graphics, typography, and abstract visuals
           communicate this section better than stock photography. Uncomment and
           set src if a supporting image is needed later. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/business-opportunities-signal.svg"
            alt="Opportunity signal diagram"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default BusinessOpportunities;
