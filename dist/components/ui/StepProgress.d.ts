import type { DomProps } from "../../lib/domProps";
export interface StepProgressProps extends DomProps<"ol"> {
    /** Ordered steps; `label` shows under each circle with an optional `description` beneath. Below `sm` only the current step's label shows. */
    steps: {
        label: string;
        description?: string;
    }[];
    /** Zero-indexed current step. Steps before it render as completed. */
    currentStep: number;
    /** Extra classes for the root element. */
    className?: string;
}
export declare function StepProgress({ steps, currentStep, className, ref, ...rest }: StepProgressProps): import("react/jsx-runtime").JSX.Element;
