"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const EYEBROW = "Entrepreneurship & Business Ventures";
const TITLE = "Building Businesses. Creating Opportunities.";
const TAGLINE = "The Entrepreneurial Journey of Casac Benjali";
const SHORT_DESCRIPTION =
  "Beyond business consulting and coaching, Casac Benjali is an entrepreneur and founder who has built and managed ventures across multiple industries, including business consulting, education, training, and travel.";
const CLOSING_LINE =
  "An entrepreneurial journey shaped by practical experience, business development, and learning through execution.";
const CTA_HREF = "#ventures";
const CTA_PRIMARY = "Explore My Ventures";

const VENTURES = [
  {
    name: "Sanme Deco",
    descriptor: "Founder & CEO",
    description:
      "A business consulting and ventures company founded and led by Casac Benjali.",
    href: "#",
  },
  {
    name: "Benjali Business School",
    descriptor: "Business education and development",
    description:
      "Business education and development programmes for professionals and entrepreneurs.",
    href: "#",
  },
  {
    name: "Future Academy",
    descriptor: "Education and professional development",
    description:
      "Education and professional development programmes across disciplines.",
    href: "#",
  },
  {
    name: "Canbis Consulting, Qatar",
    descriptor: "Business consulting",
    description:
      "Business consulting services supporting organisations in Qatar and beyond.",
    href: "#",
  },
  {
    name: "Transbiz Consulting",
    descriptor: "Business growth and transformation",
    description:
      "Business growth and transformation advisory for scaling organisations.",
    href: "#",
  },
  {
    name: "Travel & Holidays",
    descriptor: "Travel and tourism",
    description:
      "Travel and tourism services for leisure and business travellers.",
    href: "#",
  },
  {
    name: "Travel & Dubai",
    descriptor: "Dubai-focused travel services",
    description:
      "Dubai-focused travel services connecting visitors with the city's experiences.",
    href: "#",
  },
  {
    name: "Benarc & Benfexal",
    descriptor: "Business ventures",
    description: "",
    href: "#",
  },
];

function Entrepreneur() {
  const rootRef = useRef(null);
  const galleryRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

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

      const panels = gsap.utils.toArray("[data-venture-panel]", root);
      let panelsTween;
      if (panels.length) {
        panelsTween = gsap.fromTo(
          panels,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: reducedMotion ? 0.01 : 0.9,
            ease: "power3.out",
            stagger: reducedMotion ? 0 : 0.1,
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
        panelsTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(panels);
      };
    },
    { scope: rootRef }
  );

  const handleVentureClick = (nextIndex) => {
    if (nextIndex === activeIndex) return;
    setActiveIndex(nextIndex);
    const gallery = galleryRef.current;
    const panel = gallery?.querySelectorAll("[data-venture-panel]")[nextIndex];
    if (gallery && panel) {
      gsap.to(gallery, {
        scrollLeft:
          panel.offsetLeft -
          gallery.offsetLeft -
          (gallery.offsetWidth - panel.offsetWidth) / 2,
        duration: 0.6,
        ease: "power3.out",
      });
    }
  };

  const active = VENTURES[activeIndex];
  return (
    <section ref={rootRef} className="relative z-1 w-full overflow-hidden bg-background">
      {/* Subtle brand-accent glow behind the gallery — immersive dark canvas. */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
        aria-hidden="true"
      />

      {/* Editorial headline */}
      <SectionTitle
        subtitle={EYEBROW}
        title={TITLE}
        align="center"
        className="max-w-3xl mx-auto"
      />

      <div
        className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(48px,8vw,96px)] px-[clamp(24px,6vw,40px)] sm:grid-cols-12"
      >
        {/* LEFT — editorial introduction */}
        <div className="col-span-12 lg:col-span-5 grid gap-[clamp(24px,4vw,40px)]">
          <p
            data-reveal=""
            className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]"
          >
            {SHORT_DESCRIPTION}
          </p>
          <p
            className="m-0 text-[clamp(1rem,1rem+0.2vw,1.25rem)] font-extrabold leading-none tracking-[-0.02em] italic text-foreground max-w-[52ch]"
          >
            {CLOSING_LINE}
          </p>
          <a
            href={CTA_HREF}
            className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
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

        {/* RIGHT — horizontal venture gallery */}
        <div className="col-span-12 lg:col-span-7 flex flex-col">
          <p className="m-0 mb-6 text-xs font-bold uppercase tracking-[0.16em] text-foreground-secondary">
            Business Ventures
          </p>
          <div className="relative flex-1">
            <div
              ref={galleryRef}
              className="overflow-x-auto scroll-snap-x -mx-4 pb-14 flex items-end gap-6 min-w-max px-4"
            >
              {VENTURES.map((v, i) => (
                <div
                  key={v.name}
                  data-venture-panel=""
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === i}
                  onClick={() => handleVentureClick(i)}
                  className={`snap-start shrink-0 w-[280px] rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-300 ${
                    activeIndex === i
                      ? "border-brand-blue bg-surface/80 shadow-[0_0_30px_rgba(0,163,255,0.2)] scale-[1.02] z-10"
                      : "hover:border-border-strong hover:bg-surface-hover"
                  } cursor-pointer`}
                >
                  <span
                    className="block text-[clamp(0.8rem,0.7rem+0.2vw,0.95rem)] font-bold uppercase tracking-wider text-brand-blue mb-1"
                  >
                    {v.descriptor}
                  </span>
                  <h3
                    className="m-0 text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold leading-none tracking-[-0.01em] text-foreground mb-2 group-hover:text-brand-blue transition-colors"
                  >
                    {v.name}
                  </h3>
                  {v.description && (
                    <p
                      className="m-0 text-[clamp(0.85rem,0.8rem+0.15vw,1rem)] leading-relaxed text-foreground-secondary/80"
                    >
                      {v.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {/* Horizontal scroll hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[clamp(0.75rem,0.7rem+0.15vw,0.9rem)] font-semibold text-foreground-tertiary animate-pulse">
              ↳ Scroll horizontally
            </div>
          </div>
        </div>
      </div>

      {/* Closing tagline */}
      <div className="mx-auto mt-[clamp(48px,6vw,80px)] grid max-w-240 gap-6 items-center text-center">
        <p className="m-0 text-[clamp(1.1rem,1rem+0.4vw,1.5rem)] font-extrabold leading-none tracking-[-0.02em] italic text-foreground">
          {TAGLINE}
        </p>
      </div>

      {/* Image placeholder — genuine venture photographs can be added later as
           small supporting images on individual panels; avoid generic stock images. */}
      {/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/entrepreneur-ventures.svg"
            alt="Venture gallery visual"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
    </section>
  );
}

export default Entrepreneur;
