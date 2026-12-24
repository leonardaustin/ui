/**
 * ColumnPicker — a dropdown for toggling table column visibility.
 *
 * The trigger opens a checklist of columns. Click outside or press
 * Escape to close it. Give columns a `group` to list them under headings, and
 * pass `onOnly` and `footer` to use it as a multi-select filter (e.g. which
 * people and rooms a calendar shows).
 *
 * @example
 * ```tsx
 * <ColumnPicker
 *   columns={columns.filter((c) => c.key !== "select" && c.key !== "actions")}
 *   hidden={hiddenCols}
 *   onToggle={toggleCol}
 * />
 * ```
 */
import { type ReactNode } from "react";
import { type LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
interface ColumnDef {
    /** Unique column key. */
    key: string;
    /** Display label for the column header. */
    header: ReactNode;
    /** Plain name for rich headers, matching ResourceTable columns. */
    sortLabel?: string;
    /** Heading to list this column under; consecutive columns share one. */
    group?: string;
}
export interface ColumnPickerProps extends Omit<DomProps<"div">, "onToggle"> {
    /** List of toggleable columns (exclude utility columns like select/actions). */
    columns: ColumnDef[];
    /** Set of currently hidden column keys. */
    hidden: Set<string>;
    /** Called when a column's visibility is toggled. */
    onToggle: (key: string) => void;
    /** Trigger text. Defaults to "Columns". */
    label?: string;
    /** Heading for ungrouped columns. Defaults to "Toggle columns". */
    heading?: string;
    /** Trigger icon. Defaults to a columns icon. */
    icon?: LucideIcon;
    /** Adds an "Only" shortcut to each row that shows just that column. */
    onOnly?: (key: string) => void;
    /** Text of the `onOnly` shortcut. Defaults to "Only". */
    onlyLabel?: string;
    /** Content below the list, e.g. "Select all" actions. */
    footer?: ReactNode;
}
export declare function ColumnPicker({ columns, hidden, onToggle, label, heading, icon, onOnly, onlyLabel, footer, className, ref, ...rest }: ColumnPickerProps): import("react/jsx-runtime").JSX.Element;
export {};
