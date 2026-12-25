import { type ReactNode } from "react";
import { type FieldsetProps } from "./Fieldset";
import type { RadioAttrs } from "./useNamedControl";
export interface RadioProps extends RadioAttrs {
    /** Label shown next to the radio. */
    label: ReactNode;
    /** Muted help text below the label, linked via `aria-describedby`. */
    description?: ReactNode;
}
declare function RadioInput({ label, description, className, id, "aria-describedby": describedBy, "aria-invalid": invalid, ref, ...props }: RadioProps): import("react/jsx-runtime").JSX.Element;
export interface RadioGroupOption {
    /** Value submitted when this option is selected; also its React key. */
    value: string;
    /** Content shown for the option. */
    label: ReactNode;
    /** Muted help text below the option label. */
    description?: ReactNode;
    /** Disables just this option. */
    disabled?: boolean;
}
export interface RadioGroupProps extends Omit<FieldsetProps, "onChange"> {
    /** Name shared by the radios. Defaults to a generated id. */
    name?: string;
    /** The options to render, in order. */
    options: RadioGroupOption[];
    /** Value of the currently selected option. */
    value?: string;
    /** Initially selected value when uncontrolled. */
    defaultValue?: string;
    /** Called with the option's value when the user selects it. */
    onValueChange?: (value: string) => void;
    /** Marks the radios as required. */
    required?: boolean;
}
declare function RadioGroup({ name, id, options, value: valueProp, defaultValue, onValueChange, required, disabled, ...props }: RadioGroupProps): import("react/jsx-runtime").JSX.Element;
export declare const Radio: typeof RadioInput & {
    Group: typeof RadioGroup;
};
export {};
