import { STAGE_BLURB, STAGE_LABEL, STAGE_ORDER } from "../../lib/stages";
import { StagePill } from "../ui/StagePill";
import type { StageKey } from "../../types";

const ROWS: { band: string; cells: StageKey[] }[] = [
	{ band: "Fit 80–100", cells: ["nurture", "now", "now"] },
	{ band: "Fit 60–79", cells: ["out", "nurture", "now"] },
];

export function DecisionMatrix() {
	return (
		<section className="border-y border-line bg-surface">
			<div className="mx-auto max-w-[1200px] px-5 py-16">
				<p className="text-[12px] font-semibold tracking-[0.1em] text-muted uppercase">The call</p>
				<h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
					Two scores decide it, not one.
				</h2>
				<p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
					Fit says whether the company is worth the agency's time. Intent says whether the lead is
					ready to buy now. A lead needs both before anyone picks up the phone.
				</p>

				<div className="mt-9 overflow-x-auto">
					<table className="w-full min-w-[620px] text-left text-sm">
						<thead>
							<tr className="font-mono text-[11px] tracking-[0.1em] text-faint uppercase">
								<th className="w-40 py-3 font-medium" />
								<th className="py-3 font-medium">Intent 1</th>
								<th className="py-3 font-medium">Intent 2–3</th>
								<th className="py-3 font-medium">Intent 4–5</th>
							</tr>
						</thead>
						<tbody>
							{ROWS.map((row) => (
								<tr key={row.band} className="border-t border-line">
									<th scope="row" className="py-4 pr-4 text-sm font-medium">
										{row.band}
									</th>
									{row.cells.map((stage, index) => (
										<td key={`${row.band}-${index}`} className="py-4 pr-4">
											<StagePill stage={stage} />
										</td>
									))}
								</tr>
							))}
							<tr className="border-t border-line">
								<th scope="row" className="py-4 pr-4 text-sm font-medium">
									Fit under 60
								</th>
								<td className="py-4 pr-4" colSpan={3}>
									<div className="flex flex-wrap items-center gap-3">
										<StagePill stage="out" />
										<span className="text-[13px] text-muted">
											Filtered out as noise before the model ever sees it — the cost is spent
											where it can change the answer.
										</span>
									</div>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div className="mt-10 grid gap-5 sm:grid-cols-3">
					{STAGE_ORDER.map((stage) => (
						<div key={stage} className="rounded-2xl bg-line-soft p-5">
							<h3 className="text-[15px] font-semibold tracking-tight">{STAGE_LABEL[stage]}</h3>
							<p className="mt-1.5 text-sm leading-relaxed text-muted">{STAGE_BLURB[stage]}</p>
						</div>
					))}
				</div>

				<p className="mt-6 text-[13px] text-muted">
					A lead the model fails to score twice falls back to Fit alone: 80+ still reaches Contact
					Now, 60–79 lands at Nurture.
				</p>
			</div>
		</section>
	);
}
