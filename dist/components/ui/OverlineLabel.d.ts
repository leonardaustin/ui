import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface OverlineLabelProps extends DomProps<"span"> {
    /** Short label above a group of related content. */
    children: ReactNode;
    className?: string;
}
export declare function OverlineLabel({ children, className, ref, ...rest }: OverlineLabelProps): import("react/jsx-runtime").JSX.Element;
