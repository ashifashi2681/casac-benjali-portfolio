"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { BUSINESS_OPPERTUNITIES } from "@/data/venture";
import Desc from "../ui/Desc";

const { title, eyebrow, desc } = BUSINESS_OPPERTUNITIES;
const CTA_HREF = "/contact#enquiry";
const CTA_PRIMARY = "Discuss a Business Opportunity";

const CENTER = { x: 50, y: 50 };

const THEMES = [
  {
    id: "ideas",
    title: "Ideas",
    position: { x: 50, y: 26 },
    description:
      "The spark that starts every venture — the right idea at the right time changes everything.",
  },
  {
    id: "connections",
    title: "Connections",
    position: { x: 23, y: 74 },
    description:
      "Meaningful relationships that open doors, build trust, and create lasting value.",
  },
  {
    id: "growth",
    title: "Business Growth",
    position: { x: 77, y: 74 },
    description:
      "Scaling what works into sustainable, lasting business impact.",
  },
];

function BusinessOpportunities() {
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
       * Orbital signal lines — draw in from the centre to each theme
       * as the section scrolls into view.
       */
      const lines = gsap.utils.toArray("[data-orbit-line]", root);
      let linesTween;
      if (lines.length) {
        lines.forEach((line) => {
          const length = line.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });
        linesTween = gsap.to(lines, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 2.5,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /*
       * Moving light dots — travel from the centre to each theme
       * and back, creating the animated signal effect.
       */
      const dots = gsap.utils.toArray("[data-orbit-dot]", root);
      dots.forEach((dot, i) => {
        const theme = THEMES[i];
        if (reducedMotion) {
          gsap.set(dot, { cx: theme.position.x, cy: theme.position.y });
        } else {
          gsap.fromTo(
            dot,
            { cx: CENTER.x, cy: CENTER.y },
            {
              cx: theme.position.x,
              cy: theme.position.y,
              repeat: -1,
              yoyo: true,
              duration: 3 + i * 0.6,
              ease: "sine.inOut",
            }
          );
        }
      });

      return () => {
        narrativeTween?.kill();
        linesTween?.kill();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(lines);
        dots.forEach((dot) => gsap.killTweensOf(dot));
      };
    },
    { scope: rootRef }
  );

  return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background">
				{/* Subtle radial brand-accent glow behind the diagram — immersive dark canvas. */}
				<div
					className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
					aria-hidden="true"
				/>

				<SectionTitle
					eyebrow={eyebrow}
					title={title}
					align="center"
				/>

				<div className="mx-auto mt-[clamp(48px,7vw,88px)] grid w-full max-w-[80rem] items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
					{/* LEFT — short description */}
					<div className="grid min-w-0 gap-[clamp(24px,4vw,40px)] lg:col-span-5">
						<Desc data={desc} />
					</div>

					{/* RIGHT — orbital opportunity signal diagram */}
					<div className="flex min-w-0 flex-col items-center lg:col-span-7">
						<p className="sr-only">
							Opportunity themes: ideas, connections, and business growth.
						</p>
						<div className="w-full max-w-[560px]">
						<div className="relative aspect-square w-full">
							<svg
								viewBox="0 0 100 100"
								className="absolute inset-0 h-full w-full overflow-visible"
								fill="none"
								aria-hidden="true">
								{/* Fine connecting lines from centre to each theme */}
								<line
									data-orbit-line=""
									x1={CENTER.x}
									y1={CENTER.y}
									x2={THEMES[0].position.x}
									y2={THEMES[0].position.y}
									stroke="rgba(148,163,184,0.35)"
									strokeWidth="1"
								/>
								<line
									data-orbit-line=""
									x1={CENTER.x}
									y1={CENTER.y}
									x2={THEMES[1].position.x}
									y2={THEMES[1].position.y}
									stroke="rgba(148,163,184,0.35)"
									strokeWidth="1"
								/>
								<line
									data-orbit-line=""
									x1={CENTER.x}
									y1={CENTER.y}
									x2={THEMES[2].position.x}
									y2={THEMES[2].position.y}
									stroke="rgba(148,163,184,0.35)"
									strokeWidth="1"
								/>

								{/* Moving signal dots */}
								{THEMES.map((theme) => (
									<circle
										key={theme.id}
										data-orbit-dot=""
										cx={CENTER.x}
										cy={CENTER.y}
										r="2.5"
									fill="#00a3ff"
										className="shadow-[0_0_10px_rgba(0,163,255,0.8)]"
									/>
								))}
							</svg>

							<div className="absolute left-1/2 top-1/2 z-10 flex h-[clamp(6rem,24vw,9rem)] w-[clamp(6rem,24vw,9rem)] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-brand-blue/30 bg-surface/90 px-3 text-center shadow-[0_0_32px_rgba(0,163,255,0.14)] backdrop-blur-sm">
								<span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-brand-blue">Opportunity</span>
								<span className="mt-1 text-sm font-bold leading-tight text-foreground sm:text-base">Create<br />Connect<br />Grow</span>
							</div>

							{/* Three theme nodes positioned around the diagram */}
							<div className="pointer-events-none absolute inset-0">
								{THEMES.map((theme, index) => (
									<div
										key={theme.id}
						style={{ left: `${theme.position.x}%`, top: `${theme.position.y}%` }}
						className="group pointer-events-auto absolute flex w-[clamp(6.5rem,24vw,10rem)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-xl border border-border-subtle bg-surface/95 px-2 py-2.5 text-center shadow-lg backdrop-blur-sm sm:px-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-lg transition-all duration-300 group-hover:border-brand-blue group-hover:bg-brand-blue/10 group-hover:scale-110">
											<span aria-hidden="true" className="text-sm font-bold text-brand-blue">0{index + 1}</span>
										</div>
										<h4 className="m-0 text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground group-hover:text-brand-blue transition-colors text-center">
											{theme.title}
										</h4>
									</div>
								))}
							</div>
						</div>
						<div className="mt-5 grid w-full gap-3 sm:grid-cols-3">
							{THEMES.map((theme) => (
								<article key={theme.id} className="rounded-xl border border-border-subtle bg-surface/60 p-4">
									<h4 className="m-0 mb-2 text-sm font-bold text-foreground">{theme.title}</h4>
									<p className="m-0 text-sm leading-relaxed text-foreground-secondary">{theme.description}</p>
								</article>
							))}
						</div>
					</div>
				</div>
				</div>
				{/* Closing — tagline + CTA */}
				<div className="mx-auto mt-[clamp(48px,6vw,80px)] grid max-w-240 gap-6 items-center text-center">
					
					<a
						href={CTA_HREF}
						className="group mx-auto inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
						{CTA_PRIMARY}
						<span
							aria-hidden="true"
							className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
							→
						</span>
					</a>
				</div>

		
		</Container>
  );
}

export default BusinessOpportunities;
