"use client";

import { gsap, ScrollTrigger } from "./gsap";

/**
 * Scroll-driven sticky "step" storytelling stage.
 *
 * Pin-free implementation: the stage is a tall scroll area with a sticky
 * inner viewport. As the user scrolls, one step at a time is activated —
 * layers cross-fade with a slight rise, background tints swap, and the
 * current step number is written to a progress indicator.
 *
 * @param {HTMLElement} root  container holding the stage
 * @param {Object} options
 * @returns {Function} cleanup
 */
export function pinnedSteps(
	root,
	{
		stage = "[data-stage-scroll]",
		layers = "[data-layer]",
		tints = "[data-tint]",
		progressFill = "[data-progress-fill]",
		progressCurrent = "[data-progress-current]",
		numbers = [],
		transitionDuration = 0.65,
		tintDuration = 0.9,
	} = {}
) {
	if (!root) return () => {};

	const reducedMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)"
	).matches;

	const layerEls = gsap.utils.toArray(layers, root);
	const tintEls = gsap.utils.toArray(tints, root);
	const fillEl = root.querySelector(progressFill);
	const currentEl = root.querySelector(progressCurrent);
	const stageEl = root.querySelector(stage);

	let stepTweens = [];

	const showStep = (index) => {
		stepTweens.forEach((tween) => tween.kill());
		stepTweens = [];

		layerEls.forEach((layer, i) => {
			const active = i === index;

			stepTweens.push(
				gsap.to(layer, {
					opacity: active ? 1 : 0,
					y: active ? 0 : 34,
					scale: active ? 1 : 0.985,
					duration: reducedMotion ? 0.01 : transitionDuration,
					ease: active ? "power3.out" : "power3.in",
					overwrite: true,
					onStart: () => {
						layer.style.pointerEvents = active ? "auto" : "none";
					},
				})
			);
		});

		tintEls.forEach((tint, i) => {
			stepTweens.push(
				gsap.to(tint, {
					opacity: i === index ? 1 : 0,
					duration: reducedMotion ? 0.01 : tintDuration,
					ease: "power2.out",
					overwrite: true,
				})
			);
		});

		if (currentEl && numbers[index] != null) {
			currentEl.textContent = numbers[index];
		}
	};

	const total = layerEls.length;
	const activeIndex = { current: 0 };

	/*
	 * Scroll-driven step transitions across the sticky stage.
	 */
	const stageTrigger = ScrollTrigger.create({
		trigger: stageEl,
		start: "top top",
		end: "bottom bottom",
		onUpdate: (self) => {
			const raw = Math.min(
				total - 1,
				Math.floor(self.progress * total)
			);
			if (raw !== activeIndex.current) {
				activeIndex.current = raw;
				showStep(raw);
			}
		},
	});

	/*
	 * Progress bar fill, tied to stage progress.
	 */
	const fillTween = gsap.to(fillEl, {
		scaleX: 1,
		ease: "none",
		scrollTrigger: {
			trigger: stageEl,
			start: "top top",
			end: "bottom bottom",
			scrub: true,
		},
	});

	return () => {
		stepTweens.forEach((tween) => tween.kill());
		stageTrigger.kill();
		fillTween?.scrollTrigger?.kill();
		fillTween?.kill();
	};
}

