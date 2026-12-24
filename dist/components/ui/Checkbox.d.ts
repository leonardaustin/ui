import { type ReactNode } from "react";
import type { ControlName } from "./FormField";
import { type InputAttrs } from "./useNamedControl";
interface CheckboxOptions extends InputAttrs {
    /** Whether the checkbox is checked (controlled). */
    checked?: boolean;
    /** Initial checked state when uncontrolled. */
    defaultChecked?: boolean;
    /** Show the mixed state (dash) and expose aria-checked="mixed". */
    indeterminate?: boolean;
    /** Called with the new checked state. */
    onCheckedChange?: (checked: boolean) => void;
    /** Visible label rendered beside the checkbox. */
    label?: ReactNode;
    /** Validation message associated with the checkbox. */
    error?: string;
    /** Accessible name when no visible label is given. */
    "aria-label"?: string;
}
export type CheckboxProps = CheckboxOptions & ControlName<ReactNode>;
export declare function Checkbox({ id, checked: checkedProp, defaultChecked, indeterminate, onChange, onCheckedChange, label, error, disabled, className, "aria-label": ariaLabel, "aria-describedby": describedBy, "aria-invalid": invalid, required, ref, ...props }: CheckboxProps): import("react/jsx-runtime").JSX.Element;
export {};
