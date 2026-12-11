"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { counterUpAll } from "@/animations/counter";
import Container from "../ui/Container";
import { PROJECTS } from "@/data/clientsBooks";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";
import ImageContainer from "../ui/ImageContainer";

const { title, eyebrow, desc } = PROJECTS;


const PROJECT_COUNT = "2500";
const CTA_HREF = "#projects";
const CTA_PRIMARY = "Discuss Your Project";

const FOCUS_AREAS = [
  {
    name: "Business Strategy & Growth",
    phrase: "Strategic planning and sustainable growth frameworks.",
  },
  {
    name: "Sales & Marketing Performance",
    phrase: "Sales strategy and marketing performance programmes.",
  },
  {
    name: "Leadership & Organisational Development",
    phrase: "Leadership coaching and organisational capability building.",
  },
  {
    name: "Operational Efficiency",
    phrase: "Operational improvement and process optimisation.",
  },
  {
    name: "Business Transformation",
    phrase: "End-to-end business transformation and change management.",
  },
];

// Editorial node positions for the blueprint map (desktop).
const NODE_POSITIONS = [
  { top: "8%", left: "0%", scale: 1 },
  { top: "26%", left: "10%", scale: 1.05 },
  { top: "44%", left: "0%", scale: 1 },
  { top: "62%", left: "12%", scale: 1 },
  { top: "80%", left: "0%", scale: 1 },
];

