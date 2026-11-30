"use client";

import { useRef } from "react";
import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";

const BOOKS = [
	{
		title: "Peak Performance",
		kicker: "Personal & Professional Development",
		description:
			"Unlock your personal and professional potential. A book focused on improving performance and moving towards your peak potential.",
		coverTone: "from-[#18364b] via-[#102431] to-[#08151e]",
		accent: "bg-brand-blue",
		accentText: "text-brand-blue",
		coverNumber: "01",
	},
	{
		title: "Passion to Profit",
		kicker: "Entrepreneurship & Business",
		description:
			"Turn passion into meaningful business opportunities. Explore the mindset of entrepreneurship and creating value through business.",
		coverTone: "from-[#5b3519] via-[#35200f] to-[#1d1109]",
		accent: "bg-brand-gold",
		accentText: "text-brand-gold",
		coverNumber: "02",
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

function Author() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			const intro = gsap.utils.toArray("[data-author-intro]", root);
			const books = gsap.utils.toArray("[data-book]", root);
			const closing = root.querySelector("[data-author-closing]");
			const tweens = [];

			if (intro.length) {
				tweens.push(
					gsap.from(intro, {
						y: reducedMotion ? 0 : 24,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 0.85,
						ease: "power3.out",
						stagger: reducedMotion ? 0 : 0.1,
						scrollTrigger: {
							trigger: root,
							start: "top 76%",
							toggleActions: "play none none reverse",
						},
					})
				);
			}

			if (books.length) {
				tweens.push(
					gsap.from(books, {
						y: reducedMotion ? 0 : 74,
						opacity: reducedMotion ? 1 : 0,
						rotation: reducedMotion ? 0 : -1.5,
						duration: reducedMotion ? 0.01 : 1.15,
						ease: "power4.out",
						stagger: reducedMotion ? 0 : 0.16,
						scrollTrigger: {
							trigger: books[0],
							start: "top 84%",
							toggleActions: "play none none reverse",
						},
					})
				);
			}

			if (closing) {
				tweens.push(
					gsap.from(closing, {
						y: reducedMotion ? 0 : 26,
						opacity: reducedMotion ? 1 : 0,
						duration: reducedMotion ? 0.01 : 0.85,
						ease: "power3.out",
						scrollTrigger: {
							trigger: closing,
							start: "top 88%",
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
			id="author-publications"
			ref={rootRef}
			aria-labelledby="author-publications-heading"
			className="relative isolate overflow-hidden bg-[#eae2d3]  text-[#1d2528]">
				<span
					aria-hidden="true"
					className="pointer-events-none absolute -right-[16%] top-[12%] h-[min(70vw,760px)] w-[min(70vw,760px)] rounded-full bg-[radial-gradient(circle,rgba(217,154,50,0.18)_0%,rgba(217,154,50,0.05)_38%,transparent_70%)]"
				/>
				<div className="relative mx-auto grid w-full max-w-[72rem] gap-[clamp(46px,6vw,80px)]">
					<div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.7fr)] lg:items-end lg:gap-16">
						<div id="author-publications-heading">
							<SectionTitle
								subtitle="Author & Publications"
								title="Books That Turn Experience Into Action"
								className="[&]:text-[#1d2528] [&_p]:text-[#80643c] [&_h2]:text-[#1d2528]"
							/>
						</div>
						<p
							data-author-intro=""
							className="max-w-[39ch] text-base leading-[1.7] text-[#515956] sm:text-md">
							Casac Benjali shares practical insights from
							entrepreneurship, business, and personal performance
							through books designed to inspire growth and
							encourage meaningful action.
						</p>
					</div>

					<div className="grid gap-[clamp(48px,8vw,112px)]">
						{BOOKS.map((book, index) => (
							<article
								key={book.title}
								data-book=""
								className={`group grid items-center gap-8 md:grid-cols-[minmax(13rem,0.72fr)_minmax(0,1fr)] md:gap-[clamp(40px,7vw,112px)] ${
									index === 1
										? "md:ml-[clamp(0px,8vw,120px)]"
										: ""
								}`}>
								<Link
									href={`/contact?book=${encodeURIComponent(
										book.title
									)}`}
									aria-label={`Enquire about ${book.title}`}
									className="relative mx-auto block w-full max-w-[21rem] [perspective:1200px] md:max-w-none">
									<div className="absolute inset-y-[3%] -left-2 w-3 rounded-l-sm bg-[#111a1d]/70 [transform:rotateY(55deg)] [transform-origin:right]" />
									<div
										className={`relative aspect-[3/4.25] overflow-hidden bg-gradient-to-br ${book.coverTone} p-[clamp(22px,3vw,38px)] shadow-[20px_25px_38px_rgba(29,37,40,0.26)] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-3 group-hover:[transform:rotateY(-7deg)_rotateX(2deg)] group-hover:shadow-[28px_34px_48px_rgba(29,37,40,0.32)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:[transform:none]`}>
										{/* Replace this typographic placeholder with the verified cover asset. <img src="/images/books/peak-performance.jpg" alt="Peak Performance by Casac Benjali" className="absolute inset-0 h-full w-full object-cover" /> */}
										<div
											className={`h-1.5 w-14 ${book.accent}`}
										/>
										<p className="mt-8 text-[10px] font-bold uppercase tracking-[0.26em] text-white/55">
											Casac Benjali
										</p>
										<h3 className="mt-auto flex min-h-[8.3rem] items-end text-[clamp(2.15rem,4.3vw,4.35rem)] font-extrabold leading-[0.86] tracking-[-0.065em] text-[#f8f2e8]">
											{book.title}
										</h3>
										<p className="mt-6 border-t border-white/20 pt-3 text-[9px] font-bold uppercase tracking-[0.22em] text-white/60">
											{book.kicker}
										</p>
										<span className="absolute right-5 top-5 text-xs font-bold tracking-widest text-white/35">
											{book.coverNumber}
										</span>
									</div>
								</Link>

								<div className="max-w-[35rem]">
									<p
										className={`text-xs font-bold uppercase tracking-[0.18em] ${book.accentText}`}>
										{book.kicker}
									</p>
									<h3 className="mt-4 text-xxxl font-extrabold leading-[0.95] tracking-[-0.055em] text-[#1d2528]">
										{book.title}
									</h3>
									<p className="mt-5 max-w-[34ch] text-base leading-[1.7] text-[#515956] sm:text-md">
										{book.description}
									</p>
									<Link
										href={`/contact?book=${encodeURIComponent(
											book.title
										)}`}
										className="group mt-8 inline-flex items-center gap-3 border-b border-[#1d2528]/30 pb-2 text-sm font-bold uppercase tracking-[0.14em] text-[#1d2528] transition-colors duration-300 hover:border-brand-gold hover:text-[#75501d] motion-reduce:transition-none">
										Enquire about the book <Arrow />
									</Link>
								</div>
							</article>
						))}
					</div>

					<div
						data-author-closing=""
						className="grid gap-7 border-t border-[#1d2528]/20 pt-[clamp(32px,5vw,56px)] md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
						<div>
							<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#80643c]">
								Continue the conversation
							</p>
							<h3 className="mt-3 text-xxl font-extrabold leading-[0.98] tracking-[-0.045em] text-[#1d2528]">
								Ready to Explore the Books?
							</h3>
							<p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-[#515956]">
								Discover ideas that inspire personal growth,
								stronger performance, and entrepreneurial
								thinking.
							</p>
						</div>
						<Link
							href="/contact?subject=books"
							className="group inline-flex min-h-13 items-center justify-center gap-3 bg-[#1d2528] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#f8f2e8] transition-all duration-300 hover:-translate-y-1 hover:bg-[#75501d] hover:shadow-[0_16px_30px_rgba(117,80,29,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
							Purchase / Enquire Now <Arrow />
						</Link>
					</div>
				</div>
		</Container>
	);
}

export default Author;
