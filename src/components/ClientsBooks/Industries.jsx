"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Cross-Industry Experience";
const TITLE = "Business Experience Across Industries";

const INTRO =
  "Working across different business environments brings diverse perspectives, challenges, and opportunities. Casac Benjali\u2019s experience spans multiple sectors through consulting, coaching, leadership development, and entrepreneurship \u2014 spanning business consulting across industries, sales coaching, leadership development, corporate training, and business growth consulting.";

const CLOSING =
  "Different industries. Different challenges. A practical focus on people, performance, and business growth.";

const INDUSTRIES = [
  {
    name: "Retail & Business",
    focus: "Sales performance, customer engagement, and business growth.",
    description:
      "Retail and business engagements focused on lifting sales performance, strengthening customer engagement, and driving measurable business growth across channels.",
  },
  {
    name: "Automotive",
    focus: "Sales strategy, customer relationships, and team development.",
    description:
      "Automotive sector work centred on sales strategy, deeper customer relationships, and developing commercial teams to perform consistently.",
  },
  {
    name: "Banking & Financial Services",
    focus: "Leadership and professional development.",
    description:
      "Banking and financial services assignments built around leadership and professional development for teams operating in regulated, high-stakes environments.",
  },
  {
    name: "Education & Training",
    focus: "Business learning, coaching, and capability development.",
    description:
      "Education and training programmes designed for business learning, coaching, and capability development that transfers directly into day-to-day performance.",
  },
  {
    name: "Consulting & Entrepreneurship",
    focus: "Business strategy, operational improvement, and growth.",
    description:
      "Consulting and entrepreneurship support covering business strategy, operational improvement, and sustainable growth for founders and leadership teams.",
  },
];

function Industries() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      /* Sequential row reveal � each industry row settles in with a soft
       * slide-up and fade, staggered for individual timing. */
      const rowItems = gsap.utils.toArray("[data-industry-row]", root);
      let revealTween;
      if (rowItems.length) {
        revealTween = gsap.from(rowItems, {
          y: reducedMotion ? 0 : 20,
          opacity: reducedMotion ? 1 : 0,
          duration: reducedMotion ? 0.01 : 0.9,
          ease: "power3.out",
          stagger: reducedMotion ? 0 : 0.14,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Intro copy reveal. */
      const introItems = gsap.utils.toArray("[data-intro-reveal]", root);
      if (introItems.length) {
        gsap.from(introItems, {
          y: reducedMotion ? 0 : 26,
          opacity: reducedMotion ? 1 : 0,
          duration: reducedMotion ? 0.01 : 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Progress indicator on the left index � grows down the index as the
       * section scrolls, scrubbed to scroll position. */
      const progressBar = root.querySelector("[data-index-progress]");
      let progressTween;
      if (progressBar && !reducedMotion) {
        gsap.set(progressBar, { scaleY: 0, transformOrigin: "0% 0%" });
        progressTween = gsap.to(progressBar, {
          scaleY: 1,
          duration: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
      }

      return () => {
        revealTween?.scrollTrigger?.kill();
        revealTween?.kill();
        progressTween?.scrollTrigger?.kill();
        progressTween?.kill();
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

        <div data-intro-reveal className="text-[clamp(17px,2vw,21px)] leading-[1.7] text-foreground-secondary mb-[clamp(32px,5vw,56px)]">
          {INTRO}
        </div>

        {/* Industry index � left column + rows to the right */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(32px,5vw,64px)] items-start"
        >
          {/* LEFT � vertical industry index */}
          <div className="col-span-12 lg:col-span-3 hidden lg:block">
            <div className="flex flex-col gap-2">
              {INDUSTRIES.map((industry, index) => {
                const isActive = activeIndex === index;
                const isHovered = hoveredIndex === index;
                return (
                  <button
                    key={industry.name}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`flex items-start gap-2 px-3 py-2 rounded-lg text-left transition-all duration-300 ease-out ${
                      isActive
                        ? "bg-brand-blue text-black"
                        : isHovered
                          ? "bg-surface-hover text-foreground"
                          : "text-foreground-tertiary hover:bg-surface-hover hover:text-foreground"
                    }`}
                  >
                    <span className="font-bold text-[clamp(15px,1.8vw,18px)] leading-none">
                      {index + 1}
                    </span>
                    <span className="text-xs uppercase tracking-widest leading-[1.3]">
                      {industry.name}
                    </span>
                  </button>
                );
              })}
              {/* Progress indicator � thin brand line driven by scroll. */}
              <span
                data-index-progress
                className="relative mt-2 w-[2px] h-[clamp(120px,20vw,200px)] bg-brand-blue/30 rounded-full overflow-hidden"
              >
                <span
                  className="block w-full h-full bg-brand-blue"
                  style={{ transformOrigin: "0% 0%" }}
                />
              </span>
            </div>
          </div>

          {/* RIGHT � numbered industry rows */}
          <div className="col-span-12 lg:col-span-9 space-y-[clamp(32px,5vw,56px)]">
            {INDUSTRIES.map((industry, index) => {
              const isActive = activeIndex === index;
              const isHovered = hoveredIndex === index;
              return (
                <div
                  key={industry.name}
                  data-industry-row
                  data-index={index}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative group cursor-pointer select-none px-4 py-[clamp(20px,3vw,32px)] rounded-2xl transition-all duration-300 ease-out ${
                    isActive
                      ? "bg-surface-soft/50 border border-brand-blue/50"
                      : "border-transparent hover:border-border-subtle hover:bg-surface-soft/30"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-0.5">
                      <span
                        className={`font-extrabold leading-none ${
                          isActive
                            ? "text-brand-blue"
                            : isHovered
                              ? "text-foreground"
                              : "text-foreground-tertiary/60"
                        } text-[clamp(24px,3vw,34px)]`}
                      >
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <h4
                        className={`mb-1 font-bold tracking-tight leading-[1.2] ${
                          isActive
                            ? "text-foreground"
                            : isHovered
                              ? "text-foreground"
                              : "text-foreground-secondary"
                        } text-[clamp(18px,2.2vw,22px)]`}
                      >
                        {industry.name}
                      </h4>
                      <p className="mb-2 text-[clamp(14px,1.6vw,16px)] leading-relaxed text-foreground-tertiary">
                        {industry.focus}
                      </p>

                      {/* Expanded description � shown for the active row only. */}
                      {isActive && (
                        <p className="text-[clamp(14px,1.6vw,16px)] leading-relaxed text-foreground-secondary">
                          {industry.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`text-[clamp(13px,1.5vw,16px)] font-bold transition-all duration-300 ease-out ${
                            isActive
                              ? "text-brand-blue"
                              : isHovered
                                ? "text-foreground"
                                : "text-foreground-tertiary/60"
                          } group-hover:opacity-70`}
                        >
                          &rarr;
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Fine separator between rows. */}
                  {!isActive && (
                    <div className="mt-[clamp(16px,3vw,24px)] -mx-4 border-t border-border-subtle" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div data-reveal className="mt-[clamp(32px,5vw,56px)] text-[clamp(16px,1.9vw,20px)] leading-[1.6] font-medium italic text-foreground/90">
          {CLOSING}
        </div>
      </div>
    </section>
  );
}

export default Industries;
