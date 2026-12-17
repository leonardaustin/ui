import type { DomProps } from "../../lib/domProps";
import type { ControlName } from "./FormField";
export interface DateRange {
    start: Date | null;
    end: Date | null;
}
interface DateRangePickerOptions extends Omit<DomProps<"div">, "onChange"> {
    /** First selectable calendar day, inclusive. */
    minDate?: Date;
    /** Last selectable calendar day, inclusive. */
    maxDate?: Date;
    /** Visible label above the trigger. */
    label?: string;
    /** Selected range (controlled); start and end are null while unset. */
    value?: DateRange;
    /** Initially selected range when uncontrolled. */
    defaultValue?: DateRange;
    /** Called with the new range once both ends are chosen. */
    onValueChange?: (range: DateRange) => void;
    /** Text shown when no range is selected. Defaults to "Select date range...". */
    placeholder?: string;
    /** Formats each date in the trigger. Defaults to en-GB, e.g. "25 Oct 2026". */
    format?: (date: Date) => string;
}
export type DateRangePickerProps = DateRangePickerOptions & ControlName;
export declare function DateRangePicker({ minDate, maxDate, label, "aria-label": ariaLabel, "aria-labelledby": explicitLabel, value: valueProp, defaultValue, onValueChange, placeholder, format, ref, className, ...rest }: DateRangePickerProps): import("react/jsx-runtime").JSX.Element;
export {};
