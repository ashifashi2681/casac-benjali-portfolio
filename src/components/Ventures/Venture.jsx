"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { VENTURE } from "@/data/venture";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";
import Link from "next/link";

const { title, eyebrow, desc } = VENTURE;

const CTA_HREF = "/contact#enquiry";
const CTA_PRIMARY = "Explore Our Ventures";

const VENTURES = [
  {
    id: "sanme-deco",
    name: "Sanme Deco",
    descriptor: "Founder & CEO",
    description:
      "A business consulting and ventures company founded and led by Casac Benchalley.",
    link: null,
  },
  {
    id: "Benchalley-business-school",
    name: "Benchalley Business School",
    descriptor: "Business Education",
    description:
      "Business education and development programmes for professionals and entrepreneurs.",
    link: null,
  },
  {
    id: "future-academy",
    name: "Future Academy",
    descriptor: "Professional Development",
    description:
      "Education and professional development programmes across disciplines.",
    link: null,
  },
  {
    id: "canbis-consulting",
    name: "Canbis Consulting",
    descriptor: "Business Consulting, Qatar",
    description:
      "Business consulting services supporting organisations in Qatar and beyond.",
    link: null,
  },
  {
    id: "transbiz-consulting",
    name: "Transbiz Consulting",
    descriptor: "Business Growth & Transformation",
    description:
      "Business growth and transformation advisory for scaling organisations.",
    link: null,
  },
  {
    id: "travel-holidays",
    name: "Travel & Holidays",
    descriptor: "Travel & Tourism",
    description:
      "Travel and tourism services for leisure and business travellers.",
    link: null,
  },
  {
    id: "travel-dubai",
    name: "Travel & Dubai",
    descriptor: "Dubai-Focused Travel Services",
    description:
      "Dubai-focused travel services connecting visitors with the city's experiences.",
    link: null,
  },
  {
    id: "benarc-benfexal",
    name: "Benarc & Benfexal",
    descriptor: "Business Ventures",
    description: "",
    link: null,
  },
];

const VENTURE_GRID_POSITIONS = [
	"col-span-2 min-h-36 lg:col-span-3 lg:row-span-2 lg:col-start-1 lg:row-start-1",
	"lg:col-start-4 lg:row-start-1",
	"lg:col-start-4 lg:row-start-2",
	"lg:col-span-2 lg:col-start-3 lg:row-start-3",
	"lg:col-span-2 lg:col-start-1 lg:row-start-3",
	"lg:col-span-2 lg:col-start-1 lg:row-start-4",
	"lg:col-start-3 lg:row-start-4",
	"lg:col-start-4 lg:row-start-4",
];

