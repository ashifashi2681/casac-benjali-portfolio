"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { ENTERPRENAUR } from "@/data/venture";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";

const { title, eyebrow, desc } = ENTERPRENAUR;


const CTA_HREF = "#ventures";
const CTA_PRIMARY = "Explore My Ventures";

const VENTURES = [
	{
		name: "Sanme Deco",
		descriptor: "Founder & CEO",
		description:
			"A business consulting and ventures company founded and led by Casac Benchalley.",
		href: "#",
	},
	{
		name: "Benchalley Business School",
		descriptor: "Business education and development",
		description:
			"Business education and development programmes for professionals and entrepreneurs.",
		href: "#",
	},
	{
		name: "Future Academy",
		descriptor: "Education and professional development",
		description:
			"Education and professional development programmes across disciplines.",
		href: "#",
	},
	{
		name: "Canbis Consulting, Qatar",
		descriptor: "Business consulting",
		description:
			"Business consulting services supporting organisations in Qatar and beyond.",
		href: "#",
	},
	{
		name: "Transbiz Consulting",
		descriptor: "Business growth and transformation",
		description:
			"Business growth and transformation advisory for scaling organisations.",
		href: "#",
	},
	{
		name: "Travel & Holidays",
		descriptor: "Travel and tourism",
		description:
			"Travel and tourism services for leisure and business travellers.",
		href: "#",
	},
	{
		name: "Travel & Dubai",
		descriptor: "Dubai-focused travel services",
		description:
			"Dubai-focused travel services connecting visitors with the city's experiences.",
		href: "#",
	},
	{
		name: "Benarc & Benfexal",
		descriptor: "Business ventures",
		description: "",
		href: "#",
	},
];

