"use client";

import { useRef } from "react";
import { useGsap } from "./useGsap";
import { pinnedSteps } from "@/animations/pinnedSteps";

/**
 * Scroll-driven sticky step-stage hook.
 *
 * Pairs with the "pinned steps" stage markup: a tall `[data-stage-scroll]`
 * area containing a sticky viewport with `[data-layer]` steps and optional
 * `[data-tint]` backgrounds, plus a `[data-progress-fill]` bar and a
 * `[data-progress-current]` step number.
 *
 * @param {Object} options
 * @param {Array<string>} [options.numbers] step labels shown in the progress indicator
 * @returns {Object} ref
 */
export function usePinnedSteps(options = {}) {
	const {
		numbers = [],
		stage = "[data-stage-scroll]",
		layers = "[data-layer]",
		tints = "[data-tint]",
		progressFill = "[data-progress-fill]",
		progressCurrent = "[data-progress-current]",
		transitionDuration = 0.65,
		tintDuration = 0.9,
		disabled = false,
		dependencies = [],
	} = options;

	const ref = useRef(null);

	useGsap(
		() => {
			if (disabled || !ref.current) return;

			return pinnedSteps(ref.current, {
				numbers,
				stage,
				layers,
				tints,
				progressFill,
				progressCurrent,
				transitionDuration,
				tintDuration,
			});
		},
		{
			scope: ref,
			dependencies: [disabled, ...dependencies],
		}
	);

	return ref;
}
