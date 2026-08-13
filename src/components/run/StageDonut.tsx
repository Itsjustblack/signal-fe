import { useState } from "react";
import { stageColor, stageTone } from "../../lib/stages";
import { formatNumber, plural } from "../../lib/format";
import { cx } from "../../lib/cx";
import type { StageKey, StageTally } from "../../types";

const RADIUS = 78;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 4;

interface Arc {
	tally: StageTally;
	length: number;
	visible: number;
	offset: number;
}

interface StageDonutProps {
	tallies: StageTally[];
	total: number;
}

export function StageDonut({ tallies, total }: StageDonutProps) {
	const [hot, setHot] = useState<StageKey | null>(null);
	const drawn = tallies.filter((tally) => tally.count > 0);
	const gap = drawn.length > 1 ? GAP : 0;

	// Each arc starts where the ones before it ended, so the ring closes exactly once.
	const arcs = drawn.reduce<Arc[]>((laid, tally) => {
		const length = (tally.count / total) * CIRCUMFERENCE;
		const last = laid.at(-1);
		return [
			...laid,
			{
				tally,
				length,
				visible: Math.max(length - gap, 0.5),
				offset: last ? last.offset + last.length : 0,
			},
		];
	}, []);

	return (
		<div className="flex flex-1 flex-wrap items-center justify-center gap-8 px-5 py-7">
			<div className="relative shrink-0">
				<svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90" role="img">
					<title>Leads by stage</title>
					<circle cx="100" cy="100" r={RADIUS} fill="none" stroke="var(--color-line-soft)" strokeWidth="26" />
					{arcs.map(({ tally, visible, offset }) => (
						<circle
							key={tally.key}
							cx="100"
							cy="100"
							r={RADIUS}
							fill="none"
							stroke={stageColor(tally.key)}
							strokeWidth="26"
							strokeDasharray={`${visible} ${CIRCUMFERENCE - visible}`}
							strokeDashoffset={-offset}
							className={cx("transition-opacity", hot && hot !== tally.key && "opacity-30")}
						/>
					))}
				</svg>

				<div className="absolute inset-0 grid place-content-center text-center">
					<div className="text-2xl font-semibold tracking-tight tabular-nums">
						{formatNumber(total)}
					</div>
					<div className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">leads</div>
				</div>
			</div>

			<ul className="min-w-[13rem] flex-1">
				{tallies.map((tally) => (
					<li
						key={tally.key}
						data-stage={stageTone(tally.key)}
						onMouseEnter={() => setHot(tally.key)}
						onMouseLeave={() => setHot(null)}
						className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-canvas"
					>
						<span className="size-2.5 shrink-0 rounded-sm bg-[var(--stage)]" />
						<span className="flex-1 font-medium">{tally.label}</span>
						<span className="tabular-nums">{formatNumber(tally.count)}</span>
						<span className="w-12 text-right tabular-nums text-muted">{tally.share}%</span>
					</li>
				))}
			</ul>

			<p className="sr-only">
				{tallies.map((tally) => `${tally.label}: ${plural(tally.count, "lead")}`).join(", ")}
			</p>
		</div>
	);
}
