"use client";

import { useId, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { COACHING } from "@/data/contact";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";

const { title, eyebrow, desc } = COACHING;

const COACHING_AREAS = [
	{
		title: "Business Coaching",
		description:
			"Navigate business challenges, clarify your priorities, and explore opportunities for growth.",
	},
	{
		title: "Leadership Coaching",
		description:
			"Strengthen leadership capabilities, decision-making, and the development of your team.",
	},
	{
		title: "Performance Coaching",
		description:
			"Explore focus, personal effectiveness, and the habits that support your professional performance.",
	},
	{
		title: "Sales Coaching",
		description:
			"Develop sales skills, customer engagement, and a thoughtful approach to sales performance.",
	},
];

function Arrow() {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 20 20"
			fill="none"
			className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
			<path
				d="M3 10h13M11 5l5 5-5 5"
				stroke="currentColor"
				strokeWidth="1.5"
			/>
		</svg>
	);
}

function Coaching() {
	const [activeIndex, setActiveIndex] = useState(0);
	const rootRef = useRef(null);
	const circleRef = useRef(null);
	const panelRef = useRef(null);
	const descriptionId = useId();
	const activeArea = COACHING_AREAS[activeIndex];

	useGsap(
		() => {
			const root = rootRef.current;
			const circle = circleRef.current;
			if (!root || !circle) return;
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			const context = gsap.context(() => {
				const timeline = gsap.timeline({
					scrollTrigger: {
						trigger: root,
						start: "top 74%",
						toggleActions: "play none none reverse",
					},
				});
				timeline.from(root.querySelectorAll("[data-coaching-intro]"), {
					y: reducedMotion ? 0 : 26,
					opacity: reducedMotion ? 1 : 0,
					duration: reducedMotion ? 0.01 : 0.72,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.12,
				});
				timeline.from(
					circle,
					{
						scale: reducedMotion ? 1 : 0.86,
						opacity: reducedMotion ? 1 : 0.55,
						duration: reducedMotion ? 0.01 : 1.15,
						ease: "power3.out",
					},
					"-=0.35"
				);
				timeline.from(
					root.querySelectorAll("[data-coaching-area]"),
					{
						y: reducedMotion ? 0 : 18,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 0.6,
						ease: "power2.out",
						stagger: reducedMotion ? 0 : 0.12,
					},
					"-=0.65"
				);
				if (!reducedMotion) {
					gsap.fromTo(
						root.querySelectorAll("[data-coaching-connector]"),
						{ opacity: 0 },
						{
							opacity: 1,
							duration: 0.75,
							ease: "power2.out",
							stagger: 0.1,
							scrollTrigger: {
								trigger: root,
								start: "top 72%",
								toggleActions: "play none none reverse",
							},
						}
					);
				}
			}, root);
			return () => context.revert();
		},
		{ scope: rootRef }
	);

	useGsap(
		() => {
			const panel = panelRef.current;
			if (
				!panel ||
				window.matchMedia("(prefers-reduced-motion: reduce)").matches
			)
				return;
			return gsap.fromTo(
				panel,
				{ y: 10, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 0.35,
					ease: "power2.out",
					clearProps: "transform,opacity",
				}
			);
		},
		{ scope: panelRef, dependencies: [activeIndex] }
	);

	const openEnquiry = (event) => {
		event.preventDefault();
		if (typeof window === "undefined") return;
		const topic = `Coaching: ${activeArea.title}`;
		sessionStorage.setItem("enquiryTopic", topic);
		const target = document.querySelector("#enquiry");
		if (!target) return;
		const url = new URL(window.location.href);
		url.hash = "enquiry";
		url.searchParams.set("topic", topic);
		window.history.replaceState(null, "", url);
		target.scrollIntoView({
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
				.matches
				? "auto"
				: "smooth",
			block: "start",
		});
	};

	const renderArea = (area, index, mobile = false) => {
		const selected = index === activeIndex;
		return (
			<button
				key={area.title}
				id={`coaching-area-${mobile ? "mobile-" : ""}${index}`}
				type="button"
				aria-pressed={selected}
				aria-controls={descriptionId}
				onClick={() => setActiveIndex(index)}
				data-coaching-area=""
				className={`group relative w-full rounded-xl text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#716091] focus-visible:ring-offset-4 focus-visible:ring-offset-[#e9e6ed] motion-reduce:transition-none ${
					mobile ? "py-5" : "p-4 sm:p-5"
				} ${
					selected
						? "text-[#27262d]"
						: "text-[#686570] hover:text-[#36343e]"
				}`}>
				<span className="flex items-start gap-4">
					<span
						aria-hidden="true"
						className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-all duration-300 ${
							selected
								? "border-[#8372a7]/55 bg-white/65 text-[#716091] shadow-[0_0_0_5px_rgba(131,114,167,0.08)]"
								: "border-[#45414f]/15 text-[#85818c] group-hover:border-[#8372a7]/40"
						}`}>
						{String(index + 1).padStart(2, "0")}
					</span>
					<span className="min-w-0 flex-1">
						<span className="block text-base font-semibold leading-snug tracking-[-0.02em] sm:text-md text-foreground">
							{area.title}
						</span>
						<span
							aria-hidden={!selected}
							className={`block overflow-hidden text-sm leading-[1.65] text-foreground-secondary transition-[max-height,opacity,margin] duration-300 motion-reduce:transition-none ${
								selected
									? "mt-2 max-h-24 opacity-100"
									: "mt-0 max-h-0 opacity-0"
							}`}>
							{area.description}
						</span>
					</span>
					<span
						aria-hidden="true"
						className={`mt-3 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
							selected ? "bg-[#8372a7]" : "bg-[#45414f]/20"
						}`}
					/>
				</span>
			</button>
		);
	};

	return (
		<Container
			ref={rootRef}
			aria-labelledby="coaching-heading"
			className="relative isolate overflow-hidden bg-background-elevated text-foreground">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -left-[18%] top-[4%] h-[min(58vw,700px)] w-[min(58vw,700px)] rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.13)_0%,rgba(0,163,255,0.045)_42%,transparent_70%)]"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-48 -right-24 h-[min(48vw,560px)] w-[min(48vw,560px)] rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.08)_0%,transparent_70%)]"
			/>
			<div className="relative mx-auto max-w-[76rem]">
				<header className="mx-auto max-w-[58rem] text-center">
					<SectionTitle
						eyebrow={eyebrow}
						title={title}
						align="center"
					/>
					<Desc data={desc} />
				</header>

				<div className="mt-[clamp(46px,7vw,82px)]">
					<div className="relative mx-auto hidden min-h-[34rem] max-w-[68rem] grid-cols-[minmax(0,1fr)_minmax(18rem,0.9fr)_minmax(0,1fr)] grid-rows-[1fr_auto_1fr] items-center gap-x-6 xl:grid">
						<svg
							aria-hidden="true"
							viewBox="0 0 1000 540"
							preserveAspectRatio="none"
							className="pointer-events-none absolute inset-0 w-full overflow-visible">
							<path
								data-coaching-connector=""
								d="M170 92 C300 92 340 180 500 270"
								fill="none"
								stroke="rgba(113,96,145,0.32)"
								strokeWidth="1.4"
							/>
							<path
								data-coaching-connector=""
								d="M830 92 C700 92 660 180 500 270"
								fill="none"
								stroke="rgba(113,96,145,0.32)"
								strokeWidth="1.4"
							/>
							<path
								data-coaching-connector=""
								d="M170 448 C300 448 340 360 500 270"
								fill="none"
								stroke="rgba(113,96,145,0.32)"
								strokeWidth="1.4"
							/>
							<path
								data-coaching-connector=""
								d="M830 448 C700 448 660 360 500 270"
								fill="none"
								stroke="rgba(113,96,145,0.32)"
								strokeWidth="1.4"
							/>
						</svg>
						<div className="z-10 col-start-1 row-start-1 self-end">
							{renderArea(COACHING_AREAS[0], 0)}
						</div>
						<div className="z-10 col-start-3 row-start-1 self-end">
							{renderArea(COACHING_AREAS[1], 1)}
						</div>
						<div
							ref={circleRef}
							className="relative z-10 col-start-2 row-span-3 row-start-1 mx-auto flex aspect-square w-full max-w-[23rem] items-center justify-center rounded-full border border-[#8372a7]/25 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.84)_0%,rgba(235,247,255,0.58)_43%,rgba(0,163,255,0.12)_72%,transparent_73%)] shadow-[0_26px_80px_rgba(69,59,91,0.08)]">
							<div
								aria-hidden="true"
								className="absolute inset-[9%] rounded-full border border-dashed border-[#8372a7]/25"
							/>
							<div
								aria-hidden="true"
								className="absolute inset-[20%] rounded-full border border-[#8372a7]/20"
							/>
							<div className="relative flex h-[58%] w-[58%] flex-col items-center justify-center rounded-full border border-[#00a3ff]/25 bg-[#eaf7ff]/65 text-center shadow-[0_10px_40px_rgba(0,49,78,0.12)] backdrop-blur-sm">
								<span
									aria-hidden="true"
									className="mb-4 h-2.5 w-2.5 rounded-full bg-[#8372a7] shadow-[0_0_0_7px_rgba(131,114,167,0.12)]"
								/>
								<span className="text-xs font-bold uppercase tracking-[0.18em] text-[#716091]">
									Growth
								</span>
								<span className="mt-2 max-w-[13ch] text-sm font-medium leading-relaxed text-[#625f69]">
									Clarity, reflection, purposeful action
								</span>
							</div>
							<span
								aria-hidden="true"
								className="absolute right-[14%] top-[22%] h-2 w-2 rounded-full bg-[#a89bc0] shadow-[0_0_14px_rgba(131,114,167,0.4)]"
							/>
							<span
								aria-hidden="true"
								className="absolute bottom-[18%] left-[19%] h-1.5 w-1.5 rounded-full bg-[#c0b6d1]"
							/>
						</div>
						<div className="z-10 col-start-1 row-start-3 self-start">
							{renderArea(COACHING_AREAS[2], 2)}
						</div>
						<div className="z-10 col-start-3 row-start-3 self-start">
							{renderArea(COACHING_AREAS[3], 3)}
						</div>
					</div>

					<div className="mx-auto max-w-2xl divide-y divide-[#45414f]/15 border-y border-[#45414f]/15 xl:hidden">
						{COACHING_AREAS.map((area, index) =>
							renderArea(area, index, true)
						)}
					</div>
					<div
						ref={panelRef}
						id={descriptionId}
						role="status"
						aria-live="polite"
						className="sr-only">
						{activeArea.title}: {activeArea.description}
					</div>
				</div>

				<div className="mt-10 text-center sm:mt-14">
					<GlassButton href="#enquiry">
						Discuss Your Coaching Goals
					</GlassButton>

					<p className="mx-auto mt-4 max-w-[55ch] text-xs leading-relaxed text-[#77727e]">
						Coaching conversations begin with your goals and
						context; outcomes depend on each person and situation.
					</p>
				</div>
			</div>

			<div className="relative mx-auto mt-[clamp(48px,7vw,88px)] grid aspect-[4/5] w-full max-w-[24rem] place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,40px)] text-center text-slate-900">
				<p className="m-0 text-base font-semibold leading-relaxed">
					One-to-one coaching photograph
				</p>
				<p className="m-0 text-sm leading-relaxed text-slate-600">
					Recommended image resolution: 1200 × 1500 px (4:5 portrait)
				</p>
			</div>
		</Container>
	);
}

export default Coaching;
