"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { BOOKS } from "@/data/clientsBooks";
import Desc from "../ui/Desc";

const {title,eyebrow,desc} = BOOKS

const BOOKSS = [
	{
		number: "01",
		title: "Peak Performance",
		headline: "Unlock Your Potential. Perform at Your Best.",
		description:
			"Explore personal and professional performance with ideas focused on reaching your peak potential.",
		coverClass: "from-[#153d5a] via-[#0c2334] to-[#07131e]",
		accentClass: "bg-brand-blue",
		accentTextClass: "text-brand-blue",
	},
	{
		number: "02",
		title: "Passion to Profit",
		headline: "Turn Your Passion Into Possibility.",
		description:
			"Discover a practical perspective on transforming passion into business opportunities and creating value through entrepreneurship.",
		coverClass: "from-[#71451e] via-[#3e260f] to-[#1d1108]",
		accentClass: "bg-brand-gold",
		accentTextClass: "text-brand-gold",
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

function BookCover({ book, active, compact = false }) {
	return (
		<div
			className={`relative flex aspect-[3/4.22] flex-col overflow-hidden bg-gradient-to-br ${book.coverClass} p-[clamp(20px,3vw,38px)] shadow-[0_30px_55px_rgba(0,0,0,0.48)]`}>
			{/* Replace this placeholder with the verified front-cover asset. <img src="/images/books/peak-performance.jpg" alt="Peak Performance by Casac Benjali" className="absolute inset-0 h-full w-full object-cover" /> */}
			<div
				aria-hidden="true"
				className="absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(255,255,255,0.15),transparent_30%)]"
			/>
			<div className={`relative h-1.5 w-14 ${book.accentClass}`} />
			<p className="relative mt-7 text-[9px] font-bold uppercase tracking-[0.28em] text-white/55">
				Casac Benjali
			</p>
			<h3
				className={`relative mt-auto flex ${
					compact
						? "min-h-[6rem] text-[clamp(1.75rem,8vw,2.7rem)]"
						: "min-h-[8.4rem] text-[clamp(2.1rem,4.3vw,4.1rem)]"
				} items-end font-extrabold leading-[0.86] tracking-[-0.065em] text-[#f5f7fa]`}>
				{book.title}
			</h3>
			<div className="relative mt-6 flex items-center justify-between border-t border-white/20 pt-3">
				<span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">
					Selected Read
				</span>
				<span
					className={`text-xs font-bold ${
						active ? "text-white" : "text-white/55"
					}`}>
					{book.number}
				</span>
			</div>
		</div>
	);
}

function Books() {
	const rootRef = useRef(null);
	const mobileTrackRef = useRef(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const activeBook = BOOKSS[activeIndex];

	const selectBook = (index) => {
		setActiveIndex(index);
		mobileTrackRef.current?.children[index]?.scrollIntoView({
			behavior: "smooth",
			block: "nearest",
			inline: "center",
		});
	};

	const handleMobileScroll = (event) => {
		const track = event.currentTarget;
		const nextIndex = track.scrollLeft > track.clientWidth * 0.35 ? 1 : 0;
		if (nextIndex !== activeIndex) setActiveIndex(nextIndex);
	};

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			const scene = root.querySelector("[data-orbit-scene]");
			const reveal = gsap.utils.toArray("[data-books-reveal]", root);
			const tweens = [];

			if (reveal.length)
				tweens.push(
					gsap.from(reveal, {
						y: reducedMotion ? 0 : 30,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 0.9,
						ease: "power3.out",
						stagger: reducedMotion ? 0 : 0.12,
						scrollTrigger: {
							trigger: root,
							start: "top 76%",
							toggleActions: "play none none reverse",
						},
					})
				);
			if (scene && !reducedMotion)
				tweens.push(
					gsap.fromTo(
						scene,
						{ xPercent: -3 },
						{
							xPercent: 3,
							ease: "none",
							scrollTrigger: {
								trigger: root,
								start: "top bottom",
								end: "bottom top",
								scrub: 0.8,
							},
						}
					)
				);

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
			id="books"
			ref={rootRef}
			aria-labelledby="books-heading"
			className="relative isolate overflow-hidden bg-background">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute left-1/2 top-[29%] h-[min(48vw,650px)] w-[min(48vw,650px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.2)_0%,rgba(11,45,69,0.23)_36%,transparent_70%)] blur-xl"
			/>
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]"
			/>

			<div className="relative mx-auto grid w-full max-w-[72rem] gap-[clamp(48px,6vw,80px)]">
				<div className="grid gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(22rem,0.65fr)] lg:items-end lg:gap-16">
					<div id="books-heading">
						<SectionTitle
							eyebrow={eyebrow}
							title={title}
						/>
					</div>
				<Desc data={desc}/>
				</div>

				<div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(23rem,1fr)] lg:items-center lg:gap-[clamp(48px,8vw,120px)]">
					<div data-books-reveal="" className="order-2 lg:order-1">
						<p
							className={`text-xs font-bold uppercase tracking-[0.2em] ${activeBook.accentTextClass}`}>
							{activeBook.number} — Featured book
						</p>
						<h3
							aria-live="polite"
							className="mt-4 text-xxxl font-extrabold leading-[0.94] tracking-[-0.055em] text-foreground">
							{activeBook.title}
						</h3>
						<p className="mt-5 max-w-[27ch] text-lg font-semibold leading-[1.3] tracking-[-0.025em] text-foreground-secondary">
							{activeBook.headline}
						</p>
						<p className="mt-5 max-w-[40ch] text-base leading-[1.7] text-foreground-secondary">
							{activeBook.description}
						</p>
						<Link
							href={`/contact?book=${encodeURIComponent(
								activeBook.title
							)}`}
							className="group mt-8 inline-flex items-center gap-3 border-b border-foreground/30 pb-2 text-sm font-bold uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:border-brand-blue hover:text-brand-blue motion-reduce:transition-none">
							Explore Book <Arrow />
						</Link>
						<div
							className="mt-10 flex items-center gap-3"
							aria-label="Choose a featured book">
							{BOOKSS.map((book, index) => (
								<button
									key={book.title}
									type="button"
									aria-pressed={activeIndex === index}
									aria-label={`Show ${book.title}`}
									onClick={() => selectBook(index)}
									className={`inline-flex h-11 w-11 items-center justify-center rounded-full border text-xs font-bold tracking-wider transition-all duration-300 motion-reduce:transition-none ${
										activeIndex === index
											? "border-brand-blue bg-brand-blue text-background shadow-[0_0_22px_rgba(0,163,255,0.3)]"
											: "border-border-strong bg-surface/55 text-foreground-secondary hover:border-foreground-secondary hover:text-foreground"
									}`}>
									{book.number}
								</button>
							))}
						</div>
					</div>

					<div data-books-reveal="" className="order-1 lg:order-2">
						{/* Desktop: layered orbit with deliberate, restrained depth. */}
						<div
							data-orbit-scene=""
							className="relative mx-auto hidden h-[clamp(420px,50vw,590px)] w-full max-w-[42rem] [perspective:1600px] md:block">
							<span
								aria-hidden="true"
								className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-blue/15"
							/>
							{BOOKSS.map((book, index) => {
								const isActive = activeIndex === index;
								return (
									<Link
										key={book.title}
										href={`/contact?book=${encodeURIComponent(
											book.title
										)}`}
										aria-label={`Explore ${book.title}`}
										className={`absolute top-1/2 block w-[clamp(190px,23vw,285px)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
											isActive
												? "left-[43%] z-20 -translate-x-1/2 -translate-y-1/2 scale-100 opacity-100 [transform:rotateY(-7deg)_rotateZ(-2deg)]"
												: "left-[67%] z-10 -translate-x-1/2 -translate-y-[43%] scale-[0.72] opacity-55 blur-[1px] [transform:rotateY(-18deg)_rotateZ(7deg)] hover:opacity-80"
										}`}>
										<BookCover
											book={book}
											active={isActive}
										/>
									</Link>
								);
							})}
						</div>

						{/* Mobile: native horizontal swipe with snap points. */}
						<div
							ref={mobileTrackRef}
							onScroll={handleMobileScroll}
							className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-5 [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden">
							{BOOKSS.map((book, index) => (
								<Link
									key={book.title}
									href={`/contact?book=${encodeURIComponent(
										book.title
									)}`}
									aria-label={`Explore ${book.title}`}
									className={`w-[min(75vw,20rem)] shrink-0 snap-center transition-opacity duration-300 ${
										activeIndex === index
											? "opacity-100"
											: "opacity-50"
									}`}>
									<BookCover
										book={book}
										active={activeIndex === index}
										compact
									/>
								</Link>
							))}
						</div>
					</div>
				</div>

				<div
					data-books-reveal=""
					className="grid gap-6 border-t border-border-subtle pt-[clamp(32px,5vw,52px)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
					<p className="text-xl font-extrabold leading-[1.05] tracking-[-0.04em] text-foreground">
						Read with Purpose. Think with Clarity. Take Action.
					</p>
					<Link
						href="/contact?subject=books"
						className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-brand-blue bg-brand-blue px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-background transition-all duration-300 hover:-translate-y-1 hover:bg-brand-blue-hover hover:shadow-[0_16px_30px_rgba(0,163,255,0.22)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
						View All Books / Enquire Now <Arrow />
					</Link>
				</div>
			</div>
		</Container>
	);
}

export default Books;
