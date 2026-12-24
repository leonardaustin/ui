import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
import type { ControlName } from "./FormField";
interface RadioPillOptions<T extends string> extends Omit<DomProps<"div">, "onChange"> {
    /** The segments to render, in order. Disabled segments are skipped by keyboard navigation. */
    options: {
        value: T;
        label: string;
        disabled?: boolean;
    }[];
    /** Value of the currently selected option. */
    value?: T;
    /** Initially selected value when uncontrolled. */
    defaultValue?: T;
    /** Called with the option's value when a segment is selected. */
    onValueChange?: (value: T) => void;
    /** Disables all segments and dims the control. */
    disabled?: boolean;
    /** Additional utility classes appended to the radiogroup. */
    className?: string;
    /** Accessible name for the radiogroup. */
    "aria-label"?: string;
}
export type RadioPillProps<T extends string> = RadioPillOptions<T> & ControlName;
export declare function RadioPill<T extends string>(props: RadioPillProps<T>): import("react/jsx-runtime").JSX.Element;
export declare function InternalRadioPill<T extends string>({ component, icons, options, label, value: valueProp, defaultValue, onValueChange, disabled, className, "aria-label": ariaLabel, ref, ...rest }: RadioPillProps<T> & {
    component: string;
    /** Shows these on a soft track instead of the labels, which become accessible names. */
    icons?: Partial<Record<string, LucideIcon>>;
}): import("react/jsx-runtime").JSX.Element;
export {};
