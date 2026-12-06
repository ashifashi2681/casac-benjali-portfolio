"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { BHARAT_CLUB } from "@/data/programmes";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";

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

/* Mainland outline follows India's geographic shape in the 0–100 viewbox. */
const INDIA_OUTLINE =
	"M 22,6 L 25,4 L 29,2 L 32,3 L 34,7 L 38,8 L 41,10 L 44,11 L 47,14 L 51,15 L 54,17 L 58,18 L 61,20 L 64,22 L 67,25 L 69,29 L 72,32 L 75,31 L 78,32 L 81,31 L 84,32 L 87,31 L 91,32 L 96,31 L 94,34 L 91,36 L 90,39 L 88,42 L 87,46 L 84,48 L 82,51 L 79,53 L 77,57 L 75,60 L 73,64 L 71,68 L 68,71 L 66,75 L 63,78 L 61,82 L 59,85 L 56,88 L 54,92 L 51,95 L 49,98 L 47,96 L 46,93 L 44,90 L 41,87 L 36,84 L 31,81 L 27,78 L 24,74 L 22,70 L 20,66 L 18,62 L 17,58 L 15,54 L 13,51 L 11,49 L 8,47 L 6,45 L 5,42 L 7,39 L 10,37 L 12,34 L 11,32 L 8,31 L 6,29 L 5,27 L 6,25 L 9,24 L 11,22 L 14,21 L 16,19 L 18,17 L 19,14 L 21,11 L 23,9 Z M 15,82 Q 16,80 17,82 Q 17,84 16,86 Q 15,84 15,82 Z M 82,78 Q 84,76 85,79 L 84,83 L 85,87 L 84,91 L 83,95 L 82,92 L 83,88 L 82,84 L 83,81 Z";

/* Key city nodes for the network map. */
const LOCATIONS = [
	{ x: 31, y: 29, label: "Delhi" },
	{ x: 68.7, y: 48.2, label: "Kolkata" },
	{ x: 16.8, y: 59.4, label: "Mumbai" },
	{ x: 41.3, y: 78.8, label: "Chennai" },
	{ x: 32.4, y: 79.2, label: "Bengaluru" },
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
			className="relative z-1 overflow-hidden bg-background text-foreground">
			{/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
			<SectionTitle eyebrow={eyebrow} title={title} />

			{/* Body — content left, India map visual right. */}
			<div className="mt-[clamp(48px,8vw,96px)] grid items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
				{/* LEFT — language tags, title, short description */}
				<div className="grid min-w-0 gap-[clamp(16px,2.5vw,28px)] lg:col-span-5">
					<Desc data={desc} />
					<div className="grid aspect-[4/3] w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(20px,3vw,32px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Business networking event with diverse participants
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1600 × 1200 px (4:3 landscape)
						</p>
					</div>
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
					<GlassButton variant="primary" href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
					<GlassButton href={CTA_HREF}>{CTA_SECONDARY}</GlassButton>
					
				</div>
			</div>
		</Container>
	);
}

export default BharatClub;