function Venture() {
  const rootRef = useRef(null);
	const [selectedIndex, setSelectedIndex] = useState(0);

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
       * Constellation line — draws progressively as the section enters view.
       */
      const lines = gsap.utils.toArray("[data-constellation-line]", root);
      const constellation = root.querySelector(
        '[aria-label="Venture portfolio constellation"]'
      );
      const constellationSvg = constellation?.querySelector(
        "[data-constellation-svg]"
      );
      const ventureGrid = root.querySelector('[role="tablist"]');
      const bubbles = gsap.utils.toArray("[data-venture-bubble]", root);
      let lineTween;

      const updateConstellationLine = () => {
        if (
          !constellationSvg ||
          !ventureGrid ||
          !lines.length ||
          !bubbles.length
        )
          return;

        const svgBounds = constellationSvg.getBoundingClientRect();
        if (!svgBounds.width || !svgBounds.height) return;
        const gridBounds = ventureGrid.getBoundingClientRect();

        const points = bubbles
          .map((bubble) => {
            const centerX =
              gridBounds.left + bubble.offsetLeft + bubble.offsetWidth / 2;
            const centerY =
              gridBounds.top + bubble.offsetTop + bubble.offsetHeight / 2;
            const x = ((centerX - svgBounds.left) / svgBounds.width) * 100;
            const y = ((centerY - svgBounds.top) / svgBounds.height) * 100;
            return `${x},${y}`;
          })
          .join(" ");

        lines.forEach((line) => {
          line.setAttribute("points", points);
          const length = line.getTotalLength();
          const progress = lineTween?.progress() ?? 0;
          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: length * (1 - progress),
          });
        });
      };

      if (lines.length) {
        updateConstellationLine();
        lines.forEach((line) => {
          const length = line?.getTotalLength();
          gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        });
        lineTween = gsap.to(lines, {
          strokeDashoffset: 0,
          duration: reducedMotion ? 0.01 : 2.2,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const resizeObserver = constellation
        ? new ResizeObserver(updateConstellationLine)
        : null;
      if (constellation) resizeObserver?.observe(constellation);

      /*
       * Venture bubbles — appear in sequence as the section enters view.
       */
      bubbles.forEach((bubble) => {
        gsap.fromTo(
          bubble,
          { opacity: 0, y: 30, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: reducedMotion ? 0.01 : 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bubble,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      return () => {
        narrativeTween?.kill();
        lineTween?.kill();
        resizeObserver?.disconnect();
        gsap.killTweensOf(narrativeItems);
        gsap.killTweensOf(lines);
        bubbles.forEach((bubble) => gsap.killTweensOf(bubble));
      };
    },
    { scope: rootRef }
  );

  const selectedVenture = selectedIndex !== null ? VENTURES[selectedIndex] : null;

  return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background text-foreground">
			{/* Subtle radial brand-accent glow behind the constellation — neutral canvas. */}
			<div
				className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
				aria-hidden="true"
			/>

			<SectionTitle eyebrow={eyebrow} title={title} align="center" />

			<div className="mx-auto mt-[clamp(48px,7vw,88px)] grid w-full max-w-[80rem] items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
				{/* LEFT — short description */}
				<div className="grid min-w-0 gap-[clamp(24px,4vw,40px)] lg:col-span-5">
					<Desc data={desc} />
					<div className="grid aspect-[4/3] w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(20px,3vw,32px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Individual company logos and real business photographs
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1600 × 1200 px (4:3 landscape)
						</p>
					</div>
				</div>

				{/* RIGHT — venture constellation */}
				<div className="flex min-w-0 flex-col items-center lg:col-span-7">
					<div
						className="relative aspect-auto w-full max-w-[720px] lg:aspect-square xl:aspect-[4/3]"
						role="group"
						aria-label="Venture portfolio constellation">
						{/* Animated connecting line across business areas */}
						<svg
							data-constellation-svg=""
							className="pointer-events-none absolute inset-[clamp(8px,2vw,16px)] invisible overflow-visible lg:visible"
							viewBox="0 0 100 100"
							preserveAspectRatio="none"
							fill="none"
							aria-hidden="true">
							<polyline
								data-constellation-line=""
								points=""
								stroke="rgba(148,163,184,0.35)"
								strokeWidth="1.5"
								vectorEffect="non-scaling-stroke"
							/>
						</svg>

						{/* Asymmetrical typographic composition of ventures */}
						<div
							role="tablist"
							aria-label="Ventures"
							className="relative z-10 grid w-full grid-cols-2 gap-[clamp(12px,2vw,20px)] p-[clamp(8px,2vw,16px)] lg:h-full lg:grid-cols-4 lg:grid-rows-4">
							{VENTURES.map((v, i) => {
								const isLarge = i === 0 || i === 3 || i === 4 || i === 5;
								const isSelected = selectedIndex === i;
								return (
									<button
										key={v.id}
										type="button"
										data-venture-bubble=""
										id={`venture-tab-${v.id}`}
										role="tab"
										aria-selected={isSelected}
										aria-controls="venture-detail-panel"
										tabIndex={isSelected ? 0 : -1}
										onClick={() => setSelectedIndex(i)}
										onKeyDown={(event) => {
											let nextIndex = i;
											if (
												event.key === "ArrowRight" ||
												event.key === "ArrowDown"
											)
												nextIndex =
													(i + 1) % VENTURES.length;
											else if (
												event.key === "ArrowLeft" ||
												event.key === "ArrowUp"
											)
												nextIndex =
													(i - 1 + VENTURES.length) %
													VENTURES.length;
											else if (event.key === "Home")
												nextIndex = 0;
											else if (event.key === "End")
												nextIndex = VENTURES.length - 1;
											else return;
											event.preventDefault();
											setSelectedIndex(nextIndex);
											rootRef.current
												?.querySelectorAll(
													'[role="tab"]'
												)
												[nextIndex]?.focus();
										}}
										className={`group flex min-h-28 min-w-0 flex-col items-center justify-center rounded-xl border border-border-subtle bg-surface p-3 text-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:p-4 ${
											VENTURE_GRID_POSITIONS[i]
										} ${
											isSelected
												? "relative z-10 border-brand-blue bg-surface/90 shadow-[0_0_30px_rgba(0,163,255,0.2)]"
												: "hover:border-border-strong hover:bg-surface-hover"
										}`}>
										<span
											className={`block uppercase tracking-wider text-foreground-secondary mb-1 ${
												isLarge
													? "text-xs font-bold"
													: "text-xs font-medium"
											}`}>
											{v.descriptor}
										</span>
										<span
											className={`m-0 leading-tight tracking-[-0.02em] text-foreground group-hover:text-brand-blue transition-colors ${
												isLarge
													? "text-md font-extrabold"
													: "text-base font-semibold"
											}`}>
											{v.name}
										</span>
									</button>
								);
							})}
						</div>
					</div>

					{/* Selected venture info panel */}
					{selectedVenture && (
						<div
							data-venture-panel=""
							id="venture-detail-panel"
							role="tabpanel"
							aria-labelledby={`venture-tab-${selectedVenture.id}`}
							className="mt-[clamp(24px,4vw,40px)] grid w-full max-w-[720px] grid-cols-1 gap-[clamp(20px,4vw,32px)] rounded-2xl border border-border-strong bg-surface p-5 shadow-xl sm:p-6">
							<div>
								<span className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
									Selected Venture
								</span>
								<h3 className="m-0 text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold leading-none tracking-[-0.01em] text-foreground mb-2">
									{selectedVenture.name}
								</h3>
								<p className="m-0 text-[clamp(0.9rem,0.85rem+0.15vw,1.05rem)] leading-relaxed text-foreground-secondary">
									{selectedVenture.description ||
										"More details coming soon."}
								</p>
							</div>
							{selectedVenture.link && (
								<Link
									href={selectedVenture.link}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-blue bg-brand-blue px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover mt-6">
									Visit venture
									<span
										aria-hidden="true"
										className="text-xs">
										→
									</span>
								</Link>
							)}
						</div>
					)}
				</div>
			</div>
			{/* Closing — tagline + CTA */}
			<div className="mt-[clamp(48px,6vw,80px)] text-center">
				<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
			</div>
		</Container>
  );
}

export default Venture;

