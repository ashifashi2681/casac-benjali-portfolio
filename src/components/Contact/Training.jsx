"use client";

import { useId, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const MODULES = [
	{ title: "Leadership & Management Development", description: "Build the leadership perspective, management skills, and confidence your organisation needs for its next stage.", size: "md:col-span-7 md:row-span-2" },
	{ title: "Sales & Customer Engagement", description: "Develop practical approaches to customer conversations, sales capability, and meaningful engagement.", size: "md:col-span-5 md:row-span-2" },
	{ title: "Team Performance & Development", description: "Explore the behaviours, communication, and shared practices that help teams work together well.", size: "md:col-span-5 md:row-span-2" },
	{ title: "Business Strategy & Entrepreneurship", description: "Create space to discuss strategic thinking, entrepreneurial ideas, and the decisions behind progress.", size: "md:col-span-7 md:row-span-2" },
	{ title: "Personal & Professional Development", description: "Support individual growth through reflection, purposeful action, and relevant professional skills.", size: "md:col-span-12 md:row-span-1" },
];

function Arrow() {
	return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"><path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

function Training() {
	const [activeIndex, setActiveIndex] = useState(0);
	const rootRef = useRef(null);
	const panelRef = useRef(null);
	const descriptionId = useId();
	const activeModule = MODULES[activeIndex];

	useGsap(() => {
		const root = rootRef.current;
		if (!root) return;
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const timeline = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 76%", toggleActions: "play none none reverse" } });
		timeline.from(root.querySelectorAll("[data-training-intro]"), { y: reducedMotion ? 0 : 25, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.7, ease: "power3.out", stagger: reducedMotion ? 0 : 0.12 });
		timeline.from(root.querySelectorAll("[data-training-module]"), { y: reducedMotion ? 0 : 20, scale: reducedMotion ? 1 : 0.94, opacity: reducedMotion ? 1 : 0, duration: reducedMotion ? 0.01 : 0.62, ease: "power3.out", stagger: reducedMotion ? 0 : 0.1 }, "-=0.28");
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
		const topic = `Training: ${activeModule.title}`;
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
			aria-labelledby="training-heading"
			className="relative isolate overflow-hidden bg-[#f3f5f1] text-[#10283a]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,rgba(16,40,58,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,40,58,0.045)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_82%,transparent)]"
				/>
				<div className="relative mx-auto max-w-[78rem]">
					<header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.72fr)] lg:items-end">
						<div>
							<p
								data-training-intro=""
								className="text-xs font-bold uppercase tracking-[0.2em] text-[#2d817f]">
								Corporate training enquiries
							</p>
							<h2
								data-training-intro=""
								id="training-heading"
								className="mt-5 max-w-[13ch] text-xxxxl font-extrabold leading-[0.94] tracking-[-0.06em] sm:text-xxxxxl">
								Develop People. Strengthen Teams. Move Business
								Forward.
							</h2>
						</div>
						<p
							data-training-intro=""
							className="max-w-[52ch] text-base leading-[1.75] text-[#586a72]">
							Every organisation needs people with the right
							skills and capabilities. Connect with Casac Benjali
							to discuss customised corporate training designed
							around your organisation&apos;s goals and
							development needs.
						</p>
					</header>

					<div className="mt-[clamp(48px,7vw,86px)] grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(19rem,0.7fr)] lg:gap-[clamp(52px,8vw,112px)]">
						<div className="grid auto-rows-[minmax(8rem,auto)] grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12">
							{MODULES.map((module, index) => {
								const selected = index === activeIndex;
								return (
									<button
										key={module.title}
										type="button"
										aria-pressed={selected}
										aria-controls={descriptionId}
										onClick={() => setActiveIndex(index)}
										data-training-module=""
										className={`group relative min-h-36 overflow-hidden rounded-[1.25rem] border p-6 text-left transition-all duration-500 motion-reduce:transition-none md:min-h-0 ${
											module.size
										} ${
											selected
												? "border-[#2d817f]/55 bg-[#e1edeb] shadow-[0_18px_38px_rgba(23,71,79,0.1)]"
												: "border-[#10283a]/10 bg-white/65 hover:-translate-y-1 hover:border-[#2d817f]/35 hover:bg-white"
										}`}>
										<span
											aria-hidden="true"
											className={`absolute -right-2 -top-7 text-[7rem] font-extrabold leading-none tracking-[-0.1em] transition-colors duration-500 ${
												selected
													? "text-[#2d817f]/16"
													: "text-[#10283a]/[0.045] group-hover:text-[#2d817f]/10"
											}`}>
											{String(index + 1).padStart(2, "0")}
										</span>
										<span className="relative flex h-full flex-col justify-between">
											<span className="flex items-center justify-between">
												<span
													className={`text-xs font-bold uppercase tracking-[0.15em] ${
														selected
															? "text-[#2d817f]"
															: "text-[#73848a]"
													}`}>
													Module{" "}
													{String(index + 1).padStart(
														2,
														"0"
													)}
												</span>
												<span
													aria-hidden="true"
													className={`h-2 w-2 rounded-full transition-colors ${
														selected
															? "bg-[#2d817f] shadow-[0_0_0_5px_rgba(45,129,127,0.12)]"
															: "bg-[#10283a]/15 group-hover:bg-[#2d817f]/60"
													}`}
												/>
											</span>
											<span className="mt-9 max-w-[22ch] text-md font-bold leading-[1.1] tracking-[-0.03em] sm:text-lg">
												{module.title}
											</span>
										</span>
									</button>
								);
							})}
						</div>

						<aside
							ref={panelRef}
							id={descriptionId}
							aria-live="polite"
							className="rounded-[1.25rem] border border-[#10283a]/10 bg-[#10283a] p-[clamp(24px,4vw,38px)] text-[#f4f8f5] shadow-[0_24px_55px_rgba(16,40,58,0.12)]">
							<p className="text-xs font-bold uppercase tracking-[0.17em] text-[#79c5bc]">
								Selected learning area
							</p>
							<div className="mt-8 min-h-44">
								<p className="text-xxs font-semibold uppercase tracking-[0.16em] text-[#77919a]">
									{String(activeIndex + 1).padStart(2, "0")} /
									Training module
								</p>
								<h3 className="mt-4 text-xxxl font-bold leading-[1.04] tracking-[-0.045em]">
									{activeModule.title}
								</h3>
								<p className="mt-5 text-base leading-[1.7] text-[#b7c7c9]">
									{activeModule.description}
								</p>
							</div>
							<div className="border-t border-white/15 pt-5">
								<p className="text-xs leading-relaxed text-[#8fa4a8]">
									Training is shaped around your
									organisation&apos;s goals, people, and
									development needs.
								</p>
							</div>
						</aside>
					</div>

					<div className="mt-12 flex flex-col items-center text-center sm:mt-16">
						<p className="text-md font-semibold leading-[1.5] tracking-[-0.015em] text-[#284454]">
							Practical learning. Stronger capabilities.
							Better-prepared teams.
						</p>
						<a
							href="#enquiry"
							onClick={openEnquiry}
							className="group mt-7 inline-flex min-h-13 items-center justify-center gap-3 rounded-lg bg-[#2d817f] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#236e6d] hover:shadow-[0_16px_34px_rgba(45,129,127,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
							Discuss Your Training Requirements <Arrow />
						</a>
						<p className="mt-4 text-xs leading-relaxed text-[#718286]">
							Every programme is discussed and tailored to the
							organisation&apos;s requirements.
						</p>
					</div>
				</div>
		</Container>
	);
}

export default Training;
