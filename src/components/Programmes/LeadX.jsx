"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Leadership Development Programme";
const TITLE = "LeadX — Build Better Leaders. Build Better Businesses.";
const SHORT_DESCRIPTION =
  "LeadX is a leadership development programme designed for entrepreneurs, managers, and business teams who want to strengthen leadership capabilities and improve organisational performance.";
const SHORT_CONTENT =
  "The programme focuses on developing effective leaders who can guide teams, make better decisions, and contribute to sustainable business growth.";
const FOCUS_AREAS = [
  "Leadership Capabilities",
  "Team Development",
  "Decision-Making",
  "Organisational Performance",
  "Business Growth",
];
const CLOSING_STATEMENT = "Lead Better. Perform Better. Grow Better.";
const LEADX = "LEADX";

function LeadX() {
  const rootRef = useRef(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      /* Oversized LEADX letters — subtle staggered reveal. */
      const letters = gsap.utils.toArray("[data-leadx-letter]", root);
      let letterTween = null;
      if (letters.length) {
        letterTween = gsap.fromTo(
          letters,
          { opacity: 0, y: 34, rotate: -4 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: reducedMotion ? 0.01 : 1.1,
            ease: "power3.out",
            stagger: { each: 0.11, from: "start" },
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      /* Right-hand copy blocks — staggered fade-up. */
      const copyItems = gsap.utils.toArray("[data-leadx-copy]", root);
      let copyTween = null;
      if (copyItems.length) {
        copyTween = gsap.fromTo(
          copyItems,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.95,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.12,
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      return () => {
        letterTween?.kill();
        copyTween?.kill();
        gsap.killTweensOf(letters);
        gsap.killTweensOf(copyItems);
      };
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative z-1 w-full overflow-hidden bg-background"
    >
      {/* Section eyebrow + title (SectionTitle handles the glyph dust reveal). */}
      <SectionTitle
        subtitle={EYEBROW}
        title={TITLE}
        className="max-w-3xl"
      />
      {/* Premium editorial body — bold, different UI style from other programme sections. */}
      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-12"
      >
        {/* Left column: oversized LEADX visual + tagline. */}
        <div className="col-span-12 lg:col-span-5 relative">
          {/*
          Image recommendation: professional leadership / team-collaboration photograph.
          Kept blank & commented out — add later.
          <Image
            src="/images/leadx-leadership.jpg"
            alt="Leadership session"
            className="absolute inset-0 w-full h-full object-cover opacity-40 lg:opacity-30"
            priority
          />
          */}

          <div className="relative z-1">
            <span
              className="inline-block mb-2 font-bold uppercase tracking-[0.22em] text-xs text-brand-gold"
            >
              LeadX Programme
            </span>
            <h2
              className="m-0 text-[clamp(5rem,13vw,14rem)] font-black leading-none tracking-tighter text-foreground lg:text-[clamp(9rem,20vw,24rem)]"
            >
              {LEADX.split("").map((char, index) => (
                <span
                  key={index}
                  data-leadx-letter=""
                  className="inline-block"
                >
                  {char}
                </span>
              ))}
            </h2>
            <p
              className="mt-4 text-[clamp(1rem,1vw,1.25rem)] font-semibold leading-relaxed tracking-[-0.01em] text-foreground-secondary max-w-[44ch]"
            >
              Build better leaders. Build better businesses.
            </p>
          </div>
        </div>

        {/* Right column: description, focus areas, closing statement, CTA. */}
        <div className="col-span-12 lg:col-span-7 grid gap-[clamp(24px,3vw,36px)]">
          <div
            data-leadx-copy=""
            className="text-[clamp(0.95rem,0.85rem+0.3vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[54ch]"
          >
            <p className="m-0">{SHORT_DESCRIPTION}</p>
            <p className="m-0 mt-3">{SHORT_CONTENT}</p>
          </div>

          <div data-leadx-copy="">
            <h3
              className="m-0 mb-4 text-[clamp(1.1rem,0.9rem+0.4vw,1.4rem)] font-bold tracking-tight text-slate-50"
            >
              Key Focus Areas
            </h3>
            <ul
              className="grid gap-3 text-[clamp(0.95rem,0.85rem+0.3vw,1.1rem)] leading-relaxed text-foreground-secondary list-disc pl-5 max-w-[54ch]"
            >
              {FOCUS_AREAS.map((area, index) => (
                <li
                  key={area}
                  data-leadx-copy=""
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-[2px] w-1.5 h-1.5 rounded-full bg-brand-gold"
                  />
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Closing statement. */}
          <div
            data-leadx-copy=""
            className="pt-4 border-t border-border-subtle"
          >
            <p
              className="m-0 text-[clamp(1.1rem,0.95rem+0.4vw,1.5rem)] font-bold leading-[1.4] tracking-[-0.02em] italic text-foreground"
            >
              {CLOSING_STATEMENT}
            </p>
          </div>

          {/* CTA: Learn More / Join Now. */}
          <div
            data-leadx-copy=""
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-blue text-sm font-semibold text-white hover:bg-brand-blue-hover transition-colors"
            >
              Learn More
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border-strong bg-surface text-sm font-semibold text-foreground hover:bg-surface-hover transition-colors"
            >
              Join Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadX;
