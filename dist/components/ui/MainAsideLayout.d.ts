import type { ComponentPropsWithRef, ReactNode } from "react";
export interface MainAsideLayoutProps extends ComponentPropsWithRef<"div"> {
    /** Primary content, displayed first at every width. */
    children: ReactNode;
    /** Supporting content, rendered in an aside. */
    aside: ReactNode;
    /** Show a divider between the columns when side by side. */
    divider?: boolean;
}
export declare function MainAsideLayout({ children, aside, divider, className, ...props }: MainAsideLayoutProps): import("react/jsx-runtime").JSX.Element;
