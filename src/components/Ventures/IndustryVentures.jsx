"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { INDUSTRY_VENTURES } from "@/data/venture";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";

const { title, eyebrow, desc } = INDUSTRY_VENTURES;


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
		ventures: ["Benchalley Business School"],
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
			className="relative z-1  overflow-hidden bg-background-deep text-foreground">
			{/* Subtle ambient accent glow behind the industry bands — restrained blue lighting. */}
			<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue-soft/20 blur-[128px] -z-10" />

			<SectionTitle eyebrow={eyebrow} title={title} align="center" />

			<div className="mx-auto mt-[clamp(48px,7vw,88px)] grid w-full max-w-[80rem] gap-[clamp(32px,5vw,64px)]">
				{/* Short description */}
				<div className="max-w-[68ch]">
					<Desc data={desc} />
				</div>

				{/* Industry bands — four horizontal visual environments */}
				<div className="flex flex-col gap-[clamp(24px,4vw,48px)]">
					{INDUSTRIES.map((industry, i) => (
						<article
							key={industry.id}
							data-industry-band=""
							className={[
								"group relative flex flex-col items-stretch gap-5 rounded-2xl border border-border-subtle bg-surface p-[clamp(24px,4vw,48px)] transition-colors duration-300 hover:border-brand-blue/60 hover:shadow-[0_0_40px_rgba(0,163,255,0.12)] md:flex-row md:items-center md:gap-[clamp(24px,4vw,48px)]",
								i % 2 === 1 && "bg-surface-muted",
							]
								.filter(Boolean)
								.join(" ")}>
							<div className="w-full shrink-0 text-left md:w-[38%] md:text-right">
								<span className="mb-2 block text-xs font-bold uppercase tracking-wider text-brand-blue">
									{industry.descriptor}
								</span>
								<h3 className="m-0 text-[clamp(1.25rem,2.5vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-blue">
									{industry.name}
								</h3>
								<span
									aria-hidden="true"
									className="mt-4 block h-0.5 w-20 rounded-full bg-brand-blue/70 transition-all duration-300 group-hover:w-28 group-hover:bg-brand-blue"
								/>
							</div>
							<div className="grid min-w-0 flex-1 items-center gap-4">
								<p className="m-0 text-[clamp(0.95rem,0.85rem+0.25vw,1.1rem)] leading-relaxed text-foreground-secondary">
									{industry.description}
								</p>
								<ul className="m-0 flex list-none flex-wrap gap-2 p-0">
									{industry.ventures.map((venture) => (
										<li
											key={venture}
											className="inline-flex items-center rounded-lg border border-border-subtle bg-surface-hover px-3 py-1.5 text-xs font-medium text-foreground-secondary">
											{venture}
										</li>
									))}
								</ul>
							</div>
							<svg
								aria-hidden="true"
								className="pointer-events-none absolute bottom-5 right-5 top-5 hidden w-0.5 sm:block"
								viewBox="0 0 10 100"
								preserveAspectRatio="none"
								fill="none">
								<line
									data-accent-line=""
									x1="5"
									y1="0"
									x2="5"
									y2="100"
									stroke="currentColor"
									strokeWidth="2"
									vectorEffect="non-scaling-stroke"
									className="text-border-subtle transition-colors group-hover:text-brand-blue"
								/>
							</svg>
						</article>
					))}
				</div>

				<div className="grid aspect-video min-h-56 w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900">
					<p className="m-0 text-base font-semibold leading-relaxed">
						Images representing consulting, education, training and travel
					</p>
					<p className="m-0 text-sm leading-relaxed text-slate-600">
						Recommended image resolution: 1920 × 1080 px (16:9 landscape)
					</p>
				</div>
			</div>

			{/* Closing — tagline + CTA */}
			<div className="mt-[clamp(48px,6vw,80px)] text-center">
				<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
				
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
