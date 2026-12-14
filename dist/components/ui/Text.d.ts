import { type ComponentPropsWithRef } from "react";
declare const tones: {
    danger: string;
    accent: string;
    primary: string;
    secondary: string;
    muted: string;
};
declare const sizes: {
    "2xs": string;
    xs: string;
    sm: string;
    body: string;
};
type TextElement = "span" | "p" | "strong" | "code" | "bdi" | "em";
export type TextProps<E extends TextElement = "span"> = ComponentPropsWithRef<E> & {
    as?: E;
    weight?: "medium" | "semibold";
    mono?: boolean;
    wrap?: "truncate" | "anywhere" | "preserve";
    /** Semantic text colour. */
    tone?: keyof typeof tones;
    /**
     * Theme type size for metadata, body copy or titles. `body` matches table
     * cells, metadata values and form controls (`--ui-control-font-size`), so
     * text inside a table cell or beside a control is the same size as its
     * neighbours.
     */
    size?: keyof typeof sizes;
};
export declare function Text<E extends TextElement = "span">({ as: Tag, weight, mono, wrap, tone, size, className, ...props }: TextProps<E>): import("react").DetailedReactHTMLElement<Omit<TextProps<E>, "size" | "className" | "as" | "weight" | "mono" | "wrap" | "tone"> & {
    className: string;
}, HTMLSpanElement>;
export {};
