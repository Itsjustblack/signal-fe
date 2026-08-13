import { useMemo } from "react";
import { Link } from "react-router";
import { LinkButton } from "../components/ui/Button";
import { Card, CardHead } from "../components/ui/Card";
import { StagePill } from "../components/ui/StagePill";
import { StatCards } from "../components/run/StatCards";
import { StageDonut } from "../components/run/StageDonut";
import { RunMissing } from "../components/run/RunMissing";
import { ArrowLeftIcon, ArrowRightIcon } from "../components/icons";
import { useRun } from "../hooks/useRuns";
import { formatDateTime, plural, runFiledAt, toText } from "../lib/format";
import { STAGE_LABEL, stageKeyOf, tallyStages } from "../lib/stages";
import { paths } from "../lib/paths";

export function RunPage({ id }: { id: string }) {
	const { data: run, isPending } = useRun(id);

	const tallies = useMemo(() => (run ? tallyStages(run.rows) : []), [run]);
	const top = useMemo(
		() => (run ? run.rows.filter((row) => stageKeyOf(row.lead_stage) === "now").slice(0, 5) : []),
		[run],
	);

	if (isPending) {
		return (
			<div className="mx-auto max-w-[1200px] px-5 py-16">
				<div className="h-8 w-64 rounded-lg bg-line-soft" />
				<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					{[0, 1, 2, 3].map((slot) => (
						<div key={slot} className="h-40 rounded-2xl bg-line-soft" />
					))}
				</div>
			</div>
		);
	}

	if (!run) return <RunMissing />;

	const filedAt = runFiledAt(run.title);
	const rowCount = run.rows.length;

	return (
		<main className="mx-auto max-w-[1200px] px-5 py-10">
			<Link
				to={paths.home()}
				className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
			>
				<ArrowLeftIcon className="size-4" />
				All runs
			</Link>

			<div className="mt-4 flex flex-wrap items-end justify-between gap-4">
				<div>
					<h1 className="truncate font-mono text-xl font-semibold tracking-tight sm:text-2xl">
						{run.title}
					</h1>
					<p className="mt-1.5 text-[15px] text-muted">
						{filedAt ? `${formatDateTime(filedAt)} · ` : ""}
						{plural(rowCount, "lead")} · one row per company
					</p>
				</div>

				<LinkButton to={paths.data(id)} pill>
					View all leads
					<ArrowRightIcon className="size-4" />
				</LinkButton>
			</div>

			<div className="mt-8">
				<StatCards
					total={rowCount}
					tallies={tallies}
					filedAt={filedAt ? formatDateTime(filedAt) : run.title}
				/>
			</div>

			<div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
				<Card className="flex flex-col">
					<CardHead title="Stage split" sub="Where the run's leads landed." />
					<StageDonut tallies={tallies} total={rowCount} />
				</Card>

				<Card className="flex flex-col">
					<CardHead
						title="Call these first"
						sub={
							top.length
								? "Top of the ranked list, by intent then fit."
								: "No lead in this run passed both fit and intent."
						}
					/>

					{top.length ? (
						<ul className="flex-1">
							{top.map((row, index) => (
								<li key={toText(row.lead_id) || index} className="border-b border-line-soft px-5 py-3.5 last:border-0">
									<div className="flex items-center justify-between gap-3">
										<span className="truncate text-sm font-medium">
											{toText(row.company) || toText(row.name) || "Unnamed"}
										</span>
										<StagePill stage="now" />
									</div>
									<p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted">
										{toText(row.notes)}
									</p>
								</li>
							))}
						</ul>
					) : (
						<p className="flex-1 px-5 py-10 text-center text-sm text-muted">
							Everything here is {STAGE_LABEL.nurture.toLowerCase()} or below. Check the full table
							before ruling this batch out.
						</p>
					)}
				</Card>
			</div>
		</main>
	);
}
