"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Professional & Organisational Development";
const TITLE = "Corporate Training";
const TAGLINE = "Develop People. Strengthen Teams. Improve Performance.";
const SHORT_DESCRIPTION =
  "Casac Benjali delivers customised corporate training programmes designed around organisational goals, team capabilities, and business requirements. The training focuses on developing people, strengthening professional skills, and improving workplace performance.";
const CTA_HREF = "#corporate-training";
const CTA_PRIMARY = "Request Corporate Training";

const MODULES = [
  {
    number: "01",
    title: "Leadership Development",
    icon: "📈",
    description:
      "Equip managers and emerging leaders with the mindset, decision-making frameworks, and people skills to lead high-performing teams.",
  },
  {
    number: "02",
    title: "Sales & Customer Engagement",
    icon: "🤝",
    description:
      "Practical selling techniques, consultative conversations, and customer retention strategies tailored to your market and sales cycle.",
  },
  {
    number: "03",
    title: "Team Performance",
    icon: "🎯",
    description:
      "Build alignment, accountability, and collaboration across functions so teams deliver consistent results under pressure.",
  },
  {
    number: "04",
    title: "Business Strategy",
    icon: "♟️",
    description:
      "Strategic planning sessions that clarify vision, prioritise initiatives, and translate goals into executable roadmaps.",
  },
  {
    number: "05",
    title: "Entrepreneurship",
    icon: "🚀",
    description:
      "From validating ideas to scaling operations — frameworks and mentorship for founders building ventures from the ground up.",
  },
  {
    number: "06",
    title: "Personal Development",
    icon: "🌱",
    description:
      "Communication, time management, and resilience training that helps individuals perform at their best every day.",
  },
];

function CorporateTraining() {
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
       * Training module cards — staggered reveal as the section
       * enters the viewport, each lifting into place.
       */
      const cards = gsap.utils.toArray("[data-module-card]", root);
      let cardsTween;
      if (cards.length) {
        cardsTween = gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.9,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.12,
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
      return () => {
        narrativeTween?.kill();
        cardsTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(cards);
      };
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
      <SectionTitle subtitle={EYEBROW} title={TITLE} className="max-w-3xl" />

      {/* Headline + description at top */}
      <div className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)] px-[clamp(24px,6vw,40px)]">
        <div
          className="col-span-12 lg:col-span-10 grid gap-[clamp(16px,2.5vw,28px)]"
        >
          <p
            data-reveal=""
            className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]"
          >
            {SHORT_DESCRIPTION}
          </p>
        </div>
      </div>

      {/* Six interactive training modules in a structured grid */}
      <div
        className="mx-auto grid w-full max-w-[80rem] gap-[clamp(24px,4vw,48px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-2 lg:grid-cols-3"
      >
        {MODULES.map((module) => (
          <div
            key={module.number}
            data-module-card=""
            className="group relative flex flex-col rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-300 hover:border-brand-blue/60 hover:bg-surface-hover hover:shadow-[0_25px_50px_-10px_rgba(0,0,0,0.3)] hover:-translate-y-2"
          >
            <div className="flex items-start gap-4">
              <span
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-brand-blue/20 bg-brand-blue/5 text-brand-blue font-mono font-bold text-sm tracking-tighter"
              >
                {module.number}
              </span>
              <span
                aria-hidden="true"
                className="text-[clamp(1.5rem,2vw,2.25rem)] select-none transition-transform duration-300 group-hover:scale-110"
              >
                {module.icon}
              </span>
            </div>
            <h3
              data-reveal=""
              className="mt-2 m-0 text-lg font-semibold leading-tight tracking-[-0.01em] text-foreground group-hover:text-brand-blue transition-colors"
            >
              {module.title}
            </h3>
            <p className="mt-3 text-[clamp(0.85rem,0.8rem+0.15vw,0.95rem)] leading-relaxed text-foreground-secondary/80 opacity-0 max-h-0 overflow-hidden transition-[opacity,max-height] duration-300 group-hover:opacity-100 group-hover:max-h-[6rem]">
              {module.description}
            </p>
          </div>
        ))}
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

      {/* Image placeholder — no photography essential; the module grid communicates
           the programme clearly. If genuine corporate training photographs are
           available, use one as a small supporting image rather than the main visual. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/corporate-training-modules.svg"
            alt="Interactive training modules grid"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default CorporateTraining;
