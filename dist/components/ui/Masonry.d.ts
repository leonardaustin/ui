import { type ReactNode } from "react";
export interface MasonryItemProps {
    /** Columns to occupy in a bricks layout. Two falls back to one on narrow screens. */
    span?: 1 | 2;
    children: ReactNode;
}
/** Wrap each child of a bricks layout so it can track its natural height. */
export declare function MasonryItem({ span, children }: MasonryItemProps): import("react/jsx-runtime").JSX.Element;
export interface MasonryProps {
    /** Use bricks to fill gaps with later items. Reading and tab order stay in source order. */
    layout?: "columns" | "bricks";
    /** Fade the bottom edge until a child receives focus. */
    fade?: boolean;
    /** Items flow down each column by default. For bricks, wrap each in a MasonryItem. */
    children: ReactNode;
}
/** Balance variable-height items across one to four columns based on available width. */
export declare function Masonry({ children, fade, layout }: MasonryProps): import("react/jsx-runtime").JSX.Element;
