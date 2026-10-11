"use client";

import { useRef } from "react";
import { useGsap } from "./useGsap";
import { reveal, revealStagger, clipReveal } from "@/animations/reveal";
import { imageReveal, imageRevealStagger, imageSlideReveal } from "@/animations/imageReveal";
import { textFadeReveal, textReveal } from "@/animations/textReveal";
import { counterUp, counterUpAll } from "@/animations/counter";

/**
 * @param {Object} options
 * @returns {Object} ref
 */
export function useScrollAnimation(options = {}) {
	const {
		selector = null,
		type = "reveal",
		duration = 0.8,
		delay = 0,
		stagger = 0.1,
		y = 50,
		x = 0,
		opacity = 0,
		from = "inset(0 100% 0 0)",
		to = "inset(0 0% 0 0)",
		scaleFrom = 1.15,
		scaleTo = 1,
		direction = "left",
		ease = "power3.out",
		start = "top 85%",
		once = true,
		disabled = false,
		dependencies = [],
	} = options;

	const ref = useRef(null);

	useGsap(
		() => {
			// if (disabled || !ref.current) return;

			// const element = ref.current;
			if (disabled) return;

			const element = selector
				? document.querySelector(selector)
				: ref.current;

			if (!element) return;

			switch (type) {
				case "stagger":
					revealStagger(element.children, {
						duration,
						delay,
						stagger,
						y,
						x,
						opacity,
						ease,
						start,
						once,
					});
					break;

				case "clip":
					clipReveal(element, {
						duration,
						delay,
						ease,
						start,
						once,
					});
					break;

				case "image":
					imageReveal(element, {
						duration,
						delay,
						ease,
						start,
						once,
						from,
						to,
						scaleFrom,
						scaleTo,
					});
					break;

				case "imageStagger":
					imageRevealStagger(element.children, {
						duration,
						delay,
						stagger,
						ease,
						start,
						once,
						from,
						to,
						scaleFrom,
						scaleTo,
					});
					break;

				case "imageSlide":
					imageSlideReveal(element, {
						direction,
						duration,
						ease,
						start,
						once,
					});
					break;

				case "text":
					textReveal(element, {
						duration,
						delay,
						stagger,
						ease,
						// "100%" keeps each word hidden inside its overflow mask;
						// pass a custom y (e.g. 50) to override it.
						y: options.y ?? "100%",
						opacity,
						start,
						once,
					});
					break;

				case "textFade":
					textFadeReveal(element, {
						duration,
						delay,
						y,
						opacity,
						ease,
						start,
						once,
					});
					break;

				case "counter":
					// Element with data-count → count itself up;
					// otherwise treat it as a container of [data-count] stats.
					if (element.dataset?.count != null) {
						counterUp(element, {
							duration,
							delay,
							ease,
							start,
							once,
						});
					} else {
						counterUpAll(element, {
							duration,
							delay,
							ease,
							start,
							once,
						});
					}
					break;

				case "reveal":
				default:
					reveal(element, {
						duration,
						delay,
						y,
						x,
						opacity,
						ease,
						start,
						once,
					});
					break;
			}
		},
		{
			scope: selector ? undefined : ref,
			dependencies: [disabled, type, selector, ...dependencies],
			// scope: ref,
			// dependencies: [disabled, type, ...dependencies],
		}
	);

	return ref;
}
