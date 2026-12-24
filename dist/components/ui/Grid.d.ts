import type { DomProps } from "../../lib/domProps";
import { type LayoutAlign, type LayoutElement, type LayoutGap, type LayoutResponsive, type LayoutStyle } from "../../lib/layout";
export interface GridOptions {
    /** Group related values in a padded, bordered inset. */
    inset?: boolean;
    /** Equal columns, a CSS template, or values at mobile-first breakpoints. */
    columns: LayoutResponsive<number | string>;
    /** Space between rows and columns, in spacing-scale steps. */
    gap: LayoutGap;
    /** Overrides the gap between columns. */
    gapX?: LayoutGap;
    /** Overrides the gap between rows. */
    gapY?: LayoutGap;
    /** Vertical alignment of each item within its grid area. Defaults to `stretch`. */
    align?: LayoutAlign;
    /** Align each item within its grid area. */
    justify?: "start" | "center" | "end" | "stretch";
}
export type GridProps<E extends LayoutElement = "div"> = GridOptions & DomProps<E> & {
    as?: E;
    children?: React.ReactNode;
};
export declare function Grid<E extends LayoutElement = "div">({ as, inset, columns, gap, gapX, gapY, align, justify, className, ...props }: GridProps<E>): import("react").DetailedReactHTMLElement<Omit<GridProps<E>, "inset" | "columns" | "className" | "align" | "as" | "gap" | "justify" | "gapX" | "gapY"> & {
    className: string;
    style: LayoutStyle;
}, HTMLElement>;
