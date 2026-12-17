import { type ActionsSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface FormActionsProps extends DomProps<"div"> {
    actions: ActionsSpec;
    loading?: boolean;
    onCancel?: () => void;
    /** Let cancel: true reset an enclosing form, as in a Card footer. */
    resetOnCancel?: boolean;
}
export declare function FormActions({ actions, loading, onCancel, resetOnCancel, className, ...props }: FormActionsProps): import("react/jsx-runtime").JSX.Element | null;
