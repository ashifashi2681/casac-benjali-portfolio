"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import Desc from "../ui/Desc";
import SectionTitle from "../ui/SectionTitle";
import { CONVERSATION } from "@/data/contact";
import GlassButton from "../ui/GlassButton/GlassButton";

const {title, eyebrow, desc} = CONVERSATION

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
			className="relative isolate overflow-hidden bg-[#080d14] text-foreground">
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
					<SectionTitle eyebrow={eyebrow} title={title} />
					<Desc data={desc} />

					<div
						data-conversation-reveal=""
						className="mt-9 flex flex-wrap gap-5">
						<GlassButton href={"#enquiry"}>
							Start a Conversation
						</GlassButton>
						<GlassButton variant="link" href={"/about"}>
							Explore My Expertise
						</GlassButton>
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
					<div className="relative overflow-hidden rounded-[1.6rem] border border-border-strong bg-background-elevated p-[clamp(22px,4vw,38px)] shadow-[0_28px_65px_rgba(28,42,48,0.14)] backdrop-blur-md">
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
						<GlassButton className="w-full mt-8 " href={"#enquiry"}>
							Start a Conversation
						</GlassButton>
					</div>
				</div>
			</div>

			<div className="mx-auto mt-[clamp(48px,7vw,88px)] grid aspect-[4/5] w-full max-w-[24rem] place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,40px)] text-center text-slate-900">
				<p className="m-0 text-base font-semibold leading-relaxed">
					Friendly professional portrait
				</p>
				<p className="m-0 text-sm leading-relaxed text-slate-600">
					Recommended image resolution: 1200 × 1500 px (4:5 portrait)
				</p>
			</div>
		</Container>
	);
}

export default Conversation;
