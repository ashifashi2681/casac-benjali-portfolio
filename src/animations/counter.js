"use client";

import { gsap, ScrollTrigger } from "./gsap";

/**
 * Format a numeric stat value for display.
 *
 * - 1,000,000+ → "1.2M"
 * - 1,000+     → "1,500" (locale string)
 * - otherwise  → "999"
 *
 * @param {number} value
 * @returns {string}
 */
export function formatValue(value) {
	if (value >= 1000000)
		return `${(value / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
	if (value >= 1000) return value.toLocaleString("en-US");
	return String(value);
}

/**
 * Count-up a single element's numeric value on scroll.
 *
 * Reads the target number from the element's `data-count` attribute,
 * or from the explicit `value` option. The element's text is updated
 * with the formatted value on each tick.
 *
 * @param {HTMLElement|string} target
 * @param {Object} options
 * @param {number|null} [options.value]       Target number (defaults to `data-count`)
 * @param {number}      [options.duration=2]
 * @param {number}      [options.delay=0]
 * @param {string}      [options.ease="power2.out"]
 * @param {string}      [options.start="top 88%"]
 * @param {boolean}     [options.once=true]
 * @param {number}      [options.from=0]      Starting value
 * @param {Function}    [options.format=formatValue]
 * @param {Function}    [options.onUpdate]
 * @param {Function}    [options.onComplete]
 * @returns {gsap.core.Tween|null}
 */
export function counterUp(target, options = {}) {
	if (typeof window === "undefined" || !target) return null;

	const element =
		typeof target === "string" ? document.querySelector(target) : target;

	if (!element) return null;

	const {
		value = null,
		duration = 2,
		delay = 0,
		ease = "power2.out",
		start = "top 88%",
		once = true,
		from = 0,
		format = formatValue,
		onUpdate,
		onComplete,
	} = options;

	const to = Number(value ?? element.dataset?.count);

	if (!Number.isFinite(to)) return null;

	const state = { value: from };

	return gsap.to(state, {
		value: to,
		duration,
		delay,
		ease,
		scrollTrigger: {
			trigger: element,
			start,
			toggleActions: once
				? "play none none none"
				: "play reverse play reverse",
		},
		onUpdate: () => {
			const current = Math.round(state.value);
			element.textContent = format(current);
			onUpdate?.(current);
		},
		onComplete: () => {
			element.textContent = format(to);
			onComplete?.(to);
		},
	});
}

/**
 * Count-up every `[data-count]` element inside a scope.
 *
 * @param {HTMLElement|string|null} [scope=null] Container to search within (defaults to document)
 * @param {Object} [options] Same options as {@link counterUp}, plus `selector`
 * @param {string}  [options.selector="[data-count]"]
 * @returns {Function} Cleanup function that kills the created ScrollTriggers/tweens
 */
export function counterUpAll(scope = null, options = {}) {
	if (typeof window === "undefined") return () => {};

	const root =
		typeof scope === "string" ? document.querySelector(scope) : scope;

	const { selector = "[data-count]", ...elementOptions } = options;

	const elements = gsap.utils.toArray(selector, root ?? undefined);

	const tweens = elements.map((element) =>
		counterUp(element, elementOptions)
	);

	return () => {
		tweens.forEach((tween) => {
			tween?.scrollTrigger?.kill();
			tween?.kill();
		});
		ScrollTrigger.refresh();
	};
}

/**
 * Refresh all ScrollTrigger instances.
 *
 * Call after dynamic content/images have loaded.
 */
export function refreshCounters() {
	if (typeof window === "undefined") return;

	ScrollTrigger.refresh();
}
