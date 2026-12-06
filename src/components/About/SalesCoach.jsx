"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { SALES_COACH } from "@/data/about";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, areas, flow } = SALES_COACH;

const LAST_AREA = areas.length - 1;

/* The spine and flow line draw with a power2.inOut ease over this duration. */
const LINE_DURATION = 1.8;

/* Inverse of power2.inOut — maps line progress to the moment it lands there,
   so each node lights up at the exact moment the line reaches it. */
const lineTimeAtProgress = (progress) =>
	(progress <= 0.5
		? Math.sqrt(progress / 2)
		: 1 - Math.sqrt((1 - progress) / 2)) * LINE_DURATION;

function SalesCoach() {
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
			 * Performance console — the hub pops first, then the
			 * central spine draws down while each connected node
			 * pops the exact moment the line reaches it, its card
			 * fades up and its meter bar fills in sequence.
			 */
			const consoleRoot = root.querySelector("[data-console]");
			let consoleTl;
			if (consoleRoot) {
				const hub = consoleRoot.querySelector("[data-hub]");
				const fillY = consoleRoot.querySelector("[data-fill-y]");
				const dots = gsap.utils.toArray(
					"[data-node-dot]",
					consoleRoot
				);
				const cards = gsap.utils.toArray(
					"[data-node-card]",
					consoleRoot
				);
				const meters = gsap.utils.toArray(
					"[data-meter]",
					consoleRoot
				);

				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					if (fillY) gsap.set(fillY, { scaleY: 1 });
					meters.forEach((meter) => gsap.set(meter, { scaleX: 1 }));
				} else {
					/* Hidden before first paint — useGSAP runs in a layout effect. */
					if (hub) gsap.set(hub, { scale: 0, opacity: 0 });
					gsap.set(fillY, { scaleY: 0 });
					gsap.set(dots, { scale: 0, opacity: 0 });
					gsap.set(cards, { y: 24, opacity: 0 });
					gsap.set(meters, { scaleX: 0 });

					consoleTl = gsap.timeline({
						scrollTrigger: {
							trigger: consoleRoot,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					});

					if (hub) {
						consoleTl.fromTo(
							hub,
							{ scale: 0, opacity: 0 },
							{
								scale: 1,
								opacity: 1,
								duration: 0.8,
								ease: "back.out(1.8)",
								immediateRender: false,
							},
							0
						);
					}

					if (fillY) {
						consoleTl.fromTo(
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

					dots.forEach((dot, index) => {
						const at = lineTimeAtProgress(
							dots.length > 1 ? index / LAST_AREA : 0
						);

						consoleTl.fromTo(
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

						if (cards[index]) {
							consoleTl.fromTo(
								cards[index],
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

						if (meters[index]) {
							consoleTl.fromTo(
								meters[index],
								{ scaleX: 0 },
								{
									scaleX: 1,
									duration: 0.9,
									ease: "power3.out",
									immediateRender: false,
								},
								at + 0.18
							);
						}
					});
				}
			}

			/*
			 * Sales flow — the thin line draws across
			 * Connect → Convert → Grow; each stage pops the
			 * exact moment the line reaches it.
			 */
			const flowRoot = root.querySelector("[data-flow]");
			let flowTl;
			if (flowRoot) {
				const label = flowRoot.querySelector("[data-flow-label]");
				const fillY = flowRoot.querySelector("[data-flow-fill-y]");
				const fillX = flowRoot.querySelector("[data-flow-fill-x]");
				const dots = gsap.utils.toArray("[data-flow-dot]", flowRoot);
				const stages = gsap.utils.toArray(
					"[data-flow-stage]",
					flowRoot
				);

				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					if (fillY) gsap.set(fillY, { scaleY: 1 });
					if (fillX) gsap.set(fillX, { scaleX: 1 });
				} else {
					/* Hidden before first paint — useGSAP runs in a layout effect. */
					if (label) gsap.set(label, { y: 16, opacity: 0 });
					gsap.set(dots, { scale: 0, opacity: 0 });
					gsap.set(stages, { y: 24, opacity: 0 });

					flowTl = gsap.timeline({
						scrollTrigger: {
							trigger: flowRoot,
							start: "top 82%",
							toggleActions: "play none none reverse",
						},
					});

					if (label) {
						flowTl.fromTo(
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
						flowTl.fromTo(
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
						flowTl.fromTo(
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

					/* Each stage pops the moment the line reaches it. */
					dots.forEach((dot, index) => {
						const at = lineTimeAtProgress(
							dots.length > 1
								? index / (dots.length - 1)
								: 0
						);

						flowTl.fromTo(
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
							flowTl.fromTo(
								stages[index],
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
				consoleTl?.scrollTrigger?.kill();
				consoleTl?.kill();
				flowTl?.scrollTrigger?.kill();
				flowTl?.kill();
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
			id="sales-coach"
			className="relative  overflow-hidden bg-background">
				{/* ambient glow */}
				<span
					aria-hidden="true"
					className="pointer-events-none absolute left-1/2 top-[8%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.075)_0%,rgba(217,154,50,0.04)_48%,transparent_72%)]"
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

				{/* performance console — hub + connected nodes */}
				<div
					data-console=""
					className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[64rem]">
					{/* central hub — animated Sales Performance core */}
					<div className="relative flex justify-center">
						<div
							data-hub=""
							className="relative grid h-[clamp(148px,16vw,188px)] w-[clamp(148px,16vw,188px)] place-items-center rounded-full">
							{/* rotating dashed ring */}
							<span
								aria-hidden="true"
								className="absolute inset-0 rounded-full border border-dashed border-brand-blue/45 motion-safe:animate-[spin_18s_linear_infinite]"
							/>
							{/* pulse glow core */}
							<span
								aria-hidden="true"
								className="absolute inset-3 rounded-full border border-border bg-surface/90 shadow-[0_0_70px_rgba(0,163,255,0.18),inset_0_0_36px_rgba(0,163,255,0.06)]"
							/>
							<div className="relative z-1 grid place-items-center gap-1 px-6 text-center">
								<span className="text-xxs font-bold uppercase tracking-[0.22em] text-brand-blue">
									Console
								</span>
								<span className="text-sm font-extrabold leading-[1.1] tracking-[-0.02em] text-slate-50">
									Sales Performance
								</span>
							</div>
						</div>
					</div>

					{/* central spine + alternating nodes */}
					<div className="relative mt-[clamp(20px,3vw,36px)]">
						{/* spine track + fill */}
						<span
							aria-hidden="true"
							className="absolute bottom-1 left-1/2 top-1 w-px -translate-x-1/2 bg-white/10"
						/>
						<span
							aria-hidden="true"
							data-fill-y=""
							className="absolute bottom-1 left-1/2 top-1 w-px origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-brand-blue via-brand-blue/70 to-brand-gold"
						/>

						<ol className="relative grid">
							{areas.map((area, index) => {
								const towardLeft = index % 2 === 0;

								return (
									<li
										key={area}
										data-node=""
										className="relative grid items-center lg:grid-cols-2 lg:gap-[clamp(56px,7vw,96px)] lg:py-[clamp(14px,2vw,22px)] max-lg:py-[clamp(20px,3vw,30px)]">
										<span
											aria-hidden="true"
											data-node-dot=""
											className="absolute left-1/2 top-1/2 z-1 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-blue bg-brand-blue shadow-[0_0_0_5px_rgba(0,163,255,0.12)]"
										/>

										<div
											data-node-card=""
											className={`max-lg:pl-9 ${
												towardLeft
													? "lg:col-start-1 lg:row-start-1 lg:text-right"
													: "lg:col-start-2 lg:row-start-1"
											}`}>
											<div
												className={`inline-grid w-full max-w-full gap-2.5 rounded-xl border border-border-subtle bg-surface/70 p-[clamp(16px,2vw,22px)] text-left transition-colors duration-300 hover:border-brand-blue/50 hover:bg-surface-hover ${
													towardLeft
														? "lg:text-right"
														: ""
												}`}>
												<div
													className={`flex items-center gap-3 ${
														towardLeft
															? "lg:flex-row-reverse"
															: ""
													}`}>
													<span
														aria-hidden="true"
														className="text-xs font-bold tracking-[0.12em] text-brand-blue tabular-nums">
														{String(
															index + 1
														).padStart(2, "0")}
													</span>
													<h3 className="m-0 text-base font-semibold leading-snug tracking-[-0.01em] text-slate-50">
														{area}
													</h3>
												</div>

												{/* meter bar — number-like indicator, no statistics */}
												<div
													aria-hidden="true"
													className={`h-1 w-full overflow-hidden rounded-full bg-white/10 ${
														towardLeft
															? "lg:flex lg:justify-end"
															: ""
													}`}>
													<span
														data-meter=""
														className="block h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-blue to-brand-gold"
													/>
												</div>
											</div>
										</div>
									</li>
								);
							})}
						</ol>
					</div>
				</div>

				{/* sales flow — Connect → Convert → Grow */}
				<div
					data-flow=""
					className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[64rem]">
					<p
						data-flow-label=""
						className="m-0 mb-[clamp(32px,4.5vw,56px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
						Sales Flow
					</p>

					<div className="relative">
						{/* mobile connector — vertical track + fill */}
						<span
							aria-hidden="true"
							className="absolute bottom-1 left-[6px] top-1 w-px -translate-x-1/2 bg-white/10 lg:hidden"
						/>
						<span
							aria-hidden="true"
							data-flow-fill-y=""
							className="absolute bottom-1 left-[6px] top-1 w-px origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-brand-blue via-brand-blue/70 to-brand-gold lg:hidden"
						/>
						{/* desktop connector — horizontal track + fill */}
						<span
							aria-hidden="true"
							className="absolute left-0 right-0 top-[6px] hidden h-px -translate-y-1/2 bg-white/10 lg:block"
						/>
						<span
							aria-hidden="true"
							data-flow-fill-x=""
							className="absolute left-0 right-0 top-[6px] hidden h-px origin-left -translate-y-1/2 scale-x-0 bg-gradient-to-r from-brand-blue via-brand-blue/70 to-brand-gold lg:block"
						/>

						<ol className="relative grid gap-[clamp(48px,6vw,72px)] lg:grid-cols-3 lg:gap-6">
							{flow.map(({ title, caption }) => (
								<li
									key={title}
									data-flow-stage=""
									className="relative pl-9 lg:flex lg:flex-col lg:items-center lg:pl-0 lg:pt-9 lg:text-center">
									<span
										aria-hidden="true"
										data-flow-dot=""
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

				<div className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] grid aspect-video min-h-56 w-full max-w-[64rem] place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900">
					<p className="m-0 text-base font-semibold leading-relaxed">
						Sales training session
					</p>
					<p className="m-0 text-sm leading-relaxed text-slate-600">
						Recommended image resolution: 1920 × 1080 px (16:9 landscape)
					</p>
				</div>
		</Container>
	);
}

export default SalesCoach;
