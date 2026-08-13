/** One scored lead, exactly as the sheet returns it. Missing numbers come back as "", not null. */
export interface LeadRow {
	lead_id: string;
	row_number?: number;
	name: string | null;
	email: string | null;
	company: string | null;
	website: string | null;
	title: string | null;
	source: string | null;
	employees_min: number | string | null;
	employees_max: number | string | null;
	monthly_budget_usd_min: number | string | null;
	monthly_budget_usd_max: number | string | null;
	fit_score: number | null;
	intent: number | null;
	lead_stage: string | null;
	notes: string | null;
	created: string | null;
	[column: string]: unknown;
}

/** The buckets the workflow sorts into, folded onto one spelling each. */
export type StageKey = "now" | "nurture" | "out" | "unknown";

export interface StageTally {
	key: StageKey;
	label: string;
	count: number;
	share: number;
}

/** One sheet in the run history, as the API lists it — no row data, no timestamp field. */
export interface RunSummary {
	sheetId: number;
	title: string;
	index: number;
}

/** A run's rows, fetched by sheet ID. */
export interface Run extends RunSummary {
	rows: LeadRow[];
}
