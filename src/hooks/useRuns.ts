import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAllLeads, fetchSheet, triageCsv } from "../lib/api";
import type { Run, RunSummary } from "../types";

export const runKeys = {
	list: ["runs", "list"] as const,
	detail: (sheetId: string) => ["runs", "detail", sheetId] as const,
};

/** Runs just uploaded in this tab, held only until the workflow files them as a sheet. */
const pending = new Map<string, Run>();

function tempId(): string {
	return `pending-${crypto.randomUUID?.() ?? Date.now().toString(36)}`;
}

/** The workflow's run history, oldest first as the API returns it. */
export function useRunList() {
	return useQuery<RunSummary[]>({
		queryKey: runKeys.list,
		queryFn: fetchAllLeads,
	});
}

export function useRun(sheetId: string) {
	const client = useQueryClient();

	return useQuery<Run | null>({
		queryKey: runKeys.detail(sheetId),
		queryFn: async () => {
			const held = pending.get(sheetId);
			if (held) return held;

			const id = Number(sheetId);
			if (!Number.isFinite(id)) return null;

			const rows = await fetchSheet(id);
			const list = client.getQueryData<RunSummary[]>(runKeys.list);
			const summary = list?.find((run) => run.sheetId === id);
			return { sheetId: id, title: summary?.title ?? `Sheet ${id}`, index: summary?.index ?? -1, rows };
		},
	});
}

interface TriageResult {
	id: string;
	run: Run;
}

/** Uploads the CSV and holds the result until the next run-history fetch picks it up as a sheet. */
export function useTriage() {
	const client = useQueryClient();

	return useMutation<TriageResult, Error, File>({
		mutationFn: async (file) => {
			const rows = await triageCsv(file);
			const run: Run = { sheetId: -1, title: file.name, index: -1, rows };
			return { id: tempId(), run };
		},
		onSuccess: ({ id, run }) => {
			pending.set(id, run);
			client.setQueryData(runKeys.detail(id), run);
			client.invalidateQueries({ queryKey: runKeys.list });
		},
	});
}
