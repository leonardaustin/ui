import type { DomProps } from "../../lib/domProps";
export type AvatarSize = "xs" | "sm" | "md" | "lg";
export type AvatarProps<E extends "div" | "span" = "div"> = DomProps<E> & {
    /** Use span inside an inline label or button. */
    as?: E;
    /** Person's name; yields the initials, a stable background colour and the accessible label. */
    name: string;
    /** Image URL. Falls back to initials if the photo fails to load. */
    src?: string;
    /** Avatar size. Defaults to "md". */
    size?: AvatarSize;
    /** Additional utility classes for the root element. */
    className?: string;
};
export declare function Avatar<E extends "div" | "span" = "div">({ as, name, src, size, className, ref, ...rest }: AvatarProps<E>): import("react/jsx-runtime").JSX.Element;
