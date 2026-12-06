"use client";
import SectionTitle from "../ui/SectionTitle";
import { EXPERTISE } from "@/data/home";
import Desc from "../ui/Desc";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { usePinnedSteps } from "@/hooks/usePinnedSteps";
import GlassButton from "../ui/GlassButton/GlassButton";
import Container from "../ui/Container";

const EXPERTIS = [
	{
		num: "01",
		title: "Strategic Consultant",
		tagline: "Strategy That Moves Businesses Forward",
		description:
			"Casac Benchalley helps businesses identify opportunities, address critical challenges, improve operational efficiency, and develop practical strategies for sustainable growth.",
		focus: [
			"Business Strategy",
			"Growth Strategy",
			"Business Performance",
			"Operational Efficiency",
			"Organisational Development",
		],
		tint: "rgba(120, 160, 255, 0.08)",
	},
	{
		num: "02",
		title: "Performance Business Coach",
		tagline: "Transforming Potential Into Performance",
		description:
			"Through structured business coaching, Casac Benchalley helps entrepreneurs and business professionals strengthen their strategic thinking, leadership capabilities, personal effectiveness, and execution.",
		focus: [
			"Entrepreneurship",
			"Business Strategy",
			"Leadership",
			"Personal Development",
			"Business Growth",
			"Performance",
		],
		tint: "rgba(255, 180, 110, 0.08)",
	},
	{
		num: "03",
		title: "Sales Coach",
		tagline: "Turning Sales Teams Into Peak Performers",
		description:
			"With professional roots in sales, Casac Benchalley brings practical sales experience to coaching individuals and teams to improve their sales capabilities, customer engagement, conversion, productivity, and revenue performance.",
		focus: [
			"Sales Performance",
			"Sales Strategy",
			"Customer Engagement",
			"Conversion Improvement",
			"Negotiation",
			"High-Performance Selling",
		],
		tint: "rgba(130, 235, 190, 0.08)",
	},
	{
		num: "04",
		title: "Leadership Coach",
		tagline: "Developing Leaders Who Create Impact",
		description:
			"Casac Benchalley works with business leaders, managers, and management teams to strengthen leadership capabilities, build high-performing teams, make better decisions, and improve organisational performance.",
		focus: [
			"Leadership Mindset",
			"Team Building",
			"People Management",
			"Decision Making",
			"Communication",
			"Strategic Leadership",
		],
		tint: "rgba(190, 140, 255, 0.08)",
	},
	{
		num: "05",
		title: "Serial Entrepreneur",
		tagline: "Building Businesses Through Execution",
		description:
			"Beyond consulting and coaching, Casac Benchalley brings hands-on entrepreneurial experience from building and managing businesses across multiple industries.",
		focus: [
			"Entrepreneurship",
			"Business Development",
			"Execution",
			"Business Growth",
			"Strategic Thinking",
		],
		tint: "rgba(255, 130, 150, 0.08)",
	},
	{
		num: "06",
		title: "Global Trainer",
		tagline: "Developing People. Strengthening Performance.",
		description:
			"Casac Benchalley delivers customised training and development programmes for entrepreneurs, sales professionals, business leaders, teams, and organisations, designed around specific business objectives, people capabilities, and performance requirements.",
		focus: [
			"Leadership",
			"Sales",
			"Entrepreneurship",
			"Team Performance",
			"Business Strategy",
			"Personal Development",
		],
		tint: "rgba(240, 220, 130, 0.08)",
	},
];

const TOTAL = EXPERTIS.length;

