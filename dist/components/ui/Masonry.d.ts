import type { ReactNode } from "react";
export interface MasonryProps {
    /** Fade the bottom edge until a child receives focus. */
    fade?: boolean;
    /** Each child stays together. Reading order runs down each column. */
    children: ReactNode;
}
/** Balance variable-height items across one, two or four columns based on available width. */
export declare function Masonry({ children, fade }: MasonryProps): import("react/jsx-runtime").JSX.Element;
