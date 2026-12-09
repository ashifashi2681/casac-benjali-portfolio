"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { TRAINER } from "@/data/about";
import Card from "../ui/cards/MainCard";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, modules, sequence } = TRAINER;

const TOTAL_MODULES = String(modules.length).padStart(2, "0");
const LAST_STAGE = sequence.length - 1;

/* The connector line draws with a power2.inOut ease over this duration. */
const LINE_DURATION = 1.8;

/* Seconds the progress bar takes to cross one module while the
   continuous-learning loop is cycling on its own. */
const CYCLE_DURATION = 4.6;

/* Inverse of power2.inOut — maps line progress to the moment it lands there,
   so each stage lights up at the exact moment the line reaches it. */
const lineTimeAtProgress = (progress) =>
	(progress <= 0.5
		? Math.sqrt(progress / 2)
		: 1 - Math.sqrt((1 - progress) / 2)) * LINE_DURATION;

function Trainer() {
	const rootRef = useRef(null);
	const panelContentRef = useRef(null);
	const panelMeterRef = useRef(null);
	/* Source of truth for the selected module — kept in a ref so the
	   auto-cycle (driven by GSAP) never reads a stale closure value. */
	const activeModuleRef = useRef(0);
	const cycleRef = useRef(null);
	const [activeModule, setActiveModule] = useState(0);

	const prefersReducedMotion = () =>
		window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	/* Settle the expanded module panel onto a newly selected module. */
	const revealPanel = (index) => {
		const panelContent = panelContentRef.current;
		const panelMeter = panelMeterRef.current;
		const reducedMotion = prefersReducedMotion();
		const covered = (index + 1) / modules.length;

		if (panelMeter) {
			if (reducedMotion) gsap.set(panelMeter, { scaleX: covered });
			else
				gsap.to(panelMeter, {
					scaleX: covered,
					duration: 0.7,
					ease: "power3.out",
					overwrite: true,
				});
		}

		if (!panelContent) return;

		if (reducedMotion) {
			gsap.set(panelContent, { y: 0, opacity: 1 });
			return;
		}

		gsap.fromTo(
			panelContent,
			{ y: 18, opacity: 0 },
			{
				y: 0,
				opacity: 1,
				duration: 0.55,
				ease: "power3.out",
				overwrite: true,
			}
		);
	};

	const selectModule = (index) => {
		activeModuleRef.current = index;
		setActiveModule(index);
		revealPanel(index);
	};

	/* The loop keeps advancing modules on its own to represent
	   continuous learning — until the visitor takes control. */
	const advanceModule = () => {
		selectModule((activeModuleRef.current + 1) % modules.length);
	};

	const handleModuleClick = (index) => {
		if (cycleRef.current) {
			/* Visitor takes control — stop the auto-cycle and settle
			   the progress bar on the modules covered so far. */
			cycleRef.current.kill();
			cycleRef.current = null;
		}

		const fill = rootRef.current?.querySelector("[data-cycle-fill]");
		const reducedMotion = prefersReducedMotion();

		if (fill) {
			const covered = (index + 1) / modules.length;
			if (reducedMotion) gsap.set(fill, { scaleX: covered });
			else
				gsap.to(fill, {
					scaleX: covered,
					duration: 0.6,
					ease: "power3.out",
					overwrite: true,
				});
		}

		selectModule(index);
	};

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
			 * Training modules — the stack and the expanded panel slide
			 * in with a staggered fade, then the continuous-learning
			 * progress bar fills across each module and keeps cycling
			 * while the section is in view, advancing one module per
			 * lap until the visitor picks a module themselves.
			 */
			const modulesRoot = root.querySelector("[data-modules]");
			const modulesLabel = root.querySelector("[data-modules-label]");
			const moduleItems = gsap.utils.toArray("[data-module-item]", root);
			const panel = root.querySelector("[data-panel]");
			const cycleFill = root.querySelector("[data-cycle-fill]");
			let modulesTl;
			let modulesTrigger;

			if (modulesRoot) {
				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					if (cycleFill) {
						gsap.set(cycleFill, {
							scaleX:
								(activeModuleRef.current + 1) / modules.length,
						});
					}
				} else {
					/* Hidden before first paint — useGSAP runs in a layout effect. */
					if (modulesLabel)
						gsap.set(modulesLabel, { y: 16, opacity: 0 });
					gsap.set(moduleItems, { y: 26, opacity: 0 });
					if (panel) gsap.set(panel, { y: 26, opacity: 0 });

					modulesTl = gsap.timeline({
						scrollTrigger: {
							trigger: modulesRoot,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					});

					if (modulesLabel) {
						modulesTl.fromTo(
							modulesLabel,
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

					modulesTl.fromTo(
						moduleItems,
						{ y: 26, opacity: 0 },
						{
							y: 0,
							opacity: 1,
							duration: 0.85,
							ease: "power3.out",
							stagger: 0.08,
							immediateRender: false,
						},
						0.12
					);

					if (panel) {
						modulesTl.fromTo(
							panel,
							{ y: 26, opacity: 0 },
							{
								y: 0,
								opacity: 1,
								duration: 0.85,
								ease: "power3.out",
								immediateRender: false,
							},
							0.3
						);
					}

					if (cycleFill) {
						cycleRef.current = gsap.fromTo(
							cycleFill,
							{ scaleX: 0 },
							{
								scaleX: 1,
								duration: CYCLE_DURATION,
								ease: "none",
								repeat: -1,
								paused: true,
								onRepeat: advanceModule,
							}
						);

						modulesTrigger = ScrollTrigger.create({
							trigger: modulesRoot,
							start: "top 70%",
							end: "bottom 24%",
							onEnter: () => cycleRef.current?.play(),
							onEnterBack: () => cycleRef.current?.play(),
							onLeave: () => cycleRef.current?.pause(),
							onLeaveBack: () => cycleRef.current?.pause(),
						});
					}
				}
			}

			/*
			 * Learning sequence — the thin line draws across
			 * Learn → Apply → Improve → Grow; each stage pops the
			 * exact moment the line reaches it.
			 */
			const sequenceRoot = root.querySelector("[data-sequence]");
			let sequenceTl;
			if (sequenceRoot) {
				const label = sequenceRoot.querySelector(
					"[data-sequence-label]"
				);
				const fillY = sequenceRoot.querySelector(
					"[data-sequence-fill-y]"
				);
				const fillX = sequenceRoot.querySelector(
					"[data-sequence-fill-x]"
				);
				const dots = gsap.utils.toArray(
					"[data-sequence-dot]",
					sequenceRoot
				);
				const stages = gsap.utils.toArray(
					"[data-sequence-stage]",
					sequenceRoot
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

					sequenceTl = gsap.timeline({
						scrollTrigger: {
							trigger: sequenceRoot,
							start: "top 82%",
							toggleActions: "play none none reverse",
						},
					});

					if (label) {
						sequenceTl.fromTo(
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
						sequenceTl.fromTo(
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
						sequenceTl.fromTo(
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
							dots.length > 1 ? index / LAST_STAGE : 0
						);

						sequenceTl.fromTo(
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
							sequenceTl.fromTo(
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
				modulesTl?.scrollTrigger?.kill();
				modulesTl?.kill();
				modulesTrigger?.kill();
				cycleRef.current?.kill();
				cycleRef.current = null;
				sequenceTl?.scrollTrigger?.kill();
				sequenceTl?.kill();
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
			id="global-training"
			className="relative overflow-hidden bg-background">
			{/* ambient glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute left-[-12%] top-[8%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,154,50,0.07)_0%,rgba(0,163,255,0.05)_46%,transparent_72%)]"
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

			{/* training modules — interactive module selector */}
			<div
				data-modules=""
				className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[72rem]">
				{/* header — label, counter and the continuous-learning progress bar */}
				<div
					data-modules-label=""
					className="mb-[clamp(28px,4vw,44px)]">
					<div className="mb-4 flex items-baseline justify-between gap-6">
						<p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
							Training Modules
						</p>
						<p
							aria-hidden="true"
							className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold tabular-nums">
							{String(activeModule + 1).padStart(2, "0")} /{" "}
							{TOTAL_MODULES}
						</p>
					</div>

					{/* continuous learning — the bar fills across each module and loops */}
					<div
						aria-hidden="true"
						className="h-1 w-full overflow-hidden rounded-full bg-white/10">
						<span
							data-cycle-fill=""
							className="block h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-gold via-brand-gold/70 to-brand-blue"
						/>
					</div>
				</div>

				<div className="grid gap-[clamp(20px,3vw,40px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[clamp(40px,5vw,72px)]">
					{/* module stack — stacked tabs; each expands inline on mobile */}
					<ol className="relative grid gap-[clamp(12px,1.6vw,16px)]">
						{modules.map(
							(
								{ title, description: moduleDescription },
								index
							) => {
								const isActive = index === activeModule;

								return (
									<li key={title} data-module-item="">
										<button
											type="button"
											onClick={() =>
												handleModuleClick(index)
											}
											aria-expanded={isActive}
											aria-controls={`trainer-module-panel-${index}`}
											className={`group relative flex w-full items-center gap-[clamp(14px,2vw,20px)] overflow-hidden rounded-xl border p-[clamp(16px,2vw,22px)] text-left transition-colors duration-300 ${
												isActive
													? "border-brand-gold/60 bg-surface-hover"
													: "border-border-subtle bg-surface/70 hover:border-brand-gold/40 hover:bg-surface-hover"
											}`}>
											<span
												aria-hidden="true"
												className={`text-xs font-bold tracking-[0.12em] tabular-nums transition-colors duration-300 ${
													isActive
														? "text-brand-gold"
														: "text-slate-500"
												}`}>
												{String(index + 1).padStart(
													2,
													"0"
												)}
											</span>

											<span
												className={`flex-1 text-base font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 ${
													isActive
														? "text-slate-50"
														: "text-slate-300"
												}`}>
												{title}
											</span>

											{/* plus → minus indicator */}
											<span
												aria-hidden="true"
												className={`relative h-3 w-3 shrink-0 transition-colors duration-300 ${
													isActive
														? "text-brand-gold"
														: "text-slate-500"
												}`}>
												<span className="absolute left-0 top-1/2 h-[1.5px] w-3 -translate-y-1/2 rounded-full bg-current" />
												<span
													className={`absolute left-1/2 top-0 h-3 w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
														isActive
															? "scale-y-0"
															: "scale-y-100"
													}`}
												/>
											</span>

											<span
												aria-hidden="true"
												className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-brand-gold to-brand-blue transition-transform duration-500 motion-reduce:transition-none ${
													isActive
														? "scale-x-100"
														: "scale-x-0 group-hover:scale-x-100"
												}`}
											/>
										</button>

										{/* inline expansion — stacked-module reveal on mobile */}
										<div
											id={`trainer-module-panel-${index}`}
											aria-hidden={!isActive}
											className={`grid transition-[grid-template-rows] duration-500 ease-out lg:hidden motion-reduce:transition-none ${
												isActive
													? "grid-rows-[1fr]"
													: "grid-rows-[0fr]"
											}`}>
											<div className="overflow-hidden">
												<p className="m-0 px-[clamp(16px,2vw,22px)] pb-[clamp(14px,2vw,20px)] pt-3 text-sm leading-[1.6] text-slate-400">
													{moduleDescription}
												</p>
											</div>
										</div>
									</li>
								);
							}
						)}
					</ol>

					{/* expanded module panel — desktop */}
					<aside data-panel="" className="relative hidden lg:block">
						<Card cardClass="sticky top-0 overflow-hidden rounded-2xl !p-0">
							<div
								ref={panelContentRef}
								className="relative grid gap-[clamp(14px,1.6vw,20px)] p-[clamp(28px,3.5vw,44px)]">
								<span
									aria-hidden="true"
									className="pointer-events-none absolute -right-3 -top-7 select-none text-[clamp(96px,9vw,150px)] font-extrabold leading-none tracking-[-0.02em] text-white/5 tabular-nums">
									{String(activeModule + 1).padStart(2, "0")}
								</span>

								<p className="m-0 text-xxs font-bold uppercase tracking-[0.22em] text-brand-gold">
									Module{" "}
									{String(activeModule + 1).padStart(2, "0")}{" "}
									/ {TOTAL_MODULES}
								</p>

								<h3 className="m-0 max-w-[24ch] text-lg font-bold leading-tight tracking-[-0.02em] text-slate-50">
									{modules[activeModule].title}
								</h3>

								<p className="m-0 text-sm leading-[1.65] text-slate-400">
									{modules[activeModule].description}
								</p>
							</div>
							<div className="relative px-[clamp(28px,3.5vw,44px)] pb-[clamp(28px,3.5vw,44px)]">
								<p
									aria-hidden="true"
									className="m-0 mb-3 text-xxs font-bold uppercase tracking-[0.2em] text-slate-500">
									Module Progress
								</p>
								<div
									aria-hidden="true"
									className="h-1 w-full overflow-hidden rounded-full bg-white/10">
									<span
										ref={panelMeterRef}
										className="block h-full w-full origin-left scale-x-[16.67%] rounded-full bg-gradient-to-r from-brand-gold to-brand-blue"
									/>
								</div>
							</div>
						</Card>
						{/* <div className="sticky top-24 overflow-hidden rounded-2xl border border-border-subtle bg-surface/70">
							<div
								ref={panelContentRef}
								className="relative grid gap-[clamp(14px,1.6vw,20px)] p-[clamp(28px,3.5vw,44px)]"
							>
								<span
									aria-hidden="true"
									className="pointer-events-none absolute -right-3 -top-7 select-none text-[clamp(96px,9vw,150px)] font-extrabold leading-none tracking-[-0.02em] text-white/5 tabular-nums"
								>
									{String(activeModule + 1).padStart(2, "0")}
								</span>

								<p className="m-0 text-xxs font-bold uppercase tracking-[0.22em] text-brand-gold">
									Module {String(activeModule + 1).padStart(2, "0")} /{" "}
									{TOTAL_MODULES}
								</p>

								<h3 className="m-0 max-w-[24ch] text-lg font-bold leading-tight tracking-[-0.02em] text-slate-50">
									{modules[activeModule].title}
								</h3>

								<p className="m-0 text-sm leading-[1.65] text-slate-400">
									{modules[activeModule].description}
								</p>
							</div>
							<div className="relative px-[clamp(28px,3.5vw,44px)] pb-[clamp(28px,3.5vw,44px)]">
								<p
									aria-hidden="true"
									className="m-0 mb-3 text-xxs font-bold uppercase tracking-[0.2em] text-slate-500"
								>
									Module Progress
								</p>
								<div
									aria-hidden="true"
									className="h-1 w-full overflow-hidden rounded-full bg-white/10"
								>
									<span
										ref={panelMeterRef}
										className="block h-full w-full origin-left scale-x-[16.67%] rounded-full bg-gradient-to-r from-brand-gold to-brand-blue"
									/>
								</div>
							</div>
						</div> */}
					</aside>
				</div>
			</div>

			{/* learning sequence — Learn → Apply → Improve → Grow */}
			<div
				data-sequence=""
				className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[64rem]">
				<p
					data-sequence-label=""
					className="m-0 mb-[clamp(32px,4.5vw,56px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
					The Learning Sequence
				</p>

				<div className="relative">
					{/* mobile connector — vertical track + fill */}
					<span
						aria-hidden="true"
						className="absolute bottom-1 left-[6px] top-1 w-px -translate-x-1/2 bg-white/10 lg:hidden"
					/>
					<span
						aria-hidden="true"
						data-sequence-fill-y=""
						className="absolute bottom-1 left-[6px] top-1 w-px origin-top -translate-x-1/2 scale-y-0 bg-gradient-to-b from-brand-gold via-brand-gold/70 to-brand-blue lg:hidden"
					/>
					{/* desktop connector — horizontal track + fill */}
					<span
						aria-hidden="true"
						className="absolute left-0 right-0 top-[6px] hidden h-px -translate-y-1/2 bg-white/10 lg:block"
					/>
					<span
						aria-hidden="true"
						data-sequence-fill-x=""
						className="absolute left-0 right-0 top-[6px] hidden h-px origin-left -translate-y-1/2 scale-x-0 bg-gradient-to-r from-brand-gold via-brand-gold/70 to-brand-blue lg:block"
					/>

					<ol className="relative grid gap-[clamp(48px,6vw,72px)] lg:grid-cols-4 lg:gap-6">
						{sequence.map(({ title, caption }) => (
							<li
								key={title}
								data-sequence-stage=""
								className="relative pl-9 lg:flex lg:flex-col lg:items-center lg:pl-0 lg:pt-9 lg:text-center">
								<span
									aria-hidden="true"
									data-sequence-dot=""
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

			<div className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] grid aspect-video min-h-56 w-full max-w-[72rem] place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900">
				<p className="m-0 text-base font-semibold leading-relaxed">
					Casac conducting a large training programme
				</p>
				<p className="m-0 text-sm leading-relaxed text-slate-600">
					Recommended image resolution: 1920 × 1080 px (16:9
					landscape)
				</p>
			</div>
		</Container>
	);
}

export default Trainer;
