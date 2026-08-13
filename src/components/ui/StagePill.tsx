import { STAGE_LABEL, stageTone } from "../../lib/stages";
import { cx } from "../../lib/cx";
import type { StageKey } from "../../types";

interface StagePillProps {
	stage: StageKey;
	bold?: boolean;
	className?: string;
}

export function StagePill({ stage, bold, className }: StagePillProps) {
	return (
		<span
			data-stage={stageTone(stage)}
			className={cx(
				"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px]",
				bold ? "font-bold" : "font-medium",
				"bg-[var(--stage-soft)] text-[var(--stage)]",
				className,
			)}
		>
			<span className="size-1.5 rounded-full bg-current" />
			{STAGE_LABEL[stage]}
		</span>
	);
}
