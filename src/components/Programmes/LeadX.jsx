"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { LEADX } from "@/data/programmes";
import Desc from "../ui/Desc";

const { eyebrow, title, paragraphs } = LEADX;

const FOCUS_AREAS = [
	"Leadership Capabilities",
	"Team Development",
	"Decision-Making",
	"Organisational Performance",
	"Business Growth",
];

function LeadX() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

			/* Oversized LEADX letters — subtle staggered reveal. */
			const letters = gsap.utils.toArray("[data-leadx-letter]", root);
			let letterTween = null;
			if (letters.length) {
				letterTween = gsap.fromTo(
					letters,
					{ opacity: 0, y: 34, rotate: -4 },
					{
						opacity: 1,
						y: 0,
						rotate: 0,
						duration: reducedMotion ? 0.01 : 1.1,
						ease: "power3.out",
						stagger: { each: 0.11, from: "start" },
						scrollTrigger: {
							trigger: root,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					}
				);
			}

			/* Right-hand copy blocks — staggered fade-up. */
			const copyItems = gsap.utils.toArray("[data-leadx-copy]", root);
			let copyTween = null;
			if (copyItems.length) {
				copyTween = gsap.fromTo(
					copyItems,
					{ y: 30, opacity: 0 },
					{
						y: 0,
						opacity: 1,
						duration: reducedMotion ? 0.01 : 0.95,
						ease: "power3.out",
						stagger: reducedMotion ? 0 : 0.12,
						scrollTrigger: {
							trigger: root,
							start: "top 84%",
							toggleActions: "play none none reverse",
						},
					}
				);
			}

			return () => {
				letterTween?.kill();
				copyTween?.kill();
				gsap.killTweensOf(letters);
				gsap.killTweensOf(copyItems);
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			id="leadx"
			ref={rootRef}
			className="relative z-1 w-full overflow-hidden bg-background">
			{/* Section eyebrow + title (SectionTitle handles the glyph dust reveal). */}
			<SectionTitle
				eyebrow={eyebrow}
				title={title}
				className="max-w-3xl"
			/>
			{/* Premium editorial body — bold, different UI style from other programme sections. */}
			<div className="mt-[clamp(48px,6vw,80px)] grid items-center gap-[clamp(32px,6vw,64px)] lg:grid-cols-12">
				{/* Left column: oversized LEADX visual + tagline. */}
				<div className="relative min-w-0 lg:col-span-5">
					{/*
          Image recommendation: professional leadership / team-collaboration photograph.
          Kept blank & commented out — add later.
          <Image
            src="/images/leadx-leadership.jpg"
            alt="Leadership session"
            className="absolute inset-0 w-full h-full object-cover opacity-40 lg:opacity-30"
            priority
          />
          */}

					<div className="relative z-1">
						<span className="inline-block mb-2 font-bold uppercase tracking-[0.22em] text-xs text-brand-gold">
							LeadX Programme
						</span>
						<h2
							aria-label="LeadX"
							className="m-0 whitespace-nowrap text-[clamp(4rem,13vw,9rem)] font-black leading-none tracking-[-0.09em] text-foreground">
							{"LEADX".split("").map((letter, index) => (
								<span
									key={`${letter}-${index}`}
									aria-hidden="true"
									data-leadx-letter=""
									className="inline-block">
									{letter}
								</span>
							))}
						</h2>
						<p className="mt-4 max-w-[44ch] text-[clamp(1rem,1vw,1.25rem)] font-semibold leading-relaxed tracking-[-0.01em] text-foreground-secondary">
							Build better leaders. Build better businesses.
						</p>
					</div>
				</div>

				{/* Right column: description, focus areas, closing statement, CTA. */}
				<div className="grid min-w-0 gap-[clamp(24px,3vw,36px)] lg:col-span-7">
					<div
						data-leadx-copy=""
						className="grid gap-4 border-l-2 border-border pl-[clamp(18px,2.5vw,28px)]">
						{paragraphs.map((paragraph, index) => (
							<Desc key={index} data={paragraph} />
						))}
					</div>

					<div data-leadx-copy="">
						<h3 className="m-0 mb-4 text-[clamp(1.1rem,0.9rem+0.4vw,1.4rem)] font-bold tracking-tight text-slate-50">
							Key Focus Areas
						</h3>
						<ul className="grid max-w-[54ch] list-none gap-3 p-0 text-[clamp(0.95rem,0.85rem+0.3vw,1.1rem)] leading-relaxed text-foreground-secondary">
							{FOCUS_AREAS.map((area) => (
								<li
									key={area}
									data-leadx-copy=""
									className="relative pl-6">
									<span
										aria-hidden="true"
										className="absolute left-0 top-[0.7em] size-1.5 -translate-y-1/2 rounded-full bg-brand-gold"
									/>
									{area}
								</li>
							))}
						</ul>
					</div>


					{/* CTA: Learn More / Join Now. */}
					<div
						data-leadx-copy=""
						className="mt-6 flex flex-col sm:flex-row gap-3">
						<a
							href="/contact"
							className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-brand-blue text-sm font-semibold text-white hover:bg-brand-blue-hover transition-colors">
							Learn More
						</a>
						<a
							href="/contact#enquiry"
							className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border-strong bg-surface text-sm font-semibold text-foreground hover:bg-surface-hover transition-colors">
							Join Now
						</a>
					</div>
				</div>
			</div>
		</Container>
	);
}

export default LeadX;
