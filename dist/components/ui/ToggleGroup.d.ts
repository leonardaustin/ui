import type { DomProps } from "../../lib/domProps";
import type { ControlName } from "./FormField";
import { type RadioPillProps } from "./RadioPill";
type Choices<T extends string> = DomProps<"div"> & ControlName & Pick<RadioPillProps<T>, "options">;
export type ToggleGroupProps<T extends string> = Choices<T> & {
    value: T[];
    onValueChange: (value: T[]) => void;
    /** Compact fits more short options on a line, such as seven weekdays on a phone. */
    density?: "default" | "compact";
};
export declare function ToggleGroup<T extends string>({ label, options, value, onValueChange, density, className, ...props }: ToggleGroupProps<T>): import("react/jsx-runtime").JSX.Element;
export type TimeRangePickerProps<T extends string> = Choices<T> & {
    value: T;
    onValueChange: (value: T) => void;
};
export declare function TimeRangePicker<T extends string>(props: TimeRangePickerProps<T>): import("react/jsx-runtime").JSX.Element;
export {};
