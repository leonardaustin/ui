import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface LinkTreeItem {
    title: string;
    href: string;
    /** Decorative icon before the title. */
    leading?: ReactNode;
    /** Non-interactive details beside the title and at the end of the row. */
    meta?: ReactNode;
    trailing?: ReactNode;
    children?: readonly LinkTreeItem[];
    /** Omit to show the children permanently, as in a table of contents. */
    disclosure?: {
        open: boolean;
        onOpenChange: (open: boolean) => void;
    };
}
export interface LinkTreeProps extends DomProps<"nav"> {
    "aria-label": string;
    /** Use distinct hrefs within each group of siblings. */
    items: readonly LinkTreeItem[];
    /** On desktops reveal trailing details on hover or keyboard focus. */
    revealTrailingOnHover?: boolean;
}
export declare function LinkTree({ items, revealTrailingOnHover, className, ...props }: LinkTreeProps): import("react/jsx-runtime").JSX.Element;
