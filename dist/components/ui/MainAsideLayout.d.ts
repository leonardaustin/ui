import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface MainAsideLayoutProps extends DomProps<"div"> {
    /** Primary content, displayed first at every width. */
    children: ReactNode;
    /** Supporting content, rendered in an aside. */
    aside: ReactNode;
    /** Show a divider between the columns when side by side. */
    divider?: boolean;
}
export declare function MainAsideLayout({ children, aside, divider, className, ...props }: MainAsideLayoutProps): import("react/jsx-runtime").JSX.Element;
