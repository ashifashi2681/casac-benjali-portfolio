"use client";

import { useRef } from "react";
import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { AUTHOR } from "@/data/clientsBooks";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";

const {title, eyebrow, desc} = AUTHOR

const BOOKS = [
	{
		title: "Peak Performance",
		kicker: "Personal & Professional Development",
		description:
			"Unlock your personal and professional potential. A book focused on improving performance and moving towards your peak potential.",
		accentText: "text-brand-blue",
	},
	{
		title: "Passion to Profit",
		kicker: "Entrepreneurship & Business",
		description:
			"Turn passion into meaningful business opportunities. Explore the mindset of entrepreneurship and creating value through business.",
		accentText: "text-brand-gold",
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
			className="relative isolate overflow-hidden bg-background text-foreground">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -right-[16%] top-[12%] h-[min(70vw,760px)] w-[min(70vw,760px)] rounded-full bg-[radial-gradient(circle,rgba(217,154,50,0.16)_0%,rgba(217,154,50,0.045)_38%,transparent_70%)]"
			/>
			<div className="relative mx-auto grid w-full max-w-[72rem] gap-[clamp(46px,6vw,80px)]">
				<div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.7fr)] lg:items-end lg:gap-16">
					<div id="author-publications-heading">
						<SectionTitle
							eyebrow={eyebrow}
							title={title}
							className="[&]:text-foreground [&_p]:text-brand-gold [&_h2]:text-foreground"
						/>
					</div>
					<Desc data={desc} />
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
									className={`grid aspect-[2/3] w-full place-content-center gap-3 overflow-hidden rounded-sm border border-white/10 bg-gradient-to-br from-surface-muted via-surface to-background-deep p-[clamp(16px,3vw,28px)] text-center text-foreground shadow-[20px_25px_38px_rgba(0,0,0,0.42)] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-3 group-hover:[transform:rotateY(-7deg)_rotateX(2deg)] group-hover:shadow-[28px_34px_48px_rgba(0,0,0,0.55)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:[transform:none]`}>
									<p className="m-0 text-sm font-semibold leading-relaxed text-foreground sm:text-base">
										Actual book cover images
									</p>
									<p className="m-0 text-xs leading-relaxed text-slate-600 sm:text-sm">
										Recommended resolution: 1600 × 2400 px per cover (2:3 portrait)
									</p>
								</div>
							</Link>

							<div className="max-w-[35rem]">
								<p
									className={`text-xs font-bold uppercase tracking-[0.18em] ${book.accentText}`}>
									{book.kicker}
								</p>

								<SectionTitle
									className="text-foreground!"
									title={book.title}
									as="h3"
								/>
								<p className="mt-5 max-w-[34ch] text-base leading-[1.7] text-foreground-secondary sm:text-md">
									{book.description}
								</p>
								<GlassButton
									href={`/contact?book=${encodeURIComponent(
										book.title
									)}`}
									variant="link"
									className="mt-10 text-base!">
									Enquire about the book
								</GlassButton>
							</div>
						</article>
					))}
				</div>

				<div
					data-author-closing=""
					className="grid gap-7 border-t border-border-subtle pt-[clamp(32px,5vw,56px)] md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
					<div>
						<p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
							Continue the conversation
						</p>
						<h3 className="mt-3 text-xxl font-extrabold leading-[0.98] tracking-[-0.045em] text-foreground">
							Ready to Explore the Books?
						</h3>
						<p className="mt-4 max-w-[58ch] text-base leading-[1.7] text-foreground-secondary">
							Discover ideas that inspire personal growth,
							stronger performance, and entrepreneurial thinking.
						</p>
					</div>
					<GlassButton variant="priamary" href="/contact?subject=books">
						Purchase / Enquire Now
					</GlassButton>
				</div>
			</div>
		</Container>
	);
}

export default Author;
