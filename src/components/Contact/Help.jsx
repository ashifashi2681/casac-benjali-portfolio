"use client";

import { useId, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const TOPICS = [
	{
		title: "Business Growth & Strategy",
		description: "Explore business challenges, growth opportunities, and strategic direction.",
		label: "Strategy",
	},
	{
		title: "Performance & Leadership",
		description: "Strengthen personal effectiveness, leadership capabilities, and team performance.",
		label: "Leadership",
	},
	{
		title: "Sales & Business Development",
		description: "Improve sales capabilities, customer engagement, and business development.",
		label: "Sales",
	},
	{
		title: "Corporate Training",
		description: "Discuss customised training for teams, managers, and organisations.",
		label: "Training",
	},
	{
		title: "Entrepreneurship & Collaboration",
		description: "Explore business ideas, opportunities, and potential collaborations.",
		label: "Entrepreneurship",
	},
];

function Arrow() {
	return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"><path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

function Help() {
	const [activeIndex, setActiveIndex] = useState(0);
	const descriptionId = useId();
	const panelRef = useRef(null);
	const activeTopic = TOPICS[activeIndex];

	useGsap(() => {
		const panel = panelRef.current;
		if (!panel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		return gsap.fromTo(panel, { x: 18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "power3.out", clearProps: "transform,opacity" });
	}, { scope: panelRef, dependencies: [activeIndex] });

	const openEnquiry = (event) => {
		event.preventDefault();
		const topic = activeTopic.title;
		if (typeof window !== "undefined") {
			sessionStorage.setItem("enquiryTopic", topic);
			const target = document.querySelector("#enquiry");
			if (target) {
				const url = new URL(window.location.href);
				url.hash = "enquiry";
				url.searchParams.set("topic", topic);
				window.history.replaceState(null, "", url);
				target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
			}
		}
	};

	return (
		<Container
			aria-labelledby="help-heading"
			className="relative isolate overflow-hidden bg-[#080d14]  text-[#f5f7fa]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -right-[16%] top-[4%] h-[min(56vw,680px)] w-[min(56vw,680px)] rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.11)_0%,rgba(0,163,255,0.035)_42%,transparent_70%)]"
				/>
				<div className="relative mx-auto max-w-[76rem]">
					<p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
						How can I help?
					</p>
					<div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(20rem,1fr)] lg:items-end">
						<h2
							id="help-heading"
							className="max-w-[13ch] text-xxxxl font-extrabold leading-[0.94] tracking-[-0.055em] sm:text-xxxxxl">
							Let&apos;s Find the Right Way Forward.
						</h2>
						<p className="max-w-[58ch] text-base leading-[1.75] text-[#a0a8b6]">
							Whether you&apos;re growing a business, developing
							your leadership skills, improving sales performance,
							or planning a training programme, let&apos;s discuss
							how the right guidance can help you move forward.
						</p>
					</div>

					<div className="mt-[clamp(46px,7vw,88px)] grid gap-10 lg:grid-cols-[minmax(18rem,0.82fr)_minmax(0,1.18fr)] lg:gap-[clamp(54px,8vw,112px)]">
						<div
							role="tablist"
							aria-label="Enquiry categories"
							className="relative">
							<span
								aria-hidden="true"
								className="absolute bottom-7 left-[2.15rem] top-7 hidden w-px bg-white/10 sm:block"
							/>
							<span
								aria-hidden="true"
								className="absolute left-[2.15rem] top-7 hidden w-px bg-brand-blue transition-[height] duration-500 ease-out sm:block motion-reduce:transition-none"
								style={{
									height: `calc((100% - 3.5rem) * ${
										activeIndex / (TOPICS.length - 1)
									})`,
								}}
							/>
							<div className="divide-y divide-white/10 border-y border-white/10">
								{TOPICS.map((topic, index) => {
									const selected = index === activeIndex;
									return (
										<button
											key={topic.title}
											id={`help-topic-${index}`}
											type="button"
											role="tab"
											aria-selected={selected}
											aria-controls={descriptionId}
											onClick={() =>
												setActiveIndex(index)
											}
											className={`group relative flex w-full items-center gap-5 py-5 text-left transition-colors duration-300 motion-reduce:transition-none sm:gap-6 sm:py-6 ${
												selected
													? "text-[#f5f7fa]"
													: "text-[#778392] hover:text-[#d9e1e9]"
											}`}>
											<span
												className={`relative z-10 w-[2.6rem] shrink-0 bg-[#080d14] text-xxl font-light leading-none tracking-[-0.06em] transition-colors duration-300 sm:w-[3.2rem] sm:text-xxxxl ${
													selected
														? "text-brand-blue"
														: "text-[#556171] group-hover:text-[#9aa6b4]"
												}`}>
												{String(index + 1).padStart(
													2,
													"0"
												)}
											</span>
											<span className="min-w-0 flex-1">
												<span className="block text-base font-semibold leading-snug tracking-[-0.02em] sm:text-md">
													{topic.title}
												</span>
												<span
													className={`mt-2 block overflow-hidden text-sm leading-relaxed text-[#a0a8b6] transition-[max-height,opacity] duration-300 motion-reduce:transition-none sm:hidden ${
														selected
															? "max-h-24 opacity-100"
															: "max-h-0 opacity-0"
													}`}>
													{topic.description}
												</span>
											</span>
											<span
												aria-hidden="true"
												className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 sm:mr-2 ${
													selected
														? "scale-100 bg-brand-blue shadow-[0_0_0_5px_rgba(0,163,255,0.12)]"
														: "scale-0 bg-transparent"
												}`}
											/>
										</button>
									);
								})}
							</div>
						</div>

						<div
							ref={panelRef}
							id={descriptionId}
							role="tabpanel"
							aria-labelledby={`help-topic-${activeIndex}`}
							aria-live="polite"
							className="relative hidden min-h-[24rem] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0e151f]/90 p-[clamp(28px,5vw,56px)] shadow-[0_32px_90px_rgba(0,0,0,0.28)] sm:block">
							<span
								aria-hidden="true"
								className="absolute right-0 top-0 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.13)_0%,transparent_70%)]"
							/>
							<div className="relative flex h-full min-h-[19rem] flex-col">
								<div className="flex items-center justify-between border-b border-white/10 pb-5">
									<span className="text-xs font-bold uppercase tracking-[0.18em] text-[#8995a4]">
										Explore an enquiry area
									</span>
									<span className="text-sm font-semibold tabular-nums text-brand-blue">
										{String(activeIndex + 1).padStart(
											2,
											"0"
										)}{" "}
										<span className="text-[#5e6a78]">
											/ 05
										</span>
									</span>
								</div>
								<div className="flex flex-1 flex-col justify-center py-9">
									<p className="text-xs font-semibold uppercase tracking-[0.17em] text-brand-blue">
										{activeTopic.label}
									</p>
									<h3 className="mt-4 max-w-[15ch] text-xxxl font-bold leading-[1.02] tracking-[-0.045em] sm:text-xxxxl">
										{activeTopic.title}
									</h3>
									<p className="mt-5 max-w-[46ch] text-base leading-[1.7] text-[#a0a8b6]">
										{activeTopic.description}
									</p>
								</div>
								<div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
									<span className="text-xs font-medium text-[#778392]">
										A starting point for your enquiry
									</span>
									<a
										href="#enquiry"
										onClick={openEnquiry}
										className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-brand-blue px-5 py-3 text-xs font-bold uppercase tracking-[0.11em] text-background transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-blue-hover hover:shadow-[0_14px_30px_rgba(0,163,255,0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
										Discuss Your Requirements <Arrow />
									</a>
								</div>
							</div>
						</div>
						<div className="sm:hidden">
							<a
								href="#enquiry"
								onClick={openEnquiry}
								className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-brand-blue px-5 py-3 text-xs font-bold uppercase tracking-[0.11em] text-background transition-colors duration-300 hover:bg-brand-blue-hover motion-reduce:transition-none">
								Discuss Your Requirements <Arrow />
							</a>
						</div>
					</div>
				</div>
		</Container>
	);
}

export default Help;
