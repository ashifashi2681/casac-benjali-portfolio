"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const PROGRAMMES = [
	{
		title: "Million Dollar Salesman",
		description:
			"Develop sales skills, customer engagement, and a high-performance sales mindset.",
		href: "/programmes#million-dollar-salesman",
	},
	{
		title: "LeadX",
		description:
			"Strengthen leadership capabilities and develop the skills to lead people and teams effectively.",
		href: "/programmes#leadx",
	},
	{
		title: "Business Scale-Up Secret",
		description:
			"Explore practical strategies and systems for building and scaling a business.",
		href: "/programmes#scale-up-secret",
	},
	{
		title: "Corporate Training",
		description:
			"Discover customised learning and development programmes for teams and organisations.",
		href: "/programmes#corporate-training",
	},
];

const BOOKS = [
	{
		title: "Peak Performance",
		description:
			"Explore ideas for improving personal and professional performance.",
		href: "/clients-books#peak-performance",
		accent: "#00a3ff",
	},
	{
		title: "Passion to Profit",
		description:
			"Discover perspectives on entrepreneurship, turning passion into opportunities, and creating business value.",
		href: "/clients-books#passion-to-profit",
		accent: "#d99a32",
	},
];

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

function FeaturedProgrammesBooks() {
	const rootRef = useRef(null);
	const detailRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const activeProgramme = PROGRAMMES[activeIndex];

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			const intro = gsap.from(
				root.querySelectorAll("[data-curated-reveal]"),
				{
					y: reducedMotion ? 0 : 24,
					opacity: reducedMotion ? 1 : 0,
					duration: reducedMotion ? 0.01 : 0.72,
					ease: "power3.out",
					stagger: reducedMotion ? 0 : 0.1,
					scrollTrigger: {
						trigger: root,
						start: "top 80%",
						toggleActions: "play none none reverse",
					},
				}
			);
			const chapters = gsap.from(
				root.querySelectorAll("[data-programme-row]"),
				{
					x: reducedMotion ? 0 : -18,
					opacity: reducedMotion ? 1 : 0,
					duration: reducedMotion ? 0.01 : 0.58,
					ease: "power2.out",
					stagger: reducedMotion ? 0 : 0.1,
					scrollTrigger: {
						trigger: root.querySelector("[data-programme-list]"),
						start: "top 78%",
						toggleActions: "play none none reverse",
					},
				}
			);
			return () =>
				[intro, chapters].forEach((tween) => {
					tween.scrollTrigger?.kill();
					tween.kill();
				});
		},
		{ scope: rootRef }
	);

	useGsap(
		() => {
			const detail = detailRef.current;
			if (
				!detail ||
				window.matchMedia("(prefers-reduced-motion: reduce)").matches
			)
				return;
			return gsap.fromTo(
				detail,
				{ x: 18, opacity: 0 },
				{
					x: 0,
					opacity: 1,
					duration: 0.42,
					ease: "power3.out",
					clearProps: "transform,opacity",
				}
			);
		},
		{ scope: detailRef, dependencies: [activeIndex] }
	);

	return (
		<Container
			ref={rootRef}
			aria-labelledby="curated-heading"
			className="relative isolate overflow-hidden bg-[#ecece7] text-[#202725]">
			<div className="relative ">
				<header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.65fr)] lg:items-end">
					<div data-curated-reveal="">
						<p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b6f27]">
							Learn. Grow. Perform.
						</p>
						<h2
							id="curated-heading"
							className="mt-5 max-w-[14ch] text-xxxxl font-extrabold leading-[0.93] tracking-[-0.06em] sm:text-xxxxxl">
							Ideas, Programmes &amp; Books That Move You Forward.
						</h2>
					</div>
					<p
						data-curated-reveal=""
						className="max-w-[50ch] text-base leading-[1.75] text-[#5b6561]">
						Explore business development programmes and books by
						Casac Benjali, designed to encourage stronger
						performance, leadership, entrepreneurial thinking, and
						personal growth.
					</p>
				</header>

				<div className="mt-[clamp(54px,8vw,100px)] grid gap-10 lg:grid-cols-[minmax(11rem,0.3fr)_minmax(0,1.7fr)] lg:gap-14">
					<div
						data-curated-reveal=""
						className="hidden border-r border-[#202725]/15 lg:block">
						<p className="text-[clamp(3.5rem,8vw,8rem)] font-extrabold leading-none tracking-[-0.09em] text-[#202725]/10 [writing-mode:vertical-rl]">
							PROGRAMMES
						</p>
					</div>
					<div>
						<div className="mb-7 flex items-center justify-between border-b border-[#202725]/15 pb-4">
							<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#68736e]">
								Featured programmes
							</p>
							<span className="text-xxs font-semibold uppercase tracking-[0.14em] text-[#9b6f27]">
								Selected highlights / 04
							</span>
						</div>
						<div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(19rem,0.95fr)] lg:items-start lg:gap-16">
							<nav
								data-programme-list=""
								aria-label="Featured programmes"
								className="divide-y divide-[#202725]/15 border-y border-[#202725]/15">
								{PROGRAMMES.map((programme, index) => (
									<button
										key={programme.title}
										type="button"
										aria-pressed={activeIndex === index}
										onClick={() => setActiveIndex(index)}
										data-programme-row=""
										className={`group flex w-full items-center gap-4 py-5 text-left transition-colors duration-300 motion-reduce:transition-none sm:py-6 ${
											activeIndex === index
												? "text-[#202725]"
												: "text-[#7b837f] hover:text-[#3a4440]"
										}`}>
										<span
											className={`text-xs font-bold tabular-nums transition-colors ${
												activeIndex === index
													? "text-[#9b6f27]"
													: "text-[#a7adaa]"
											}`}>
											0{index + 1}
										</span>
										<span className="min-w-0 flex-1 text-md font-bold leading-[1.05] tracking-[-0.035em] sm:text-xl">
											{programme.title}
										</span>
										<span
											aria-hidden="true"
											className={`h-2 w-2 rounded-full transition-colors ${
												activeIndex === index
													? "bg-[#d99a32]"
													: "bg-[#202725]/15 group-hover:bg-[#d99a32]/60"
											}`}
										/>
									</button>
								))}
							</nav>
							<div
								ref={detailRef}
								className="lg:sticky lg:top-24">
								<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b6f27]">
									{String(activeIndex + 1).padStart(2, "0")} /
									Programme focus
								</p>
								<h3 className="mt-5 max-w-[12ch] text-xxxl font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-xxxxl">
									{activeProgramme.title}
								</h3>
								<p className="mt-5 max-w-[40ch] text-base leading-[1.7] text-[#5b6561]">
									{activeProgramme.description}
								</p>
								<Link
									href={activeProgramme.href}
									className="group mt-8 inline-flex items-center gap-3 border-b border-[#202725]/30 pb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#202725] transition-colors duration-300 hover:border-[#9b6f27] hover:text-[#9b6f27] motion-reduce:transition-none">
									Explore Programme <Arrow />
								</Link>
							</div>
						</div>
					</div>
				</div>

				<div className="mt-[clamp(80px,12vw,160px)] bg-[#0b111a] px-[clamp(22px,5vw,56px)] py-[clamp(34px,6vw,72px)] text-[#f5f7fa]">
					<div className="grid gap-10 lg:grid-cols-[minmax(11rem,0.3fr)_minmax(0,1.7fr)] lg:gap-14">
						<div className="hidden border-r border-white/10 lg:block">
							<p className="text-[clamp(3.5rem,8vw,8rem)] font-extrabold leading-none tracking-[-0.09em] text-white/[0.08] [writing-mode:vertical-rl]">
								BOOKS
							</p>
						</div>
						<div>
							<div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
								<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a0a8b6]">
									Featured books
								</p>
								<span className="text-xxs font-semibold uppercase tracking-[0.14em] text-brand-gold">
									Two selected reads
								</span>
							</div>
							<div className="grid gap-4 md:grid-cols-2">
								{BOOKS.map((book, index) => (
									<Link
										key={book.title}
										href={book.href}
										className="group relative overflow-hidden border border-white/10 bg-white/[0.03] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] motion-reduce:transition-none">
										<span
											aria-hidden="true"
											className="absolute -right-3 -top-8 text-[7rem] font-extrabold leading-none tracking-[-0.1em] text-white/[0.045]">
											0{index + 1}
										</span>
										{/* Add verified book cover artwork here when available. */}
										<span
											className="relative block h-1 w-12"
											style={{
												backgroundColor: book.accent,
											}}
										/>
										<p className="relative mt-10 text-xxs font-bold uppercase tracking-[0.2em] text-white/50">
											Casac Benjali / Selected read
										</p>
										<h3 className="relative mt-5 text-xxxl font-extrabold leading-[0.9] tracking-[-0.06em]">
											{book.title}
										</h3>
										<p className="relative mt-5 max-w-[30ch] text-sm leading-[1.7] text-[#a0a8b6]">
											{book.description}
										</p>
										<span className="relative mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors group-hover:text-brand-blue">
											Discover Book <Arrow />
										</span>
									</Link>
								))}
							</div>
						</div>
					</div>
				</div>
				<div
					data-curated-reveal=""
					className="mt-8 flex flex-wrap gap-4">
					<Link
						href="/programmes"
						className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#f5f7fa] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0b111a] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white motion-reduce:transition-none">
						Explore All Programmes <Arrow />
					</Link>
					<Link
						href="/clients-books"
						className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:border-brand-gold hover:text-brand-gold motion-reduce:transition-none">
						Discover All Books <Arrow />
					</Link>
				</div>
			</div>
		</Container>
	);
}

export default FeaturedProgrammesBooks;
