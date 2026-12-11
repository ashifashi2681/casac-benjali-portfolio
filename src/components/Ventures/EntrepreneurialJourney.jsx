"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { ENTERPRENEURIAL } from "@/data/venture";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";
import ImageContainer from "../ui/ImageContainer";

const {title, eyebrow, desc} = ENTERPRENEURIAL
 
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
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background text-foreground">
			{/* Subtle radial brand-accent glow behind the timeline — warm canvas. */}
			<div
				className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
				aria-hidden="true"
			/>

			<SectionTitle eyebrow={eyebrow} title={title} align="center" />

			<div className="mx-auto mt-[clamp(48px,7vw,88px)] grid w-full max-w-[80rem] items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
				{/* LEFT — short description */}
				<div className="grid min-w-0 gap-[clamp(24px,4vw,40px)] lg:col-span-5">
					<Desc data={desc} />
					{/* <div className="grid aspect-[4/3] w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(20px,3vw,32px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Personal photographs from different career stages
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1600 × 1200 px (4:3 landscape)
						</p>
					</div> */}
					<ImageContainer
						src={"/images/ventures/vds 2-1600x1200.jpeg"}
						alt={
							"Personal photographs from different career stages"
						}
						aspectRatio="4/3"
						side={"top"}
					/>
				</div>

				{/* RIGHT — horizontal timeline */}
				<div className="flex min-w-0 flex-col items-center lg:col-span-7">
					<div
						className="relative w-full max-w-[700px]"
						role="group"
						aria-label="Entrepreneurial journey timeline with milestones from 2007, 2011, and 2016">
						{/* Desktop horizontal timeline line */}
						<svg
							className="pointer-events-none absolute left-0 top-16 hidden h-0.5 w-full md:block"
							viewBox="0 0 100 100"
							preserveAspectRatio="none"
							fill="none"
							aria-hidden="true">
							<line
								data-timeline-line=""
								x1="0"
								y1="50"
								x2="100"
								y2="50"
								stroke="rgba(148,163,184,0.35)"
								strokeWidth="2"
								vectorEffect="non-scaling-stroke"
								className="transition-all duration-300"
							/>
						</svg>

						{/* Mobile vertical timeline line */}
						<svg
							className="pointer-events-none absolute bottom-0 left-[7px] top-0 block w-0.5 md:hidden"
							viewBox="0 0 100 100"
							preserveAspectRatio="none"
							fill="none"
							aria-hidden="true">
							<line
								data-timeline-line=""
								x1="50"
								y1="0"
								x2="50"
								y2="100"
								stroke="rgba(148,163,184,0.35)"
								strokeWidth="2"
								vectorEffect="non-scaling-stroke"
								className="transition-all duration-300"
							/>
						</svg>
						{/* Milestone cards */}
						<div className="relative z-10 grid gap-7 md:grid-cols-3 md:gap-6">
							{MILESTONES.map((m) => (
								<div
									key={m.year}
									data-milestone-card=""
									className="group relative min-w-0 pl-8 md:flex md:flex-col md:items-center md:px-3 md:pl-0 md:text-center">
									<span className="mb-2 block text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-none tracking-tight text-brand-blue md:mb-8">
										{m.year}
									</span>
									<span
										aria-hidden="true"
										className="absolute left-[2px] top-[0.4rem] size-3 rounded-full border-2 border-brand-blue bg-background shadow-[0_0_12px_rgba(0,163,255,0.45)] md:left-1/2 md:top-[3.625rem] md:-translate-x-1/2"
									/>
									<h4 className="m-0 mb-2 text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground transition-colors group-hover:text-brand-blue">
										{m.title}
									</h4>
									<p className="m-0 text-sm leading-relaxed text-foreground-secondary/80">
										{m.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* Closing — closing line + CTA */}
			<div className="mt-[clamp(48px,6vw,80px)] text-center">
				<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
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
		</Container>
  );
}

export default EntrepreneurialJourney;
