"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { SCALEUP_SECRET } from "@/data/programmes";
import Desc from "../ui/Desc";


const { title, eyebrow, desc } = SCALEUP_SECRET;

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
		<Container
			id="scale-up-secret"
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background">
				{/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
				<SectionTitle
					eyebrow={eyebrow}
					title={title}
					className="max-w-3xl"
				/>

				{/* Body — content left, growth steps visual right. */}
				<div className="mx-auto mt-[clamp(48px,8vw,96px)] grid w-full max-w-[80rem] items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
					{/* LEFT — short description */}
					<div className="grid min-w-0 gap-[clamp(16px,2.5vw,28px)] lg:col-span-5">
            <p className="text-white">image</p>
						<Desc data={desc} />
					</div>

					{/* RIGHT — The Growth Blueprint: ascending 3D-style steps */}
					<div className="relative flex min-w-0 flex-col items-center lg:col-span-7">
						<div className="w-full max-w-[520px] overflow-x-auto pb-2">
						<div className="relative flex h-[420px] min-w-[500px] items-end gap-3 overflow-hidden lg:h-[560px]">
							{/* Subtle grid lines — premium blueprint background */}
							<div
								className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
								style={{
									backgroundImage:
										"repeating-linear-gradient(to right, transparent 0 98%, rgba(255,255,255,0.03) 100%), repeating-linear-gradient(to bottom, transparent 0 98%, rgba(255,255,255,0.03) 100%)",
									backgroundSize: "40px 40px",
								}}
							/>

							{/* Restrained accent lighting behind the tallest block */}
							<div aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-[20%] z-0 h-[300px] w-[300px] rounded-full bg-brand-blue/10 blur-[60px]" />

							{STEPS.map((step, i) => (
								<div
									key={step.title}
									data-step=""
									className="group z-10 flex h-full min-w-0 flex-1 flex-col items-center">
									<div className="flex h-[85%] w-full items-end justify-center">
									<div
										className="relative min-h-[136px] w-full max-w-[96px] rounded-xl border border-border-subtle bg-surface/90 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.35)] backdrop-blur-sm transition-all duration-300 hover:border-brand-blue/60 hover:bg-surface"
										style={{ height: `${step.height}%` }}>
										{/* Top accent rim light */}
										<div
											className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-[70%] h-[1px] bg-brand-blue/50 group-hover:bg-brand-blue/80 transition-colors"
											aria-hidden="true"
										/>
										<div className="flex flex-col items-center gap-2 p-2 sm:p-3">
											<span className="w-8 h-8 rounded-full border border-brand-blue/30 bg-brand-blue/10 flex items-center justify-center text-[clamp(0.8rem,0.7rem+0.2vw,1rem)] font-bold text-brand-blue">
												{i + 1}
											</span>
										<h4 className="m-0 text-center text-xs font-semibold leading-tight tracking-[-0.01em] text-foreground transition-colors group-hover:text-brand-blue sm:text-sm">
												{step.title}
											</h4>
										</div>
									</div>
									</div>
									<p className="m-0 flex h-[15%] w-full items-start justify-center px-1 pt-2 text-center text-[clamp(0.7rem,0.65rem+0.15vw,0.85rem)] leading-snug text-foreground-tertiary/80">
										{step.phrase}
									</p>
								</div>
							))}
						</div>
						</div>
					</div>
				</div>
				{/* Closing — tagline + CTA */}
				<div className="mx-auto mt-[clamp(48px,6vw,80px)] grid max-w-240 gap-6 items-center text-center">
			
					<div className="flex flex-col sm:flex-row gap-3 justify-center">
						<a
							href={CTA_HREF}
							className="group inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
							{CTA_PRIMARY}
							<span
								aria-hidden="true"
								className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
								→
							</span>
						</a>
						<a
							href={CTA_HREF}
							className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-border-strong bg-surface px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground transition-all duration-300 hover:bg-surface-hover hover:border-border-strong motion-reduce:transition-none">
							{CTA_SECONDARY}
						</a>
					</div>
				</div>

		</Container>
  );
}

export default ScaleUpSecret;
