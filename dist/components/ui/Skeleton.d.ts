import type { CSSProperties } from "react";
import type { DomProps } from "../../lib/domProps";
export interface SkeletonProps extends DomProps<"div"> {
    /** CSS width of the placeholder. */
    width?: CSSProperties["width"];
    /** CSS height of the placeholder. */
    height?: CSSProperties["height"];
}
/** Decorative placeholder. Label the surrounding loading region and set aria-busy there. */
export declare function Skeleton({ className, width, height, ref, ...props }: SkeletonProps): import("react/jsx-runtime").JSX.Element;
