"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { INDUSTRIES } from "@/data/clientsBooks";
import Desc from "../ui/Desc";

const { title, eyebrow, desc } = INDUSTRIES;

const INDUSTRIESS = [
  {
    name: "Retail & Business",
    focus: "Sales performance, customer engagement, and business growth.",
    description:
      "Retail and business engagements focused on lifting sales performance, strengthening customer engagement, and driving measurable business growth across channels.",
  },
  {
    name: "Automotive",
    focus: "Sales strategy, customer relationships, and team development.",
    description:
      "Automotive sector work centred on sales strategy, deeper customer relationships, and developing commercial teams to perform consistently.",
  },
  {
    name: "Banking & Financial Services",
    focus: "Leadership and professional development.",
    description:
      "Banking and financial services assignments built around leadership and professional development for teams operating in regulated, high-stakes environments.",
  },
  {
    name: "Education & Training",
    focus: "Business learning, coaching, and capability development.",
    description:
      "Education and training programmes designed for business learning, coaching, and capability development that transfers directly into day-to-day performance.",
  },
  {
    name: "Consulting & Entrepreneurship",
    focus: "Business strategy, operational improvement, and growth.",
    description:
      "Consulting and entrepreneurship support covering business strategy, operational improvement, and sustainable growth for founders and leadership teams.",
  },
];

