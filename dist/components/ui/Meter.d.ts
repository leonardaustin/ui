import type { ComponentPropsWithRef } from "react";
export interface MeterProps extends ComponentPropsWithRef<"meter"> {
    /** Current measurement within the native meter range. */
    value: number;
    /** Lower bound. Defaults to 0. */
    min?: number;
    /** Upper bound. Defaults to 1. */
    max?: number;
}
/** Name the measurement with a label element, aria-label or aria-labelledby. */
export declare function Meter({ className, ...props }: MeterProps): import("react/jsx-runtime").JSX.Element;
