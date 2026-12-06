"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { BUSINESS_COACH } from "@/data/about";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, focusAreas, keywords } =
	BUSINESS_COACH;

/* The connector line draws with a power2.inOut ease over this duration. */
const LINE_DURATION = 1.8;

/* Inverse of power2.inOut — maps line progress to the moment it lands there,
   so each keyword lights up at the exact moment the line reaches it. */
const lineTimeAtProgress = (progress) =>
	(progress <= 0.5
		? Math.sqrt(progress / 2)
		: 1 - Math.sqrt((1 - progress) / 2)) * LINE_DURATION;

function BusinessCoach() {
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
			 * Coaching focus areas — each area slides up with a
			 * staggered fade.
			 */
			const focusList = root.querySelector("[data-focus-list]");
			const focusItems = gsap.utils.toArray("[data-focus]", root);
			let focusTween;
			if (focusList && focusItems.length) {
				focusTween = gsap.from(focusItems, {
					y: 28,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 0.85,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.08,
					scrollTrigger: {
						trigger: focusList,
						start: "top 82%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Coaching framework keywords — the thin line draws
			 * across Clarity → Performance → Growth; each keyword
			 * pops the exact moment the line reaches it.
			 */
			const keywordsRoot = root.querySelector("[data-keywords]");
			let keywordsTl;
			if (keywordsRoot) {
				const label = keywordsRoot.querySelector(
					"[data-keywords-label]"
				);
				const fillY = keywordsRoot.querySelector("[data-fill-y]");
				const fillX = keywordsRoot.querySelector("[data-fill-x]");
				const dots = gsap.utils.toArray(
					"[data-keyword-dot]",
					keywordsRoot
				);
				const words = gsap.utils.toArray(
					"[data-keyword-word]",
					keywordsRoot
				);

				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					if (fillY) gsap.set(fillY, { scaleY: 1 });
					if (fillX) gsap.set(fillX, { scaleX: 1 });
				} else {
					/* Hidden before first paint — useGSAP runs in a layout effect. */
					if (label) gsap.set(label, { y: 16, opacity: 0 });
					gsap.set(dots, { scale: 0, opacity: 0 });
					gsap.set(words, { y: 24, opacity: 0 });

					keywordsTl = gsap.timeline({
						scrollTrigger: {
							trigger: keywordsRoot,
							start: "top 82%",
							toggleActions: "play none none reverse",
						},
					});

					if (label) {
						keywordsTl.fromTo(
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
						keywordsTl.fromTo(
							fillY,
							{ scaleY: 0 },
							{
								scaleY: 1,
								duration: LINE_DURATION,
								ease: "power2.inOut",
								immediateRender: false,
							},
							0
						);
					}

					if (fillX) {
						keywordsTl.fromTo(
							fillX,
							{ scaleX: 0 },
							{
								scaleX: 1,
								duration: LINE_DURATION,
								ease: "power2.inOut",
								immediateRender: false,
							},
							0
						);
					}

					/* Each keyword pops the moment the line reaches it. */
					dots.forEach((dot, index) => {
						const at = lineTimeAtProgress(
							dots.length > 1 ? index / (dots.length - 1) : 0
						);

						keywordsTl.fromTo(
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

						if (words[index]) {
							keywordsTl.fromTo(
								words[index],
								{ y: 24, opacity: 0 },
								{
									y: 0,
									opacity: 1,
									duration: 0.6,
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
				keywordsTl?.scrollTrigger?.kill();
				keywordsTl?.kill();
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
			id="business-coach"
			className="relative overflow-hidden bg-background">
			{/* ambient glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute right-[-14%] top-[-10%] z-0 h-[min(800px,84vw)] w-[min(800px,84vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,154,50,0.055)_0%,rgba(0,163,255,0.045)_45%,transparent_72%)]"
			/>

			<div className="relative z-1 mx-auto grid w-full max-w-[72rem] items-start gap-[clamp(48px,7vw,96px)] lg:grid-cols-2">
				{/* LEFT — heading + short description */}
				<div className="grid gap-[clamp(28px,4vw,44px)]">
					<SectionTitle eyebrow={eyebrow} title={heading} />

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

				{/* RIGHT — coaching focus areas */}
				<div className="grid gap-[clamp(24px,3.5vw,40px)]">
					<p
						data-reveal=""
						className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
						Coaching Focus Areas
					</p>

					<ul
						data-focus-list=""
						className="grid gap-[clamp(14px,2vw,20px)] sm:grid-cols-2">
						{focusAreas.map((area, index) => (
							<li
								key={area}
								data-focus=""
								className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-border-subtle bg-surface/70 p-[clamp(16px,2vw,22px)] transition-colors duration-300 hover:border-brand-gold/50 hover:bg-surface-hover">
								<span
									aria-hidden="true"
									className="text-xs font-bold tracking-[0.12em] text-brand-gold tabular-nums">
									{String(index + 1).padStart(2, "0")}
								</span>
								<h3 className="m-0 text-base font-semibold leading-snug tracking-[-0.01em] text-slate-50">
									{area}
								</h3>
								<span
									aria-hidden="true"
									className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand-gold to-brand-blue transition-transform duration-500 group-hover:scale-x-100"
								/>
							</li>
						))}
					</ul>

					<div className="grid aspect-[4/3] w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900">
						<p className="m-0 text-base font-semibold leading-relaxed">
							One-to-one coaching photograph
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1600 × 1200 px (4:3 landscape)
						</p>
					</div>
				</div>
			</div>

			{/* keyword connector — Clarity → Performance → Growth */}
			<div
				data-keywords=""
				className="relative z-1 mx-auto mt-[clamp(72px,10vw,144px)] w-full max-w-[72rem]">
				<p
					data-keywords-label=""
					className="m-0 mb-[clamp(32px,4.5vw,56px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
					The Coaching Framework
				</p>

				<div className="relative">
					{/* mobile connector — vertical track + fill */}
					<span
						aria-hidden="true"
						className="absolute bottom-1 left-[6px] top-1 w-px -translate-x-1/2 bg-white/10 lg:hidden"
					/>
					<span
						aria-hidden="true"
						data-fill-y=""
						className="absolute bottom-1 left-[6px] top-1 w-px origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-brand-gold via-brand-gold/70 to-brand-blue lg:hidden"
					/>
					{/* desktop connector — horizontal track + fill */}
					<span
						aria-hidden="true"
						className="absolute left-0 right-0 top-[6px] hidden h-px -translate-y-1/2 bg-white/10 lg:block"
					/>
					<span
						aria-hidden="true"
						data-fill-x=""
						className="absolute left-0 right-0 top-[6px] hidden h-px origin-left -translate-y-1/2 scale-x-0 bg-gradient-to-r from-brand-gold via-brand-gold/70 to-brand-blue lg:block"
					/>

					<ol className="relative grid gap-[clamp(48px,6vw,72px)] lg:grid-cols-3 lg:gap-6">
						{keywords.map(({ title, caption }) => (
							<li
								key={title}
								data-keyword-word=""
								className="relative pl-9 lg:flex lg:flex-col lg:items-center lg:pl-0 lg:pt-9 lg:text-center">
								<span
									aria-hidden="true"
									data-keyword-dot=""
									className="absolute left-[6px] top-[7px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-brand-gold bg-brand-gold shadow-[0_0_0_5px_rgba(217,154,50,0.12)] lg:left-1/2 lg:top-[6px] lg:-translate-y-1/2"
								/>

								<h3 className="m-0 text-lg font-bold leading-tight tracking-[-0.02em] text-slate-50">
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
		</Container>
	);
}

export default BusinessCoach;
