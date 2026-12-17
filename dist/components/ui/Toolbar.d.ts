import { type ReactNode } from "react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type ColumnPickerProps } from "../tables/ColumnPicker";
import type { RadioPillSpec } from "./Card";
import { type DropdownItem } from "./DropdownMenu";
import { type SearchSpec } from "./SearchInput";
import { type SelectFilterProps } from "./Select";
export type ColumnPickerSpec = Pick<ColumnPickerProps, "columns" | "hidden" | "onToggle" | "label">;
type FilterSlot<P = SelectFilterProps> = P extends SelectFilterProps ? Omit<P, "kind"> & {
    kind?: "filter";
} : never;
export interface ToolbarProps extends DomProps<"div">, ToolbarSlots {
    hidden?: boolean;
}
export interface ToolbarSlots {
    search?: SearchSpec;
    filters?: FilterSlot[];
    view?: RadioPillSpec | ColumnPickerSpec;
    actions?: ActionSpec[];
    menu?: {
        label: string;
        items: DropdownItem[];
    };
    summary?: string;
    /** Controls displayed in a collapsible row beneath the main toolbar. */
    moreFilters?: ReactNode;
    /** Number of active controls in `moreFilters`; shown on the toggle. */
    moreFiltersActiveCount?: number;
    /** Controlled open state for `moreFilters`. */
    moreFiltersOpen?: boolean;
    /** Initial uncontrolled open state; defaults to open for active filters. */
    defaultMoreFiltersOpen?: boolean;
    /** Called when the more-filters toggle or Escape requests a state change. */
    onMoreFiltersOpenChange?: (open: boolean) => void;
}
export declare function Toolbar({ search, filters, view, actions, menu, summary, className, moreFilters, moreFiltersActiveCount, moreFiltersOpen, defaultMoreFiltersOpen, onMoreFiltersOpenChange, ref, ...rest }: ToolbarProps): import("react/jsx-runtime").JSX.Element;
export {};
