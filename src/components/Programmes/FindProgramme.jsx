"use client";

import { useRef, useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import { gsap } from "@/animations/gsap";
import { useGsap } from "@/hooks/useGsap";
import Container from "../ui/Container";
import { FIND_PROGRAMME } from "@/data/programmes";
import Desc from "../ui/Desc";
import GlassButton from "../ui/GlassButton/GlassButton";

const { title, eyebrow, desc } = FIND_PROGRAMME;
const CTA_PRIMARY = "Find Your Programme";
const CTA_SECONDARY = "Enquire Now";

/* Navigation concept — not a claim of personalised recommendations. */
const PROGRAMMES = [
  {
    category: "Business Growth & Entrepreneurship",
    programme: "Business Scale-Up Secret",
    audience: "Entrepreneurs & Founders",
    description:
      "Build the systems, strategy, and mindset to scale your venture to the next stage of growth.",
  },
  {
    category: "Leadership & Management",
    programme: "Leadership Development Programme",
    audience: "Managers & Team Leads",
    description:
      "Equip leaders with decision-making frameworks and people skills to run high-performing teams.",
  },
  {
    category: "Sales Performance",
    programme: "Sales Performance Accelerator",
    audience: "Sales Teams",
    description:
      "Practical selling techniques and consultative conversations tailored to your market and sales cycle.",
  },
  {
    category: "Business Learning & Networking",
    programme: "Bharat Business Club",
    audience: "Business Professionals",
    description:
      "A pan-India community for business learning, networking, and development opportunities.",
  },
  {
    category: "Corporate Training",
    programme: "Corporate Training Solutions",
    audience: "Organisations",
    description:
      "Customised corporate training built around organisational goals, team capabilities, and business requirements.",
  },
];

function FindProgramme() {
  const rootRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const contentRef = useRef(null);

  useGsap(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const reducedMotion = window
        .matchMedia("(prefers-reduced-motion: reduce)")
        .matches;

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

      return () => {
        narrativeTween?.kill();
        gsap.killTweensOf(narrativeItems);
      };
    },
    { scope: rootRef }
  );

  const handleTabClick = (nextIndex) => {
    if (nextIndex === activeIndex) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveIndex(nextIndex);
      gsap.set(contentRef.current, { opacity: 1 });
      return;
    }

    gsap.killTweensOf(contentRef.current);

    gsap.to(contentRef.current, {
      opacity: 0,
      duration: 0.15,
      onComplete: () => {
        setActiveIndex(nextIndex);
        gsap.to(contentRef.current, { opacity: 1, duration: 0.4 });
      },
    });
  };

  const active = PROGRAMMES[activeIndex];
  return (
		<Container
			ref={rootRef}
			className="relative z-1 overflow-hidden bg-background text-foreground">
			{/* Subtle brand-accent glow behind the content — immersive dark backdrop. */}
			<div
				className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-brand-blue/5 blur-[128px] -z-10"
				aria-hidden="true"
			/>

			<div className="mx-auto mt-[clamp(40px,6vw,72px)] grid w-full max-w-[80rem] gap-[clamp(32px,5vw,56px)]">
				{/* Central headline + short description */}
				<div className="text-center">
					<SectionTitle
						eyebrow={eyebrow}
						title={title}
						align="center"
					/>
					<div className="mx-auto mt-5 max-w-[64ch]">
						<Desc data={desc} />
					</div>
				</div>

				{/* Responsive selectable category tabs */}
				<div>
					<div
						role="tablist"
						aria-label="Programme categories"
						className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
						{PROGRAMMES.map((p, i) => (
							<button
								key={p.category}
								data-tab=""
								type="button"
								role="tab"
								id={`programme-tab-${i}`}
								aria-controls="programme-panel"
								aria-selected={activeIndex === i}
								tabIndex={activeIndex === i ? 0 : -1}
								onClick={() => handleTabClick(i)}
								onKeyDown={(event) => {
									let nextIndex = i;
									if (event.key === "ArrowRight")
										nextIndex = (i + 1) % PROGRAMMES.length;
									else if (event.key === "ArrowLeft")
										nextIndex =
											(i - 1 + PROGRAMMES.length) %
											PROGRAMMES.length;
									else if (event.key === "Home")
										nextIndex = 0;
									else if (event.key === "End")
										nextIndex = PROGRAMMES.length - 1;
									else return;
									event.preventDefault();
									handleTabClick(nextIndex);
									rootRef.current
										?.querySelectorAll("[data-tab]")
										[nextIndex]?.focus();
								}}
								className={`group relative flex min-h-[5.5rem] w-full min-w-0 items-center justify-center rounded-xl border bg-surface/50 px-4 py-4 text-center text-xs font-semibold uppercase leading-snug tracking-[0.08em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:px-5 sm:text-sm ${
									activeIndex === i
										? "border-brand-blue bg-surface text-brand-blue shadow-[0_0_20px_rgba(0,163,255,0.15)]"
										: "text-foreground-secondary hover:border-border-strong hover:text-foreground hover:bg-surface-hover"
								}`}>
								<span className="text-balance">{p.category}</span>
								<span
									aria-hidden="true"
									className={`absolute inset-x-4 bottom-0 h-1 rounded-t-full bg-brand-blue transition-opacity ${activeIndex === i ? "opacity-100" : "opacity-0"}`}
								/>
							</button>
						))}
					</div>
				</div>

				{/* Active programme highlight — cross-fades on category switch */}
				<div className="mt-2">
					<div
						ref={contentRef}
						id="programme-panel"
						role="tabpanel"
						aria-labelledby={`programme-tab-${activeIndex}`}
						className="grid justify-items-center gap-4 text-center transition-opacity duration-300">
						<span className="inline-flex max-w-full items-center gap-2 rounded-lg border border-border-subtle bg-surface/50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue">
							{active.audience}
						</span>
						<SectionTitle
							as="h4"
							title={active.programme}
							align="center"
							className="max-w-[40rem]"
						/>

						<p className="m-0 max-w-[60ch] text-[clamp(0.95rem,0.85rem+0.25vw,1.15rem)] leading-[1.75] text-foreground-secondary">
							{active.description}
						</p>
					</div>
				</div>

				{/* Closing — tagline + CTA pair */}
				<div className="mt-4 grid items-center gap-6 text-center">
					<div className="flex flex-col sm:flex-row gap-3 justify-center">
						<GlassButton variant="primary" href="/contact">{CTA_PRIMARY}</GlassButton>
						<GlassButton href="/contact#enquiry">
							{CTA_SECONDARY}
						</GlassButton>					
					</div>
				</div>
			</div>
		</Container>
  );
}

export default FindProgramme;
