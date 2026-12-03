"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import Desc from "../ui/Desc";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import { counterUpAll, formatValue } from "@/animations/counter";
import { TRUSTED } from "@/data/clientsBooks";
import Container from "../ui/Container";

const { eyebrow, heading, paragraphs, clients, note, impact } = TRUSTED;

/*
 * Section 1 — Trusted by Businesses & Business Leaders.
 *
 * Editorial client logo wall + impact highlights. Client names are
 * rendered as typographic placeholders — swap in the authorised brand
 * logos (see TRUSTED.clients in src/data/clientsBooks.js) when the
 * assets are ready. No pinning; the section stays compact.
 */
function Trusted() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

			/*
			 * Intro copy — settles in after the heading reveal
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
					scrollTrigger: {
						trigger: root,
						start: "top 74%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/*
			 * Logo wall — each client cell fades in with a soft
			 * blur-to-clear transition, staggered across the grid.
			 * Hover contrast/scale is CSS-only (Tailwind) on the inner
			 * element, so it never fights GSAP's transforms.
			 */
			const logoCells = gsap.utils.toArray("[data-logo]", root);
			const logoRoot = root.querySelector("[data-logos]");
			let logoTween;
			if (logoCells.length && logoRoot) {
				logoTween = gsap.fromTo(
					logoCells,
					{ opacity: 0, y: 26, scale: 0.97, filter: "blur(12px)" },
					{
						opacity: 1,
						y: 0,
						scale: 1,
						filter: "blur(0px)",
						duration: reducedMotion ? 0.01 : 1.05,
						ease: "power2.out",
						stagger: reducedMotion ? 0 : 0.09,
						scrollTrigger: {
							trigger: logoRoot,
							start: "top 82%",
							toggleActions: "play none none reverse",
						},
					}
				);
			}

			/*
			 * Impact highlights — rise in together, then each counter
			 * counts up once when the row enters the viewport.
			 */
			const statItems = gsap.utils.toArray("[data-stat]", root);
			const statsRoot = root.querySelector("[data-stats]");
			let statsTween;
			if (statItems.length && statsRoot) {
				statsTween = gsap.from(statItems, {
					y: 30,
					opacity: 0,
					duration: reducedMotion ? 0.01 : 0.9,
					ease: "power3.out",
					stagger: 0.12,
					scrollTrigger: {
						trigger: statsRoot,
						start: "top 85%",
						toggleActions: "play none none reverse",
					},
				});
			}

			/* Counters run exactly once — never re-run on scroll back. */
			const killCounters = counterUpAll(root, {
				duration: 2.2,
				delay: 0.2,
			});

			return () => {
				narrativeTween?.scrollTrigger?.kill();
				narrativeTween?.kill();
				logoTween?.scrollTrigger?.kill();
				logoTween?.kill();
				statsTween?.scrollTrigger?.kill();
				statsTween?.kill();
				killCounters?.();
				ScrollTrigger.getAll().forEach((trigger) => {
					if (root.contains(trigger.trigger)) trigger.kill();
				});
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			id="trusted"
			className="relative  overflow-hidden bg-background">
			{/* ambient glow */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute left-[-10%] top-[-12%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.06)_0%,rgba(217,154,50,0.03)_45%,transparent_70%)]"
			/>

			<div className="relative z-1 mx-auto grid w-full max-w-[72rem] gap-[clamp(48px,6vw,80px)]">
				<SectionTitle eyebrow={eyebrow} title={heading} />

				{/* INTRO */}
				<div data-reveal="" className="grid max-w-240 gap-5">
					{paragraphs.map((paragraph, index) => (
						<Desc key={index} data={paragraph} />
					))}
				</div>

				{/* LOGO WALL — editorial hairline grid */}
				<div data-logos="">
					<ul className="grid list-none grid-cols-2 border-t border-l border-border-subtle sm:grid-cols-3 lg:grid-cols-6">
						{clients.map((client) => (
							<li
								key={client.name}
								data-logo=""
								className="group relative flex min-h-[clamp(108px,13vw,152px)] items-center justify-center border-r border-b border-border-subtle bg-surface-soft/40 px-4 transition-colors duration-500 hover:bg-surface/70 [will-change:transform,opacity,filter]">
								{/*
								 * Authorised brand logo goes here. Drop the asset into
								 * /public/images/clients/, then replace the placeholder
								 * name below with an <img> (or next/image) and remove
								 * the <span>. Descriptive alt text is ready in the data
								 * file (TRUSTED.clients).
								 *
								 * <img
								 *   src={client.logo}
								 *   alt={client.alt}
								 *   width={160}
								 *   height={44}
								 *   loading="lazy"
								 *   className="h-10 w-auto max-w-[68%] object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
								 * />
								 */}
								<span className="text-center text-xs font-bold uppercase leading-[1.4] tracking-[0.2em] text-foreground-tertiary transition-[transform,color,filter] duration-500 ease-out group-hover:scale-[1.05] group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:scale-100">
									{client.name}
								</span>
							</li>
						))}
					</ul>
					<p className="mt-4 text-xxs leading-relaxed tracking-wide text-foreground-tertiary/80 sm:text-xs">
						{note}
					</p>
				</div>

				{/* IMPACT HIGHLIGHTS */}
				<ul
					data-stats=""
					className="grid list-none grid-cols-1 gap-[clamp(28px,4vw,48px)] sm:grid-cols-3">
					{impact.map((stat) => (
						<li
							key={stat.label}
							data-stat=""
							className="relative border-l-2 border-brand-blue/60 pl-[clamp(18px,2vw,26px)]">
							<p className="flex flex-wrap items-baseline gap-1.5 text-xxl font-extrabold leading-none tracking-[-0.04em] tabular-nums text-foreground">
								{stat.value != null ? (
									<span data-count={stat.value}>
										{formatValue(stat.value)}
									</span>
								) : (
									<span>{stat.display}</span>
								)}
								{stat.suffix ? (
									<span className="text-md font-bold tracking-[-0.01em] text-foreground/62">
										{stat.suffix}
									</span>
								) : null}
							</p>

							<h3 className="mt-2.5 text-sm font-bold leading-[1.3] tracking-[0.12em] text-foreground/90 uppercase">
								{stat.label}
							</h3>
						</li>
					))}
				</ul>
			</div>
		</Container>
	);
}

export default Trusted;
