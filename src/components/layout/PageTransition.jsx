"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGsap } from "@/hooks/useGsap";
import { pageEnter } from "@/animations/pageTransition";

/**
 * Page enter transition.
 *
 * Keyed by pathname so the wrapper remounts on every navigation — the
 * documented Next.js "template" behaviour — which re-runs the enter
 * animation each time a route changes. Standard <Link> prefetching keeps
 * navigation instant; this purely animates the new page in.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {Object} [props.options] forwarded to pageEnter()
 * @returns {React.ReactNode}
 */
function PageTransition({ children, options = {} }) {
	const pathname = usePathname();
	const ref = useRef(null);

	useGsap(
		() => {
			if (typeof window === "undefined") return;

			const reducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;

			pageEnter(ref.current, {
				duration: reducedMotion ? 0.01 : undefined,
				...options,
			});
		},
		{
			dependencies: [pathname],
			revertOnUpdate: false,
		}
	);

	return (
		<div
			ref={ref}
			key={pathname}>
			{children}
		</div>
	);
}

export default PageTransition;
