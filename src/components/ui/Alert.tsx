import { AlertIcon } from "../icons";

export function Alert({ children }: { children: React.ReactNode }) {
	return (
		<div
			role="alert"
			className="flex items-start gap-2.5 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-3 text-[13px] leading-relaxed text-danger"
		>
			<AlertIcon className="mt-px size-4 shrink-0" />
			<span>{children}</span>
		</div>
	);
}
