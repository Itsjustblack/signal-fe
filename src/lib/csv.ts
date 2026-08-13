import type { LeadRow } from "../types";
import { toText } from "./format";

function escape(value: unknown): string {
	const text = toText(value);
	return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/** Every key any row carries, in first-seen order, so nothing the workflow sent is dropped. */
export function columnsOf(rows: LeadRow[]): string[] {
	const seen = new Set<string>();
	for (const row of rows) for (const key of Object.keys(row)) seen.add(key);
	return [...seen];
}

export function toCsv(rows: LeadRow[], columns = columnsOf(rows)): string {
	const lines = [columns.join(",")];
	for (const row of rows) lines.push(columns.map((key) => escape(row[key])).join(","));
	return lines.join("\r\n");
}

export function downloadCsv(rows: LeadRow[], fileName: string): void {
	const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");

	link.href = url;
	link.download = fileName.endsWith(".csv") ? fileName : `${fileName}.csv`;
	document.body.append(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
