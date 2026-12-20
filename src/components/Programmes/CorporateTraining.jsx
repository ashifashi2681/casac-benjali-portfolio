"use client";

import { useRef } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap, ScrollTrigger } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { CORPORATE_TRAINING } from "@/data/programmes";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";
import PlainCard from "../ui/cards/PlainCard";
import ImageContainer from "../ui/ImageContainer";
import { PiHandshake, PiLightbulbFilament, PiPlantLight, PiRocketLaunchDuotone, PiTargetDuotone, PiTrendUp } from "react-icons/pi";

const { title, eyebrow, desc } = CORPORATE_TRAINING;

const CTA_HREF = "#corporate-training";
const CTA_PRIMARY = "Request Corporate Training";

const MODULES = [
	{
		number: "01",
		title: "Leadership Development",
		icon: <PiTrendUp />,
		description:
			"Equip managers and emerging leaders with the mindset, decision-making frameworks, and people skills to lead high-performing teams.",
	},
	{
		number: "02",
		title: "Sales & Customer Engagement",
		icon: <PiHandshake />,
		description:
			"Practical selling techniques, consultative conversations, and customer retention strategies tailored to your market and sales cycle.",
	},
	{
		number: "03",
		title: "Team Performance",
		icon: <PiTargetDuotone />,
		description:
			"Build alignment, accountability, and collaboration across functions so teams deliver consistent results under pressure.",
	},
	{
		number: "04",
		title: "Business Strategy",
		icon: <PiLightbulbFilament />,
		description:
			"Strategic planning sessions that clarify vision, prioritise initiatives, and translate goals into executable roadmaps.",
	},
	{
		number: "05",
		title: "Entrepreneurship",
		icon: <PiRocketLaunchDuotone />,
		description:
			"From validating ideas to scaling operations — frameworks and mentorship for founders building ventures from the ground up.",
	},
	{
		number: "06",
		title: "Personal Development",
		icon: <PiPlantLight />,
		description:
			"Communication, time management, and resilience training that helps individuals perform at their best every day.",
	},
];

function CorporateTraining() {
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
			 * Training module cards — staggered reveal as the section
			 * enters the viewport, each lifting into place.
			 */
			const cards = gsap.utils.toArray("[data-module-card]", root);
			let cardsTween;
			if (cards.length) {
				cardsTween = gsap.fromTo(
					cards,
					{ y: 40, opacity: 0 },
					{
						y: 0,
						opacity: 1,
						duration: reducedMotion ? 0.01 : 0.9,
						ease: "power3.out",
						stagger: reducedMotion ? 0 : 0.12,
						scrollTrigger: {
							trigger: root,
							start: "top 80%",
							toggleActions: "play none none reverse",
						},
					}
				);
			}
			return () => {
				narrativeTween?.kill();
				cardsTween?.kill();
				gsap.killTweensOf(narrativeItems);
				gsap.killTweensOf(cards);
			};
		},
		{ scope: rootRef }
	);

	return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background text-foreground">
			{/* Eyebrow + title — SectionTitle handles the premium glyph-dust reveal. */}
			<SectionTitle
				eyebrow={eyebrow}
				title={title}
				className="max-w-3xl"
			/>

			{/* Headline + description at top */}
			<div className="mx-auto my-[clamp(64px,8vw,120px)] grid w-full max-w-[80rem] gap-[clamp(32px,6vw,64px)]">
				<div className="col-span-12 lg:col-span-10 grid gap-[clamp(16px,2.5vw,28px)]">
					<Desc data={desc} />
				</div>
			</div>
			<ImageContainer
				src={"/images/programs/pr 7-1920x1080.jpeg"}
				alt={"Corporate training session with Casac presenting"}
				aspectRatio="16/9"
				side={"bottom"}
				className="mb-6"
			/>
			{/* Six interactive training modules in a structured grid */}
			<div className="mx-auto grid gap-[clamp(24px,4vw,48px)] sm:grid-cols-2 lg:grid-cols-3">
				{MODULES.map((module) => (
					<PlainCard
						key={module.number}
						data-module-card=""
						className="group relative transition-all duration-300 hover:-translate-y-2">
						<div className="flex justify-between items-center gap-4">
							<span className="flex items-center justify-center w-10 h-10 rounded-xl border border-brand-blue/20 bg-brand-blue/5 text-brand-blue font-mono font-bold text-sm tracking-tighter">
								{module.number}
							</span>
							<span
								aria-hidden="true"
								className="text-[clamp(1.5rem,2vw,2.25rem)] select-none transition-transform duration-300 group-hover:scale-110">
								{module.icon}
							</span>
						</div>
						<h3
							data-reveal=""
							className="mt-2 m-0 text-md font-semibold leading-tight tracking-[-0.01em] text-foreground group-hover:text-brand-blue transition-colors">
							{module.title}
						</h3>
						<p className="mt-3 text-[clamp(0.85rem,0.8rem+0.15vw,0.95rem)] leading-relaxed text-foreground-secondary/80 opacity-0 max-h-0 overflow-hidden transition-[opacity,max-height] duration-300 group-hover:opacity-100 group-hover:max-h-[6rem]">
							{module.description}
						</p>
					</PlainCard>
				))}
			</div>

			{/* Closing — tagline + CTA */}
			<div className="mt-[clamp(48px,6vw,80px)] text-center">
				<GlassButton href={CTA_HREF}>{CTA_PRIMARY}</GlassButton>
			</div>
		</Container>
	);
}

export default CorporateTraining;
