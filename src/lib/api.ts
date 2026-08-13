import axios, { AxiosError } from "axios";
import { ALL_LEADS_URL, GET_SHEET_URL, MAX_FILE_BYTES, UPLOAD_TIMEOUT_MS, WEBHOOK_URL } from "./config";
import type { LeadRow, RunSummary } from "../types";

export class TriageError extends Error {}

/** The workflow answers with the stored rows; older shapes wrapped them in data or rows. */
function unwrap(payload: unknown): LeadRow[] {
	if (Array.isArray(payload)) return payload as LeadRow[];

	if (payload && typeof payload === "object") {
		const body = payload as Record<string, unknown>;
		if (typeof body.error === "string") throw new TriageError(body.error);
		for (const key of ["data", "rows", "results", "items"]) {
			if (Array.isArray(body[key])) return body[key] as LeadRow[];
		}
		if ("lead_id" in body) return [body as LeadRow];
	}

	throw new TriageError("The workflow replied in a shape this app doesn't recognise.");
}

/** Posts the CSV as the file field the workflow's Extract from File node reads. */
export async function triageCsv(file: File): Promise<LeadRow[]> {
	if (!/\.csv$/i.test(file.name)) throw new TriageError("Only CSV files are accepted.");
	if (file.size === 0) throw new TriageError("That file is empty.");
	if (file.size > MAX_FILE_BYTES) throw new TriageError("That file is larger than 10 MB.");

	const body = new FormData();
	body.append("data", file, file.name);

	let text: string;
	let status: number;
	try {
		const response = await axios.post<string>(WEBHOOK_URL, body, {
			timeout: UPLOAD_TIMEOUT_MS,
			responseType: "text",
			validateStatus: () => true,
		});
		text = response.data;
		status = response.status;
	} catch (error) {
		if (error instanceof AxiosError && error.code === "ECONNABORTED") {
			throw new TriageError("The workflow took too long to answer. The run may still finish.");
		}
		throw new TriageError("Couldn't reach the workflow. Check the connection and try again.");
	}

	if (status < 200 || status >= 300) {
		throw new TriageError(`The workflow returned an error (status ${status}).`);
	}

	if (!text.trim()) throw new TriageError("The workflow returned nothing.");

	try {
		return unwrap(JSON.parse(text));
	} catch (error) {
		if (error instanceof TriageError) throw error;
		throw new TriageError("The workflow's reply could not be read as JSON.");
	}
}

/** Every run the workflow has filed as a Google Sheet, oldest first. */
export async function fetchAllLeads(): Promise<RunSummary[]> {
	const response = await axios.get<unknown>(ALL_LEADS_URL, { validateStatus: () => true });

	if (response.status < 200 || response.status >= 300) {
		throw new TriageError(`Couldn't load the run history (status ${response.status}).`);
	}
	if (!Array.isArray(response.data)) {
		throw new TriageError("The run history came back in a shape this app doesn't recognise.");
	}

	return response.data as RunSummary[];
}

/** One run's rows, by sheet ID. */
export async function fetchSheet(sheetId: number): Promise<LeadRow[]> {
	const response = await axios.post<unknown>(
		GET_SHEET_URL,
		{ sheetId },
		{ validateStatus: () => true },
	);

	if (response.status < 200 || response.status >= 300) {
		throw new TriageError(`Couldn't load that run (status ${response.status}).`);
	}

	return unwrap(response.data);
}
