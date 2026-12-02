"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { BHARAT_CLUB } from "@/data/programmes";
import Desc from "../ui/Desc";

const { title, eyebrow, desc } = BHARAT_CLUB;


const CTA_HREF = "#bharat-club";
const CTA_PRIMARY = "Explore Bharat Business Club";
const CTA_SECONDARY = "Join Now";

const FOCUS_AREAS = [
	{
		title: "Business Learning",
		phrase: "Practical frameworks and insights for Indian markets.",
	},
	{
		title: "Professional Networking",
		phrase: "Connect with entrepreneurs and professionals across India.",
	},
	{
		title: "Knowledge Sharing",
		phrase: "Exchange region-specific business strategies and insights.",
	},
	{
		title: "Business Development",
		phrase: "Access development opportunities across sectors and states.",
	},
	{
		title: "Growth Opportunities",
		phrase: "Unlock pan-India growth and collaboration potential.",
	},
];

const MAP_VIEWBOX = "0 0 100 100";

/* Minimalist stylised outline of India (0–100 viewbox). */
const INDIA_OUTLINE =
	"M 38,10 L 58,8 L 72,12 L 86,22 L 94,34 L 96,50 L 90,66 L 80,76 L 70,80 L 60,78 L 50,70 L 44,62 L 38,52 L 34,40 L 36,28 Z";

/* Key city nodes for the network map. */
const LOCATIONS = [
	{ x: 50, y: 30, label: "Delhi" },
	{ x: 68, y: 48, label: "Kolkata" },
	{ x: 45, y: 62, label: "Mumbai" },
	{ x: 72, y: 72, label: "Chennai" },
	{ x: 58, y: 78, label: "Bengaluru" },
];

function BharatClub() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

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
			 * India outline — draws in as the section enters.
			 */
			const mapOutline = root.querySelector("[data-map-outline]");
			let outlineTween;
			if (mapOutline && !reducedMotion) {
				const length = mapOutline.getTotalLength();
				gsap.set(mapOutline, {
					strokeDasharray: length,
					strokeDashoffset: length,
				});
				outlineTween = gsap.to(mapOutline, {
					strokeDashoffset: 0,
					duration: reducedMotion ? 0.01 : 2.2,
					ease: "power2.out",
					scrollTrigger: {
						trigger: root,
						start: "top 80%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Connection lines between nodes — draw in sequentially.
			 */
			const mapLines = root.querySelectorAll("[data-map-line]");
			let linesTween;
			if (mapLines.length && !reducedMotion) {
				mapLines.forEach((line) => {
					const len = line.getTotalLength();
					gsap.set(line, {
						strokeDasharray: len,
						strokeDashoffset: len,
					});
				});
				linesTween = gsap.to(mapLines, {
					strokeDashoffset: 0,
					duration: reducedMotion ? 0.01 : 1.8,
					ease: "power2.out",
					stagger: 0.1,
					scrollTrigger: {
						trigger: root,
						start: "top 80%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Glowing location points — scale up on entry.
			 */
			const mapPoints = gsap.utils.toArray("[data-map-point]", root);
			let pointsTween;
			if (mapPoints.length) {
				pointsTween = gsap.fromTo(
					mapPoints,
					{ scale: 0, opacity: 0 },
					{
						scale: 1,
						opacity: 1,
						duration: reducedMotion ? 0.01 : 1,
						ease: "back.out(1.4)",
						stagger: 0.12,
						scrollTrigger: {
							trigger: root,
							start: "top 82%",
							toggleActions: "play none none reverse",
						},
					}
				);
			}

			/*
			 * Focus areas beneath the map — horizontal progression,
			 * revealed one by one as the section enters.
			 */
			const focusItems = gsap.utils.toArray("[data-focus-area]", root);
			let focusTween;
			if (focusItems.length) {
				focusTween = gsap.fromTo(
					focusItems,
					{ x: -30, opacity: 0 },
					{
						x: 0,
						opacity: 1,
						duration: reducedMotion ? 0.01 : 0.85,
						ease: "power3.out",
						stagger: reducedMotion ? 0 : 0.12,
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
				outlineTween?.kill();
				linesTween?.kill();
				pointsTween?.kill();
				focusTween?.kill();
				gsap.killTweensOf(narrativeItems);
				gsap.killTweensOf(mapOutline);
				gsap.killTweensOf(mapLines);
				gsap.killTweensOf(mapPoints);
				gsap.killTweensOf(focusItems);
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background">
			{/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
			<SectionTitle eyebrow={eyebrow} title={title} />

			{/* Body — content left, India map visual right. */}
			<div className="mt-[clamp(48px,8vw,96px)] grid items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
				{/* LEFT — language tags, title, short description */}
				<div className="grid min-w-0 gap-[clamp(16px,2.5vw,28px)] lg:col-span-5">
					<Desc data={desc} />
				</div>

				{/* RIGHT — minimalist India network map */}
				<div className="relative flex min-w-0 flex-col items-center lg:col-span-7">
					<div
						className="relative aspect-square w-full max-w-[420px]"
						role="img"
						aria-label="Map of India showing connections between Delhi, Kolkata, Mumbai, Chennai, and Bengaluru">
						<svg
							viewBox={MAP_VIEWBOX}
							className="h-full w-full overflow-visible text-brand-blue"
							aria-hidden="true"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.5">
							<path
								data-map-outline=""
								d={INDIA_OUTLINE}
								stroke="currentColor"
								strokeWidth="1.5"
								fill="none"
								className="transition-all duration-300 hover:stroke-brand-blue/60"
							/>
							{/* Connection lines between location nodes */}
							{LOCATIONS.slice(1).map((loc) => (
								<line
									key={`line-${loc.label}`}
									data-map-line=""
									x1={LOCATIONS[0].x}
									y1={LOCATIONS[0].y}
									x2={loc.x}
									y2={loc.y}
									stroke="currentColor"
									strokeOpacity="0.5"
									strokeWidth="1"
									className="text-brand-gold transition-colors duration-300"
								/>
							))}
						</svg>

						{/* Glowing location points */}
						<div className="absolute inset-0 pointer-events-none">
							{LOCATIONS.map((loc) => (
								<div
									key={loc.label}
									data-map-point=""
									style={{
										left: `${loc.x}%`,
										top: `${loc.y}%`,
									}}
									className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-brand-blue shadow-[0_0_12px_rgba(0,163,255,0.7)]"
								/>
							))}
						</div>
					</div>

					{/* Focus areas — horizontal progression beneath map */}
					<div
						data-reveal=""
						className="mt-[clamp(24px,4vw,40px)] w-full max-w-[420px]">
						<p className="m-0 mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
							Key Focus Areas
						</p>
						<div className="grid gap-[clamp(12px,2vw,16px)] sm:grid-cols-2">
							{FOCUS_AREAS.map((area) => (
								<div
									key={area.title}
									data-focus-area=""
									className="group flex min-w-0 items-start gap-3 rounded-xl border border-border-subtle bg-surface/50 px-4 py-3 transition-colors duration-300 hover:border-brand-blue/50 hover:bg-surface-hover">
									<span
										aria-hidden="true"
										className="inline-block size-1.5 shrink-0 rounded-full bg-brand-blue transition-colors group-hover:bg-brand-gold"
									/>
									<h4 className="m-0 text-sm font-semibold leading-tight tracking-[-0.01em] text-foreground transition-colors group-hover:text-brand-blue">
										{area.title}
									</h4>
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

export default BharatClub;
