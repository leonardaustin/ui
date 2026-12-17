import type { CSSProperties, ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
type Part<E extends "table" | "thead" | "tbody" | "tfoot" | "tr" | "th" | "td"> = DomProps<E> & {
    children?: ReactNode;
};
type TableOptions = Part<"table"> & {
    /** Log rows use compact monospace text. */
    variant?: "default" | "log";
    /** Compact cells use less padding without switching to log typography. */
    density?: "default" | "compact";
    /** Separate body rows. Defaults to off in Cards and TablePage, on elsewhere. */
    rowDividers?: boolean;
    /** Tint alternating body rows. Automatic inside Cards. */
    striped?: boolean | "subtle";
    /** Plain and band keep body-sized labels in their original case. Band adds a tint. */
    headerAppearance?: "default" | "plain" | "band";
    caption?: string;
    /** Visually hide the caption while keeping it available to screen readers. Defaults to `false`. */
    captionHidden?: boolean;
    /** Keep the header row pinned while the table scrolls. Defaults to `false`. */
    stickyHeader?: boolean;
    /** Constrains the scrolling wrapper, for example "20rem". */
    maxHeight?: string;
};
export type TableProps = TableOptions & ({
    caption: string;
} | {
    "aria-label": string;
});
export declare function Table(props: TableProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalTable({ scrollLabel, standalone, variant, density, rowDividers, headerAppearance, striped, caption, captionHidden, stickyHeader, maxHeight, className, children, beforeTable, ...props }: TableOptions & {
    scrollLabel?: string;
    standalone?: boolean;
    beforeTable?: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function TableHead({ className, ...props }: Part<"thead">): import("react/jsx-runtime").JSX.Element;
export declare function TableBody({ className, ...props }: Part<"tbody">): import("react/jsx-runtime").JSX.Element;
export declare function TableFoot({ className, ...props }: Part<"tfoot">): import("react/jsx-runtime").JSX.Element;
export interface TableRowProps extends Part<"tr"> {
    /** Marks the row selected via `data-selected`, which applies the selected background. `aria-selected` is not set; pass it yourself only where it is valid (grid/treegrid rows). */
    selected?: boolean;
    /** Shows a pointer cursor for clickable rows. Defaults to `false`. */
    interactive?: boolean;
}
export declare function TableRow(props: TableRowProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalTableRow({ selected, interactive, className, ...props }: TableRowProps): import("react/jsx-runtime").JSX.Element;
export interface TableHeaderCellProps extends Part<"th"> {
    colSpan?: number;
    rowSpan?: number;
    scope?: "col" | "colgroup" | "row" | "rowgroup";
    /** Keep the first column at "start" or the last at "end". Match the body cells. */
    pin?: "start" | "end";
    /**
     * Hide at wrapper widths of 32rem or less.
     * Hiding uses a container query, so place the table in a block-level parent; shrink-to-fit parents such as inline-block collapse it.
     */
    lowPriority?: boolean;
    /** Horizontal text alignment of the cell. */
    align?: CSSProperties["textAlign"];
    /** Right-align with tabular figures for numeric columns. Defaults to `false`. */
    numeric?: boolean;
    /** Current sort direction, exposed as `aria-sort`. */
    sort?: "ascending" | "descending" | "none";
    /** Reports the requested next direction. Sorting and state updates belong to the caller. */
    onSort?: (direction: "ascending" | "descending") => void;
}
export declare function TableHeaderCell(props: TableHeaderCellProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalTableHeaderCell({ pin, lowPriority, numeric, align, sort, onSort, scope, className, style, children, ...props }: TableHeaderCellProps & {
    style?: CSSProperties;
}): import("react/jsx-runtime").JSX.Element;
export interface TableCellProps extends Part<"td"> {
    colSpan?: number;
    rowSpan?: number;
    /** Keep the first column at "start" or the last at "end". Match the header cell. */
    pin?: TableHeaderCellProps["pin"];
    /**
     * Hide at wrapper widths of 32rem or less.
     * Hiding uses a container query, so place the table in a block-level parent; shrink-to-fit parents such as inline-block collapse it.
     */
    lowPriority?: boolean;
    /** Horizontal text alignment of the cell. */
    align?: CSSProperties["textAlign"];
    /** Right-align with tabular figures for numeric columns. Defaults to `false`. */
    numeric?: boolean;
    /** Prevent the cell content from wrapping. Defaults to `false`. */
    nowrap?: boolean;
}
export declare function TableCell(props: TableCellProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalTableCell({ pin, lowPriority, numeric, align, nowrap, className, style, ...props }: TableCellProps & {
    style?: CSSProperties;
    title?: string;
}): import("react/jsx-runtime").JSX.Element;
export interface TableEmptyRowProps extends Part<"tr"> {
    /** Number of columns the empty-state cell spans; set to the table's column count. */
    colSpan: number;
}
export declare function TableEmptyRow({ colSpan, children, className, ...props }: TableEmptyRowProps): import("react/jsx-runtime").JSX.Element;
export {};
