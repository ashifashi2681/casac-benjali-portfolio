"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Find the Right Learning Path";
const TITLE = "Find a Programme That Moves You Forward";
const TAGLINE = "Your Goals. Your Growth. Your Next Step.";
const SHORT_DESCRIPTION =
  "Explore business coaching, leadership development, sales training, and professional growth programmes designed for entrepreneurs, business professionals, sales teams, and organisations. Find the right programme to support your goals and take your next step with confidence.";
const CTA_HREF = "#contact";
const CTA_PRIMARY = "Find Your Programme";
const CTA_SECONDARY = "Enquire Now";

/* Navigation concept — not a claim of personalised recommendations. */
const PROGRAMMES = [
  {
    category: "Business Growth & Entrepreneurship",
    programme: "Business Scale-Up Secret",
    audience: "Entrepreneurs & Founders",
    description:
      "Build the systems, strategy, and mindset to scale your venture to the next stage of growth.",
  },
  {
    category: "Leadership & Management",
    programme: "Leadership Development Programme",
    audience: "Managers & Team Leads",
    description:
      "Equip leaders with decision-making frameworks and people skills to run high-performing teams.",
  },
  {
    category: "Sales Performance",
    programme: "Sales Performance Accelerator",
    audience: "Sales Teams",
    description:
      "Practical selling techniques and consultative conversations tailored to your market and sales cycle.",
  },
  {
    category: "Business Learning & Networking",
    programme: "Bharat Business Club",
    audience: "Business Professionals",
    description:
      "A pan-India community for business learning, networking, and development opportunities.",
  },
  {
    category: "Corporate Training",
    programme: "Corporate Training Solutions",
    audience: "Organisations",
    description:
      "Customised corporate training built around organisational goals, team capabilities, and business requirements.",
  },
];

function FindProgramme() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef(null);
  const indicatorRef = useRef(null);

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
       * Position the sliding tab indicator under the active category.
       * Measured after mount so the tabs have layout.
       */
      gsap.delayedCall(0, () => {
        const tabs = root.querySelectorAll("[data-tab]");
        if (tabs[activeIndex] && indicatorRef.current) {
          gsap.set(indicatorRef.current, {
            x: tabs[activeIndex].offsetLeft,
            width: tabs[activeIndex].offsetWidth,
          });
        }
      });

      return () => {
        narrativeTween?.kill();
        gsap.killTweensOf(narrativeItems);
      };
    },
    { scope: rootRef }
  );

  const handleTabClick = (nextIndex) => {
    if (nextIndex === activeIndex) return;

    const root = rootRef.current;
    const tabs = root?.querySelectorAll("[data-tab]");

    gsap.to(contentRef.current, {
      opacity: 0,
      duration: 0.15,
      onComplete: () => {
        setActiveIndex(nextIndex);
        gsap.to(contentRef.current, { opacity: 1, duration: 0.4 });

        if (tabs?.[nextIndex] && indicatorRef.current) {
          gsap.to(indicatorRef.current, {
            x: tabs[nextIndex].offsetLeft,
            width: tabs[nextIndex].offsetWidth,
            duration: 0.5,
            ease: "power3.out",
          });
        }
      },
    });
  };

  const active = PROGRAMMES[activeIndex];
  return (
    <section
      ref={rootRef}
      className="relative z-1 w-full overflow-hidden bg-background"
    >
      {/* Subtle brand-accent glow behind the content — immersive dark backdrop. */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
        aria-hidden="true"
      />

      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)] px-[clamp(24px,6vw,40px)]"
      >
        {/* Central headline + short description */}
        <div className="col-span-12 text-center">
          <SectionTitle
            subtitle={EYEBROW}
            title={TITLE}
            align="center"
            className="mx-auto"
          />
          <p
            data-reveal=""
            className="mt-6 m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch] mx-auto"
          >
            {SHORT_DESCRIPTION}
          </p>
        </div>

        {/* Horizontal selectable category tabs */}
        <div className="col-span-12">
          <div className="relative flex gap-3">
            {PROGRAMMES.map((p, i) => (
              <button
                key={p.category}
                data-tab=""
                type="button"
                aria-pressed={activeIndex === i}
                onClick={() => handleTabClick(i)}
                className={`flex-1 min-w-[150px] rounded-xl border border-border-subtle bg-surface/50 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeIndex === i
                    ? "border-brand-blue bg-surface text-brand-blue shadow-[0_0_20px_rgba(0,163,255,0.15)]"
                    : "text-foreground-secondary hover:border-border-strong hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                {p.category}
              </button>
            ))}
            {/* Sliding indicator under the active category */}
            <div
              ref={indicatorRef}
              className="absolute bottom-[-5px] h-[4px] rounded-full bg-brand-blue shadow-[0_0_14px_rgba(0,163,255,0.7)] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{ left: 0, width: 0 }}
            />
          </div>
        </div>

        {/* Active programme highlight — cross-fades on category switch */}
        <div className="col-span-12 mt-[clamp(40px,6vw,64px)]">
          <div
            ref={contentRef}
            className="grid items-center gap-4 text-center transition-opacity duration-300"
          >
            <span
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface/50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue"
            >
              {active.audience}
            </span>
            <h2
              className="m-0 text-[clamp(1.75rem,3vw,2.75rem)] font-extrabold leading-none tracking-[-0.02em] text-foreground"
            >
              {active.programme}
            </h2>
            <p
              className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch] mx-auto"
            >
              {active.description}
            </p>
          </div>
        </div>

        {/* Closing — tagline + CTA pair */}
        <div className="col-span-12 mt-[clamp(48px,6vw,80px)] grid gap-6 items-center text-center">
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
              href={`#contact?programme=${encodeURIComponent(active.programme)}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-border-strong bg-surface px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground transition-all duration-300 hover:bg-surface-hover hover:border-border-strong motion-reduce:transition-none"
            >
              {CTA_SECONDARY}
            </a>
          </div>
        </div>
      </div>

      {/* Image placeholder — no images needed; the selector and typography are
           the central visual. Uncomment and set src if a supporting image is needed later. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/find-programme-selector.svg"
            alt="Programme selector visual"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default FindProgramme;
