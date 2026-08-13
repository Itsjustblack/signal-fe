import type { LeadRow, StageKey, StageTally } from "../types";

export const STAGE_ORDER: StageKey[] = ["now", "nurture", "out"];

export const STAGE_LABEL: Record<StageKey, string> = {
	now: "Contact Now",
	nurture: "Nurture",
	out: "Disqualified",
	unknown: "Unlabelled",
};

export const STAGE_BLURB: Record<StageKey, string> = {
	now: "A real buyer who fits and has said something worth acting on.",
	nurture: "Worth keeping warm, but nothing yet that justifies a call.",
	out: "Falls short on fit, intent, or both.",
	unknown: "The workflow returned no stage for these rows.",
};

/** Low-fit leads come back as "Disqualify", model-scored ones as "Disqualified". Same bucket. */
export function stageKeyOf(value: unknown): StageKey {
	const text = String(value ?? "")
		.toLowerCase()
		.trim();
	if (!text) return "unknown";
	if (text.includes("contact")) return "now";
	if (text.startsWith("nurtur")) return "nurture";
	if (text.startsWith("disqualif")) return "out";
	return "unknown";
}

/** The colour token each stage paints with. Unlabelled borrows the disqualified grey. */
export function stageTone(key: StageKey): "now" | "nurture" | "out" {
	return key === "unknown" ? "out" : key;
}

export function tallyStages(rows: LeadRow[]): StageTally[] {
	const counts = new Map<StageKey, number>();
	for (const row of rows) {
		const key = stageKeyOf(row.lead_stage);
		counts.set(key, (counts.get(key) ?? 0) + 1);
	}

	const keys: StageKey[] = [...STAGE_ORDER];
	if (counts.get("unknown")) keys.push("unknown");

	return keys.map((key) => {
		const count = counts.get(key) ?? 0;
		return {
			key,
			label: STAGE_LABEL[key],
			count,
			share: rows.length ? Math.round((count / rows.length) * 100) : 0,
		};
	});
}

const TONE_COLOR = {
	now: "var(--color-now)",
	nurture: "var(--color-nurture)",
	out: "var(--color-out)",
} as const;

/** The stage's colour as a raw CSS value, for SVG strokes and inline fills. */
export function stageColor(key: StageKey): string {
	return TONE_COLOR[stageTone(key)];
}
