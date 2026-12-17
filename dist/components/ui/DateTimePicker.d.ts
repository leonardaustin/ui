import type { DomProps } from "../../lib/domProps";
import type { ControlName } from "./FormField";
interface DateTimePickerOptions extends Omit<DomProps<"div">, "onChange"> {
    /** IANA zone for display/input. Values and callbacks are real instants. */
    timeZone?: string;
    /** Visible label above the trigger. */
    label?: string;
    /** Selected date and time (controlled), or null. */
    value?: Date | null;
    /** Initially selected instant when uncontrolled. */
    defaultValue?: Date | null;
    /** Called with the chosen instant. */
    onValueChange?: (date: Date | null) => void;
    /** Text shown when no value is selected. Defaults to "Select date & time...". */
    placeholder?: string;
}
export type DateTimePickerProps = DateTimePickerOptions & ControlName;
export declare function DateTimePicker({ value: valueProp, defaultValue, onValueChange, ...props }: DateTimePickerProps): import("react/jsx-runtime").JSX.Element;
export {};
