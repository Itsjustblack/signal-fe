import { Button } from "../ui/Button";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";
import { cx } from "../../lib/cx";

interface PagerProps {
	page: number;
	pageCount: number;
	onGo: (page: number) => void;
}

/** 1 … 4 5 6 … 20 — first, last and the current lead's neighbours. */
function pageNumbers(current: number, total: number): (number | "gap")[] {
	const wanted = new Set([1, total, current - 1, current, current + 1]);
	const pages = [...wanted].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);

	return pages.flatMap((page, index) => {
		const previous = pages[index - 1];
		if (previous && page - previous === 2) return [previous + 1, page];
		if (previous && page - previous > 2) return ["gap" as const, page];
		return [page];
	});
}

export function Pager({ page, pageCount, onGo }: PagerProps) {
	if (pageCount <= 1) return null;

	return (
		<nav className="flex items-center gap-1" aria-label="Pagination">
			<Button
				variant="ghost"
				size="sm"
				className="size-8 px-0"
				aria-label="Previous page"
				disabled={page === 1}
				onClick={() => onGo(page - 1)}
			>
				<ChevronLeftIcon className="size-4" />
			</Button>

			{pageNumbers(page, pageCount).map((item, index) =>
				item === "gap" ? (
					<span key={`gap-${index}`} className="px-1 text-[13px] text-faint">
						…
					</span>
				) : (
					<button
						key={item}
						type="button"
						onClick={() => onGo(item)}
						aria-current={item === page ? "page" : undefined}
						className={cx(
							"h-8 min-w-8 cursor-pointer rounded-lg px-2 text-[13px] font-medium tabular-nums transition-colors",
							item === page
								? "bg-ink text-white hover:bg-ink/85"
								: "text-muted hover:bg-line-soft hover:text-ink",
						)}
					>
						{item}
					</button>
				),
			)}

			<Button
				variant="ghost"
				size="sm"
				className="size-8 px-0"
				aria-label="Next page"
				disabled={page === pageCount}
				onClick={() => onGo(page + 1)}
			>
				<ChevronRightIcon className="size-4" />
			</Button>
		</nav>
	);
}