function MyExpertise() {
	const revealRef = useScrollAnimation({
		type: "reveal",
		duration: 1.5,
		once: false,
	});

	const rootRef = usePinnedSteps({
		numbers: EXPERTIS.map((item) => item.num),
	});

	/*
	 * Closing statement.
	 */
	const outroRef = useScrollAnimation({
		type: "reveal",
		duration: 1,
		y: 56,
		ease: "expo.out",
		start: "top 82%",
		once: false,
	});

	return (
		<Container ref={rootRef} className="relative bg-background text-foreground">
			<div className="mx-auto grid w-full max-w-[72rem] gap-[clamp(36px,5vw,64px)]">
				<SectionTitle
					eyebrow={EXPERTISE.eybrow}
					title={EXPERTISE.title}
				/>

				<div className="grid gap-6">
					<SectionTitle as="h6" title={EXPERTISE.subTitle} />
					<div
						ref={revealRef}
						className="grid gap-5 text-[clamp(0.95rem,0.85rem+0.35vw,1.15rem)] leading-[1.7] text-slate-400">
						<Desc data={EXPERTISE.desc} />
					</div>
				</div>
			</div>

			<div data-stage-scroll="" className="relative h-[700vh]">
				<div className="sticky top-0 h-screen overflow-hidden">
					{/* per-step background tint layers */}
					{EXPERTIS?.map((item, i) => (
						<span
							data-tint=""
							aria-hidden="true"
							key={`tint-${item.num}`}
							className="pointer-events-none absolute inset-0 transition-opacity duration-500"
							style={{
								background: `radial-gradient(circle at 50% 42%, ${item.tint} 0%, transparent 62%)`,
								opacity: i === 0 ? 1 : 0,
							}}
						/>
					))}

					<div className="relative z-1 mx-auto grid h-full w-full max-w-[80rem] content-center px-[clamp(24px,7vw,120px)]">
						{EXPERTIS?.map((item, i) => (
							<div
								data-layer=""
								key={item.num}
								className="absolute inset-[clamp(24px,7vw,120px)] grid grid-cols-1 items-center gap-[clamp(28px,4vw,64px)] transition-opacity duration-500 lg:grid-cols-[auto_minmax(0,1fr)_auto]"
								style={{
									opacity: i === 0 ? 1 : 0,
									pointerEvents: i === 0 ? "auto" : "none",
								}}>
								{/* left — large animated number */}
								<p
									aria-hidden="true"
									className="m-0 hidden bg-gradient-to-b from-white/85 to-white/20 bg-clip-text text-[clamp(6rem,14vw,15rem)] font-extrabold leading-none tracking-[-0.06em] text-transparent select-none lg:block">
									{item.num}
								</p>

								{/* center — title + description */}
								<div className="grid gap-5">
									<p className="m-0 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 lg:hidden">
										{item.num} — {item.title}
									</p>
									<h4 className="m-0 text-[clamp(1.7rem,1.2rem+2.2vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-slate-50">
										{item.tagline}
									</h4>
									<p className="m-0 max-w-56ch text-[clamp(0.95rem,0.85rem+0.3vw,1.1rem)] leading-[1.7] text-slate-400">
										{item.description}
									</p>
								</div>

								{/* right — core focus keywords */}
								<ul className="flex flex-wrap gap-2 lg:grid lg:max-w-52 lg:gap-2.5">
									{item.focus.map((keyword) => (
										<li
											key={keyword}
											className="rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-[0.7rem] font-semibold tracking-wide text-slate-300">
											{keyword}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>

					{/* progress indicator 01 / 06 */}
					<div className="absolute bottom-[clamp(24px,5vw,56px)] left-[clamp(24px,7vw,120px)] right-[clamp(24px,7vw,120px)] z-2 grid gap-3">
						<div className="flex items-baseline justify-between text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
							<span>
								<span data-progress-current="">
									{EXPERTIS[0].num}
								</span>
								<span aria-hidden="true"> / </span>
								<span>{EXPERTIS[TOTAL - 1].num}</span>
							</span>
							<span className="hidden sm:inline">
								Scroll to explore
							</span>
						</div>
						<div className="h-px w-full overflow-hidden bg-white/15">
							<div
								data-progress-fill=""
								className="h-full w-full origin-left scale-x-0 bg-white"
							/>
						</div>
					</div>
				</div>
			</div>

			{/*
			 * ------------------------------------------------------------------
			 * CLOSING STATEMENT + LINKS
			 * ------------------------------------------------------------------
			 */}
			<div>
				<div
					ref={outroRef}
					data-outro=""
					className="mx-auto grid w-full max-w-[72rem] items-center gap-[clamp(28px,4vw,48px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
					<div className="grid aspect-[4/5] w-full max-w-[24rem] place-content-center justify-self-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900 lg:justify-self-start">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Professional portrait of Casac in a business environment
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1200 × 1500 px (4:5 portrait)
						</p>
					</div>

					<div className="grid gap-5">
						<p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
							Expertise That Connects Strategy With Execution
						</p>
						<h4 className="m-0 text-[clamp(1.4rem,1rem+1.8vw,2.8rem)] font-bold leading-[1.1] tracking-[-0.02em] text-slate-50">
							<span className="text-slate-400">
								Better Thinking
							</span>

							<span
								aria-hidden="true"
								className="mx-3 text-slate-600">
								→
							</span>

							<span className="text-slate-400">
								Better Decisions
							</span>

							<span
								aria-hidden="true"
								className="mx-3 text-slate-600">
								→
							</span>

							<span className="text-slate-400">
								Better Performance
							</span>

							<span
								aria-hidden="true"
								className="mx-3 text-slate-600">
								→
							</span>

							<span>Better Business Growth</span>
						</h4>
					</div>

					<div className="flex flex-wrap items-center gap-x-8 gap-y-4">
						<GlassButton variant="primary">
							Explore Services
						</GlassButton>
						<GlassButton>
							Work With Me
						</GlassButton>
					</div>
				</div>
			</div>
		</Container>
	);
}

export default MyExpertise;
