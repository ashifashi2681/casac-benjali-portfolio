"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { MILLION_DOLLAR_SALESMAN } from "@/data/programmes";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, focusAreas, progression } =
	MILLION_DOLLAR_SALESMAN;

const LAST_STAGE = progression.length - 1;

/* The connector line draws with a power2.inOut ease over this duration. */
const LINE_DURATION = 1.8;

/* Inverse of power2.inOut — maps line progress to the moment it lands there,
   so each stage lights up at the exact moment the line reaches it. */
const lineTimeAtProgress = (progress) =>
	(progress <= 0.5
		? Math.sqrt(progress / 2)
		: 1 - Math.sqrt((1 - progress) / 2)) * LINE_DURATION;

function MillionDollarSalesman() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

			/*
			 * Narrative — settles in after the heading reveal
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
					delay: reducedMotion ? 0 : 0.35,
					scrollTrigger: {
						trigger: root,
						start: "top 74%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Programme focus — each area slides up with a
			 * staggered fade.
			 */
			const focusGrid = root.querySelector("[data-focus-grid]");
			const focusItems = gsap.utils.toArray("[data-focus-item]", root);
			let focusTween;
			if (focusGrid && focusItems.length) {
				focusTween = gsap.from(focusItems, {
					y: 28,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 0.85,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.08,
					scrollTrigger: {
						trigger: focusGrid,
						start: "top 82%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Sales mastery progression — the thin connector line draws
			 * across Mindset → Skills → Execution → Results while each
			 * stage slides up, staggered, as the section enters the
			 * viewport; each stage node pops the moment the line
			 * reaches it.
			 */
			const progressionRoot = root.querySelector("[data-progression]");
			let progressionTl;
			if (progressionRoot) {
				const label = progressionRoot.querySelector(
					"[data-progression-label]"
				);
				const fillY = progressionRoot.querySelector(
					"[data-progression-fill-y]"
				);
				const fillX = progressionRoot.querySelector(
					"[data-progression-fill-x]"
				);
				const dots = gsap.utils.toArray(
					"[data-stage-dot]",
					progressionRoot
				);
				const stages = gsap.utils.toArray(
					"[data-stage]",
					progressionRoot
				);

				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					if (fillY) gsap.set(fillY, { scaleY: 1 });
					if (fillX) gsap.set(fillX, { scaleX: 1 });
				} else {
					/* Hidden before first paint — useGSAP runs in a layout effect. */
					if (label) gsap.set(label, { y: 16, opacity: 0 });
					gsap.set(dots, { scale: 0, opacity: 0 });
					gsap.set(stages, { y: 34, opacity: 0 });

					progressionTl = gsap.timeline({
						scrollTrigger: {
							trigger: progressionRoot,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					});

					if (label) {
						progressionTl.fromTo(
							label,
							{ y: 16, opacity: 0 },
							{
								y: 0,
								opacity: 1,
								duration: 0.6,
								ease: "power3.out",
								immediateRender: false,
							},
							0
						);
					}

					if (fillY) {
						progressionTl.fromTo(
							fillY,
							{ scaleY: 0 },
							{
								scaleY: 1,
								duration: 1.8,
								ease: "power2.inOut",
								immediateRender: false,
							},
							0
						);
					}

					if (fillX) {
						progressionTl.fromTo(
							fillX,
							{ scaleX: 0 },
							{
								scaleX: 1,
								duration: 1.8,
								ease: "power2.inOut",
								immediateRender: false,
							},
							0
						);
					}

					/* Each stage pops the moment the line reaches it. */
					dots.forEach((dot, index) => {
						const at = lineTimeAtProgress(
							dots.length > 1 ? index / LAST_STAGE : 0
						);

						progressionTl.fromTo(
							dot,
							{ scale: 0, opacity: 0 },
							{
								scale: 1,
								opacity: 1,
								duration: 0.45,
								ease: "back.out(2.2)",
								immediateRender: false,
							},
							at
						);

						if (stages[index]) {
							progressionTl.fromTo(
								stages[index],
								{ y: 34, opacity: 0 },
								{
									y: 0,
									opacity: 1,
									duration: 0.7,
									ease: "power3.out",
									immediateRender: false,
								},
								at + 0.05
							);
						}
					});
				}
			}

			return () => {
				narrativeTween?.scrollTrigger?.kill();
				narrativeTween?.kill();
				focusTween?.scrollTrigger?.kill();
				focusTween?.kill();
				progressionTl?.scrollTrigger?.kill();
				progressionTl?.kill();
				ScrollTrigger.getAll().forEach((trigger) => {
					if (root.contains(trigger.trigger)) trigger.kill();
				});
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			ref={rootRef}
			id="million-dollar-salesman"
			className="relative overflow-hidden bg-background">
				{/* ambient glow */}
				<span
					aria-hidden="true"
					className="pointer-events-none absolute right-[-12%] top-[10%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.07)_0%,rgba(217,154,50,0.045)_48%,transparent_72%)]"
				/>

				<div className="relative z-1 mx-auto grid w-full max-w-[72rem] items-start gap-[clamp(40px,6vw,80px)] lg:grid-cols-2">
					{/* LEFT — heading */}
					<SectionTitle eyebrow={eyebrow} title={heading} />

					{/* RIGHT — short description + short content */}
					<div className="grid content-center gap-[clamp(20px,3vw,32px)] lg:pt-2">
						<div data-reveal="">
							<Desc data={description} />
						</div>

						<div
							data-reveal=""
							className="grid gap-4 border-l-2 border-border pl-[clamp(18px,2.5vw,28px)]">
							{content.map((paragraph, index) => (
								<Desc key={index} data={paragraph} />
							))}
						</div>
					</div>
				</div>

				{/* sales mastery progression — Mindset → Skills → Execution → Results */}
				<div
					data-progression=""
					className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[72rem]">
					<p
						data-progression-label=""
						className="m-0 mb-[clamp(36px,5vw,64px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
						Sales Mastery Progression
					</p>

					<div className="relative">
						{/* mobile connector — vertical track + fill */}
						<span
							aria-hidden="true"
							className="absolute bottom-1 left-[6px] top-1 w-px -translate-x-1/2 bg-white/10 lg:hidden"
						/>
						<span
							aria-hidden="true"
							data-progression-fill-y=""
							className="absolute bottom-1 left-[6px] top-1 w-px origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-brand-blue via-brand-blue/70 to-brand-gold lg:hidden"
						/>
						{/* desktop connector — horizontal track + fill */}
						<span
							aria-hidden="true"
							className="absolute left-0 right-0 top-[6px] hidden h-px -translate-y-1/2 bg-white/10 lg:block"
						/>
						<span
							aria-hidden="true"
							data-progression-fill-x=""
							className="absolute left-0 right-0 top-[6px] hidden h-px origin-left -translate-y-1/2 scale-x-0 bg-gradient-to-r from-brand-blue via-brand-blue/70 to-brand-gold lg:block"
						/>

						{/* horizontal progression on desktop, vertical sequence on mobile */}
						<ol className="relative grid gap-[clamp(48px,6vw,72px)] lg:grid-cols-4 lg:gap-6">
							{progression.map(({ stage, title, caption }) => (
								<li
									key={stage}
									data-stage=""
									className="relative pl-9 lg:flex lg:flex-col lg:items-center lg:pl-0 lg:pt-9 lg:text-center">
									<span
										aria-hidden="true"
										data-stage-dot=""
										className="absolute left-[6px] top-[7px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-brand-blue bg-brand-blue shadow-[0_0_0_5px_rgba(0,163,255,0.12)] lg:left-1/2 lg:top-[6px] lg:-translate-y-1/2"
									/>

									<span
										aria-hidden="true"
										className="text-xs font-bold tracking-[0.12em] text-brand-blue tabular-nums">
										{stage}
									</span>

									<h3 className="m-0 mt-1.5 text-lg font-bold leading-tight tracking-[-0.02em] text-slate-50">
										{title}
									</h3>

									<p className="m-0 mt-2.5 max-w-[30ch] text-sm leading-[1.6] text-slate-400">
										{caption}
									</p>
								</li>
							))}
						</ol>
					</div>
				</div>

				{/* programme focus */}
				<div className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] grid w-full max-w-[72rem] gap-[clamp(24px,3.5vw,40px)]">
					<p
						data-reveal=""
						className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
						Programme Focus
					</p>

					<ul
						data-focus-grid=""
						className="grid gap-[clamp(14px,2vw,20px)] sm:grid-cols-2 lg:grid-cols-3">
						{focusAreas.map((area, index) => (
							<li
								key={area}
								data-focus-item=""
								className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-border-subtle bg-surface/70 p-[clamp(16px,2vw,22px)] transition-colors duration-300 hover:border-brand-blue/50 hover:bg-surface-hover">
								<span
									aria-hidden="true"
									className="text-xs font-bold tracking-[0.12em] text-brand-blue tabular-nums">
									{String(index + 1).padStart(2, "0")}
								</span>
								<h3 className="m-0 text-base font-semibold leading-snug tracking-[-0.01em] text-slate-50">
									{area}
								</h3>
								<span
									aria-hidden="true"
									className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-gold transition-transform duration-500 group-hover:scale-x-100"
								/>
							</li>
						))}
					</ul>

					<div className="grid aspect-video min-h-56 w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Sales training event, Casac with sales professionals
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1920 × 1080 px (16:9 landscape)
						</p>
					</div>
				</div>
		</Container>
	);
}

export default MillionDollarSalesman;
