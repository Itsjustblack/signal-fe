import type { ComponentType } from "react";
import { BroomIcon, GaugeIcon, LayersIcon, RankIcon, ShieldIcon, SparkIcon } from "../icons";

interface Step {
	icon: ComponentType<{ className?: string }>;
	title: string;
	body: string;
}

const STEPS: Step[] = [
	{
		icon: BroomIcon,
		title: "Clean the export",
		body: "Text is trimmed and cased, emails and websites checked, budgets and headcounts turned into numbers, pasted header rows dropped.",
	},
	{
		icon: ShieldIcon,
		title: "Cut the noise",
		body: "Job seekers, students, vendors, competitors, spam and anyone with no way to reach them leave the run, each tagged with the reason.",
	},
	{
		icon: LayersIcon,
		title: "Merge the repeats",
		body: "The same person from two form fills becomes one row. People sharing a company domain become one account, and the strongest contact carries on.",
	},
	{
		icon: GaugeIcon,
		title: "Score the fit",
		body: "0–100 from budget, headcount, source, seniority, how well the lead can be identified, and whether the email is a company one.",
	},
	{
		icon: SparkIcon,
		title: "Read the intent",
		body: "Only leads scoring 60 or better reach the model, which rates buying intent 1–5 from the notes alone — no name, email or company attached.",
	},
	{
		icon: RankIcon,
		title: "Rank and file",
		body: "Fit and intent combine into a stage, the list sorts by intent then fit, and the run is filed so you can come back to it.",
	},
];

export function Pipeline() {
	return (
		<section className="border-y border-line bg-surface">
			<div className="mx-auto max-w-[1200px] px-5 py-16 text-center">
				<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">How a run works</h2>
				<p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
					Six steps that separate signal from noise.
				</p>

				<div className="mt-12 grid gap-x-10 gap-y-9 text-left sm:grid-cols-2 lg:grid-cols-3">
					{STEPS.map((step, index) => (
						<article key={step.title}>
							<div className="flex items-center gap-3">
								<span className="grid size-9 place-items-center rounded-xl border border-line bg-surface text-ink">
									<step.icon className="size-4.5" />
								</span>
								<span className="font-mono text-[12px] text-faint">
									{String(index + 1).padStart(2, "0")}
								</span>
							</div>
							<h3 className="mt-4 text-[15px] font-semibold tracking-tight">{step.title}</h3>
							<p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
