import type { ReactNode, Ref } from "react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface PageSectionProps extends DomProps<"section"> {
    children: ReactNode;
    title: string;
    description?: string;
    actions?: ActionSpec[];
    titleRef?: Ref<HTMLHeadingElement>;
}
export declare function PageSection({ title, titleRef, description, actions, children, className, ref, ...rest }: PageSectionProps): import("react/jsx-runtime").JSX.Element;
