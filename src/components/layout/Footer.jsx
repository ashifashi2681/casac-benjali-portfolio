"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";

const NAVIGATION = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{ label: "Programmes", href: "/programmes" },
	{ label: "Ventures", href: "/ventures" },
	{ label: "Clients & Books", href: "/clients-books" },
	{ label: "Work With Me", href: "/contact" },
];

const EXPLORE = [
	{ label: "Business Consulting", href: "/contact?topic=Consulting#enquiry" },
	{ label: "Coaching", href: "/contact?topic=Coaching#enquiry" },
	{ label: "Sales Performance", href: "/contact?topic=Sales#enquiry" },
	{ label: "Corporate Training", href: "/contact?topic=Training#enquiry" },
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

function Footer() {
	const rootRef = useRef(null);

	useGsap(
		() => {
			const root = rootRef.current;
			if (!root) return;
			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			return gsap.from(root.querySelectorAll("[data-footer-reveal]"), {
				y: reducedMotion ? 0 : 22,
				opacity: reducedMotion ? 1 : 0,
				duration: reducedMotion ? 0.01 : 0.7,
				ease: "power3.out",
				stagger: reducedMotion ? 0 : 0.08,
				scrollTrigger: {
					trigger: root,
					start: "top 88%",
					toggleActions: "play none none reverse",
				},
			});
		},
		{ scope: rootRef }
	);

	return (
		<footer
			ref={rootRef}
			className="relative isolate overflow-hidden bg-[#05080d] px-[clamp(24px,7vw,120px)] pb-8 pt-[clamp(72px,9vw,120px)] text-[#f5f7fa]">
			<span
				aria-hidden="true"
				className="pointer-events-none absolute -right-[12%] -top-[20%] h-[min(48vw,620px)] w-[min(48vw,620px)] rounded-full bg-[radial-gradient(circle,rgba(0,163,255,0.1)_0%,rgba(0,163,255,0.025)_42%,transparent_70%)]"
			/>
			<div className="relative mx-auto max-w-[78rem]">
				<div className="grid gap-12 border-b border-white/10 pb-[clamp(48px,7vw,88px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,0.9fr)] lg:gap-16">
					<div data-footer-reveal="">
						<Link
							href="/"
							className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-brand-blue motion-reduce:transition-none">
							<span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-blue/45 text-xs text-brand-blue">
								CB
							</span>
							<span>Casac Benchalley</span>
						</Link>
						<p className="mt-7 max-w-[34ch] text-md font-semibold leading-[1.35] tracking-[-0.02em] text-[#d9e0e8]">
							Helping people and businesses move forward with
							clarity and purpose.
						</p>
						<Link
							href="/contact#enquiry"
							className="group mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-blue transition-colors hover:text-brand-blue-hover motion-reduce:transition-none">
							Start a conversation <Arrow />
						</Link>
					</div>
					<nav data-footer-reveal aria-label="Footer navigation">
						<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#727e8d]">
							Navigate
						</p>
						<ul className="mt-5 space-y-3">
							{NAVIGATION.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className="text-sm text-[#a0a8b6] transition-colors hover:text-white motion-reduce:transition-none">
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
					<nav data-footer-reveal aria-label="Explore services">
						<p className="text-xs font-bold uppercase tracking-[0.18em] text-[#727e8d]">
							Explore
						</p>
						<ul className="mt-5 space-y-3">
							{EXPLORE.map((item) => (
								<li key={item.label}>
									<Link
										href={item.href}
										className="text-sm text-[#a0a8b6] transition-colors hover:text-white motion-reduce:transition-none">
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
				<div
					data-footer-reveal
					className="flex flex-col gap-6 border-b border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">
					<p className="max-w-[55ch] text-sm leading-relaxed text-[#707b8a]">
						Business growth, leadership development, sales
						performance, coaching, and customised training
						conversations.
					</p>
					<Link
						href="/contact#enquiry"
						className="group inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#d6dee8] transition-colors hover:text-brand-blue motion-reduce:transition-none">
						Discuss your requirements <Arrow />
					</Link>
				</div>
				<div className="flex flex-col gap-4 pt-6 text-xs text-[#697585] sm:flex-row sm:items-center sm:justify-between">
					<p>© Casac Benchalley. All rights reserved.</p>
					<div className="flex items-center gap-5">
						<Link
							href="/contact"
							className="transition-colors hover:text-white motion-reduce:transition-none">
							Contact
						</Link>
						<button
							type="button"
							onClick={() =>
								window.scrollTo({
									top: 0,
									behavior: window.matchMedia(
										"(prefers-reduced-motion: reduce)"
									).matches
										? "auto"
										: "smooth",
								})
							}
							className="group inline-flex items-center gap-2 transition-colors hover:text-white motion-reduce:transition-none">
							Back to top{" "}
							<span
								aria-hidden="true"
								className="transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none">
								↑
							</span>
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
