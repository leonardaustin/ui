import type { ComponentPropsWithRef } from "react";
export type LoadingSpinnerSize = "sm" | "md" | "lg" | "inline";
export interface LoadingSpinnerProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
    /** Additional utility classes appended to the centering wrapper. */
    className?: string;
    /** Icon size. Defaults to `md`. Use `inline` for a small spinner without the 200px wrapper. */
    size?: LoadingSpinnerSize;
    /** Text announced by the status region. Defaults to “Loading…” for inline or visible labels. */
    label?: string;
    /** Display the status text next to the spinner. Defaults to false. */
    showLabel?: boolean;
}
export declare function LoadingSpinner({ className, size, showLabel, label, ref, ...rest }: LoadingSpinnerProps): import("react/jsx-runtime").JSX.Element;
