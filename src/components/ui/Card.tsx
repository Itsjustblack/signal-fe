import { cx } from "../../lib/cx";

interface CardProps {
	className?: string;
	children: React.ReactNode;
}

export function Card({ className, children }: CardProps) {
	return (
		<section className={cx("rounded-2xl border border-line bg-surface", className)}>{children}</section>
	);
}

interface CardHeadProps {
	title: string;
	sub?: string;
	actions?: React.ReactNode;
}

export function CardHead({ title, sub, actions }: CardHeadProps) {
	return (
		<header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
			<div>
				<h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
				{sub ? <p className="mt-0.5 text-[13px] text-muted">{sub}</p> : null}
			</div>
			{actions ? <div className="flex items-center gap-2">{actions}</div> : null}
		</header>
	);
}
