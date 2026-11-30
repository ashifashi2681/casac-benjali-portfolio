"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { EXPERIENCE } from "@/data/about";
import Container from "../ui/Container";

const { eyebrow, heading, description, stats } = EXPERIENCE;

/* The connector line draws with a power2.inOut ease over this duration. */
const LINE_DURATION = 1.8;
const COUNTER_DURATION = 1.9;

/* Inverse of power2.inOut — maps line progress to the moment it lands there,
   so each node lights up at the exact moment the line reaches it. */
const lineTimeAtProgress = (progress) =>
	(progress <= 0.5
		? Math.sqrt(progress / 2)
		: 1 - Math.sqrt((1 - progress) / 2)) * LINE_DURATION;

const formatCount = (value) => Math.round(value).toLocaleString("en-US");

function Experience() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

			/*
			 * Short description — settles in after the heading reveal
			 * (SectionTitle handles the heading itself).
			 */
			const descriptionEl = root.querySelector("[data-reveal]");
			let descriptionTween;
			if (descriptionEl) {
				descriptionTween = gsap.from(descriptionEl, {
					y: 30,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 0.9,
					ease: "power3.out",
					delay: reducedMotion ? 0 : 0.35,
					scrollTrigger: {
						trigger: root,
						start: "top 74%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Impact statistics — the connector line draws across the
			 * three metrics; each node pops the moment the line reaches
			 * it while its metric fades up in sequence and its counter
			 * climbs from zero.
			 */
			const statsRoot = root.querySelector("[data-stats]");
			let statsTl;
			if (statsRoot) {
				const label = statsRoot.querySelector("[data-stats-label]");
				const fillY = statsRoot.querySelector("[data-fill-y]");
				const fillX = statsRoot.querySelector("[data-fill-x]");
				const items = gsap.utils.toArray("[data-stat]", statsRoot);
				const dots = gsap.utils.toArray("[data-stat-dot]", statsRoot);

				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					if (fillY) gsap.set(fillY, { scaleY: 1 });
					if (fillX) gsap.set(fillX, { scaleX: 1 });
				} else if (items.length) {
					const counters = gsap.utils.toArray(
						"[data-counter]",
						statsRoot
					);

					/* Hidden before first paint — useGSAP runs in a layout effect. */
					if (label) gsap.set(label, { y: 16, opacity: 0 });
					gsap.set(items, { y: 30, opacity: 0 });
					gsap.set(dots, { scale: 0, opacity: 0 });
					counters.forEach((counter) => {
						counter.textContent = formatCount(0);
					});

					statsTl = gsap.timeline({
						scrollTrigger: {
							trigger: statsRoot,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					});

					if (label) {
						statsTl.fromTo(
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
						statsTl.fromTo(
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
						statsTl.fromTo(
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

					items.forEach((item, index) => {
						/* Node lights the moment the line reaches it. */
						const at =
							lineTimeAtProgress((index + 0.5) / items.length) + 0.05;

						const dot = dots[index];
						if (dot) {
							statsTl.fromTo(
								dot,
								{ scale: 0, opacity: 0 },
								{
									scale: 1,
									opacity: 1,
									duration: 0.55,
									ease: "back.out(2.4)",
									immediateRender: false,
								},
								at
							);
						}

						statsTl.fromTo(
							item,
							{ y: 30, opacity: 0 },
							{
								y: 0,
								opacity: 1,
								duration: 0.85,
								ease: "power3.out",
								immediateRender: false,
							},
							at
						);

						const counter = item.querySelector("[data-counter]");
						if (counter) {
							const target = Number(counter.dataset.value) || 0;
							const proxy = { current: 0 };
							statsTl.fromTo(
								proxy,
								{ current: 0 },
								{
									current: target,
									duration: COUNTER_DURATION,
									ease: "power2.out",
									immediateRender: false,
									onUpdate: () => {
										counter.textContent = formatCount(proxy.current);
									},
								},
								at + 0.1
							);
						}
					});
				}
			}

			return () => {
				descriptionTween?.scrollTrigger?.kill();
				descriptionTween?.kill();
				statsTl?.scrollTrigger?.kill();
				statsTl?.kill();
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
			className="relative overflow-hidden bg-background">
				{/* ambient glow */}
				<span
					aria-hidden="true"
					className="pointer-events-none absolute bottom-[-24%] left-[-14%] z-0 h-[min(780px,82vw)] w-[min(780px,82vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,154,50,0.055)_0%,rgba(0,163,255,0.04)_45%,transparent_72%)]"
				/>

				<div className="relative z-1 mx-auto grid w-full max-w-[72rem] justify-items-center gap-[clamp(40px,5vw,64px)]">
					<SectionTitle
						align="center"
						subtitle={eyebrow}
						title={heading}
					/>

					<div
						data-reveal=""
						className="mx-auto max-w-[64ch] text-center">
						<Desc data={description} />
					</div>

					{/* impact statistics */}
					<div
						data-stats=""
						className="mt-[clamp(16px,3vw,40px)] w-full">
						<p
							data-stats-label=""
							className="m-0 mb-[clamp(32px,4.5vw,56px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
							Impact Statistics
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
								className="absolute bottom-1 left-[6px] top-1 w-px origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-brand-blue via-brand-blue/70 to-brand-gold lg:hidden"
							/>
							{/* desktop connector — horizontal track + fill */}
							<span
								aria-hidden="true"
								className="absolute left-0 right-0 top-[6px] hidden h-px -translate-y-1/2 bg-white/10 lg:block"
							/>
							<span
								aria-hidden="true"
								data-fill-x=""
								className="absolute left-0 right-0 top-[6px] hidden h-px origin-left -translate-y-1/2 scale-x-0 bg-gradient-to-r from-brand-blue via-brand-blue/70 to-brand-gold lg:block"
							/>

							<ol className="relative grid gap-[clamp(48px,6vw,72px)] lg:grid-cols-3 lg:gap-6">
								{stats.map((stat) => (
									<li
										key={stat.label}
										data-stat=""
										className="relative pl-9 lg:flex lg:flex-col lg:pl-0 lg:pt-9">
										<span
											aria-hidden="true"
											data-stat-dot=""
											className="absolute left-[6px] top-[7px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-brand-blue bg-brand-blue shadow-[0_0_0_5px_rgba(0,163,255,0.12)] lg:left-0 lg:top-[6px] lg:translate-x-0 lg:-translate-y-1/2"
										/>

										<p className="m-0 flex items-baseline gap-1.5 whitespace-nowrap text-xxxl font-extrabold leading-none tracking-[-0.03em] text-slate-50">
											<span
												data-counter=""
												data-value={stat.value}>
												{stat.value.toLocaleString(
													"en-US"
												)}
											</span>
											<span className="text-[0.5em] font-bold text-brand-gold">
												{stat.suffix}
											</span>
										</p>

										<p className="m-0 mt-4 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
											{stat.label}
										</p>

										{stat.detail ? (
											<p className="m-0 mt-3 max-w-[34ch] text-sm leading-[1.65] text-slate-400">
												{stat.detail}
											</p>
										) : null}
									</li>
								))}
							</ol>
						</div>
					</div>
				</div>
		</Container>
	);
}

export default Experience;
