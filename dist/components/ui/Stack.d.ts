import type { DomProps } from "../../lib/domProps";
import { type LayoutAlign, type LayoutElement, type LayoutGap, type LayoutJustify, type LayoutStyle } from "../../lib/layout";
export interface StackOptions {
    /** Spacing units between children. */
    gap: LayoutGap;
    /** Constrain a section such as a long form or a scrolling list. */
    maxWidth?: string;
    maxHeight?: string;
    /** Cross-axis alignment of children; defaults to `stretch`. */
    align?: LayoutAlign;
    /** Main-axis distribution of children; defaults to `start`. */
    justify?: LayoutJustify;
}
type InternalProps<E extends LayoutElement | "span"> = StackOptions & DomProps<E> & {
    as?: E;
    children?: React.ReactNode;
};
export type StackProps<E extends LayoutElement = "div"> = InternalProps<E>;
export declare function Stack<E extends LayoutElement = "div">(props: StackProps<E>): import("react/jsx-runtime").JSX.Element;
export declare function InternalStack<E extends LayoutElement | "span">({ as, gap, maxWidth, maxHeight, align, justify, className, ...props }: InternalProps<E>): import("react").DetailedReactHTMLElement<Omit<InternalProps<E>, "className" | "align" | "as" | "maxWidth" | "gap" | "maxHeight" | "justify"> & {
    className: string;
    style: LayoutStyle;
}, HTMLElement>;
export {};