function Entrepreneur() {
	const rootRef = useRef(null);
	const stageRef = useRef(null);
	const galleryRef = useRef(null);
	const trackRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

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

			const media = gsap.matchMedia();
			media.add(
				"(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
				() => {
					const stage = stageRef.current;
					const gallery = galleryRef.current;
					const track = trackRef.current;
					if (!stage || !gallery || !track) return;

					const getTravelDistance = () =>
						Math.max(0, track.scrollWidth - gallery.clientWidth);

					const horizontalTween = gsap.to(track, {
						x: () => -getTravelDistance(),
						ease: "none",
						scrollTrigger: {
							trigger: stage,
							start: "top top",
							end: () => `+=${getTravelDistance()}`,
							pin: stage,
							scrub: 0.8,
							anticipatePin: 1,
							invalidateOnRefresh: true,
							onUpdate: (self) => {
								const nextIndex = Math.round(
									self.progress * (VENTURES.length - 1)
								);
								setActiveIndex((current) =>
									current === nextIndex ? current : nextIndex
								);
							},
						},
					});

					return () => {
						horizontalTween.scrollTrigger?.kill();
						horizontalTween.kill();
					};
				}
			);

			return () => {
				narrativeTween?.kill();
				gsap.killTweensOf(narrativeItems);
				media.revert();
			};
		},
		{ scope: rootRef }
	);

	const handleGalleryScroll = () => {
		const gallery = galleryRef.current;
		if (!gallery) return;

		const galleryBounds = gallery.getBoundingClientRect();
		const center = galleryBounds.left + gallery.clientWidth / 2;
		const panels = [...gallery.querySelectorAll("[data-venture-panel]")];
		const nextIndex = panels.reduce((closestIndex, panel, index) => {
			const closest = panels[closestIndex];
			const distance = Math.abs(
				panel.getBoundingClientRect().left + panel.offsetWidth / 2 - center
			);
			const closestDistance = Math.abs(
				closest.getBoundingClientRect().left + closest.offsetWidth / 2 - center
			);
			return distance < closestDistance ? index : closestIndex;
		}, 0);

		setActiveIndex((current) =>
			current === nextIndex ? current : nextIndex
		);
	};

	return (
		<Container
			id="ventures"
			ref={rootRef}
			className="relative z-1 bg-background text-foreground">
			{/* Subtle brand-accent glow behind the gallery — immersive dark canvas. */}
			<div
				className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[min(700px,100vw)] w-[min(700px,100vw)] -translate-x-1/2 rounded-full bg-brand-blue/5 blur-[128px]"
				aria-hidden="true"
			/>

			{/* Editorial headline */}
			<SectionTitle eyebrow={eyebrow} title={title} align="center" />

			<div
				ref={stageRef}
				className="mx-auto mt-[clamp(48px,7vw,88px)] grid w-full max-w-[80rem] gap-[clamp(40px,7vw,80px)] lg:grid-cols-12">
				{/* LEFT — editorial introduction */}
				<div
					data-reveal=""
					className="grid min-w-0 content-center gap-[clamp(24px,4vw,40px)] lg:col-span-5">
					<Desc data={desc} />
					<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
					
				</div>

				{/* RIGHT — horizontal venture gallery */}
				<div className="flex min-w-0 flex-col lg:col-span-7">
					<p
						data-reveal=""
						className="m-0 mb-6 text-xs font-bold uppercase tracking-[0.16em] text-foreground-secondary">
						Business Ventures
					</p>
					<div className="relative flex-1">
						<div
							ref={galleryRef}
							onScroll={handleGalleryScroll}
							className="w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain pb-6 lg:overflow-hidden lg:snap-none motion-reduce:lg:overflow-x-auto motion-reduce:lg:snap-x motion-reduce:lg:snap-mandatory">
							<div
								ref={trackRef}
								className="flex w-max min-w-full items-stretch gap-4 sm:gap-6">
								{VENTURES.map((v, i) => (
									<article
										key={v.name}
										data-venture-panel=""
										className={`flex min-h-[280px] w-[min(82vw,320px)] shrink-0 snap-start flex-col rounded-2xl border border-border-subtle bg-surface p-6 transition-colors duration-300 lg:w-[320px] ${
											activeIndex === i
												? "border-brand-blue bg-surface/80 shadow-[0_0_30px_rgba(0,163,255,0.2)]"
												: "hover:border-border-strong hover:bg-surface-hover"
										}`}>
										<span className="mb-2 block text-[clamp(0.8rem,0.7rem+0.2vw,0.95rem)] font-bold uppercase tracking-wider text-brand-blue">
											{v.descriptor}
										</span>
										<h3 className="m-0 mb-3 text-[clamp(1.25rem,2vw,1.75rem)] font-extrabold leading-tight tracking-[-0.01em] text-foreground">
											{v.name}
										</h3>
										{v.description && (
											<p className="m-0 text-[clamp(0.85rem,0.8rem+0.15vw,1rem)] leading-relaxed text-foreground-secondary/80">
												{v.description}
											</p>
										)}
									</article>
								))}
							</div>
						</div>
						{/* Horizontal scroll hint */}
						<div className="mt-4 text-right text-xs font-semibold text-foreground-tertiary lg:text-left">
							↳ Scroll down or swipe to explore
						</div>
					</div>
				</div>
			</div>

			<div className="mx-auto mt-[clamp(48px,6vw,80px)] grid aspect-[4/3] min-h-56 w-full max-w-[56rem] place-content-center justify-self-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900">
				<p className="m-0 text-base font-semibold leading-relaxed">
					Casac in a professional business environment
				</p>
				<p className="m-0 text-sm leading-relaxed text-slate-600">
					Recommended image resolution: 1600 × 1200 px (4:3 landscape)
				</p>
			</div>

			{/* Image placeholder — genuine venture photographs can be added later as
           small supporting images on individual panels; avoid generic stock images. */}
			{/*
        <div className="absolute right-[-8%] bottom-[-8%] lg:right-[-4%] lg:bottom-[-4%] w-[clamp(200px,25vw,480px)] h-[clamp(200px,25vw,480px)] -z-10 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl">
          <img
            src="/images/entrepreneur-ventures.svg"
            alt="Venture gallery visual"
            className="w-full h-full object-contain p-4"
            loading="lazy"
            decoding="async"
          />
        </div>
      */}
		</Container>
	);
}

export default Entrepreneur;
