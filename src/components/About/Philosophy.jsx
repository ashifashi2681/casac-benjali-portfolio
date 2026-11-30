"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { PHILOSOPHY } from "@/data/about";
import Container from "../ui/Container";

const { eyebrow, heading, description, content, principles } = PHILOSOPHY;

/* Key words settle dim and light up gold as the user scrolls. */
const HIGHLIGHT_DIM = "#64748b";
const HIGHLIGHT_LIT = "#d99a32";

function Philosophy() {
	const rootRef = useRef(null);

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

			/* Manifesto mark — the oversized quotation drifts into place. */
			const quoteMark = root.querySelector("[data-quote-mark]");
			let quoteTween;
			if (quoteMark) {
				quoteTween = gsap.from(quoteMark, {
					scale: 0.82,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 1.25,
					ease: "power3.out",
					scrollTrigger: {
						trigger: root,
						start: "top 70%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Core principles — each line reveals with a gentle fade
			 * and a horizontal slide, alternating sides down the list.
			 */
			const principlesRoot = root.querySelector("[data-principles]");
			const principlesLabel = root.querySelector(
				"[data-principles-label]"
			);
			const principleItems = gsap.utils.toArray("[data-principle]", root);
			let principlesTl;
			if (principlesRoot && principleItems.length && !reducedMotion) {
				/* Hidden before first paint — useGSAP runs in a layout effect. */
				if (principlesLabel) {
					gsap.set(principlesLabel, { y: 16, opacity: 0 });
				}
				gsap.set(principleItems, {
					x: (index) => (index % 2 === 0 ? -56 : 56),
					opacity: 0,
				});

				principlesTl = gsap.timeline({
					scrollTrigger: {
						trigger: principlesRoot,
						start: "top 80%",
						toggleActions: "play none none reverse",
					},
				});

				if (principlesLabel) {
					principlesTl.fromTo(
						principlesLabel,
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

				principlesTl.fromTo(
					principleItems,
					{
						x: (index) => (index % 2 === 0 ? -56 : 56),
						opacity: 0,
					},
					{
						x: 0,
						opacity: 1,
						duration: 0.95,
						ease: "power3.out",
						stagger: 0.14,
						immediateRender: false,
					},
					0.12
				);
			}

			/*
			 * Key words — each principle's key word settles dim, then a
			 * gold highlight sweep paints across it the moment the line
			 * scrolls into view (reverses while scrolling back out).
			 */
			const highlightTweens = [];
			principleItems.forEach((item) => {
				const sweep = item.querySelector("[data-highlight-sweep]");
				const word = item.querySelector("[data-highlight-word]");
				if (!sweep || !word) return;

				if (reducedMotion) {
					/* Settle straight to the final state — no animation. */
					gsap.set(sweep, { scaleX: 1 });
					gsap.set(word, { color: HIGHLIGHT_LIT });
					return;
				}

				highlightTweens.push(
					gsap
						.timeline({
							scrollTrigger: {
								trigger: item,
								start: "top 72%",
								end: "bottom 34%",
								toggleActions: "play none none reverse",
							},
						})
						.fromTo(
							sweep,
							{ scaleX: 0 },
							{ scaleX: 1, duration: 0.8, ease: "power3.inOut" },
							0
						)
						.fromTo(
							word,
							{ color: HIGHLIGHT_DIM },
							{
								color: HIGHLIGHT_LIT,
								duration: 0.6,
								ease: "power2.out",
							},
							0.18
						)
				);
			});

			return () => {
				narrativeTween?.scrollTrigger?.kill();
				narrativeTween?.kill();
				quoteTween?.scrollTrigger?.kill();
				quoteTween?.kill();
				principlesTl?.scrollTrigger?.kill();
				principlesTl?.kill();
				highlightTweens.forEach((tween) => {
					tween.scrollTrigger?.kill();
					tween.kill();
				});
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
			id="philosophy"
			className="relative overflow-hidden bg-background">
			{/* ambient glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute left-1/2 top-[6%] z-0 h-[min(720px,76vw)] w-[min(720px,76vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(217,154,50,0.055)_0%,rgba(0,163,255,0.05)_48%,transparent_72%)]"
			/>

			<div className="relative z-1 mx-auto w-full max-w-[72rem]">
				{/* manifesto statement — large, refined typography */}
				<div className="relative mx-auto grid max-w-[64rem] justify-items-center">
					<span
						aria-hidden="true"
						data-quote-mark=""
						className="pointer-events-none absolute -top-[clamp(30px,5vw,64px)] left-1/2 -translate-x-1/2 select-none font-serif text-[clamp(120px,18vw,260px)] leading-none text-brand-gold/10">
						“
					</span>

					<SectionTitle
						align="center"
						subtitle={eyebrow}
						title={heading}
					/>
				</div>

				{/* short description + short content — centred manifesto intro */}
				<div
					data-reveal=""
					className="mx-auto mt-[clamp(36px,5vw,64px)] grid max-w-[46rem] justify-items-center gap-[clamp(16px,2.4vw,24px)] text-center">
					<Desc data={description} />

					{content.map((paragraph, index) => (
						<Desc key={index} data={paragraph} />
					))}
				</div>
			</div>

			{/* core principles — sequential manifesto lines */}
			<div
				data-principles=""
				className="relative z-1 mx-auto mt-[clamp(88px,11vw,160px)] w-full max-w-[64rem]">
				<p
					data-principles-label=""
					className="m-0 mb-[clamp(28px,4vw,48px)] text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
					Core Principles
				</p>

				<ul className="relative grid">
					{principles.map(({ title, highlight, detail }, index) => {
						const [before, after] = title.split(highlight);

						return (
							<li
								key={title}
								data-principle=""
								className="relative grid gap-[clamp(12px,2vw,20px)] border-b border-border-subtle py-[clamp(28px,4vw,44px)] pl-[clamp(48px,7vw,84px)] first:border-t lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-baseline">
								<span
									aria-hidden="true"
									className="absolute left-0 top-[clamp(32px,4.4vw,50px)] text-sm font-bold tracking-[0.12em] text-brand-gold tabular-nums">
									{String(index + 1).padStart(2, "0")}
								</span>

								<h3 className="m-0 text-xl font-bold leading-tight tracking-[-0.02em] text-slate-50">
									{before}
									<span className="relative inline-block">
										<span
											aria-hidden="true"
											data-highlight-sweep=""
											className="absolute inset-x-[-0.14em] inset-y-[0.06em] origin-left scale-x-0 rounded-sm bg-gradient-to-r from-brand-gold/25 via-brand-gold/12 to-brand-gold/0"
										/>
										<span
											data-highlight-word=""
											className="relative">
											{highlight}
										</span>
									</span>
									{after}
								</h3>

								<p className="m-0 max-w-[46ch] text-sm leading-[1.6] text-slate-400">
									{detail}
								</p>
							</li>
						);
					})}
				</ul>
			</div>
		</Container>
	);
}

export default Philosophy;
