import { useMemo, useState, type ReactNode } from "react";
import { Button } from "../ui/Button";
import { StagePill } from "../ui/StagePill";
import { Pager } from "./Pager";
import { DownloadIcon, SearchIcon } from "../icons";
import { columnsOf, downloadCsv } from "../../lib/csv";
import { formatMoneyRange, formatNumber, formatRange, plural, toNumber, toText } from "../../lib/format";
import { STAGE_LABEL, STAGE_ORDER, stageKeyOf } from "../../lib/stages";
import { cx } from "../../lib/cx";
import type { LeadRow, StageKey } from "../../types";

interface Ranked {
	rank: number;
	row: LeadRow;
}

interface Column {
	key: string;
	label: string;
	head?: string;
	cell: (entry: Ranked) => ReactNode;
}

const SEARCH_FIELDS = ["lead_id", "name", "company", "email", "title", "source", "notes"];

/** Columns the table lays out itself; anything else the workflow sends is appended as text. */
const HANDLED = new Set([
	"lead_id",
	"company",
	"website",
	"name",
	"title",
	"email",
	"source",
	"employees_min",
	"employees_max",
	"monthly_budget_usd_min",
	"monthly_budget_usd_max",
	"fit_score",
	"intent",
	"lead_stage",
	"notes",
	"created",
]);

function Prose({ text }: { text: string }) {
	if (!text) return <span className="text-faint">—</span>;
	return (
		<span className="line-clamp-3 leading-relaxed" title={text}>
			{text}
		</span>
	);
}

function Blank() {
	return <span className="text-faint">—</span>;
}

const BASE_COLUMNS: Column[] = [
	{
		key: "rank",
		label: "#",
		head: "w-12",
		cell: ({ rank }) => <span className="tabular-nums text-faint">{rank}</span>,
	},
	{
		key: "company",
		label: "Company",
		cell: ({ row }) => (
			<span className="block min-w-[10rem]">
				<span className="block font-medium">{toText(row.company) || <Blank />}</span>
				{row.website ? (
					<span className="block font-mono text-[12px] text-muted">{toText(row.website)}</span>
				) : null}
			</span>
		),
	},
	{
		key: "contact",
		label: "Contact",
		cell: ({ row }) => (
			<span className="block min-w-[10rem]">
				<span className="block">{toText(row.name) || <Blank />}</span>
				<span className="block text-[12px] text-muted">{toText(row.title)}</span>
			</span>
		),
	},
	{
		key: "email",
		label: "Email",
		cell: ({ row }) => <span className="font-mono text-[12px]">{toText(row.email) || <Blank />}</span>,
	},
	{ key: "source", label: "Source", cell: ({ row }) => toText(row.source) || <Blank /> },
	{
		key: "employees",
		label: "People",
		cell: ({ row }) => (
			<span className="tabular-nums">{formatRange(row.employees_min, row.employees_max)}</span>
		),
	},
	{
		key: "budget",
		label: "Budget / mo",
		cell: ({ row }) => (
			<span className="tabular-nums">
				{formatMoneyRange(row.monthly_budget_usd_min, row.monthly_budget_usd_max)}
			</span>
		),
	},
	{
		key: "fit",
		label: "Fit",
		cell: ({ row }) => {
			const score = toNumber(row.fit_score);
			if (score === null) return <Blank />;
			return (
				<span className="block w-16">
					<span className="tabular-nums">{score}</span>
					<span className="mt-1 block h-1 overflow-hidden rounded-full bg-line-soft">
						<span className="block h-full rounded-full bg-ink/70" style={{ width: `${score}%` }} />
					</span>
				</span>
			);
		},
	},
	{
		key: "intent",
		label: "Intent",
		cell: ({ row }) => {
			const intent = toNumber(row.intent);
			return intent ? <span className="tabular-nums">{intent}</span> : <Blank />;
		},
	},
	{
		key: "lead_stage",
		label: "Stage",
		cell: ({ row }) => <StagePill stage={stageKeyOf(row.lead_stage)} bold />,
	},
	{
		key: "notes",
		label: "Notes",
		head: "min-w-[20rem]",
		cell: ({ row }) => <Prose text={toText(row.notes)} />,
	},
	{
		key: "lead_id",
		label: "Lead ID",
		cell: ({ row }) => <span className="font-mono text-[12px] text-muted">{toText(row.lead_id)}</span>,
	},
	{
		key: "created",
		label: "Created",
		cell: ({ row }) => <span className="tabular-nums">{toText(row.created) || <Blank />}</span>,
	},
];

const PAGE_SIZES = [25, 50, 100, 0];

