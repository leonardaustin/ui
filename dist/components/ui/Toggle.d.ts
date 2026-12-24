import type { DomProps } from "../../lib/domProps";
import type { ControlName } from "./FormField";
interface ToggleOptions extends Omit<DomProps<"button">, "onChange" | "role" | "aria-checked"> {
    name?: string;
    value?: string;
    /** Whether the switch is on. */
    checked?: boolean;
    /** Initial state when uncontrolled. */
    defaultChecked?: boolean;
    /** Called with the new checked value when the switch is clicked. */
    onCheckedChange?: (checked: boolean) => void;
    /** Dims the toggle and blocks interaction. */
    disabled?: boolean;
    /** Text shown beside the switch. */
    label?: string;
    /** ID of an element that names the switch, including when no inline label is shown. */
    "aria-labelledby"?: string;
    /** ID of an element that describes the switch. */
    "aria-describedby"?: string;
    /** Extra classes for the wrapping label element. */
    className?: string;
}
export type ToggleProps = ToggleOptions & ControlName;
export declare function Toggle({ checked: checkedProp, defaultChecked, onCheckedChange, disabled, label, onClick, className, ...rest }: ToggleProps): import("react/jsx-runtime").JSX.Element;
export {};
