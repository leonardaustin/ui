import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
import type { HintPlacementProps } from "./placeHint";
import SelectListbox from "./SelectListbox";
export interface SelectOption {
    value: string;
    label: string;
    /** Keep the option visible but prevent selection. */
    disabled?: boolean;
}
export interface SelectOptionGroup {
    label: string;
    /** Groups contain leaf options; nested groups are not supported. */
    options: SelectOption[];
}
type Selection = {
    multiple?: false;
    value: string;
    onValueChange: (value: string) => void;
} | {
    multiple: true;
    value: string[];
    onValueChange: (value: string[]) => void;
};
type ListboxProps = Selection & Omit<DomProps<"div">, "onChange"> & {
    options: (SelectOption | SelectOptionGroup)[];
    /** Filter the available labels locally in the popup. */
    searchable?: boolean;
    disabled?: boolean;
};
type SelectFieldProps = ListboxProps & HintPlacementProps & {
    kind: "field";
    defaultValue?: never;
    icon?: never;
    /** Submitted once for each selected value. */
    name: string;
    /** Omit when a FormField or SettingRow supplies the label. */
    label?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    hint?: string;
    error?: string;
};
export type SelectFilterProps = ListboxProps & {
    kind: "filter";
    /** A selected baseline option is not an active filter. */
    defaultValue?: string;
    name?: never;
    hint?: never;
    hintPlacement?: never;
    error?: never;
    /** Accessible trigger label, hidden visually in compact toolbars. */
    label: string;
    icon?: LucideIcon;
};
export type SelectProps = SelectFieldProps | SelectFilterProps;
export { SelectListbox as Select };
