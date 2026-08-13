/** Where the lead CSV is posted. Override with VITE_WEBHOOK_URL for a test webhook. */
export const WEBHOOK_URL =
	import.meta.env.VITE_WEBHOOK_URL ??
	"https://n8n-production-cabe2.up.railway.app/webhook/staging";

/** Base path for the read endpoints the Signal Triage API exposes. Override with VITE_API_BASE_URL. */
export const API_BASE_URL =
	import.meta.env.VITE_API_BASE_URL ?? "https://n8n-production-cabe2.up.railway.app/webhook";

/** Every run the workflow has filed, oldest first. */
export const ALL_LEADS_URL = `${API_BASE_URL}/all-leads`;

/** One run's rows, by sheet ID. */
export const GET_SHEET_URL = `${API_BASE_URL}/get-sheet`;

/** The workflow answers only once the sheet is written, so uploads need a long ceiling. */
export const UPLOAD_TIMEOUT_MS = 240_000;

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
