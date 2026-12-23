import { type ReactElement, type ReactNode } from "react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type ColumnPickerProps } from "../tables/ColumnPicker";
import type { RadioPillSpec } from "./Card";
import { type DropdownItem } from "./DropdownMenu";
import { type SearchInputProps, type SearchSpec } from "./SearchInput";
import type { SelectFilterProps } from "./Select";
import { type StatusDotProps } from "./StatusDot";
export type ColumnPickerSpec = Pick<ColumnPickerProps, "columns" | "hidden" | "onToggle" | "label">;
type FilterSlot<P = SelectFilterProps> = P extends SelectFilterProps ? Omit<P, "kind"> & {
    kind?: "filter";
} : never;
export interface ToolbarProps extends DomProps<"div">, Omit<ToolbarSlots, "onClearMoreFilters"> {
    hidden?: boolean;
    /** Highlight one action at the end of a standalone toolbar. */
    primaryAction?: ActionSpec;
    /** Visibility checklists beside the actions. Use a stable, unique heading even when the trigger label changes. */
    pickers?: (ColumnPickerSpec & Pick<ColumnPickerProps, "icon" | "onOnly" | "onlyLabel" | "footer"> & {
        heading: string;
    })[];
}
export interface ToolbarSlots {
    search?: SearchSpec & Pick<SearchInputProps, "invalid" | "spellCheck">;
    /** A switch beside search. On phones it becomes a pressed icon button. */
    toggle?: {
        label: string;
        icon: NonNullable<ActionSpec["icon"]>;
        checked: boolean;
        onCheckedChange: (checked: boolean) => void;
    };
    filters?: FilterSlot[];
    view?: RadioPillSpec | ColumnPickerSpec;
    /** Show a labelled status dot immediately before the toolbar actions. */
    actionStatus?: {
        label: string;
        tone: StatusDotProps["tone"];
        pulse?: boolean;
    };
    /** Hide filter, action and menu labels below 40rem when an icon is present. Defaults to true. */
    collapseActionLabels?: boolean;
    actions?: ActionSpec[];
    menu?: {
        label: string;
        icon?: ActionSpec["icon"];
        items: DropdownItem[];
    };
    summary?: string;
    /** Controls displayed in a collapsible row beneath the main toolbar. */
    moreFilters?: ReactNode;
    /** Number of active controls in `moreFilters`; shown on the toggle. */
    moreFiltersActiveCount?: number;
    /** Reset custom controls alongside the search and filter specs. */
    onClearMoreFilters?: () => void;
    /** Controlled open state for `moreFilters`. */
    moreFiltersOpen?: boolean;
    /** Initial uncontrolled open state; defaults to open for active filters. */
    defaultMoreFiltersOpen?: boolean;
    /** Called when the more-filters toggle or Escape requests a state change. */
    onMoreFiltersOpenChange?: (open: boolean) => void;
}
export declare const Toolbar: (props: ToolbarProps) => ReactElement;
export declare function ToolbarBase({ primaryAction, pickers, collapseActionLabels, search, toggle, filters, view, actionStatus, actions, menu, summary, className, moreFilters, moreFiltersActiveCount, onClearMoreFilters, moreFiltersOpen, defaultMoreFiltersOpen, onMoreFiltersOpenChange, ref, ...rest }: ToolbarProps & Pick<ToolbarSlots, "onClearMoreFilters">): import("react/jsx-runtime").JSX.Element;
export {};
