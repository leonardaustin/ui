import type { DomProps } from "../../lib/domProps";
export type MeterProps = DomProps<"meter"> & ({
    label: string;
} | {
    "aria-label": string;
    label?: never;
} | {
    "aria-labelledby": string;
    label?: never;
}) & {
    low?: number;
    high?: number;
    optimum?: number;
    /** Current measurement within the native meter range. */
    value: number;
    /** Lower bound. Defaults to 0. */
    min?: number;
    /** Upper bound. Defaults to 1. */
    max?: number;
};
/** Give the native meter an accessible name. */
export declare function Meter({ className, label, ...props }: MeterProps): import("react/jsx-runtime").JSX.Element;
