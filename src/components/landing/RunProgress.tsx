import { useRunProgress } from "../../hooks/useRunProgress";

/** Render this keyed on the attempt, so every run starts its bar from zero. */
export function RunProgress({ done }: { done: boolean }) {
	const { percent, label } = useRunProgress(done);

	return (
		<div className="mt-4 rounded-2xl border border-line bg-surface px-4 py-3.5">
			<div className="h-1.5 overflow-hidden rounded-full bg-line-soft">
				<div
					className="h-full rounded-full bg-brand transition-[width] duration-500"
					style={{ width: `${percent}%` }}
				/>
			</div>
			<div className="mt-2.5 flex items-center justify-between text-[13px]">
				<span className="font-medium">{label}</span>
				<span className="tabular-nums text-muted">{Math.round(percent)}%</span>
			</div>
		</div>
	);
}
