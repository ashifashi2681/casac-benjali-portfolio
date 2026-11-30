"use client";

import { useId, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const STAGES = [
	{ title: "Understand", description: "Listen closely to customer needs, context, and the problem they want to solve." },
	{ title: "Connect", description: "Build trust through relevant conversations and a clear understanding of value." },
	{ title: "Present", description: "Communicate an offer with clarity, confidence, and a focus on what matters." },
	{ title: "Engage", description: "Handle questions thoughtfully and keep the conversation moving forward." },
	{ title: "Convert", description: "Create a considered next step that supports the customer and the relationship." },
];

function Arrow() {
	return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"><path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

function Sales() {
	const [activeIndex, setActiveIndex] = useState(0);
	const rootRef = useRef(null);
	const panelRef = useRef(null);
	const descriptionId = useId();
	const activeStage = STAGES[activeIndex];

	useGsap(() => {
		const root = rootRef.current;
		if (!root) return;
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const timeline = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 76%", toggleActions: "play none none reverse" } });
		timeline.from(root.querySelectorAll("[data-sales-intro]"), { y: reducedMotion ? 0 : 25, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.7, ease: "power3.out", stagger: reducedMotion ? 0 : 0.12 });
		timeline.from(root.querySelectorAll("[data-sales-stage]"), { y: reducedMotion ? 0 : 18, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.55, ease: "power2.out", stagger: reducedMotion ? 0 : 0.1 }, "-=0.28");
		timeline.fromTo(root.querySelectorAll("[data-sales-line]"), { scaleX: 0 }, { scaleX: 1, duration: reducedMotion ? 0.01 : 0.7, ease: "power2.out", stagger: reducedMotion ? 0 : 0.1, transformOrigin: "left center" }, "-=0.38");
		return () => { timeline.scrollTrigger?.kill(); timeline.kill(); };
	}, { scope: rootRef });

	useGsap(() => {
		const panel = panelRef.current;
		if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		return gsap.fromTo(panel, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power2.out", clearProps: "transform,opacity" });
	}, { scope: panelRef, dependencies: [activeIndex] });

	const openEnquiry = (event) => {
		event.preventDefault();
		if (typeof window === "undefined") return;
		const topic = `Sales: ${activeStage.title}`;
		sessionStorage.setItem("enquiryTopic", topic);
		const target = document.querySelector("#enquiry");
		if (!target) return;
		const url = new URL(window.location.href);
		url.hash = "enquiry";
		url.searchParams.set("topic", topic);
		window.history.replaceState(null, "", url);
		target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
	};

	return (
		<Container
			ref={rootRef}
			aria-labelledby="sales-heading"
			className="relative isolate overflow-hidden bg-[#06101f] text-[#f4f8fc]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -right-[15%] top-[2%] h-[min(60vw,720px)] w-[min(60vw,720px)] rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.14)_0%,rgba(0,112,190,0.045)_40%,transparent_70%)]"
				/>
				<span
					aria-hidden="true"
					className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.08)_0%,transparent_70%)]"
				/>
				<div className="relative mx-auto max-w-[78rem]">
					<header className="max-w-[50rem]">
						<p
							data-sales-intro=""
							className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
							Sales &amp; performance enquiries
						</p>
						<h2
							data-sales-intro=""
							id="sales-heading"
							className="mt-5 max-w-[14ch] text-xxxxl font-extrabold leading-[0.94] tracking-[-0.06em] sm:text-xxxxxl">
							Ready to Build a Stronger Sales Performance?
						</h2>
						<p
							data-sales-intro=""
							className="mt-6 max-w-[61ch] text-base leading-[1.75] text-[#9eabbc]">
							Successful sales take more than selling skills. They
							require customer understanding, effective
							communication, confidence, and a consistent
							approach. Connect with Casac Benjali to discuss your
							sales development and training needs.
						</p>
					</header>

					<div className="mt-[clamp(54px,8vw,96px)]">
						<div className="hidden lg:block">
							<div className="relative grid grid-cols-5 gap-4 border-y border-white/10 py-8">
								<div
									aria-hidden="true"
									className="absolute left-[10%] right-[10%] top-[3.4rem] h-px bg-white/10"
								/>
								<div
									aria-hidden="true"
									className="absolute left-[10%] top-[3.4rem] h-px bg-brand-blue shadow-[0_0_18px_rgba(0,163,255,0.7)] transition-[width] duration-500 motion-reduce:transition-none"
									style={{
										width: `${
											(activeIndex /
												(STAGES.length - 1)) *
											80
										}%`,
									}}
								/>
								{STAGES.map((stage, index) => {
									const selected = index === activeIndex;
									return (
										<button
											key={stage.title}
											type="button"
											aria-pressed={selected}
											aria-controls={descriptionId}
											onClick={() =>
												setActiveIndex(index)
											}
											data-sales-stage=""
											className={`group relative z-10 text-center transition-colors duration-300 motion-reduce:transition-none ${
												selected
													? "text-white"
													: "text-[#68778a] hover:text-[#c5d2df]"
											}`}>
											<span
												className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full border bg-[#06101f] transition-all duration-300 ${
													selected
														? "border-brand-blue shadow-[0_0_0_6px_rgba(0,163,255,0.13),0_0_20px_rgba(0,163,255,0.5)]"
														: "border-white/25 group-hover:border-brand-blue/65"
												}`}>
												<span
													className={`h-2 w-2 rounded-full transition-colors ${
														selected
															? "bg-brand-blue"
															: "bg-white/25 group-hover:bg-brand-blue/60"
													}`}
												/>
											</span>
											<span className="mt-6 block text-md font-bold tracking-[-0.03em]">
												{stage.title}
											</span>
											<span className="mt-2 block text-xxs font-semibold uppercase tracking-[0.16em] text-[#657487]">
												0{index + 1}
											</span>
										</button>
									);
								})}
							</div>
							<div
								ref={panelRef}
								id={descriptionId}
								role="status"
								aria-live="polite"
								className="mx-auto mt-8 min-h-20 max-w-2xl text-center">
								<p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
									{String(activeIndex + 1).padStart(2, "0")} /{" "}
									{activeStage.title}
								</p>
								<p className="mt-3 text-base leading-[1.7] text-[#aab6c5]">
									{activeStage.description}
								</p>
							</div>
						</div>

						<div className="divide-y divide-white/10 border-y border-white/10 lg:hidden">
							{STAGES.map((stage, index) => {
								const selected = index === activeIndex;
								return (
									<button
										key={stage.title}
										type="button"
										aria-pressed={selected}
										onClick={() => setActiveIndex(index)}
										className={`group relative flex w-full items-start gap-4 py-5 text-left ${
											selected
												? "text-white"
												: "text-[#778597]"
										}`}>
										<span
											className={`relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border bg-[#06101f] text-xxs font-bold ${
												selected
													? "border-brand-blue text-brand-blue shadow-[0_0_0_5px_rgba(0,163,255,0.12)]"
													: "border-white/20 text-[#68778a]"
											}`}>
											0{index + 1}
										</span>
										<span className="min-w-0 flex-1">
											<span className="block text-base font-bold">
												{stage.title}
											</span>
											<span
												className={`block overflow-hidden text-sm leading-[1.65] text-[#9eabbc] transition-[max-height,opacity,margin] duration-300 ${
													selected
														? "mt-2 max-h-24 opacity-100"
														: "mt-0 max-h-0 opacity-0"
												}`}>
												{stage.description}
											</span>
										</span>
										<span
											aria-hidden="true"
											className={`mt-3 h-1.5 w-1.5 shrink-0 rounded-full ${
												selected
													? "bg-brand-blue"
													: "bg-white/20"
											}`}
										/>
									</button>
								);
							})}
						</div>
					</div>

					<div className="mt-12 flex flex-col items-center text-center sm:mt-16">
						<p className="max-w-[54ch] text-md font-semibold leading-[1.5] tracking-[-0.015em] text-[#dce5ee]">
							Better conversations. Stronger customer
							relationships. More effective sales teams.
						</p>
						<a
							href="#enquiry"
							onClick={openEnquiry}
							className="group mt-7 inline-flex min-h-13 items-center justify-center gap-3 rounded-lg bg-brand-blue px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-blue-hover hover:shadow-[0_16px_34px_rgba(0,163,255,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
							Discuss Your Sales Requirements <Arrow />
						</a>
						<p className="mt-4 text-xs leading-relaxed text-[#68778a]">
							This journey is a communication concept for
							exploring sales conversations.
						</p>
					</div>
				</div>
		</Container>
	);
}

export default Sales;
