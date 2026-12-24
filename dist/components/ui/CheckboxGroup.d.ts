import { type FieldsetProps } from "./Fieldset";
import type { RadioGroupOption } from "./Radio";
export type CheckboxGroupOption = RadioGroupOption;
export interface CheckboxGroupProps extends Omit<FieldsetProps, "onChange" | "defaultValue"> {
    /** Name submitted with the value of each checked option. */
    name?: string;
    /** The options to render, in order. */
    options: CheckboxGroupOption[];
    /** Values of the checked options (controlled). */
    value?: string[];
    /** Initially checked values when uncontrolled. */
    defaultValue?: string[];
    /**
     * Called with the checked values in the order of the options, followed by any
     * values that have no option, in their original order.
     */
    onValueChange?: (value: string[]) => void;
}
/** Several choices under one legend. */
export declare function CheckboxGroup({ name, id, options, value: valueProp, defaultValue, onValueChange, disabled, ...props }: CheckboxGroupProps): import("react/jsx-runtime").JSX.Element;