function 
Projects() {
  const rootRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      /* Blueprint grid � subtle technical grid drawn on section enter. */
      const grid = root.querySelector("[data-blueprint-grid]");
      if (grid && !reducedMotion) {
        gsap.fromTo(
          grid,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      /* Connecting lines between focus nodes � drawn on section enter. */
      const lines = gsap.utils.toArray("[data-blueprint-line]", root);
      const lineTweens = [];
      if (lines.length && !reducedMotion) {
        lines.forEach((line) => {
          const length = line.getTotalLength() || 0;
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
          lineTweens.push(
            gsap.to(line, {
              strokeDashoffset: 0,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: root,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            })
          );
        });
      }

      /* Sequential reveal of focus nodes and supporting copy. */
      const revealItems = gsap.utils.toArray("[data-reveal]", root);
      let revealTween;
      if (revealItems.length) {
        revealTween = gsap.from(revealItems, {
          y: reducedMotion ? 0 : 24,
          duration: reducedMotion ? 0.01 : 0.9,
          ease: "power3.out",
          stagger: reducedMotion ? 0 : 0.12,
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Count up the project figure once on section enter. */
      const killCounters = counterUpAll(root, {
        duration: 2.2,
        delay: 0.2,
      });

      return () => {
        revealTween?.scrollTrigger?.kill();
        revealTween?.kill();
        lineTweens.forEach((tween) => {
          tween.scrollTrigger?.kill();
          tween.kill();
        });
        killCounters();
      };
    },
    { scope: rootRef }
  );

  return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background text-foreground">
			{/* Ambient brand glow � matches the Trusted section treatment. */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute left-[-10%] top-[-12%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.06)_0%,rgba(217,154,50,0.03)_45%,transparent_70%)]"
			/>

			{/* Blueprint technical grid */}
			<div
				data-blueprint-grid
				className="absolute inset-0 z-0 pointer-events-none bg-[repeating-linear-gradient(0deg,rgba(0,163,255,0.03)_0px,rgba(0,163,255,0.03)_1px,transparent_1px,transparent_24px),repeating-linear-gradient(90deg,rgba(0,163,255,0.03)_0px,rgba(0,163,255,0.03)_1px,transparent_1px,transparent_24px)]"
			/>

			<div className="relative z-1 mx-auto grid w-full max-w-[72rem] grid-cols-1 items-start gap-y-[clamp(36px,5vw,64px)] lg:grid-cols-12 lg:gap-x-[clamp(32px,5vw,72px)]">
				<SectionTitle
					eyebrow={eyebrow}
					title={title}
					className="lg:col-span-12"
				/>

				<div className="lg:col-span-12">
					<Desc data={desc} />
				</div>

				{/* Left column � project figure + CTA */}
				<div className="min-w-0 lg:col-span-5">
					<div
						data-reveal
						className="mb-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
						<span
							data-count={PROJECT_COUNT}
							className="text-xxl font-extrabold leading-none text-foreground tracking-[-0.02em] tabular-nums">
							{PROJECT_COUNT}
						</span>
						<span className="text-base font-bold text-brand-blue tracking-tighter uppercase">
							consulting projects
						</span>
					</div>

					<div data-reveal>
						<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
					</div>
					{/* <div className="mt-[clamp(24px,4vw,40px)] grid aspect-[4/3] w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(20px,3vw,32px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Real consulting meetings and project activities
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1600 × 1200 px (4:3 landscape)
						</p>
					</div> */}
					<ImageContainer
						src={"/images/cb/cl&bk 3-1600x1200.jpeg"}
						alt={"Real consulting meetings and project activities"}
						aspectRatio="4/3"
						side={"bottom"}
						className="mt-5"
					/>
				</div>

				{/* Right column � connected blueprint nodes */}
				<div className="min-w-0 lg:col-span-7">
					<div className="relative grid w-full grid-cols-1 gap-3 sm:gap-4 lg:block lg:h-[clamp(500px,56vw,700px)]">
						{FOCUS_AREAS.map((area, index) => {
							const pos = NODE_POSITIONS[index];
							const isHovered = hoveredIndex === index;
							return (
								<div
									key={area.name}
									data-reveal
									data-focus-node
									data-index={index}
									onMouseEnter={() => setHoveredIndex(index)}
									onMouseLeave={() => setHoveredIndex(null)}
									style={{
										"--node-top": pos.top,
										"--node-left": pos.left,
										"--node-scale": pos.scale,
									}}
									className={`relative z-[1] flex min-w-0 items-start gap-3 rounded-xl border px-4 py-[clamp(16px,3vw,24px)] transition-all duration-300 ease-out lg:absolute lg:top-[var(--node-top)] lg:left-[var(--node-left)] lg:w-[clamp(220px,36vw,420px)] lg:scale-[var(--node-scale)] ${
										isHovered
											? "bg-surface-soft/50 border border-brand-blue/50 z-10"
											: "border-transparent hover:border-border-subtle hover:bg-surface-soft/30"
									}`}>
									{/* Node marker */}
									<div className="flex-shrink-0 mt-1">
										<div
											className={`w-[clamp(10px,1.4vw,14px)] h-[clamp(10px,1.4vw,14px)] rounded-full transition-all duration-300 ease-out ${
												isHovered
													? "bg-brand-blue ring-2 ring-brand-blue/30"
													: "bg-brand-blue/20"
											}`}
										/>
									</div>

									<div className="min-w-0">
										<h4
											className={`mb-1 font-bold tracking-tight leading-[1.2] ${
												isHovered
													? "text-foreground"
													: "text-foreground-secondary"
											} text-[clamp(15px,1.8vw,18px)]`}>
											{area.name}
										</h4>
										<p className="text-[clamp(13px,1.5vw,15px)] leading-relaxed text-foreground-tertiary">
											{area.phrase}
										</p>
									</div>
								</div>
							);
						})}

						{/* Connecting lines between nodes */}
						<svg
							data-blueprint-lines
							className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
							aria-hidden="true">
							{FOCUS_AREAS.slice(0, -1).map((_, i) => {
								const p1 = NODE_POSITIONS[i];
								const p2 = NODE_POSITIONS[i + 1];
								const x1 = `${parseFloat(p1.left) + 4}%`;
								const y1 = `${parseFloat(p1.top) + 6}%`;
								const x2 = `${parseFloat(p2.left) + 4}%`;
								const y2 = `${parseFloat(p2.top) + 6}%`;
								return (
									<line
										key={i}
										data-blueprint-line
										x1={x1}
										y1={y1}
										x2={x2}
										y2={y2}
										stroke="rgba(0,163,255,0.15)"
										strokeWidth={1}
										strokeLinecap="round"
									/>
								);
							})}
						</svg>
					</div>
				</div>
			</div>
		</Container>
  );
}

export default Projects;
