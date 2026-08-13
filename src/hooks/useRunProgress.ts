import { useEffect, useState } from "react";

/** What the workflow is doing while the browser waits, keyed to how far the bar has crept. */
const STEPS = [
	{ at: 0, label: "Uploading the CSV" },
	{ at: 18, label: "Cleaning and validating rows" },
	{ at: 38, label: "Dropping non-buyers and duplicates" },
	{ at: 58, label: "Scoring company fit" },
	{ at: 76, label: "Reading buying intent" },
	{ at: 90, label: "Ranking and filing the run" },
];

const CEILING = 94;
const FLOOR = 5;
const EASE_MS = 7000;

/**
 * The workflow reports nothing until it answers, so the bar eases toward 94% on elapsed time
 * and only the finish is real. Mount it fresh per attempt and it always starts at the floor.
 */
export function useRunProgress(done: boolean) {
	const [elapsed, setElapsed] = useState(0);

	useEffect(() => {
		if (done) return;

		const start = Date.now();
		const timer = setInterval(() => setElapsed(Date.now() - start), 240);
		return () => clearInterval(timer);
	}, [done]);

	const percent = done ? 100 : CEILING - (CEILING - FLOOR) * Math.exp(-elapsed / EASE_MS);
	const step = STEPS.reduce((found, item) => (percent >= item.at ? item : found), STEPS[0]);

	return { percent, label: done ? "Done — run ready" : step.label };
}
