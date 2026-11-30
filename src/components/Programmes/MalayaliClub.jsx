"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Business Community & Entrepreneurial Growth";
const TITLE = "Malayali Business Club";
const STACKED_LINES = ["Learn.", "Connect.", "Collaborate.", "Grow."];
const SHORT_DESCRIPTION =
  "Malayali Business Club is a business community and learning platform for Malayali entrepreneurs and business professionals to exchange knowledge, build meaningful connections, collaborate, and grow together.";
const TAGLINE = "Learn. Connect. Collaborate. Grow.";
const CTA_HREF = "#malayali-club";
const CTA_PRIMARY = "Explore Malayali Business Club";
const CTA_SECONDARY = "Join Now";

const FOCUS_AREAS = [
  {
    title: "Business Learning",
    phrase: "Practical frameworks and insights you can apply immediately.",
  },
  {
    title: "Entrepreneur Networking",
    phrase: "Build meaningful connections with Malayali founders across industries.",
  },
  {
    title: "Knowledge Sharing",
    phrase: "Exchange real-world founder experiences and proven growth strategies.",
  },
  {
    title: "Collaboration Opportunities",
    phrase: "Find partners, joint ventures, and co-growth collaborations.",
  },
  {
    title: "Business Growth",
    phrase: "Turn knowledge and connections into measurable business growth.",
  },
];

function MalayaliClub() {
  const rootRef = useRef(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      const stackLines = gsap.utils.toArray("[data-stack-line]", root);
      let stackTween = null;
      if (stackLines.length) {
        stackTween = gsap.fromTo(
          stackLines,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 1,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.15,
            scrollTrigger: {
              trigger: root,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const descItems = gsap.utils.toArray("[data-stack-desc]", root);
      let descTween = null;
      if (descItems.length) {
        descTween = gsap.fromTo(
          descItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.9,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.1,
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const panels = gsap.utils.toArray("[data-panel]", root);
      let panelTween = null;
      if (panels.length) {
        panelTween = gsap.fromTo(
          panels,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.95,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.16,
            scrollTrigger: {
              trigger: root,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const panelText = gsap.utils.toArray("[data-panel-text]", root);
      let textTween = null;
      if (panelText.length) {
        textTween = gsap.fromTo(
          panelText,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.8,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.1,
            delay: 0.15,
            scrollTrigger: {
              trigger: root,
              start: "top 78%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      return () => {
        stackTween?.kill();
        descTween?.kill();
        panelTween?.kill();
        textTween?.kill();
        gsap.killTweensOf(stackLines);
        gsap.killTweensOf(descItems);
        gsap.killTweensOf(panels);
        gsap.killTweensOf(panelText);
      };
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
      <SectionTitle subtitle={EYEBROW} title={TITLE} className="max-w-3xl" />

      {/* Editorial body — left stacked typography, right layered panels. */}
      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-12"
      >
        {/* LEFT — stacked typography + short description */}
        <div className="col-span-12 lg:col-span-5 grid gap-[clamp(16px,2.5vw,28px)]">
          <div className="grid gap-[clamp(8px,1.5vw,14px)]">
            <span
              className="inline-block mb-1 font-bold uppercase tracking-[0.24em] text-[clamp(0.75rem,0.7rem+0.2vw,0.85rem)] text-brand-gold"
            >
              Malayali Business Club
            </span>
            {STACKED_LINES.map((line) => (
              <h2
                key={line}
                data-stack-line=""
                className="m-0 block text-[clamp(3rem,8vw,9rem)] font-black leading-none tracking-tighter text-foreground"
              >
                {line}
              </h2>
            ))}
          </div>
          <p
            data-stack-desc=""
            className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]"
          >
            {SHORT_DESCRIPTION}
          </p>
        </div>

        {/* RIGHT — layered rectangular panels */}
        <div className="col-span-12 lg:col-span-7 relative">
          {/* Background: subtle abstract connecting lines — refined, no clichés. */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
              <line
                x1="0%"
                y1="15%"
                x2="100%"
                y2="25%"
                stroke="border-brand-blue"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              <line
                x1="10%"
                y1="45%"
                x2="95%"
                y2="55%"
                stroke="border-brand-gold"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
              <line
                x1="0%"
                y1="75%"
                x2="100%"
                y2="85%"
                stroke="border-brand-blue"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              <line
                x1="20%"
                y1="10%"
                x2="80%"
                y2="90%"
                stroke="border-brand-gold"
                strokeOpacity="0.05"
                strokeWidth="1"
              />
              <line
                x1="80%"
                y1="10%"
                x2="20%"
                y2="90%"
                stroke="border-brand-blue"
                strokeOpacity="0.05"
                strokeWidth="1"
              />
            </svg>
          </div>
          <div className="grid gap-[clamp(16px,2.5vw,24px)]">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.title}
                data-panel=""
                className="relative group z-10 rounded-xl border border-border-subtle bg-surface/60 backdrop-blur-sm p-[clamp(20px,4vw,32px)] transition-all duration-300 hover:border-brand-blue/60 hover:bg-surface hover:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.4)]"
              >
                <div data-panel-text="" className="grid gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1 w-[clamp(14px,1.5vw,22px)] rounded-full bg-brand-blue transition-all duration-300 group-hover:w-[clamp(40px,6vw,60px)]"
                  />
                  <h3
                    className="m-0 text-[clamp(1.15rem,1rem+0.3vw,1.45rem)] font-bold tracking-tight text-foreground group-hover:text-brand-blue transition-colors duration-300"
                  >
                    {area.title}
                  </h3>
                  <p
                    className="m-0 text-[clamp(0.85rem,0.75rem+0.25vw,1rem)] leading-relaxed text-foreground-tertiary/90 max-w-[46ch] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {area.phrase}
                  </p>
                </div>
              </div>
            ))}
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

      {/* Image placeholder — genuine photograph of Malayali entrepreneurs at a
           business meeting, networking event, or group discussion.
           Uncomment and set src when the photo is available. */}
      {/*
        <div className="absolute right-[-10%] bottom-[-10%] lg:right-[-6%] lg:bottom-[-6%] w-[clamp(200px,30vw,520px)] h-[clamp(200px,30vw,520px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/malayali-club.webp"
            alt="Malayali entrepreneurs at a business networking event"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default MalayaliClub;
