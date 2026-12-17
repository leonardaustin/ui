import type { DomProps } from "../../lib/domProps";
export interface KbdProps extends DomProps<"kbd"> {
    /** The key or key combination to display. */
    children: React.ReactNode;
    /** Additional utility classes appended to the root element. */
    className?: string;
}
export declare function Kbd({ children, className, ref, ...rest }: KbdProps): import("react/jsx-runtime").JSX.Element;
