import { Link } from "react-router";
import { LeadTable } from "../components/run/LeadTable";
import { RunMissing } from "../components/run/RunMissing";
import { ArrowLeftIcon } from "../components/icons";
import { useRun } from "../hooks/useRuns";
import { plural } from "../lib/format";
import { paths } from "../lib/paths";

export function RowsPage({ id }: { id: string }) {
	const { data: run, isPending } = useRun(id);

	if (isPending) {
		return (
			<div className="mx-auto max-w-[1400px] px-5 py-10">
				<div className="h-96 rounded-2xl bg-line-soft" />
			</div>
		);
	}

	if (!run) return <RunMissing />;

	return (
		<main className="mx-auto flex w-full min-h-0 flex-1 max-w-[1400px] flex-col px-5 py-6">
			<Link
				to={paths.run(id)}
				className="inline-flex items-center gap-1.5 self-start text-[13px] font-medium text-muted transition-colors hover:text-ink"
			>
				<ArrowLeftIcon className="size-4" />
				Run summary
			</Link>

			<div className="mt-3 mb-4">
				<h1 className="truncate font-mono text-lg font-semibold tracking-tight">{run.title}</h1>
				<p className="mt-1 text-[13px] text-muted">
					{plural(run.rows.length, "lead")} · ranked by intent, then fit
				</p>
			</div>

			<LeadTable rows={run.rows} fileName={run.title} />
		</main>
	);
}
