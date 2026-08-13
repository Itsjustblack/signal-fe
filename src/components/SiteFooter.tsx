export function SiteFooter() {
	return (
		<footer className="bg-ink">
			<div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-8 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
				<p>Signal — rules do the cheap work, the model reads the rest.</p>
				<p className="font-mono text-[12px] text-brand/80">Runs are scored by the workflow, not the browser.</p>
			</div>
		</footer>
	);
}
