export function Eyebrow({ children }: { children: React.ReactNode }) {
	return (
		<p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] text-muted uppercase">
			<span className="size-1.5 rounded-full bg-brand" />
			{children}
		</p>
	);
}
