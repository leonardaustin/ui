import { type ActionsSpec, type DialogActionsSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
export interface FormActionsProps extends DomProps<"div"> {
    actions: ActionsSpec;
    loading?: boolean;
    onCancel?: () => void;
    /** Let cancel: true reset an enclosing form, as in a Card footer. */
    resetOnCancel?: boolean;
}
export declare function FormActions(props: FormActionsProps): import("react/jsx-runtime").JSX.Element;
export declare function FormActionsBase({ actions, confirmation, collapseLabels, loading, onCancel, resetOnCancel, className, ...props }: Omit<FormActionsProps, "actions"> & {
    collapseLabels?: boolean;
} & ({
    actions: DialogActionsSpec;
    confirmation: true;
} | {
    actions: Partial<ActionsSpec>;
    confirmation: false;
})): import("react/jsx-runtime").JSX.Element | null;
