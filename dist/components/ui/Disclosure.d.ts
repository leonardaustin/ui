import { type ComponentPropsWithRef, type ReactNode } from "react";
export interface DisclosureProps extends Omit<ComponentPropsWithRef<"div">, "title"> {
    /** Summary content; use non-interactive content inside the trigger. */
    title: ReactNode;
    /** Current expanded state when controlled. */
    open?: boolean;
    /** Initial expanded state when uncontrolled. */
    defaultOpen?: boolean;
    /** Called with the next expanded state when the trigger is pressed. */
    onOpenChange?: (open: boolean) => void;
    /** Right-aligned summary metadata, such as a count. */
    meta?: ReactNode;
    children: ReactNode;
    /** Additional classes on the disclosure container. */
    className?: string;
    /** Preserve child state while closed. Defaults to true. */
    keepMounted?: boolean;
    /**
     * `bordered` (default) draws a framed container. `plain` drops the border,
     * rounded corners and horizontal padding, for use inside cards and table
     * cells, and sets its title and content at the body size (`Text size="body"`)
     * so it matches the text around it.
     */
    variant?: "bordered" | "plain";
}
export declare function Disclosure({ title, open, defaultOpen, onOpenChange, meta, children, className, keepMounted, variant, ref, ...rest }: DisclosureProps): import("react/jsx-runtime").JSX.Element;
