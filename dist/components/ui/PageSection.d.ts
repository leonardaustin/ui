import type { ReactNode, Ref } from "react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface PageSectionProps extends DomProps<"section"> {
    children: ReactNode;
    title: string;
    description?: string;
    /** Hide the header rule above content with its own frame. */
    divider?: boolean;
    actions?: ActionSpec[];
    /** Keep quiet actions beside the heading on phones, wrapping when needed. */
    compactActions?: boolean;
    titleRef?: Ref<HTMLHeadingElement>;
}
export declare function PageSection({ title, titleRef, description, divider, actions, compactActions, children, className, ref, ...rest }: PageSectionProps): import("react/jsx-runtime").JSX.Element;
