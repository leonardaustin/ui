import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
export interface FieldsetProps extends DomProps<"fieldset"> {
    disabled?: boolean;
    children?: ReactNode;
    /** Group caption rendered as the fieldset legend. */
    legend: ReactNode;
    /** Hide the legend visually while keeping it in the accessibility tree. */
    hideLegend?: boolean;
    /** Helper text shown below the legend and linked via aria-describedby. */
    hint?: ReactNode;
    /** Error message shown below the hint; marks child fields invalid. */
    error?: ReactNode;
}
/** Group choices without forcing a shared input ID or required state. */
export declare function Fieldset(props: FieldsetProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalFieldset({ id, legend, hideLegend, hint, error, children, className, "aria-describedby": describedBy, ...props }: FieldsetProps): import("react/jsx-runtime").JSX.Element;
