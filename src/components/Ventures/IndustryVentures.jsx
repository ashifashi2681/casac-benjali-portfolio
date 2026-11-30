"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const EYEBROW = "Industries & Business Sectors";
const TITLE = "Exploring Industries. Building Across Sectors.";
const SHORT_DESCRIPTION =
	"Casac Benjali's entrepreneurial ventures span multiple industries, bringing together business consulting, education, professional development, and travel. This diverse portfolio reflects an approach to entrepreneurship shaped by business experience and opportunities across different sectors.";
const CLOSING_LINE =
	"Different industries. Diverse ventures. A shared focus on business growth.";
const CTA_HREF = "#ventures";
const CTA_PRIMARY = "Explore the Ventures";

const INDUSTRIES = [
	{
		id: "business-consulting",
		name: "Business Consulting",
		descriptor: "Industry Focus",
		description: "Strategy, business growth, and transformation.",
		ventures: ["Canbis Consulting", "Transbiz Consulting"],
	},
	{
		id: "education-learning",
		name: "Education & Learning",
		descriptor: "Industry Focus",
		description: "Business education and professional development.",
		ventures: ["Benjali Business School"],
	},
	{
		id: "training-development",
		name: "Training & Development",
		descriptor: "Industry Focus",
		description: "Building professional and business capabilities.",
		ventures: ["Future Academy"],
	},
	{
		id: "travel-tourism",
		name: "Travel & Tourism",
		descriptor: "Industry Focus",
		description: "Travel services and Dubai-focused experiences.",
		ventures: ["Travel & Holidays", "Travel & Dubai"],
	},
];

function IndustryVentures() {
	const rootRef = useRef(null);
	const [hoveredIndex, setHoveredIndex] = useState(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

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

			const bands = gsap.utils.toArray("[data-industry-band]", root);
			bands.forEach((band) => {
				gsap.fromTo(
					band,
					{ y: 40, opacity: 0 },
					{
						y: 0,
						opacity: 1,
						duration: reducedMotion ? 0.01 : 0.8,
						ease: "power3.out",
						scrollTrigger: {
							trigger: band,
							start: "top 86%",
							toggleActions: "play none none reverse",
						},
					}
				);
			});

			const lines = gsap.utils.toArray("[data-accent-line]", root);
			lines.forEach((line) => {
				const length = line?.getTotalLength();
				gsap.set(line, {
					strokeDasharray: length,
					strokeDashoffset: length,
				});
				gsap.to(line, {
					strokeDashoffset: 0,
					duration: reducedMotion ? 0.01 : 1.4,
					ease: "power3.out",
					scrollTrigger: {
						trigger: line,
						start: "top 82%",
						toggleActions: "play none none reverse",
					},
				});
			});

			return () => {
				narrativeTween?.kill();
				gsap.killTweensOf(narrativeItems);
				bands.forEach((band) => gsap.killTweensOf(band));
				lines.forEach((line) => gsap.killTweensOf(line));
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			ref={rootRef}
			className="relative z-1  overflow-hidden bg-background-deep">
				{/* Subtle ambient accent glow behind the industry bands — restrained blue lighting. */}
				<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue-soft/20 blur-[128px] -z-10" />

				<SectionTitle
					subtitle={EYEBROW}
					title={TITLE}
					align="center"
					className="max-w-3xl mx-auto"
				/>

				<div className="mx-auto mt-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,5vw,64px)]">
					{/* Short description */}
					<p
						data-reveal=""
						className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary max-w-[52ch]">
						{SHORT_DESCRIPTION}
					</p>

					{/* Industry bands — four horizontal visual environments */}
					<div className="flex flex-col gap-[clamp(24px,4vw,48px)]">
						{INDUSTRIES.map((industry, i) => {
							const isHovered = hoveredIndex === i;
							const isAlternate = i % 2 === 1;
							return (
								<div
									key={industry.id}
									data-industry-band=""
									role="button"
									tabIndex={0}
									onMouseEnter={() => setHoveredIndex(i)}
									onMouseLeave={() => setHoveredIndex(null)}
									onKeyDown={(e) => {
										if (
											e.key === "Enter" ||
											e.key === " "
										) {
											e.preventDefault();
											setHoveredIndex(i);
										}
									}}
									className={
										"relative flex items-center gap-[clamp(24px,4vw,48px)] p-[clamp(32px,5vw,64px)] rounded-2xl border border-border-subtle bg-surface transition-all duration-300 " +
										(isAlternate
											? "bg-surface-muted"
											: "") +
										" " +
										(isHovered
											? "border-brand-blue shadow-[0_0_40px_rgba(0,163,255,0.15)]"
											: "hover:border-border-strong hover:bg-surface-hover")
									}>
									{/* Oversized industry typography */}
									<div className="shrink-0 text-right">
										<span className="block text-xs font-bold uppercase tracking-wider text-brand-blue mb-2">
											{industry.descriptor}
										</span>
										<h3
											className={
												"m-0 leading-none tracking-[-0.02em] text-foreground " +
												(isHovered
													? "text-brand-blue"
													: "") +
												" transition-colors duration-300"
											}>
											{industry.name}
										</h3>
										<span
											className={
												"block mt-[clamp(12px,2vw,20px)] h-[2px] w-[120px] rounded-full bg-brand-blue transition-all duration-300 " +
												(isHovered
													? "w-[240px] opacity-100"
													: "w-[120px] opacity-60")
											}
											aria-hidden="true"
										/>
									</div>
									{/* Short description opposite side */}
									<div className="flex-1 grid items-center gap-3">
										<p className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.1rem)] leading-relaxed text-foreground-secondary">
											{industry.description}
										</p>
										{/* Hover-revealed associated venture names */}
										{isHovered && (
											<div className="flex flex-wrap gap-2">
												{industry.ventures.map((v) => (
													<span
														key={v}
														className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-hover px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:text-brand-blue hover:border-brand-blue/50">
														{v}
													</span>
												))}
											</div>
										)}
									</div>

									{/* Animated accent line on the right edge */}
									<svg
										className="hidden sm:block w-[2px] h-full shrink-0"
										viewBox="0 0 10 100"
										fill="none">
										<line
							data-accent-line=""
											x1="5"
											y1="0"
											x2="5"
											y2="100"
											strokeWidth="2"
											className={
								"stroke-border-subtle transition-all duration-300 " +
												(isHovered
													? "stroke-brand-blue"
													: "")
											}></line>
									</svg>
								</div>
							);
						})}
					</div>
				</div>

				{/* Closing — tagline + CTA */}
				<div className="mx-auto mt-[clamp(48px,6vw,80px)] grid max-w-240 gap-6 items-center text-center">
					<p className="m-0 text-[clamp(1.1rem,1rem+0.4vw,1.5rem)] font-extrabold leading-none tracking-[-0.02em] italic text-foreground">
						{CLOSING_LINE}
					</p>
					<a
						href={CTA_HREF}
						className="mx-auto inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
						{CTA_PRIMARY}
						<span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
							→
						</span>
					</a>
				</div>

				{/* Image placeholder — authentic industry photography can be added later.
           Use one subtle background image per industry: consulting meetings,
           educational sessions, professional training, travel destinations.
           Apply dark overlays so typography remains dominant. */}

				{/*
        <div className="absolute inset-0 -z-10 w-full h-full">
          <img
            src="/images/industry-spectrum.svg"
            alt="Industry spectrum visual"
            className="w-full h-full object-cover opacity-40"
            loading="lazy"
            decoding="async"
        </div>
      */}
		</Container>
	);
}

export default IndustryVentures;
