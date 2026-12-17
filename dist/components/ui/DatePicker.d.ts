import type { DomProps } from "../../lib/domProps";
import type { ControlName } from "./FormField";
interface DatePickerOptions extends Omit<DomProps<"div">, "onChange"> {
    /** Optional zone for instant-backed dates. Birth dates/civil dates should use DatePartsInput. */
    timeZone?: string;
    /** First selectable calendar day, inclusive. */
    minDate?: Date;
    /** Last selectable calendar day, inclusive. */
    maxDate?: Date;
    label?: string;
    /** Selected date (controlled). */
    value?: Date | null;
    /** Initially selected date when uncontrolled. */
    defaultValue?: Date | null;
    /** Called with the chosen date. */
    onValueChange?: (date: Date | null) => void;
    placeholder?: string;
    /** Formats the trigger date. Defaults to en-GB, e.g. "25 Oct 2026". */
    format?: (date: Date) => string;
}
export type DatePickerProps = DatePickerOptions & ControlName;
export declare function DatePicker({ minDate, maxDate, label, "aria-label": ariaLabel, "aria-labelledby": explicitLabel, timeZone, value: valueProp, defaultValue, onValueChange, placeholder, format, ref, ...rest }: DatePickerProps): import("react/jsx-runtime").JSX.Element;
export {};
