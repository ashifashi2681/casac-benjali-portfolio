"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const HEADING = "Every Great Opportunity Starts With a Conversation.";
const WELCOME_MESSAGE = "Hello — what would you like to explore?";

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

function Conversation() {
	const rootRef = useRef(null);

	const scrollToEnquiry = (event) => {
		event.preventDefault();
		document
			.querySelector("#enquiry")
			?.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			const words = gsap.utils.toArray("[data-conversation-word]", root);
			const panel = root.querySelector("[data-conversation-panel]");
			const typedMessage = root.querySelector("[data-typed-message]");
			const details = gsap.utils.toArray(
				"[data-conversation-reveal]",
				root
			);
			const tweens = [];

			if (words.length)
				tweens.push(
					gsap.from(words, {
						y: reducedMotion ? 0 : 40,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 0.82,
						ease: "power4.out",
						stagger: reducedMotion ? 0 : 0.045,
						scrollTrigger: {
							trigger: root,
							start: "top 78%",
							toggleActions: "play none none reverse",
						},
					})
				);
			if (panel)
				tweens.push(
					gsap.from(panel, {
						x: reducedMotion ? 0 : 46,
						y: reducedMotion ? 0 : 20,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 1,
						ease: "power4.out",
						scrollTrigger: {
							trigger: root,
							start: "top 76%",
							toggleActions: "play none none reverse",
						},
					})
				);
			if (details.length)
				tweens.push(
					gsap.from(details, {
						y: reducedMotion ? 0 : 22,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 0.75,
						ease: "power3.out",
						stagger: reducedMotion ? 0 : 0.1,
						scrollTrigger: {
							trigger: root,
							start: "top 74%",
							toggleActions: "play none none reverse",
						},
					})
				);
			if (typedMessage) {
				const typingState = {
					characters: reducedMotion ? WELCOME_MESSAGE.length : 0,
				};
				typedMessage.textContent = reducedMotion ? WELCOME_MESSAGE : "";
				tweens.push(
					gsap.to(typingState, {
						characters: WELCOME_MESSAGE.length,
						duration: reducedMotion ? 0.01 : 1.55,
						delay: reducedMotion ? 0 : 0.6,
						ease: "none",
						snap: { characters: 1 },
						onUpdate: () => {
							typedMessage.textContent = WELCOME_MESSAGE.slice(
								0,
								typingState.characters
							);
						},
						scrollTrigger: {
							trigger: panel,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					})
				);
			}

			return () =>
				tweens.forEach((tween) => {
					tween.scrollTrigger?.kill();
					tween.kill();
				});
		},
		{ scope: rootRef }
	);

	return (
		<Container
			ref={rootRef}
			aria-labelledby="conversation-heading"
			className="relative isolate overflow-hidden bg-[#eef0ed] text-[#1d2528]">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -left-[15%] top-[15%] h-[min(58vw,660px)] w-[min(58vw,660px)] rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.13)_0%,rgba(0,163,255,0.045)_38%,transparent_70%)]"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-[7vw] top-1/2 h-px bg-gradient-to-r from-transparent via-[#1d2528]/16 to-transparent"
			/>
			<div className="relative mx-auto grid w-full max-w-[72rem] gap-[clamp(52px,8vw,112px)] lg:grid-cols-[minmax(0,1fr)_minmax(23rem,0.78fr)] lg:items-center">
				<div>
					<p
						data-conversation-reveal=""
						className="text-xs font-bold uppercase tracking-[0.2em] text-[#527890]">
						Let&apos;s Start a Conversation
					</p>
					<h1
						id="conversation-heading"
						aria-label={HEADING}
						className="mt-6 max-w-[12ch] text-xxxxxl font-extrabold leading-[0.9] tracking-[-0.065em] text-[#1d2528]">
						{HEADING.split(" ").map((word, index) => (
							<span
								key={`${word}-${index}`}
								data-conversation-word=""
								className="mr-[0.22em] inline-block last:mr-0">
								{word}
							</span>
						))}
					</h1>
					<p
						data-conversation-reveal=""
						className="mt-7 max-w-[48ch] text-base leading-[1.7] text-[#505958] sm:text-md">
						Have a business challenge, an idea to explore, or a goal
						you&apos;re ready to achieve? Connect with Casac Benjali
						to discuss business consulting, performance coaching,
						leadership development, training, or potential
						collaborations.
					</p>
					<p
						data-conversation-reveal=""
						className="mt-6 max-w-[45ch] text-lg font-semibold leading-[1.4] tracking-[-0.02em] text-[#1d2528]">
						Let&apos;s explore what&apos;s possible and identify the
						right way forward.
					</p>
					<div
						data-conversation-reveal=""
						className="mt-9 flex flex-wrap gap-5">
						<a
							href="#enquiry"
							onClick={scrollToEnquiry}
							className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-brand-blue px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-background transition-all duration-300 hover:-translate-y-1 hover:bg-brand-blue-hover hover:shadow-[0_18px_34px_rgba(0,163,255,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
							Start a Conversation <Arrow />
						</a>
						<Link
							href="/about"
							className="group inline-flex min-h-13 items-center justify-center gap-3 border-b border-[#1d2528]/30 px-1 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#1d2528] transition-colors duration-300 hover:border-brand-blue hover:text-[#006fae] motion-reduce:transition-none">
							Explore My Expertise <Arrow />
						</Link>
					</div>
				</div>

				<div
					data-conversation-panel=""
					className="relative mx-auto w-full max-w-[31rem] [perspective:1200px]">
					<span
						aria-hidden="true"
						className="absolute -left-8 top-[22%] h-px w-24 bg-brand-blue/45"
					/>
					<span
						aria-hidden="true"
						className="absolute -bottom-7 right-[8%] h-14 w-14 rounded-full border border-brand-blue/25"
					/>
					<div className="relative overflow-hidden rounded-[1.6rem] border border-[#1d2528]/12 bg-[#f9faf8]/85 p-[clamp(22px,4vw,38px)] shadow-[0_28px_65px_rgba(28,42,48,0.14)] backdrop-blur-md">
						<div className="flex items-center justify-between border-b border-[#1d2528]/10 pb-5">
							<div className="flex items-center gap-3">
								<span className="h-2.5 w-2.5 rounded-full bg-brand-blue shadow-[0_0_0_5px_rgba(0,163,255,0.12)]" />
								<span className="text-xs font-bold uppercase tracking-[0.17em] text-[#536361]">
									Conversation space
								</span>
							</div>
							<span className="text-xxs font-semibold uppercase tracking-[0.15em] text-[#7c8785]">
								New enquiry
							</span>
						</div>
						<div className="mt-8 flex gap-3">
							<div
								aria-hidden="true"
								className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1d2528] text-xs font-bold text-[#f9faf8]">
								CB
							</div>
							<div className="relative rounded-2xl rounded-tl-sm bg-[#e5edf0] px-5 py-4 text-base leading-[1.55] text-[#27383e]">
								<span
									data-typed-message=""
									aria-label={WELCOME_MESSAGE}
								/>
								<span
									aria-hidden="true"
									className="ml-0.5 inline-block h-[1.05em] w-px animate-pulse bg-brand-blue align-[-0.18em] motion-reduce:hidden"
								/>
							</div>
						</div>
						<div className="mt-7 ml-12 rounded-2xl rounded-tr-sm border border-[#1d2528]/10 bg-white px-5 py-4 text-sm leading-[1.55] text-[#667170]">
							Tell me a little about the opportunity, challenge,
							or goal on your mind.
						</div>
						<a
							href="#enquiry"
							onClick={scrollToEnquiry}
							className="group mt-8 flex w-full items-center justify-between rounded-xl border border-brand-blue/30 bg-brand-blue/[0.07] px-5 py-4 text-left text-sm font-bold tracking-[0.02em] text-[#185b7d] transition-colors duration-300 hover:border-brand-blue hover:bg-brand-blue hover:text-background motion-reduce:transition-none">
							<span>Start a Conversation</span>
							<Arrow />
						</a>
					</div>
				</div>
			</div>
		</Container>
	);
}

export default Conversation;
