import type { ComponentPropsWithRef } from "react";
declare const tones: {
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
export interface TextProps extends ComponentPropsWithRef<"span"> {
    /** Semantic text colour. */
    tone?: keyof typeof tones;
    /**
     * Theme type size for metadata, body copy or titles. `body` matches table
     * cells, metadata values and form controls (`--ui-control-font-size`), so
     * text inside a table cell or beside a control is the same size as its
     * neighbours.
     */
    size?: keyof typeof sizes;
}
export declare function Text({ tone, size, className, ...props }: TextProps): import("react/jsx-runtime").JSX.Element;
export {};
