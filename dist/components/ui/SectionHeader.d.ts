import type { ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface SectionHeaderProps extends DomProps<"h2"> {
    /** The heading text or content. */
    children: ReactNode;
    as?: "h2" | "h3";
    /** Additional utility classes appended to the root element. */
    className?: string;
    /** Render the dividing bottom border. Defaults to true. */
    border?: boolean;
}
export declare function SectionHeader({ children, as: Tag, className, border, ref, ...rest }: SectionHeaderProps): import("react/jsx-runtime").JSX.Element;
