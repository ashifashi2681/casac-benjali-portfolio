"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navItems = [
	{ label: "Home", href: "/" },
	{ label: "About", href: "/about" },
	{ label: "Programmes", href: "/programmes" },
	{ label: "Ventures", href: "/ventures" },
	{ label: "Clients & Books", href: "/clients-books" },
	{ label: "Work With Me", href: "/contact" },
];

function MobileHeader() {
	const pathname = usePathname();
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		setIsOpen(false);
	}, [pathname]);

	useEffect(() => {
		if (!isOpen) return undefined;

		const closeOnEscape = (event) => {
			if (event.key === "Escape") setIsOpen(false);
		};
		window.addEventListener("keydown", closeOnEscape);
		return () => window.removeEventListener("keydown", closeOnEscape);
	}, [isOpen]);

	const isActive = (href) => {
		const normalizedPathname = pathname?.replace(/\/+$/, "") || "/";
		return href === "/" ? normalizedPathname === "/" : normalizedPathname === href;
	};

	return (
		<header className="fixed inset-x-0 top-3 z-50 px-4 md:hidden">
			<div className="mx-auto max-w-lg">
				<div className="relative isolate overflow-hidden rounded-[1.65rem] border border-white/25 bg-gradient-to-br from-brand-blue/95 to-brand-blue-dark/95 text-foreground-on-brand shadow-[0_18px_55px_rgba(0,124,194,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-2xl">
					<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(255,255,255,0.22),transparent_48%)]" />
					<div className="relative flex min-h-14 items-center justify-between gap-4 px-4">
						<Link
							className="block w-32 shrink-0"
							href="/"
							aria-label="Casac Benchalley home">
							<Image
								src="/logo.png"
								width={713}
								height={252}
								alt="Casac Benchalley"
								className="block h-auto w-full drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] drop-shadow-[0_2px_4px_rgba(0,20,40,0.45)]"
								priority
							/>
						</Link>
						<button
							type="button"
							className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
							aria-expanded={isOpen}
							aria-controls="mobile-primary-navigation"
							aria-label={
								isOpen
									? "Close navigation menu"
									: "Open navigation menu"
							}
							onClick={() => setIsOpen((open) => !open)}>
							<svg
								aria-hidden="true"
								viewBox="0 0 24 24"
								fill="none"
								className="size-5"
								stroke="currentColor"
								strokeWidth="1.8"
								strokeLinecap="round">
								{isOpen ? (
									<path d="m6 6 12 12M18 6 6 18" />
								) : (
									<path d="M4 7h16M4 12h16M4 17h16" />
								)}
							</svg>
						</button>
					</div>

					<div
						id="mobile-primary-navigation"
						className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
							isOpen
								? "grid-rows-[1fr] opacity-100"
								: "grid-rows-[0fr] opacity-0"
						}`}
						aria-hidden={!isOpen}>
						<div className="overflow-hidden">
							<nav
								aria-label="Primary navigation"
								className="border-t border-white/15 px-3 pb-3 pt-2">
								{navItems.map((item, index) => {
									const active = isActive(item.href);
									return (
										<Link
											key={item.href}
											href={item.href}
											aria-current={
												active ? "page" : undefined
											}
											tabIndex={isOpen ? 0 : -1}
											className={`flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-semibold transition-[background-color,color,transform] duration-200 hover:translate-x-1 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white motion-reduce:transition-none ${
												active
													? "bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
													: "text-white/75 hover:text-white"
											}`}
											style={{
												transitionDelay: isOpen
													? `${index * 25}ms`
													: "0ms",
											}}>
											<span>{item.label}</span>
											{active && (
												<span
													aria-hidden="true"
													className="size-1.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
												/>
											)}
										</Link>
									);
								})}
							</nav>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}

export default MobileHeader;