function Industries() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

      /* Sequential row reveal � each industry row settles in with a soft
       * slide-up, staggered for individual timing. */
      const rowItems = gsap.utils.toArray("[data-industry-row]", root);
      let revealTween;
      if (rowItems.length) {
        revealTween = gsap.from(rowItems, {
          y: reducedMotion ? 0 : 20,
          duration: reducedMotion ? 0.01 : 0.9,
          ease: "power3.out",
          stagger: reducedMotion ? 0 : 0.14,
          scrollTrigger: {
            trigger: root,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Intro copy reveal. */
      const introItems = gsap.utils.toArray("[data-intro-reveal]", root);
      let introTween;
      if (introItems.length) {
        introTween = gsap.from(introItems, {
          y: reducedMotion ? 0 : 26,
          opacity: reducedMotion ? 1 : 0,
          duration: reducedMotion ? 0.01 : 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      }

      /* Progress indicator on the left index � grows down the index as the
       * section scrolls, scrubbed to scroll position. */
      const progressBar = root.querySelector("[data-index-progress]");
      let progressTween;
      if (progressBar && !reducedMotion) {
        gsap.set(progressBar, { scaleY: 0, transformOrigin: "0% 0%" });
        progressTween = gsap.to(progressBar, {
          scaleY: 1,
          duration: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
      }

      return () => {
        revealTween?.scrollTrigger?.kill();
        revealTween?.kill();
        introTween?.scrollTrigger?.kill();
        introTween?.kill();
        progressTween?.scrollTrigger?.kill();
        progressTween?.kill();
      };
    },
    { scope: rootRef }
  );

  return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background">
				{/* Ambient brand glow � matches the Trusted section treatment. */}
				<span
					aria-hidden="true"
					className="pointer-events-none absolute left-[-10%] top-[-12%] z-0 h-[min(760px,80vw)] w-[min(760px,80vw)] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,163,255,0.06)_0%,rgba(217,154,50,0.03)_45%,transparent_70%)]"
				/>

				<div className="relative z-1 mx-auto grid w-full max-w-[72rem] grid-cols-1 gap-y-[clamp(36px,5vw,64px)] lg:grid-cols-12 lg:gap-x-[clamp(32px,5vw,72px)]">
					<SectionTitle
						eyebrow={eyebrow}
						title={title}
						align="start"
						className="lg:col-span-12"
					/>

					<div className="lg:col-span-12">
						<Desc data={desc} />
					</div>

					{/* Industry index � left column + rows to the right */}
					<div className="grid min-w-0 grid-cols-1 items-start gap-[clamp(28px,5vw,56px)] lg:col-span-12 lg:grid-cols-12">
						{/* LEFT � vertical industry index */}
						<div className="hidden lg:col-span-3 lg:block">
							<div className="sticky top-24 pl-5">
								<span className="absolute bottom-2 left-1 top-2 w-0.5 overflow-hidden rounded-full bg-brand-blue/20" aria-hidden="true">
									<span data-index-progress className="block h-full w-full origin-top bg-brand-blue" />
								</span>
								<div className="flex flex-col gap-2">
								{INDUSTRIESS.map((industry, index) => {
									const isActive = activeIndex === index;
									const isHovered = hoveredIndex === index;
									return (
										<button
											key={industry.name}
											type="button"
											onClick={() =>
											setActiveIndex((current) =>
												current === index ? null : index
											)
											}
											onMouseEnter={() =>
												setHoveredIndex(index)
											}
											onMouseLeave={() =>
												setHoveredIndex(null)
											}
											className={`flex items-start gap-2 px-3 py-2 rounded-lg text-left transition-all duration-300 ease-out ${
												isActive
													? "bg-brand-blue text-black"
													: isHovered
													? "bg-surface-hover text-foreground"
													: "text-foreground-tertiary hover:bg-surface-hover hover:text-foreground"
											}`}>
											<span className="font-bold text-[clamp(15px,1.8vw,18px)] leading-none">
												{index + 1}
											</span>
											<span className="text-xs uppercase tracking-widest leading-[1.3]">
												{industry.name}
											</span>
										</button>
									);
								})}
								{/* Progress indicator � thin brand line driven by scroll. */}
							</div>
						</div>

						{/* RIGHT � numbered industry rows */}
						</div>
						<div className="min-w-0 space-y-[clamp(20px,3vw,40px)] lg:col-span-9">
							{INDUSTRIESS.map((industry, index) => {
								const isActive = activeIndex === index;
								const isHovered = hoveredIndex === index;
								return (
									<div
										key={industry.name}
										data-industry-row
										data-index={index}
										role="button"
										tabIndex={0}
										aria-pressed={isActive}
										onClick={() =>
											setActiveIndex((current) =>
												current === index ? null : index
											)
										}
										onKeyDown={(event) => {
											if (event.key === "Enter" || event.key === " ") {
												event.preventDefault();
												setActiveIndex((current) =>
													current === index ? null : index
												);
											}
										}}
										onMouseEnter={() =>
											setHoveredIndex(index)
										}
										onMouseLeave={() =>
											setHoveredIndex(null)
										}
										className={`group relative cursor-pointer select-none rounded-2xl px-4 py-[clamp(20px,3vw,32px)] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
											isActive
												? "bg-surface-soft/50 border border-brand-blue/50"
												: "border-transparent hover:border-border-subtle hover:bg-surface-soft/30"
										}`}>
										<div className="flex min-w-0 items-start gap-4">
											<div className="flex-shrink-0 mt-0.5">
												<span
													className={`font-extrabold leading-none ${
														isActive
															? "text-brand-blue"
															: isHovered
															? "text-foreground"
															: "text-foreground-tertiary/60"
													} text-[clamp(24px,3vw,34px)]`}>
													{index + 1}
												</span>
											</div>
											<div className="min-w-0">
												<h3
													className={`mb-1 font-bold tracking-tight leading-[1.2] ${
														isActive
															? "text-foreground"
															: isHovered
															? "text-foreground"
															: "text-foreground-secondary"
													} text-[clamp(18px,2.2vw,22px)]`}>
													{industry.name}
												</h3>
												<p className="mb-2 text-[clamp(14px,1.6vw,16px)] leading-relaxed text-foreground-tertiary">
													{industry.focus}
												</p>

												{/* Expanded description � shown for the active row only. */}
												<p className="text-[clamp(14px,1.6vw,16px)] leading-relaxed text-foreground-secondary">
													{industry.description}
												</p>

												<div className="flex items-center gap-2 mt-2">
													<span
														className={`text-[clamp(13px,1.5vw,16px)] font-bold transition-all duration-300 ease-out ${
															isActive
																? "text-brand-blue"
																: isHovered
																? "text-foreground"
																: "text-foreground-tertiary/60"
														} group-hover:opacity-70`}>
														&rarr;
													</span>
												</div>
											</div>
										</div>

										{/* Fine separator between rows. */}
										{!isActive && (
											<div
												className="mt-[clamp(16px,3vw,24px)] -mx-4 border-t border-border-subtle"
												aria-hidden="true"
											/>
										)}
									</div>
								);
							})}
						</div>
					</div>

					<div className="grid aspect-video min-h-56 w-full place-content-center gap-3 rounded-2xl bg-white p-[clamp(24px,5vw,48px)] text-center text-slate-900 lg:col-span-12">
						<p className="m-0 text-base font-semibold leading-relaxed">
							Photographs representing different industries
						</p>
						<p className="m-0 text-sm leading-relaxed text-slate-600">
							Recommended image resolution: 1920 × 1080 px (16:9 landscape)
						</p>
					</div>

				</div>
		</Container>
  );
}

export default Industries;
