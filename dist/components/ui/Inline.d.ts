import type { DomProps } from "../../lib/domProps";
import { type LayoutAlign, type LayoutBreakpoint, type LayoutElement, type LayoutGap, type LayoutJustify, type LayoutStyle } from "../../lib/layout";
export interface InlineOptions {
    /** Space between children, in spacing-scale steps. */
    gap: LayoutGap;
    /** Overrides horizontal spacing. */
    gapX?: LayoutGap;
    /** Overrides vertical spacing. */
    gapY?: LayoutGap;
    /** Cross-axis alignment of children. Defaults to `stretch`. */
    align?: LayoutAlign;
    /** Main-axis distribution of children. Defaults to `start`. */
    justify?: LayoutJustify;
    /** Let children wrap onto multiple lines instead of overflowing. */
    wrap?: boolean;
    /** Render as `inline-flex` so the container sits in the text flow instead of filling the line. */
    inline?: boolean;
    /** Column below this breakpoint; row at and above it. */
    stackBelow?: LayoutBreakpoint;
}
type InternalProps<E extends LayoutElement | "span"> = InlineOptions & DomProps<E> & {
    as?: E;
    children?: React.ReactNode;
};
export type InlineProps<E extends LayoutElement = "div"> = InternalProps<E>;
export declare function Inline<E extends LayoutElement = "div">(props: InlineProps<E>): import("react/jsx-runtime").JSX.Element;
export declare function InternalInline<E extends LayoutElement | "span">({ as, gap, gapX, gapY, align, justify, wrap, inline, stackBelow, className, ...props }: InternalProps<E> & {
    title?: string;
}): import("react").DetailedReactHTMLElement<Omit<InlineOptions & Pick<import("react").ComponentPropsWithRef<E>, Extract<keyof import("react").ComponentPropsWithRef<E>, `aria-${string}` | `on${string}` | "id" | "ref" | "role" | "tabIndex">> & {
    [key: `data-${string}`]: string | number | boolean | undefined;
    className?: string;
} & {
    as?: E | undefined;
    children?: React.ReactNode;
} & {
    title?: string;
}, "inline" | "className" | "align" | "as" | "wrap" | "gap" | "justify" | "gapX" | "gapY" | "stackBelow"> & {
    className: string;
    style: LayoutStyle;
}, HTMLElement>;
export {};
