import { StagePill } from "../ui/StagePill";
import type { StageKey } from "../../types";

interface ExampleRow {
	company: string;
	who: string;
	fit: number;
	intent: number;
	stage: StageKey;
	notes: string;
}

const ROWS: ExampleRow[] = [
	{
		company: "Northloop",
		who: "VP Marketing · Referral",
		fit: 90,
		intent: 5,
		stage: "now",
		notes: "We're a full-service agency, 40 people. Budget approved, want to start next month.",
	},
	{
		company: "Vaultworks",
		who: "Head of Growth · LinkedIn",
		fit: 94,
		intent: 4,
		stage: "now",
		notes: "180 people, $15,000/mo budget signed off. Comparing agencies this quarter.",
	},
	{
		company: "Bellwether Co",
		who: "Marketing Manager · Webform",
		fit: 71,
		intent: 2,
		stage: "nurture",
		notes: "Exploring options for lead scoring. No budget or timeline yet.",
	},
	{
		company: "Otieno Studio",
		who: "Owner · Cold Reply",
		fit: 32,
		intent: 0,
		stage: "out",
		notes: "$400/mo budget, 3 people, personal email — never reached the model.",
	},
];

export function ExampleOutput() {
	return (
		<section id="output" className="mx-auto max-w-[1200px] px-5 py-16 text-center">
			<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">What comes back</h2>
			<p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
				One row per company, ranked by intent first and fit second.
			</p>

			<div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface text-left">
				<div className="overflow-x-auto">
					<table className="w-full min-w-[760px] text-left text-sm">
						<thead>
							<tr className="border-b border-line bg-canvas/60 font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
								<th className="px-5 py-3 font-medium">Rank</th>
								<th className="px-5 py-3 font-medium">Company</th>
								<th className="px-5 py-3 font-medium">Fit</th>
								<th className="px-5 py-3 font-medium">Intent</th>
								<th className="px-5 py-3 font-medium">Stage</th>
								<th className="px-5 py-3 font-medium">Notes</th>
							</tr>
						</thead>
						<tbody>
							{ROWS.map((row, index) => (
								<tr key={row.company} className="border-b border-line-soft last:border-0">
									<td className="px-5 py-4 tabular-nums text-faint">{index + 1}</td>
									<td className="px-5 py-4">
										<span className="block font-medium">{row.company}</span>
										<span className="block text-[13px] text-muted">{row.who}</span>
									</td>
									<td className="px-5 py-4 tabular-nums">{row.fit}</td>
									<td className="px-5 py-4 tabular-nums">{row.intent || "—"}</td>
									<td className="px-5 py-4">
										<StagePill stage={row.stage} />
									</td>
									<td className="max-w-sm px-5 py-4 text-[13px] leading-relaxed text-muted">
										{row.notes}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>

			<p className="mt-3 text-[13px] text-muted">
				Plus every column from the original export, ready to download.
			</p>
		</section>
	);
}
