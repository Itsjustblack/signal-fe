const POINTS = [
	{ label: "Monthly budget", points: 35, note: "The strongest single signal of whether the work is fundable." },
	{ label: "Employees", points: 20, note: "Mid-sized scores highest; the very large usually have marketing in house." },
	{ label: "Lead source", points: 20, note: "Referrals top, cold replies bottom." },
	{ label: "Senior title", points: 10, note: "Seniority — can this person say yes." },
	{ label: "Identity", points: 10, note: "Full marks for an email, half for a company and a title." },
	{ label: "Email domain", points: 5, note: "A corporate domain over a personal one." },
];

export function ScoreBreakdown() {
	return (
		<section className="mx-auto max-w-[1200px] px-5 py-16">
			<div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-16">
				<div>
					<p className="text-[12px] font-semibold tracking-[0.1em] text-muted uppercase">
						Fit, 0–100
					</p>
					<h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
						What earns a lead its score.
					</h2>
					<p className="mt-4 text-[15px] leading-relaxed text-muted">
						Fit answers one question: can we work with this company. It is all rules, no model, so
						the same lead always scores the same.
					</p>
					<p className="mt-3 text-[15px] leading-relaxed text-muted">
						Missing information scores nothing rather than being guessed at — a low score is a signal
						you're missing something worth going back for.
					</p>
				</div>

				<ul className="space-y-5">
					{POINTS.map((item) => (
						<li key={item.label}>
							<div className="flex items-baseline justify-between gap-4">
								<span className="text-sm font-medium">{item.label}</span>
								<span className="font-mono text-[13px] tabular-nums text-muted">
									{item.points} pts
								</span>
							</div>
							<div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line-soft">
								<div className="h-full rounded-full bg-brand" style={{ width: `${item.points}%` }} />
							</div>
							<p className="mt-1.5 text-[13px] text-muted">{item.note}</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
