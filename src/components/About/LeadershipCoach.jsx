"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { LEADERSHIP_COACH } from "@/data/about";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, focus, path } =
	LEADERSHIP_COACH;

const LAST_INDEX = path.length - 1;

function LeadershipCoach() {
	const rootRef = useRef(null);
	const [activeStage, setActiveStage] = useState(0);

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
			 * Leadership coaching focus — each area slides up
			 * with a subtle staggered fade.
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
			 * Leadership growth path — the highlighted central line
			 * paints progressively with scroll while each stage is
			 * revealed with a subtle scale and fade; the stage the
			 * line passes is promoted while it travels.
			 */
			const pathRoot = root.querySelector("[data-path]");
			let paintTrigger;
			let revealTween;
			if (pathRoot) {
				const fillY = pathRoot.querySelector("[data-fill-y]");
				const stages = gsap.utils.toArray("[data-stage]", pathRoot);

				const paint = (progress) => {
					if (fillY) gsap.set(fillY, { scaleY: progress });
					const next = Math.min(
						LAST_INDEX,
						Math.floor(progress * path.length)
					);
					setActiveStage((current) =>
						current === next ? current : next
					);
				};

				if (reducedMotion) {
					paint(1);
				} else {
					paintTrigger = ScrollTrigger.create({
						trigger: pathRoot,
						start: "top 82%",
						end: "top 28%",
						onUpdate: (self) => paint(self.progress),
					});

					revealTween = gsap.from(stages, {
						scale: 0.92,
						opacity: 0,
						y: 26,
						duration: 0.85,
						ease: "power3.out",
						stagger: 0.16,
						scrollTrigger: {
							trigger: pathRoot,
							start: "top 84%",
							toggleActions: "play none none reverse",
						},
					});
				}
			}

			return () => {
				narrativeTween?.scrollTrigger?.kill();
				narrativeTween?.kill();
				focusTween?.scrollTrigger?.kill();
				focusTween?.kill();
				paintTrigger?.kill();
				revealTween?.scrollTrigger?.kill();
				revealTween?.kill();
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
			id="leadership-coach"
			className="relative overflow-hidden bg-background">
			{/* ambient glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute right-[-10%] top-[14%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,154,50,0.05)_0%,rgba(0,163,255,0.05)_46%,transparent_72%)]"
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

			{/* leadership coaching focus */}
			<div className="relative z-1 mx-auto mt-[clamp(72px,10vw,144px)] grid w-full max-w-[72rem] gap-[clamp(24px,3.5vw,40px)]">
				<p
					data-reveal=""
					className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
					Leadership Coaching Focus
				</p>

				<ul
					data-focus-grid=""
					className="grid gap-[clamp(14px,2vw,20px)] sm:grid-cols-2 lg:grid-cols-3">
					{focus.map((area, index) => (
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
						Leadership workshop or team interaction
					</p>
					<p className="m-0 text-sm leading-relaxed text-slate-600">
						Recommended image resolution: 1920 × 1080 px (16:9 landscape)
					</p>
				</div>
			</div>

			{/* leadership growth path — Self → Team → Organisation */}
			<div
				data-path=""
				className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[56rem]">
				<p
					data-path-label=""
					className="m-0 mb-[clamp(36px,5vw,64px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
					Leadership Growth Path
				</p>

				<div className="relative">
					{/* highlighted central line — track + progressive fill */}
					<span
						aria-hidden="true"
						className="absolute bottom-1 left-1/2 top-1 w-px -translate-x-1/2 bg-white/10"
					/>
					<span
						aria-hidden="true"
						data-fill-y=""
						className="absolute bottom-1 left-1/2 top-1 w-px -translate-x-1/2 bg-gradient-to-b from-brand-blue via-brand-blue/70 to-brand-gold shadow-[0_0_12px_rgba(0,163,255,0.35)]"
					/>

					<ol className="relative grid gap-[clamp(44px,6vw,72px)]">
						{path.map(({ stage, title, caption }, index) => {
							const emphasis =
								index < activeStage
									? "passed"
									: index === activeStage
									? "active"
									: "upcoming";

							return (
								<li
									key={stage}
									data-stage=""
									className="relative grid items-center gap-[clamp(18px,2.5vw,28px)] pl-[clamp(36px,5vw,56px)] max-lg:min-h-[72px] lg:grid-cols-2 lg:gap-[clamp(72px,9vw,128px)]">
									{/* central node — promotes as the line passes */}
									<span
										aria-hidden="true"
										className={`absolute left-1/2 top-1/2 z-1 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[background-color,border-color,box-shadow] duration-500 ${
											emphasis === "active"
												? "border-brand-blue bg-brand-blue shadow-[0_0_0_6px_rgba(0,163,255,0.16)]"
												: emphasis === "passed"
												? "border-brand-blue/60 bg-brand-blue/25"
												: "border-white/25 bg-surface"
										}`}
									/>

									{/* stage card — alternating sides on desktop */}
									<div
										data-stage-card=""
										className={`inline-grid gap-2 rounded-xl border bg-surface/70 p-[clamp(18px,2.5vw,26px)] text-left transition-[border-color,box-shadow] duration-500 max-lg:pl-[clamp(20px,3vw,26px)] lg:col-start-1 lg:row-start-1 lg:text-right ${
											index % 2 === 0
												? "lg:col-start-2 lg:text-left"
												: ""
										} ${
											emphasis === "active"
												? "border-brand-blue/50 shadow-[0_0_36px_rgba(0,163,255,0.10)]"
												: emphasis === "passed"
												? "border-border"
												: "border-border-subtle"
										}`}>
										<div
											className={`flex items-baseline gap-3 ${
												index % 2 === 0
													? "lg:flex-row"
													: "lg:flex-row-reverse"
											}`}>
											<span
												aria-hidden="true"
												className={`text-xs font-bold tracking-[0.12em] transition-colors duration-500 ${
													emphasis === "active"
														? "text-brand-blue"
														: emphasis === "passed"
														? "text-slate-400"
														: "text-slate-600"
												}`}>
												{stage}
											</span>
											<h3
												className={`m-0 text-lg font-bold leading-tight tracking-[-0.02em] transition-colors duration-500 ${
													emphasis === "active"
														? "text-slate-50"
														: emphasis === "passed"
														? "text-slate-200"
														: "text-slate-400"
												}`}>
												{title}
											</h3>
										</div>

										<p
											className={`m-0 max-w-[36ch] text-sm leading-[1.6] transition-colors duration-500 ${
												emphasis === "active"
													? "text-slate-300"
													: "text-slate-500"
											} ${
												index % 2 === 0
													? ""
													: "lg:ml-auto"
											}`}>
											{caption}
										</p>
									</div>
								</li>
							);
						})}
					</ol>
				</div>
			</div>
		</Container>
	);
}

export default LeadershipCoach;
