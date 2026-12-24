import { type ReactNode } from "react";
import type { DomProps } from "../../lib/domProps";
import { type HintPlacementProps } from "./placeHint";
export interface FieldsetProps extends DomProps<"fieldset">, HintPlacementProps {
    disabled?: boolean;
    children?: ReactNode;
    /** Group caption rendered as the fieldset legend. */
    legend: ReactNode;
    /** Hide the legend visually while keeping it in the accessibility tree. */
    hideLegend?: boolean;
    /** Helper text shown below the legend, or below the fields with `hintPlacement="below"`, and linked via aria-describedby. */
    hint?: ReactNode;
    /** Error message shown above the fields; marks child fields invalid. */
    error?: ReactNode;
}
/** Group choices without forcing a shared input ID or required state. */
export declare function Fieldset(props: FieldsetProps): import("react/jsx-runtime").JSX.Element;
export declare function InternalFieldset({ id, legend, hideLegend, hint, hintPlacement, error, children, className, "aria-describedby": describedBy, ...props }: FieldsetProps): import("react/jsx-runtime").JSX.Element;
