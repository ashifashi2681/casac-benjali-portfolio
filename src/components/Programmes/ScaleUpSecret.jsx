"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Business Growth & Scaling Programme";
const TITLE = "Business Scale-Up Secret";
const TAGLINE = "Build Smarter. Scale Stronger. Grow Further.";
const SHORT_DESCRIPTION =
  "Business Scale-Up Secret is a programme designed to help entrepreneurs understand the key principles, strategies, and systems needed to scale their businesses and move towards the next stage of growth.";
const CTA_HREF = "#scale-up-secret";
const CTA_PRIMARY = "Explore the Programme";
const CTA_SECONDARY = "Join Now";

const STEPS = [
  {
    title: "Business Growth Strategies",
    phrase: "Proven approaches to expand market reach and revenue.",
    height: 30,
  },
  {
    title: "Scalable Business Systems",
    phrase: "Build operations that grow without breaking.",
    height: 45,
  },
  {
    title: "Strategic Planning",
    phrase: "Set clear milestones and a roadmap to scale.",
    height: 55,
  },
  {
    title: "Business Development",
    phrase: "Forge partnerships and channels that accelerate growth.",
    height: 70,
  },
  {
    title: "Sustainable Growth",
    phrase: "Scale profitably with systems that endure.",
    height: 90,
  },
];

function ScaleUpSecret() {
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
       * Ascending growth steps — each block rises into position,
       * creating a gradual upward progression on scroll.
       */
      const steps = gsap.utils.toArray("[data-step]", root);
      let stepsTween;
      if (steps.length) {
        stepsTween = gsap.fromTo(
          steps,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.95,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.13,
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
        stepsTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(steps);
      };
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
      <SectionTitle subtitle={EYEBROW} title={TITLE} className="max-w-3xl" />

      {/* Body — content left, growth steps visual right. */}
      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-12"
      >
        {/* LEFT — short description */}
        <div className="col-span-12 lg:col-span-5 grid gap-[clamp(16px,2.5vw,28px)]">
          <p
            data-reveal=""
            className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]"
          >
            {SHORT_DESCRIPTION}
          </p>
        </div>

        {/* RIGHT — The Growth Blueprint: ascending 3D-style steps */}
        <div className="col-span-12 lg:col-span-7 relative flex flex-col items-center">
          <div
            className="relative w-full max-w-[520px] h-[420px] lg:h-[560px] flex items-end gap-3 overflow-hidden"
          >
            {/* Subtle grid lines — premium blueprint background */}
            <div
              className="absolute inset-0 -z-10 overflow-hidden"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, transparent 0 98%, rgba(255,255,255,0.03) 100%), repeating-linear-gradient(to bottom, transparent 0 98%, rgba(255,255,255,0.03) 100%)",
                backgroundSize: "40px 40px",
              }}
            />

            {/* Restrained accent lighting behind the tallest block */}
            <div
              className="absolute -bottom-6 right-[20%] w-[300px] h-[300px] rounded-full bg-brand-blue/10 blur-[60px] -z-10 transition-all duration-300 group-hover:bg-brand-blue/20"
            />

            {STEPS.map((step, i) => (
              <div
                key={step.title}
                data-step=""
                className="flex flex-col items-center gap-2 w-full group"
              >
                <div
                  className="relative w-full max-w-[96px] rounded-xl border border-border-subtle bg-surface/70 backdrop-blur-sm shadow-[0_20px_40px_-10px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-brand-blue/60 hover:bg-surface/90 group-hover:shadow-[0_25px_50px_-10px_rgba(0,163,255,0.25)]"
                  style={{ height: `${step.height}%` }}
                >
                  {/* Top accent rim light */}
                  <div
                    className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-[70%] h-[1px] bg-brand-blue/50 group-hover:bg-brand-blue/80 transition-colors"
                    aria-hidden="true"
                  />
                  <div className="p-4 flex flex-col items-center gap-2">
                    <span
                      className="w-8 h-8 rounded-full border border-brand-blue/30 bg-brand-blue/10 flex items-center justify-center text-[clamp(0.8rem,0.7rem+0.2vw,1rem)] font-bold text-brand-blue"
                    >
                      {i + 1}
                    </span>
                    <h4
                      className="m-0 text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground group-hover:text-brand-blue transition-colors text-center"
                    >
                      {step.title}
                    </h4>
                  </div>
                </div>
                <p className="m-0 text-[clamp(0.8rem,0.7rem+0.15vw,0.9rem)] text-foreground-tertiary/80 text-center max-w-[24ch] leading-relaxed">
                  {step.phrase}
                </p>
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

      {/* Image placeholder — no photography needed; the animated growth steps above
           serve as the central visual. Uncomment and set src if a custom image is needed later. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/scale-up-secret-steps.svg"
            alt="Growth blueprint visual"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default ScaleUpSecret;