export function LeadTable({ rows, fileName }: { rows: LeadRow[]; fileName: string }) {
	const [query, setQuery] = useState("");
	const [stage, setStage] = useState<StageKey | "all">("all");
	const [pageSize, setPageSize] = useState(25);
	const [page, setPage] = useState(1);

	// Any change to what is on screen sends the reader back to the top of the list.
	function search(next: string) {
		setQuery(next);
		setPage(1);
	}

	function filterStage(next: StageKey | "all") {
		setStage(next);
		setPage(1);
	}

	function resize(next: number) {
		setPageSize(next);
		setPage(1);
	}

	const ranked = useMemo<Ranked[]>(() => rows.map((row, index) => ({ rank: index + 1, row })), [rows]);

	const columns = useMemo<Column[]>(() => {
		const extras = columnsOf(rows)
			.filter((key) => !HANDLED.has(key))
			.map<Column>((key) => ({
				key,
				label: key.replace(/_/g, " "),
				cell: ({ row }) => toText(row[key]) || <Blank />,
			}));
		return [...BASE_COLUMNS, ...extras];
	}, [rows]);

	const counts = useMemo(() => {
		const tally = new Map<StageKey, number>();
		for (const { row } of ranked) {
			const key = stageKeyOf(row.lead_stage);
			tally.set(key, (tally.get(key) ?? 0) + 1);
		}
		return tally;
	}, [ranked]);

	const filtered = useMemo(() => {
		const needle = query.trim().toLowerCase();

		return ranked.filter(({ row }) => {
			if (stage !== "all" && stageKeyOf(row.lead_stage) !== stage) return false;
			if (!needle) return true;
			return SEARCH_FIELDS.some((field) => toText(row[field]).toLowerCase().includes(needle));
		});
	}, [ranked, query, stage]);

	const size = pageSize || filtered.length || 1;
	const pageCount = Math.max(1, Math.ceil(filtered.length / size));
	const current = Math.min(page, pageCount);
	const start = (current - 1) * size;
	const visible = filtered.slice(start, start + size);

	const stageChips: { key: StageKey | "all"; label: string; count: number }[] = [
		{ key: "all", label: "All", count: ranked.length },
		...STAGE_ORDER.map((key) => ({ key, label: STAGE_LABEL[key], count: counts.get(key) ?? 0 })),
	];

	return (
		<div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-surface">
			<div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3">
				<label className="relative flex-1 sm:max-w-xs">
					<SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
					<input
						type="search"
						value={query}
						onChange={(event) => search(event.target.value)}
						placeholder="Search name, company, notes…"
						aria-label="Search leads"
						className="h-9 w-full rounded-xl border border-line bg-canvas/60 pr-3 pl-9 text-sm placeholder:text-faint focus:border-ink focus:bg-surface focus:outline-none"
					/>
				</label>

				<div className="flex flex-wrap items-center gap-1.5">
					{stageChips.map((chip) => (
						<button
							key={chip.key}
							type="button"
							onClick={() => filterStage(chip.key)}
							className={cx(
								"h-8 cursor-pointer rounded-lg px-3 text-[13px] font-medium transition-colors",
								chip.key === stage
									? "bg-ink text-white hover:bg-ink/85"
									: "text-muted hover:bg-line-soft hover:text-ink",
							)}
						>
							{chip.label}
							<span className="ml-1.5 tabular-nums opacity-60">{formatNumber(chip.count)}</span>
						</button>
					))}
				</div>

				<span className="flex-1" />

				<Button
					variant="outline"
					size="sm"
					disabled={filtered.length === 0}
					onClick={() => downloadCsv(filtered.map((entry) => entry.row), fileName)}
				>
					<DownloadIcon className="size-4" />
					Download CSV
				</Button>
			</div>

			{filtered.length === 0 ? (
				<p className="px-5 py-16 text-center text-sm text-muted">
					No leads match that search.
				</p>
			) : (
				<div className="min-h-0 flex-1 overflow-auto">
					<table className="w-full border-collapse text-left text-[13px]">
						<thead>
							<tr>
								{columns.map((column) => (
									<th
										key={column.key}
										className={cx(
											"sticky top-0 z-10 border-b border-line bg-canvas px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap text-faint uppercase",
											column.head,
										)}
									>
										{column.label}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{visible.map((entry) => (
								<tr key={entry.row.lead_id ?? entry.rank} className="hover:bg-canvas/70">
									{columns.map((column) => (
										<td
											key={column.key}
											className="border-b border-line-soft px-4 py-3 align-top whitespace-nowrap"
										>
											{column.cell(entry)}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
				<p className="text-[13px] text-muted tabular-nums">
					{filtered.length === 0
						? "Nothing to show"
						: `Showing ${formatNumber(start + 1)}–${formatNumber(start + visible.length)} of ${plural(filtered.length, "lead")}`}
				</p>

				<div className="flex items-center gap-4">
					<Pager page={current} pageCount={pageCount} onGo={setPage} />
					<label className="flex items-center gap-2 text-[13px] text-muted">
						Rows
						<select
							value={pageSize}
							onChange={(event) => resize(Number(event.target.value))}
							className="h-8 rounded-lg border border-line bg-surface px-2 text-[13px] text-ink focus:border-ink focus:outline-none"
						>
							{PAGE_SIZES.map((option) => (
								<option key={option} value={option}>
									{option === 0 ? "All" : option}
								</option>
							))}
						</select>
					</label>
				</div>
			</div>
		</div>
	);
}
