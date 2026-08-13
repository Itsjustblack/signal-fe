import { useRef, useState } from "react";
import type { DragEvent } from "react";
import { useNavigate } from "react-router";
import { Button } from "../ui/Button";
import { Alert } from "../ui/Alert";
import { CloseIcon, FileIcon, UploadIcon } from "../icons";
import { RunProgress } from "./RunProgress";
import { useTriage } from "../../hooks/useRuns";
import { MAX_FILE_BYTES } from "../../lib/config";
import { formatBytes } from "../../lib/format";
import { paths } from "../../lib/paths";
import { cx } from "../../lib/cx";

const EXPECTED_COLUMNS =
	"lead_id · created · name · email · company · employees · website · title · source · monthly_budget · notes";

export function UploadPanel() {
	const input = useRef<HTMLInputElement>(null);
	const [file, setFile] = useState<File | null>(null);
	const [dragging, setDragging] = useState(false);
	const [rejected, setRejected] = useState<string | null>(null);

	const navigate = useNavigate();
	const triage = useTriage();
	const busy = triage.isPending;
	const error = rejected ?? (triage.error ? triage.error.message : null);

	function take(next: File | undefined) {
		if (!next) return;
		triage.reset();

		if (!/\.csv$/i.test(next.name)) {
			setFile(null);
			setRejected("Only CSV files are accepted.");
			return;
		}
		if (next.size > MAX_FILE_BYTES) {
			setFile(null);
			setRejected("That file is larger than 10 MB.");
			return;
		}

		setRejected(null);
		setFile(next);
	}

	function clear() {
		setFile(null);
		setRejected(null);
		triage.reset();
		if (input.current) input.current.value = "";
	}

	function run() {
		if (!file || busy) return;
		triage.mutate(file, {
			onSuccess: (created) => navigate(paths.run(created.id)),
		});
	}

	function onDrop(event: DragEvent<HTMLElement>) {
		event.preventDefault();
		setDragging(false);
		if (!busy) take(event.dataTransfer.files[0]);
	}

	return (
		<div
			id="upload"
			className="mx-auto w-full max-w-3xl"
		>
			<input
				ref={input}
				type="file"
				accept=".csv,text/csv"
				hidden
				onChange={(event) => take(event.target.files?.[0])}
			/>

			{file ? (
				<div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
					<span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-canvas text-ink">
						<FileIcon className="size-4.5" />
					</span>
					<span className="min-w-0 flex-1">
						<span className="block truncate text-sm font-medium">
							{file.name}
						</span>
						<span className="block text-[13px] text-muted">
							{formatBytes(file.size)}
						</span>
					</span>
					<Button
						variant="ghost"
						size="sm"
						className="size-8 px-0"
						aria-label="Remove file"
						disabled={busy}
						onClick={clear}
					>
						<CloseIcon className="size-4" />
					</Button>
				</div>
			) : (
				<button
					type="button"
					onClick={() => input.current?.click()}
					onDragEnter={(event) => {
						event.preventDefault();
						setDragging(true);
					}}
					onDragOver={(event) => event.preventDefault()}
					onDragLeave={() => setDragging(false)}
					onDrop={onDrop}
					className={cx(
						"flex w-full cursor-pointer flex-col items-center gap-3 rounded-2xl border border-dashed px-6 py-12 transition-colors",
						dragging
							? "border-ink bg-brand-soft"
							: "border-line bg-surface/60 hover:border-ink/40 hover:bg-surface",
					)}
				>
					<span className="grid size-11 place-items-center rounded-xl border border-line bg-canvas text-ink">
						<UploadIcon className="size-5" />
					</span>
					<span className="text-[15px] font-medium">
						Drop your lead export here, or browse
					</span>
					<span className="max-w-lg text-center font-mono text-[11px] leading-relaxed text-faint">
						{EXPECTED_COLUMNS}
					</span>
				</button>
			)}

			{error ? (
				<div className="mt-3">
					<Alert>{error}</Alert>
				</div>
			) : null}

			{busy || triage.isSuccess ? (
				<RunProgress
					key={triage.submittedAt}
					done={triage.isSuccess}
				/>
			) : (
				<div className="mt-4 flex flex-col items-center gap-3">
					<Button
						size="lg"
						pill
						disabled={!file}
						onClick={run}
						className="w-full sm:w-auto"
					>
						Run triage
					</Button>
					<p className="text-[13px] text-muted">
						{file
							? "Scoring usually takes under a minute."
							: "The file is sent to the workflow for scoring — nothing runs in this browser."}
					</p>
				</div>
			)}
		</div>
	);
}
