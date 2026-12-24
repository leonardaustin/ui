import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
declare const tones: {
    default: string;
    primary: string;
    secondary: string;
    muted: string;
};
declare const sizes: {
    "2xs": string;
    xs: string;
    sm: string;
    base: string;
    lg: string;
    prose: string;
    body: string;
};
type TextElement = "span" | "p" | "strong" | "code" | "bdi" | "em" | "s" | "blockquote";
export type TextProps<E extends TextElement = "span"> = DomProps<E> & {
    as?: E;
    children?: React.ReactNode;
    mono?: boolean;
    wrap?: "truncate" | "anywhere" | "preserve";
    /** Semantic text colour. */
    tone?: Tone | keyof typeof tones;
    /**
     * Theme type size for metadata, body copy or titles. `body` matches table
     * cells, metadata values and form controls (`--ui-control-font-size`), so
     * text inside a table cell or beside a control is the same size as its
     * neighbours. Use `prose` for reading text and `base` or `lg` for larger samples.
     */
    size?: keyof typeof sizes;
};
export declare function Text<E extends TextElement = "span">({ as: Tag, mono, wrap, tone: ownTone, size: ownSize, className, ...props }: TextProps<E>): import("react").DetailedReactHTMLElement<Omit<TextProps<E>, "className" | "size" | "as" | "wrap" | "tone" | "mono"> & {
    className: string;
}, HTMLElement>;
export {};
