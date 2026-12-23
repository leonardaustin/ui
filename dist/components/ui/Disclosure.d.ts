import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface DisclosureProps extends DomProps<"div"> {
    /** Summary content; use non-interactive content inside the trigger. */
    title: ReactNode;
    /** Put the chevron before the title to keep metadata aligned at the end. */
    chevronPosition?: "start" | "end";
    /** Non-interactive content before the title, such as an avatar. */
    leading?: ReactNode;
    /** Single-line text beside the title when closed. */
    preview?: string;
    /** Current expanded state when controlled. */
    open?: boolean;
    /** Initial expanded state when uncontrolled. */
    defaultOpen?: boolean;
    /** Called with the next expanded state when the trigger is pressed. */
    onOpenChange?: (open: boolean) => void;
    /** Right-aligned metadata. A function can shorten it when collapsed. */
    meta?: ReactNode | ((expanded: boolean) => ReactNode);
    children: ReactNode;
    /** Additional classes on the disclosure container. */
    className?: string;
    /** Preserve child state while closed. Defaults to true. */
    keepMounted?: boolean;
    /**
     * `bordered` (default) draws a framed container. `plain` drops the border,
     * rounded corners and horizontal padding, for use inside cards and table
     * cells, and sets its title and content at the body size (`Text size="body"`)
     * so it matches the text around it. `row` adds a divider and bold title.
     */
    variant?: "bordered" | "plain" | "row";
}
export declare function Disclosure({ title, chevronPosition, leading, preview, open, defaultOpen, onOpenChange, meta: metadata, children, className, keepMounted, variant, ref, ...rest }: DisclosureProps): import("react/jsx-runtime").JSX.Element;
