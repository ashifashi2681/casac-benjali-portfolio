"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { MONDAY_CLUB } from "@/data/programmes";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, benefits, tagline, cta } =
	MONDAY_CLUB;

/*
 * Section — Monday Business Club.
 *
 * Community-inspired circular layout: the club sits at the centre,
 * five key benefits arranged radially around it, each revealed one
 * by one on scroll, connected by a subtle drawing circular line.
 * Typography-led by design — image placeholder commented out, ready
 * for a genuine event photograph when available.
 */
function MondayClub() {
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
			 * Circular connecting line — draws around the centre
			 * as the section enters the viewport.
			 */
			const circlePath = root.querySelector("[data-circle-path]");
			let circleTween;
			if (circlePath && !reducedMotion) {
				circleTween = gsap.to(circlePath, {
					strokeDashoffset: 0,
					duration: 2.4,
					ease: "power2.out",
					scrollTrigger: {
						trigger: root,
						start: "top 78%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Centre badge — slight scale pulse on entry.
			 */
			const centreBadge = root.querySelector("[data-centre]");
			let centreTween;
			if (centreBadge) {
				centreTween = gsap.from(centreBadge, {
					scale: 0.85,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 1.1,
					ease: "power3.out",
					scrollTrigger: {
						trigger: root,
						start: "top 80%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Radial benefits — reveal one by one as the user scrolls.
			 * GSAP animates opacity + slide-up; radial position is set
			 * by CSS transforms so GSAP never fights layout.
			 */
			const benefitItems = gsap.utils.toArray("[data-benefit]", root);
			let benefitsTween;
			if (benefitItems.length) {
				benefitsTween = gsap.from(benefitItems, {
					y: 40,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 0.95,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.16,
					scrollTrigger: {
						trigger: root,
						start: "top 72%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Tagline + CTA — settle in last.
			 */
			const closingItems = gsap.utils.toArray("[data-closing]", root);
			let closingTween;
			if (closingItems.length) {
				closingTween = gsap.from(closingItems, {
					y: 30,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 0.9,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.14,
					delay: 0.2,
					scrollTrigger: {
						trigger: root,
						start: "top 70%",
						toggleActions: "play none none reverse",
					},
				});
			}

			return () => {
				narrativeTween?.scrollTrigger?.kill();
				narrativeTween?.kill();
				circleTween?.scrollTrigger?.kill();
				circleTween?.kill();
				centreTween?.scrollTrigger?.kill();
				centreTween?.kill();
				benefitsTween?.scrollTrigger?.kill();
				benefitsTween?.kill();
				closingTween?.scrollTrigger?.kill();
				closingTween?.kill();
				ScrollTrigger.getAll().forEach((trigger) => {
					if (root.contains(trigger.trigger)) trigger.kill();
				});
			};
		},
		{ scope: rootRef }
	);

	const radialPositions = [
		"rotate(-90deg) translateY(-210px) rotate(90deg)",
		"rotate(-18deg) translateY(-210px) rotate(18deg)",
		"rotate(54deg) translateY(-210px) rotate(-54deg)",
		"rotate(126deg) translateY(-210px) rotate(-126deg)",
		"rotate(198deg) translateY(-210px) rotate(-198deg)",
	];

	return (
		<Container
			id="monday-club"
			className="relative overflow-hidden bg-background ">
				{/* ambient glow */}
				<span
					aria-hidden="true"
					className="pointer-events-none absolute right-[-12%] top-[-8%] z-0 h-[min(820px,85vw)] w-[min(820px,85vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.07)_0%,rgba(217,154,50,0.035)_45%,transparent_70%)]"
				/>

				<div className="relative z-1 mx-auto grid w-full max-w-[72rem] gap-[clamp(48px,6vw,80px)]">
					<SectionTitle subtitle={eyebrow} title={heading} />

					{/* INTRO */}
					<div data-reveal="" className="grid max-w-240 gap-5">
						<p
							className="text-base leading-[1.65] text-foreground-secondary"
							dangerouslySetInnerHTML={{ __html: description }}
						/>
						{content.map((paragraph, index) => (
							<Desc key={index} data={paragraph} />
						))}
					</div>

					{/* CIRCULAR LAYOUT */}
					<div
						data-circular=""
						className="relative mx-auto aspect-square max-w-[560px] max-h-[560px]">
						{/*
						 * Image placeholder — drop a genuine event photograph here.
						 * Keep typography-led layout without images until ready.
						 *
						 * <div className="absolute inset-0 rounded-full overflow-hidden border border-border-subtle">
						 *   <Image
						 *     src="/images/monday-club-meeting.webp"
						 *     alt="Monday Business Club members in a group discussion"
						 *     fill
						 *     sizes="(max-width: 768px) 100vw, 560px"
						 *     className="object-cover"
						 *     priority
						 *   />
						 * </div>
						 */}

						{/* circular connecting line — draws on scroll */}
						<svg
							data-circle-line=""
							className="absolute inset-0 w-full h-full overflow-visible"
							aria-hidden="true">
							<circle
								data-circle-path=""
								cx="50%"
								cy="50%"
								r="45%"
								stroke="border-border-subtle"
								strokeWidth="1.5"
								fill="none"
								strokeDasharray="283"
								strokeDashoffset="283"
								className="transition-all duration-[2.4s] ease-power2.out"
							/>
						</svg>

						{/* centre — Monday Business Club */}
						<div
							data-centre=""
							className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center w-32 h-32 rounded-full border border-brand-blue/30 bg-surface-soft/60 backdrop-blur-sm px-4 py-3 shadow-[0_0_40px_rgba(0,163,255,0.15)]">
							<div className="text-center">
								<div className="text-xxs font-bold uppercase tracking-widest text-brand-blue">
									Monday Business Club
								</div>
								<div className="mt-0.5 text-sm font-bold leading-none text-foreground">
									Learn · Connect · Grow
								</div>
							</div>
						</div>

						{/* five benefits arranged radially */}
						<ul className="absolute inset-0 list-none p-0 m-0">
							{benefits.map((benefit, index) => (
								<li
									key={benefit.title}
									data-benefit=""
									className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform-[${radialPositions[index]}] flex flex-col items-center gap-2.5 w-48 px-4 py-3 rounded-xl border border-border-subtle bg-surface/50 backdrop-blur-sm transition-all duration-300 hover:border-brand-blue/50 hover:bg-surface/70 [will-change:transform,opacity]`}>
									<div className="flex items-center justify-center w-10 h-10 rounded-full border border-brand-blue/20 bg-brand-blue/5 text-xs font-bold text-brand-blue">
										{index + 1}
									</div>
									<h4 className="text-sm font-bold leading-tight tracking-[-0.01em] text-foreground text-center">
										{benefit.title}
									</h4>
									<p className="text-xxs leading-relaxed text-foreground-tertiary/80 text-center">
										{benefit.description}
									</p>
								</li>
							))}
						</ul>
					</div>

					{/* CLOSING — tagline + CTA */}
					<div
						data-closing=""
						className="grid max-w-240 gap-6 items-center text-center mx-auto">
						<p className="text-xl font-extrabold leading-none tracking-[-0.02em] text-foreground">
							{tagline}
						</p>
						<a
							href={cta.href}
							className="group inline-flex items-center justify-center gap-2.5 rounded-lg border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-foreground-on-brand transition-all duration-300 hover:bg-brand-blue-hover hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(0,163,255,0.35)] active:bg-brand-blue-active motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
							{cta.label}
							<span
								aria-hidden="true"
								className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none">
								→
							</span>
						</a>
					</div>
				</div>
		</Container>
	);
}

export default MondayClub;
