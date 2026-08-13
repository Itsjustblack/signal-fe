import { Link } from "react-router";
import { Card, CardHead } from "../ui/Card";
import { ChevronRightIcon, InboxIcon, TableIcon } from "../icons";
import { useRunList } from "../../hooks/useRuns";
import { formatDateTime, plural, runFiledAt } from "../../lib/format";
import { paths } from "../../lib/paths";

export function RunHistory() {
	const runs = useRunList();
	const list = [...(runs.data ?? [])].sort((a, b) => b.index - a.index);

	return (
		<section id="runs" className="mx-auto max-w-[1200px] px-5 py-16">
			<Card>
				<CardHead
					title="Your runs"
					sub="Every run the workflow has filed to Google Sheets, newest first."
					actions={
						list.length > 0 ? (
							<span className="rounded-full bg-line-soft px-2.5 py-1 text-[12px] font-medium text-muted">
								{plural(list.length, "run")}
							</span>
						) : null
					}
				/>

				{list.length === 0 ? (
					<div className="flex flex-col items-center gap-3 px-5 py-14 text-center">
						<span className="grid size-11 place-items-center rounded-xl bg-line-soft text-faint">
							<InboxIcon className="size-5" />
						</span>
						<p className="text-sm text-muted">
							{runs.isPending
								? "Loading run history…"
								: "No runs yet. Upload a CSV above and the first one lands here."}
						</p>
					</div>
				) : (
					<ul>
						{list.map((run) => {
							const filedAt = runFiledAt(run.title);
							return (
								<li key={run.sheetId} className="border-b border-line-soft last:border-0">
									<Link
										to={paths.run(String(run.sheetId))}
										className="flex min-w-0 items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-canvas"
									>
										<span className="grid size-9 shrink-0 place-items-center rounded-lg bg-line-soft text-muted">
											<TableIcon className="size-4" />
										</span>
										<span className="min-w-0 flex-1">
											<span className="block truncate font-mono text-sm font-medium">{run.title}</span>
											{filedAt ? (
												<span className="block text-[13px] text-muted">{formatDateTime(filedAt)}</span>
											) : null}
										</span>
										<ChevronRightIcon className="size-4 shrink-0 text-faint" />
									</Link>
								</li>
							);
						})}
					</ul>
				)}
			</Card>
		</section>
	);
}
