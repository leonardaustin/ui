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
};
export interface TextProps extends ComponentPropsWithRef<"span"> {
    /** Semantic text colour. */
    tone?: keyof typeof tones;
    /** Theme type size for metadata, body copy or titles. */
    size?: keyof typeof sizes;
}
export declare function Text({ tone, size, className, ...props }: TextProps): import("react/jsx-runtime").JSX.Element;
export {};
