import type { ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router";
import { cx } from "../../lib/cx";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface Styling {
	variant?: Variant;
	size?: Size;
	pill?: boolean;
	className?: string;
}

const VARIANTS: Record<Variant, string> = {
	primary:
		"bg-ink text-brand hover:bg-ink/85 disabled:bg-line-soft disabled:text-faint disabled:opacity-100",
	outline: "border border-line bg-surface text-ink hover:border-ink/30",
	ghost: "text-muted hover:bg-line-soft hover:text-ink",
};

const SIZES: Record<Size, string> = {
	sm: "h-8 gap-1.5 px-3 text-[13px]",
	md: "h-10 px-4 text-sm",
	lg: "h-12 px-6 text-[15px]",
};

function styles({ variant = "primary", size = "md", pill, className }: Styling): string {
	return cx(
		"inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors",
		"cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
		pill ? "rounded-full" : "rounded-xl",
		VARIANTS[variant],
		SIZES[size],
		className,
	);
}

export function Button({
	variant,
	size,
	pill,
	className,
	type = "button",
	...rest
}: Styling & ButtonHTMLAttributes<HTMLButtonElement>) {
	return <button type={type} className={styles({ variant, size, pill, className })} {...rest} />;
}

export function LinkButton({
	variant,
	size,
	pill,
	className,
	...rest
}: Styling & LinkProps) {
	return <Link className={styles({ variant, size, pill, className })} {...rest} />;
}
