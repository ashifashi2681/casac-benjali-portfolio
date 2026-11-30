"use client";

import { useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Strategy Into Action";
const TITLE = "Ideas Create Possibilities. Execution Creates Progress.";
const TAGLINE = "Think Strategically. Act Decisively. Move Forward.";
const CTA_HREF = "#contact";
const CTA_PRIMARY = "Discuss Your Business Goals";

const INTRO_LEAD =
  "Strong business strategy execution is what separates a promising idea from a measurable outcome. Casac Benjali pairs entrepreneurial execution with a disciplined business growth strategy � moving from insight to implementation without losing momentum.";

const INTRO_BODY =
  "Every venture benefits from a clear operating rhythm: prioritise the right initiatives, resource them properly, and ship work that compounds. Execution is where strategy meets the market, and where progress is proven.";

const STAGES = [
  {
    number: "01",
    label: "IDEA",
    hint:
      "Validate the opportunity, size the market, and define the winning move before anything is built.",
  },
  {
    number: "02",
    label: "ACTION",
    hint:
      "Prioritise initiatives, allocate resources, and ship work in short, measurable cycles.",
  },
  {
    number: "03",
    label: "PROGRESS",
    hint:
      "Track outcomes against KPIs, refine what works, and scale what compounds.",
  },
];

function Execution() {
  const rootRef = useRef(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      const revealItems = gsap.utils.toArray("[data-reveal]", root);
      if (revealItems.length) {
        gsap.from(revealItems, {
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

      const kineticWords = gsap.utils.toArray("[data-kinetic-word]", root);
      if (kineticWords.length) {
        gsap.from(kineticWords, {
          rotation: (i) => (i % 2 === 0 ? -12 : 12),
          x: (i) => (i % 2 === 0 ? -40 : 40),
          y: 40,
          opacity: 0,
          duration: reducedMotion ? 0.01 : 1.1,
          ease: "power3.out",
          stagger: 0.16,
          scrollTrigger: {
            trigger: root,
            start: "top 74%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const cogs = gsap.utils.toArray("[data-cog]", root);
      if (cogs.length && !reducedMotion) {
        gsap.to(cogs, {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
          paused: false,
        });
      }

      const underline = root.querySelector("[data-stage-underline]");
      if (underline) {
        const draw = () =>
          gsap.to(underline, {
            scaleX: 0.5,
            duration: 0.5,
            ease: "power3.out",
          });
        const expand = () =>
          gsap.to(underline, { scaleX: 1, duration: 0.3, ease: "power3.out" });
        const retract = () =>
          gsap.to(underline, { scaleX: 0, duration: 0.3, ease: "power3.in" });

        underline.addEventListener("mouseenter", expand);
        underline.addEventListener("mouseleave", retract);

        draw();

        return () => {
          underline.removeEventListener("mouseenter", expand);
          underline.removeEventListener("mouseleave", retract);
          gsap.killTweensOf(underline);
        };
      }
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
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
        <div className="col-span-12 lg:col-span-5">
          <p
            data-reveal
            className="text-[clamp(17px,2vw,21px)] leading-[1.7] text-foreground-secondary mb-6"
          >
            {INTRO_LEAD}
          </p>
          <p
            data-reveal
            className="text-[clamp(17px,2vw,21px)] leading-[1.7] text-foreground-secondary"
          >
            {INTRO_BODY}
          </p>

          {/* Decorative image placeholder � intentionally omitted per component convention. */}
          {/* <img
            data-reveal
            src="/images/execution.webp"
            alt="Strategy into execution workflow"
            className="mt-[clamp(32px,6vw,64px)] w-full rounded-xl object-cover"
          /> */}
        </div>

        <div className="col-span-12 lg:col-span-7">
          <div
            data-reveal
            className="relative rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(16,22,34,0.6)] p-[clamp(24px,5vw,48px)] backdrop-blur-sm shadow-lg"
          >
            <div className="absolute inset-0 -z-10 overflow-hidden rounded-2xl">
              <svg
                data-cog
                className="absolute top-1/4 left-1/4 w-20 h-20 stroke-[rgba(0,163,255,0.12)] animate-none"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <path
                  d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
                  strokeWidth="1.5"
                />
              </svg>
              <svg
                data-cog
                className="absolute bottom-1/4 right-1/4 w-16 h-16 stroke-[rgba(217,154,50,0.12)] animate-none"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <path
                  d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <h3
              className="mb-[clamp(20px,4vw,32px)] text-[clamp(19px,2.2vw,24px)] font-bold text-foreground tracking-tight"
            >
              The Execution Engine
            </h3>

            <div className="flex flex-col lg:flex-row items-start gap-[clamp(24px,5vw,48px)]">
              {STAGES.map((stage, index) => {
                const isLast = index === STAGES.length - 1;
                return (
                  <div
                    key={stage.label}
                    className="relative flex-1 flex flex-col items-center"
                  >
                    {!isLast && (
                      <div className="absolute left-1/2 -top-1/2 -translate-x-1/2 w-[1px] h-[clamp(10px,3vw,18px)] bg-[rgba(0,163,255,0.35)]" aria-hidden="true" />
                    )}

                    <div className="mb-3 w-[clamp(34px,5vw,44px)] h-[clamp(34px,5vw,44px)] rounded-full border border-brand-blue/30 bg-brand-blue/5 flex items-center justify-center">
                      <span
                        className="text-[clamp(14px,1.6vw,18px)] font-bold text-brand-blue"
                      >
                        {stage.number}
                      </span>
                    </div>

                    <h4
                      data-kinetic-word
                      className="mb-2 text-[clamp(15px,1.8vw,20px)] font-bold text-foreground tracking-tighter uppercase"
                    >
                      {stage.label}
                    </h4>

                    <span
                      data-stage-underline
                      className="block w-full h-[2px] bg-brand-blue origin-left scale-x-0"
                      aria-hidden="true"
                    />

                    <p className="mt-[clamp(10px,2vw,16px)] text-[clamp(13px,1.5vw,15px)] leading-relaxed text-center text-foreground-secondary opacity-0 group-hover:opacity-100 translate-y-[6px] group-hover:translate-y-0 transition-all duration-300 ease-out">
                      {stage.hint}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div data-reveal className="mt-[clamp(40px,6vw,80px)] text-center">
        <p className="text-[clamp(19px,2.4vw,28px)] font-bold text-foreground tracking-tighter">
          {TAGLINE}
        </p>
      </div>

      <div data-reveal className="mt-[clamp(48px,8vw,96px)] flex flex-col sm:flex-row items-center justify-center gap-[clamp(24px,4vw,48px)]">
        <a
          href={CTA_HREF}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-blue text-black font-semibold text-[clamp(15px,1.8vw,18px)] hover:bg-brand-blue hover:shadow-[0_0_24px_rgba(0,163,255,0.45)] hover:-translate-y-[2px] transition-all duration-300 ease-out"
        >
          {CTA_PRIMARY}
        </a>
      </div>
    </section>
  );
}

export default Execution;
