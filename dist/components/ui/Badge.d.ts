import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
export type BadgeVariant = "soft" | "outline";
export type BadgeSize = "xs" | "sm" | "md";
export interface BadgeProps extends Omit<DomProps<"span">, `on${string}` | "tabIndex" | "role"> {
    tone: Tone | "default";
    count?: number;
    /**
     * `soft` (default) is a muted fill with coloured text. `outline` is a
     * coloured 1px border on a transparent background.
     */
    variant?: BadgeVariant;
    /**
     * `sm` (default) is the standard label. `xs` drops vertical padding for
     * inline counts (e.g. inside tabs); `md` is larger, with `text-xs`.
     */
    size?: BadgeSize;
    /** Show a leading status dot in the badge colour. */
    dot?: boolean;
    children?: ReactNode;
}
export declare function Badge(props: BadgeProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalBadge({ tone, count, variant, size, dot, className, children, ref, ...rest }: BadgeProps): import("react/jsx-runtime").JSX.Element;
