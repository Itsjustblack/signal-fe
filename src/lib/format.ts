const NUMBER = new Intl.NumberFormat("en-US");

const DATE_TIME = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	year: "numeric",
	hour: "2-digit",
	minute: "2-digit",
});

export function formatNumber(value: number): string {
	return NUMBER.format(value);
}

export function plural(count: number, word: string): string {
	return `${formatNumber(count)} ${word}${count === 1 ? "" : "s"}`;
}

export function formatBytes(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDateTime(value: number | Date): string {
	return DATE_TIME.format(value);
}

const TITLE_STAMP = /^Lead-(\d{2})\/(\d{2})\/(\d{2})-(\d{2})(\d{2})(\d{2})-\d+$/;

/** The sheet title encodes when the run was filed, as "Lead-DD/MM/YY-HHMMSS-xxxxx". */
export function runFiledAt(title: string): Date | null {
	const match = TITLE_STAMP.exec(title);
	if (!match) return null;
	const [, day, month, year, hour, minute, second] = match;
	const date = new Date(2000 + Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute), Number(second));
	return Number.isNaN(date.getTime()) ? null : date;
}

/** "42" for a known headcount, "11–50" for a band, "—" when the export said nothing. */
export function formatRange(min: unknown, max: unknown): string {
	const low = toNumber(min);
	const high = toNumber(max);
	if (low === null && high === null) return "—";
	if (low === null) return `up to ${formatNumber(high as number)}`;
	if (high === null) return `${formatNumber(low)}+`;
	return low === high ? formatNumber(low) : `${formatNumber(low)}–${formatNumber(high)}`;
}

export function formatMoneyRange(min: unknown, max: unknown): string {
	const low = toNumber(min);
	const high = toNumber(max);
	if (low === null && high === null) return "—";
	if (low !== null && low === high) return `$${formatNumber(low)}`;
	if (low === null) return `up to $${formatNumber(high as number)}`;
	if (high === null) return `$${formatNumber(low)}+`;
	return `$${formatNumber(low)}–$${formatNumber(high)}`;
}

export function toNumber(value: unknown): number | null {
	if (typeof value === "number" && Number.isFinite(value)) return value;
	if (typeof value === "string" && value.trim() !== "") {
		const parsed = Number(value);
		if (Number.isFinite(parsed)) return parsed;
	}
	return null;
}

export function toText(value: unknown): string {
	if (value === null || value === undefined) return "";
	return String(value);
}
