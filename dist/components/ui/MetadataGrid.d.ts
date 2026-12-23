/** Label and value pairs in a grid or aligned inline rows. */
import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type LayoutGap, type LayoutResponsive } from "../../lib/layout";
interface MetadataItem {
    /** The label displayed in the left column. */
    label: string;
    /** The value displayed in the right column — can be a string or JSX. */
    value: ReactNode;
}
export interface MetadataGridProps extends DomProps<"dl"> {
    /** Inline fits labels beside values. Grid places labels above values. */
    variant: "grid" | "inline";
    /** Stacked layout columns at mobile-first breakpoints. */
    columns?: LayoutResponsive<number>;
    /**
     * Stacked layout spacing units; ignored for inline. With `striped`, only
     * the column gap applies and rows touch.
     */
    gap?: LayoutGap;
    /** The list of label/value pairs to display. */
    items: MetadataItem[];
    /**
     * Shade every other row (the 1st, 3rd, …) with a subtle background, and
     * give every row padding and rounded corners so the shaded and unshaded
     * rows stay aligned. In the stacked layout the stripes follow the visual
     * rows at each breakpoint of `columns`. Set `--ui-metadata-stripe-color`
     * on the grid to change the stripe colour (defaults to `--bg-tertiary`).
     */
    striped?: boolean;
    /** Additional utility classes for the root container. */
    className?: string;
}
export declare function MetadataGrid({ items, variant, columns, gap, striped, className, ref, ...rest }: MetadataGridProps): import("react/jsx-runtime").JSX.Element;
export {};
