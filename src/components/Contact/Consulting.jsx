"use client";

import { useId, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const FOCUS_AREAS = [
	{
		label: "Business strategy & growth",
		description: "Consider strategic direction, new opportunities, and the priorities that can support sustainable growth.",
	},
	{
		label: "Sales & marketing performance",
		description: "Explore ways to strengthen sales capability, customer engagement, and marketing effectiveness.",
	},
	{
		label: "Operational efficiency",
		description: "Discuss processes, systems, and practical changes that may help your organisation work more effectively.",
	},
	{
		label: "Leadership & organisational development",
		description: "Talk through leadership capability, team performance, and the development of your organisation.",
	},
	{
		label: "Business transformation",
		description: "Explore the challenges and opportunities involved in adapting your business for its next stage.",
	},
];

function Arrow() {
	return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"><path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

function Consulting() {
	const [activeIndex, setActiveIndex] = useState(0);
	const rootRef = useRef(null);
	const panelRef = useRef(null);
	const descriptionId = useId();
	const activeArea = FOCUS_AREAS[activeIndex];

	useGsap(() => {
		const root = rootRef.current;
		if (!root) return;
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const timeline = gsap.timeline({
			scrollTrigger: { trigger: root, start: "top 76%", toggleActions: "play none none reverse" },
		});
		const headline = root.querySelectorAll("[data-consulting-headline]");
		const items = root.querySelectorAll("[data-consulting-item]");
		const lines = root.querySelectorAll("[data-consulting-line]");

		timeline.from(headline, { y: reducedMotion ? 0 : 28, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.75, ease: "power3.out", stagger: reducedMotion ? 0 : 0.12 });
		timeline.from(items, { y: reducedMotion ? 0 : 14, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.5, ease: "power2.out", stagger: reducedMotion ? 0 : 0.1 }, "-=0.26");
		timeline.fromTo(lines, { scaleX: 0 }, { scaleX: 1, duration: reducedMotion ? 0.01 : 0.65, ease: "power2.out", stagger: reducedMotion ? 0 : 0.1, transformOrigin: "left center" }, "-=0.42");
		return () => { timeline.scrollTrigger?.kill(); timeline.kill(); };
	}, { scope: rootRef });

	useGsap(() => {
		const panel = panelRef.current;
		if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		return gsap.fromTo(panel, { x: 16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, ease: "power3.out", clearProps: "transform,opacity" });
	}, { scope: panelRef, dependencies: [activeIndex] });

	const openEnquiry = (event) => {
		event.preventDefault();
		if (typeof window === "undefined") return;
		const topic = `Consulting: ${activeArea.label}`;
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
			aria-labelledby="consulting-heading"
			className="relative isolate overflow-hidden bg-[#f1f0eb] text-[#202725]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(32,39,37,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(32,39,37,0.045)_1px,transparent_1px)] [background-size:84px_84px] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_80%,transparent)]"
				/>
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -right-[18%] top-[6%] h-[min(56vw,700px)] w-[min(56vw,700px)] rounded-full bg-[radial-gradient(circle,rgba(217,154,50,0.12)_0%,rgba(217,154,50,0.035)_42%,transparent_70%)]"
				/>
				<div className="relative mx-auto max-w-[76rem]">
					<div className="grid gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(23rem,1.14fr)] lg:gap-[clamp(64px,9vw,132px)]">
						<div className="flex flex-col justify-between">
							<div>
								<p
									data-consulting-headline=""
									className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b6f27]">
									Business consulting enquiries
								</p>
								<h2
									data-consulting-headline=""
									id="consulting-heading"
									className="mt-6 max-w-[12ch] text-xxxxl font-extrabold leading-[0.93] tracking-[-0.06em] sm:text-xxxxxl">
									Let&apos;s Talk About Your Business Goals.
								</h2>
								<p
									data-consulting-headline=""
									className="mt-7 max-w-[50ch] text-base leading-[1.75] text-[#59615e]">
									Every business faces different challenges
									and opportunities. Whether you&apos;re
									looking to improve performance, strengthen
									your strategy, or plan your next stage of
									growth, start a conversation with Casac
									Benjali.
								</p>
							</div>
							<div className="mt-10 border-l-2 border-[#d99a32] pl-5 sm:mt-14">
								<p className="max-w-[42ch] text-md font-semibold leading-[1.5] tracking-[-0.015em] text-[#303936]">
									Share your business goals and challenges.
									Let&apos;s explore a practical way forward.
								</p>
								<a
									href="#enquiry"
									onClick={openEnquiry}
									className="group mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#202725] px-5 py-3 text-xs font-bold uppercase tracking-[0.11em] text-[#f7f6f1] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#35413b] hover:shadow-[0_14px_28px_rgba(32,39,37,0.16)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
									Enquire About Consulting <Arrow />
								</a>
							</div>
						</div>

						<div className="relative border-y border-[#202725]/15">
							<div className="flex items-center justify-between border-b border-[#202725]/15 py-4">
								<h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#6b746f]">
									Areas we can discuss
								</h3>
								<span className="text-xxs font-semibold uppercase tracking-[0.14em] text-[#9b6f27]">
									Strategic brief / 05
								</span>
							</div>
							<div
								aria-label="Consulting discussion areas"
								className="divide-y divide-[#202725]/12">
								{FOCUS_AREAS.map((area, index) => {
									const selected = index === activeIndex;
									return (
										<button
											key={area.label}
											id={`consulting-area-${index}`}
											type="button"
											aria-pressed={selected}
											aria-controls={descriptionId}
											onClick={() =>
												setActiveIndex(index)
											}
											data-consulting-item=""
											className={`group w-full py-5 text-left transition-colors duration-300 motion-reduce:transition-none sm:py-6 ${
												selected
													? "text-[#202725]"
													: "text-[#737b77] hover:text-[#303936]"
											}`}>
											<span className="flex items-center gap-4 sm:gap-5">
												<span
													className={`w-8 shrink-0 text-xs font-semibold tabular-nums transition-colors duration-300 ${
														selected
															? "text-[#9b6f27]"
															: "text-[#9ba09c] group-hover:text-[#777f7a]"
													}`}>
													{String(index + 1).padStart(
														2,
														"0"
													)}
												</span>
												<span className="min-w-0 flex-1">
													<span className="block text-base font-semibold leading-snug tracking-[-0.02em] sm:text-md">
														{area.label}
													</span>
													<span
														aria-hidden="true"
														className="mt-3 block h-px origin-left bg-[#202725]/10">
														<span
															data-consulting-line=""
															className={`block h-full origin-left transition-[background-color] duration-300 ${
																selected
																	? "bg-[#c38c34]"
																	: "bg-[#202725]/20 group-hover:bg-[#9b6f27]/65"
															}`}
														/>
													</span>
													<span
														className={`block overflow-hidden text-sm leading-relaxed text-[#626a66] transition-[max-height,opacity,margin] duration-300 motion-reduce:transition-none lg:hidden ${
															selected
																? "mt-3 max-h-24 opacity-100"
																: "mt-0 max-h-0 opacity-0"
														}`}>
														{area.description}
													</span>
												</span>
												<span
													aria-hidden="true"
													className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
														selected
															? "bg-[#c38c34]"
															: "bg-[#202725]/15"
													}`}
												/>
											</span>
										</button>
									);
								})}
							</div>
							<div
								ref={panelRef}
								id={descriptionId}
								role="tabpanel"
								aria-labelledby={`consulting-area-${activeIndex}`}
								aria-live="polite"
								className="hidden min-h-32 border-t border-[#202725]/15 py-6 lg:block">
								<p className="text-xs font-bold uppercase tracking-[0.15em] text-[#9b6f27]">
									{String(activeIndex + 1).padStart(2, "0")} /
									Discussion area
								</p>
								<p className="mt-3 max-w-[54ch] text-sm leading-[1.7] text-[#59615e]">
									{activeArea.description}
								</p>
							</div>
							<p className="border-t border-[#202725]/15 py-4 text-xs leading-relaxed text-[#727a76]">
								These are starting points for a conversation,
								not predefined solutions.
							</p>
						</div>
					</div>
				</div>
		</Container>
	);
}

export default Consulting;
