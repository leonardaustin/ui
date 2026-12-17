import type { DomProps } from "../../lib/domProps";
import { type LayoutElement, type LayoutResponsive, type LayoutStyle } from "../../lib/layout";
export interface GridItemOptions {
    /** Number of columns occupied, optionally at each breakpoint. */
    span?: LayoutResponsive<number>;
}
export type GridItemProps<E extends LayoutElement = "div"> = GridItemOptions & DomProps<E> & {
    as?: E;
    children?: React.ReactNode;
};
export declare function GridItem<E extends LayoutElement = "div">({ as, span, className, ...props }: GridItemProps<E>): import("react").DetailedReactHTMLElement<Omit<GridItemProps<E>, "span" | "className" | "as"> & {
    className: string;
    style: LayoutStyle;
}, HTMLElement>;
