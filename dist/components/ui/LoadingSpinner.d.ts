import type { DomProps } from "../../lib/domProps";
export type LoadingSpinnerSize = "sm" | "md" | "lg" | "inline";
export interface LoadingSpinnerProps extends DomProps<"div"> {
    /** Additional utility classes appended to the centering wrapper. */
    className?: string;
    /** Icon size. Defaults to `md`. Use `inline` for a small spinner without the 200px wrapper. */
    size?: LoadingSpinnerSize;
    /** Name the content being loaded. */
    label: string;
    /** Display the status text next to the spinner. Defaults to false. */
    showLabel?: boolean;
}
export declare function LoadingSpinner({ className, size, showLabel, label, ref, ...rest }: LoadingSpinnerProps): import("react/jsx-runtime").JSX.Element;
