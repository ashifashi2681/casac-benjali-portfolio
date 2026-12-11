"use client";

import { useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { EXECUTION } from "@/data/venture";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";
import ImageContainer from "../ui/ImageContainer";

const { title, eyebrow, paragraphs } = EXECUTION;
const CTA_HREF = "#contact";
const CTA_PRIMARY = "Discuss Your Business Goals";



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
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background text-foreground">
			<div
				className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
				aria-hidden="true"
			/>

			<SectionTitle eyebrow={eyebrow} title={title} />

			<div className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(48px,8vw,96px)] sm:grid-cols-12">
				<div className="col-span-12 lg:col-span-5">
					{paragraphs?.map((par, i) => (
						<Desc className="mb-5" key={i} data={par} />
					))}

					{/* Responsive image placeholder for the team and strategy content. */}
					{/* <div className="mt-[clamp(32px,6vw,64px)] grid aspect-[4/3] w-full place-content-center gap-3 rounded-xl bg-white p-[clamp(20px,3vw,32px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Casac working with a team or reviewing business strategy
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1600 × 1200 px (4:3 landscape)
						</p>
					</div> */}
					<ImageContainer
						src={"/images/ventures/vds 5- 1600x1200.jpeg"}
						alt={
							"Casac working with a team or reviewing business strategy"
						}
						aspectRatio="4/3"
						side={"bottom"}
					/>
				</div>

				<div className="col-span-12 lg:col-span-7">
					<div
						data-reveal
						className="relative rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[rgba(16,22,34,0.6)] p-[clamp(24px,5vw,48px)] backdrop-blur-sm shadow-lg">
						<div className="absolute inset-0 -z-10 overflow-hidden rounded-2xl">
							<svg
								data-cog
								className="absolute top-1/4 left-1/4 w-20 h-20 stroke-[rgba(0,163,255,0.12)] animate-none"
								viewBox="0 0 24 24"
								fill="none"
								aria-hidden="true">
								<circle
									cx="12"
									cy="12"
									r="10"
									strokeWidth="2"
								/>
								<path
									d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
									strokeWidth="1.5"
								/>
							</svg>
						</div>

						<h3 className="mb-[clamp(20px,4vw,32px)] text-[clamp(19px,2.2vw,24px)] font-bold text-foreground tracking-tight">
							The Execution Engine
						</h3>

						<div className="relative grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-5 lg:gap-8">
							<svg
								data-cog
								className="pointer-events-none absolute left-[66.67%] top-[clamp(17px,2.5vw,22px)] z-20 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 stroke-[rgba(217,154,50,0.65)] sm:block"
								viewBox="0 0 24 24"
								fill="none"
								aria-hidden="true">
								<circle
									cx="12"
									cy="12"
									r="10"
									strokeWidth="2"
								/>
								<path
									d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"
									strokeWidth="1.5"
								/>
							</svg>
							<svg
								className="pointer-events-none absolute inset-x-0 top-[clamp(17px,2.5vw,22px)] z-0 hidden h-px w-full overflow-visible sm:block"
								viewBox="0 0 100 1"
								preserveAspectRatio="none"
								fill="none"
								aria-hidden="true">
								<path
									d="M 16.67 0.5 H 83.33"
									stroke="rgba(0,163,255,0.35)"
									strokeWidth="1"
								/>
							</svg>
							{STAGES.map((stage) => {
								return (
									<div
										key={stage.label}
										className="group relative z-10 flex min-w-0 flex-col items-center text-center">
										<div className="mb-3 flex h-[clamp(34px,5vw,44px)] w-[clamp(34px,5vw,44px)] items-center justify-center rounded-full border border-brand-blue/30 bg-brand-blue/5">
											<span className="text-[clamp(14px,1.6vw,18px)] font-bold text-brand-blue">
												{stage.number}
											</span>
										</div>

										<h4
											data-kinetic-word
											className="mb-2 text-[clamp(15px,1.8vw,20px)] font-bold text-foreground tracking-tighter uppercase">
											{stage.label}
										</h4>

										<span
											data-stage-underline
											className="block h-[2px] w-full origin-left scale-x-0 bg-brand-blue"
											aria-hidden="true"
										/>

										<p className="mt-[clamp(10px,2vw,16px)] text-[clamp(13px,1.5vw,15px)] leading-relaxed text-foreground-secondary">
											{stage.hint}
										</p>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>

			<div
				data-reveal
				className="mt-[clamp(48px,8vw,96px)] flex flex-col sm:flex-row items-center justify-center gap-[clamp(24px,4vw,48px)]">
				<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
			</div>
		</Container>
  );
}

export default Execution;
