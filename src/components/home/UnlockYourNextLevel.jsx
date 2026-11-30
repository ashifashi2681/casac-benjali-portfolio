"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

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

function UnlockYourNextLevel() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			const platforms = root.querySelectorAll("[data-next-platform]");
			const content = root.querySelectorAll("[data-next-reveal]");
			const timeline = gsap.timeline({
				scrollTrigger: {
					trigger: root,
					start: "top 78%",
					toggleActions: "play none none reverse",
				},
			});
			timeline.from(platforms, {
				y: reducedMotion ? 0 : 70,
				opacity: reducedMotion ? 1 : 0,
				scale: reducedMotion ? 1 : 0.9,
				duration: reducedMotion ? 0.01 : 0.8,
				ease: "power3.out",
				stagger: reducedMotion ? 0 : 0.13,
			});
			timeline.from(
				content,
				{
					y: reducedMotion ? 0 : 28,
					opacity: reducedMotion ? 1 : 0,
					duration: reducedMotion ? 0.01 : 0.82,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.11,
				},
				"-=0.38"
			);
			return () => {
				timeline.scrollTrigger?.kill();
				timeline.kill();
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			ref={rootRef}
			aria-labelledby="next-level-heading"
			className="relative isolate overflow-hidden bg-[#050a14] text-[#f5f7fa]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[linear-gradient(to_bottom,rgba(8,22,42,0.9),transparent)]"
				/>
				<span
					aria-hidden="true"
					className="pointer-events-none absolute left-1/2 top-[24%] h-[min(55vw,720px)] w-[min(55vw,720px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.14)_0%,rgba(0,99,165,0.05)_38%,transparent_70%)] blur-2xl"
				/>
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] [perspective:1100px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black)]">
					<div
						data-next-platform=""
						className="absolute bottom-[8%] left-1/2 h-20 w-[min(88vw,920px)] -translate-x-1/2 -skew-x-[18deg] border border-brand-blue/20 bg-gradient-to-r from-brand-blue/[0.02] via-brand-blue/[0.22] to-brand-blue/[0.03] shadow-[0_0_55px_rgba(0,163,255,0.08)] sm:h-28"
					/>
					<div
						data-next-platform=""
						className="absolute bottom-[18%] left-1/2 h-16 w-[min(76vw,780px)] -translate-x-1/2 -skew-x-[18deg] border border-brand-blue/25 bg-gradient-to-r from-transparent via-brand-blue/[0.17] to-transparent shadow-[0_0_45px_rgba(0,163,255,0.08)] sm:h-24"
					/>
					<div
						data-next-platform=""
						className="absolute bottom-[28%] left-1/2 h-14 w-[min(64vw,660px)] -translate-x-1/2 -skew-x-[18deg] border border-brand-gold/25 bg-gradient-to-r from-transparent via-brand-gold/[0.13] to-transparent shadow-[0_0_40px_rgba(217,154,50,0.07)] sm:h-20"
					/>
					<div
						data-next-platform=""
						className="absolute bottom-[38%] left-1/2 h-12 w-[min(51vw,530px)] -translate-x-1/2 -skew-x-[18deg] border border-brand-blue/30 bg-gradient-to-r from-transparent via-brand-blue/[0.16] to-transparent sm:h-16"
					/>
					<div
						data-next-platform=""
						className="absolute bottom-[48%] left-1/2 h-10 w-[min(38vw,400px)] -translate-x-1/2 -skew-x-[18deg] border border-brand-gold/35 bg-gradient-to-r from-transparent via-brand-gold/[0.15] to-transparent sm:h-14"
					/>
				</div>
				<div className="relative mx-auto flex max-w-[78rem] flex-col items-center text-center">
					<p
						data-next-reveal=""
						className="text-xs font-bold uppercase tracking-[0.22em] text-brand-blue">
						Your next chapter starts here
					</p>
					<h2
						data-next-reveal=""
						id="next-level-heading"
						className="mt-7 max-w-[11ch] text-[clamp(3.8rem,11vw,10rem)] font-extrabold leading-[0.82] tracking-[-0.085em] text-balance">
						Ready to Unlock Your Next Level?
					</h2>
					<p
						data-next-reveal=""
						className="mt-8 max-w-[54ch] text-base leading-[1.75] text-[#a0a8b6] sm:text-md">
						Every new level of growth begins with a decision to move
						forward. Whether you&apos;re building a business,
						developing as a leader, or improving performance, take
						the next step with Casac Benjali.
					</p>
					<p
						data-next-reveal=""
						className="mt-7 text-md font-semibold leading-[1.35] tracking-[-0.02em] text-[#e4e9ef] sm:text-xl">
						Think Bigger. Act with Purpose. Grow with Confidence.
					</p>
					<div
						data-next-reveal=""
						className="mt-10 flex flex-wrap items-center justify-center gap-5">
						<Link
							href="/contact#enquiry"
							className="group relative inline-flex min-h-13 items-center justify-center gap-3 overflow-hidden rounded-lg bg-brand-blue px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-background transition-all duration-300 hover:-translate-y-1 hover:bg-brand-blue-hover hover:shadow-[0_18px_40px_rgba(0,163,255,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
							<span
								aria-hidden="true"
								className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/35 transition-transform duration-700 group-hover:translate-x-[430%] motion-reduce:transition-none"
							/>
							Start a Conversation <Arrow />
						</Link>
						<Link
							href="/programmes"
							className="group inline-flex min-h-13 items-center gap-3 border-b border-white/30 px-1 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:border-brand-gold hover:text-brand-gold motion-reduce:transition-none">
							Explore My Programmes <Arrow />
						</Link>
					</div>
					<p
						data-next-reveal=""
						className="mt-12 max-w-[45ch] text-xs leading-relaxed text-[#68778d]">
						A focused conversation can help you explore the next
						step that fits your goals and context.
					</p>
				</div>
		</Container>
	);
}

export default UnlockYourNextLevel;
