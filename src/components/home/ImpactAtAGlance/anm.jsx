"use client";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

function ImpactAtGlanceAnm() {
	useScrollAnimation({
		selector: "#impact-description",
		type: "reveal",
		duration: 1.5,
		once: false,
	});

	useScrollAnimation({
		selector: "#impact-stats",
		type: "stagger",
		once: false,
		stagger: 0.2,
	});

	useScrollAnimation({
		selector: "#impact-counter",
		type: "counter",
	});

	return null;
}

export default ImpactAtGlanceAnm;
