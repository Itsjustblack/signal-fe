import type { ReactNode } from "react";

interface IconProps {
	className?: string;
}

function Glyph({ children, className = "size-4" }: IconProps & { children: ReactNode }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.75}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			{children}
		</svg>
	);
}

/** The wordmark's badge: a signal going out, and the reading coming back. */
export function SignalMark({ className = "size-8" }: IconProps) {
	return (
		<svg viewBox="0 0 32 32" className={className} aria-hidden="true">
			<rect width="32" height="32" rx="9" className="fill-ink" />
			<g fill="none" className="stroke-brand" strokeWidth={2.2} strokeLinecap="round">
				<path d="M12 12q-3 4 0 8" />
				<path d="M20 12q3 4 0 8" />
				<path d="M8 8q-5 8 0 16" opacity="0.55" />
				<path d="M24 8q5 8 0 16" opacity="0.55" />
			</g>
			<circle cx="16" cy="16" r="2.4" className="fill-brand" />
		</svg>
	);
}

export const UploadIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M12 3v12" />
		<path d="m8 7 4-4 4 4" />
		<path d="M20 15v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" />
	</Glyph>
);

export const FileIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
		<path d="M14 2v6h6" />
	</Glyph>
);

export const CloseIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M18 6 6 18" />
		<path d="m6 6 12 12" />
	</Glyph>
);

export const CheckIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M20 6 9 17l-5-5" />
	</Glyph>
);

export const AlertIcon = (p: IconProps) => (
	<Glyph {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 8v4.5" />
		<path d="M12 16h.01" />
	</Glyph>
);

export const ArrowRightIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M5 12h14" />
		<path d="m12 5 7 7-7 7" />
	</Glyph>
);

export const ArrowLeftIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M19 12H5" />
		<path d="m12 19-7-7 7-7" />
	</Glyph>
);

export const ChevronRightIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="m9 18 6-6-6-6" />
	</Glyph>
);

export const ChevronLeftIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="m15 18-6-6 6-6" />
	</Glyph>
);

export const DownloadIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M12 15V3" />
		<path d="m8 11 4 4 4-4" />
		<path d="M20 15v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" />
	</Glyph>
);

export const SearchIcon = (p: IconProps) => (
	<Glyph {...p}>
		<circle cx="11" cy="11" r="7" />
		<path d="m20.5 20.5-4.2-4.2" />
	</Glyph>
);

export const TrashIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M3.5 6h17" />
		<path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6" />
		<path d="m18.5 6-.9 13.1a2 2 0 0 1-2 1.9h-7.2a2 2 0 0 1-2-1.9L5.5 6" />
	</Glyph>
);

export const TableIcon = (p: IconProps) => (
	<Glyph {...p}>
		<rect x="3" y="4" width="18" height="16" rx="2" />
		<path d="M3 9.5h18" />
		<path d="M9.5 9.5V20" />
	</Glyph>
);

export const BroomIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M14 3 21 10" />
		<path d="M17.5 6.5 9 15" />
		<path d="M9 15 4 20l3.5 1 1.5-2.5L11.5 20 13 15z" />
	</Glyph>
);

export const ShieldIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M20 12.5c0 4.5-3.2 6.9-7.6 8.4a1.2 1.2 0 0 1-.8 0C7.2 19.4 4 17 4 12.5V6.4a1 1 0 0 1 .7-1c2-.6 4.5-1.6 6.7-2.9a1.2 1.2 0 0 1 1.2 0c2.2 1.3 4.7 2.3 6.7 2.9a1 1 0 0 1 .7 1z" />
		<path d="m9.5 12 1.9 1.9 3.6-3.8" />
	</Glyph>
);

export const LayersIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="m12 3 9 4.5-9 4.5-9-4.5z" />
		<path d="m3 12.5 9 4.5 9-4.5" />
		<path d="m3 17 9 4.5 9-4.5" />
	</Glyph>
);

export const GaugeIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M3.4 18a9.5 9.5 0 1 1 17.2 0" />
		<path d="m12 14 4.2-4.2" />
	</Glyph>
);

export const SparkIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M12 3.5 13.7 9 19 10.7 13.7 12.4 12 18l-1.7-5.6L5 10.7 10.3 9z" />
		<path d="M18.5 16.5 19 18l1.5.5L19 19l-.5 1.5L18 19l-1.5-.5L18 18z" />
	</Glyph>
);

export const RankIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M8 6h13" />
		<path d="M8 12h9" />
		<path d="M8 18h5" />
		<path d="M3.5 6h.01" />
		<path d="M3.5 12h.01" />
		<path d="M3.5 18h.01" />
	</Glyph>
);

export const ClockIcon = (p: IconProps) => (
	<Glyph {...p}>
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7.5V12l3 1.8" />
	</Glyph>
);

export const InboxIcon = (p: IconProps) => (
	<Glyph {...p}>
		<path d="M21 12h-5l-1.5 2.5h-5L8 12H3" />
		<path d="M6.2 5.3 3 12v5.5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V12l-3.2-6.7a2 2 0 0 0-1.8-1.1H8a2 2 0 0 0-1.8 1.1z" />
	</Glyph>
);
