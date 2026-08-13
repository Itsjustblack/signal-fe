import { Link } from "react-router";
import { paths } from "../lib/paths";
import { SignalMark } from "./icons";

export function TopBar({ crumb }: { crumb?: string }) {
	return (
		<header className="sticky top-0 z-30 border-b border-line/80 bg-surface/85 backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-[1200px] items-center gap-3 px-5">
				<Link to={paths.home()} className="flex items-center gap-2.5">
					<SignalMark className="size-7" />
					<span className="text-[17px] font-bold tracking-tight">Signal</span>
				</Link>

				<span className="hidden h-4 w-px bg-line sm:block" />
				{crumb ? (
					<span className="truncate font-mono text-[13px] text-muted">{crumb}</span>
				) : (
					<span className="hidden text-[13px] text-muted sm:block">
						Lead qualification and triage
					</span>
				)}

				<span className="flex-1" />

				{crumb ? (
					<Link
						to={paths.home()}
						className="rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-brand transition-colors hover:bg-ink/85"
					>
						New run
					</Link>
				) : null}
			</div>
		</header>
	);
}
