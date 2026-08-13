import { stageTone } from "../../lib/stages";
import { formatNumber } from "../../lib/format";
import type { StageTally } from "../../types";

interface StatCardsProps {
	total: number;
	tallies: StageTally[];
	filedAt: string;
}

export function StatCards({ total, tallies, filedAt }: StatCardsProps) {
	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			<article className="rounded-2xl border border-ink bg-ink p-5 text-white">
				<p className="font-mono text-[11px] tracking-[0.12em] text-white/60 uppercase">Total leads</p>
				<p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
					{formatNumber(total)}
				</p>
				<p className="mt-4 text-[13px] text-white/60">{filedAt}</p>
			</article>

			{tallies.map((tally) => (
				<article
					key={tally.key}
					data-stage={stageTone(tally.key)}
					className="rounded-2xl border border-line bg-surface p-5"
				>
					<p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
						<span className="size-2 rounded-full bg-[var(--stage)]" />
						{tally.label}
					</p>
					<p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums">
						{formatNumber(tally.count)}
					</p>
					<div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line-soft">
						<div
							className="h-full rounded-full bg-[var(--stage)]"
							style={{ width: `${tally.share}%` }}
						/>
					</div>
					<p className="mt-2 text-[13px] text-muted tabular-nums">{tally.share}% of the run</p>
				</article>
			))}
		</div>
	);
}
