import { type ReactNode } from "react";
import { type ActionSpec } from "../../lib/actions";
import { type Tone } from "../../lib/tones";
import { type ActionLinkProps } from "../ui/ActionLink";
import { type DateTimeProps } from "../ui/DateTime";
import { type EmptyStateSpec } from "../ui/EmptyState";
import { type TablePagination } from "../ui/PaginationBar";
import { type SortDir } from "./sortRows";
import { type TableCellProps, type TableProps } from "./Table";
type RowId = string | number;
type Value<T, V> = (row: T) => V | null | undefined;
type LabelOptions = {
    /** Ellipsize a single line visually and show the full label on hover. */
    truncate?: boolean;
};
export type ResourceColumn<T> = {
    key: string;
    sortable?: boolean;
    pin?: TableCellProps["pin"];
    lowPriority?: boolean;
    /** With truncate, use a length (ch, rem or px) as the label cap. Percentages resolve inside the cell. */
    width?: string;
    wrap?: boolean;
    interactive?: boolean;
    header: string;
} & ({
    kind: "custom";
    reason: string;
    render: (row: T) => ReactNode;
    value?: never;
} | ({
    render?: never;
} & (({
    kind: "primary";
    value: (row: T) => RowId;
} & LabelOptions) | ({
    kind: "text";
    value: Value<T, RowId>;
} & LabelOptions) | {
    kind: "badge";
    value: Value<T, RowId>;
} | {
    kind: "status";
    value: Value<T, RowId>;
    tone?: (row: T) => Tone;
} | ({
    kind: "link";
    value: Value<T, {
        href: string;
        label: string;
    }>;
} & LabelOptions) | {
    kind: "number" | "currency";
    value: Value<T, number | string>;
    /** Numeric value used for local sorting when value returns preformatted text. */
    sortValue?: (row: T) => number;
    currency?: string;
} | {
    kind: "percent";
    value: Value<T, number>;
    currency?: string;
} | {
    kind: "date";
    value: Value<T, DateTimeProps["value"]>;
} | {
    kind: "actions";
    value: Value<T, ActionSpec[]>;
})));
export type TableSort = {
    key: string;
    dir: SortDir;
};
export interface TableGroup<T> {
    id: RowId;
    title: string;
    count?: number;
    rows: T[];
    actions?: ActionSpec[];
}
export type ResourceTableProps<T> = {
    state: "loading" | "error" | "ready";
    empty: EmptyStateSpec;
    emptyFiltered?: EmptyStateSpec;
    filtered?: boolean;
    error?: string | Error;
    onRetry?: () => void;
    columns: ResourceColumn<T>[];
    renderLink?: ActionLinkProps["renderLink"];
    /** Link the row through its primary cell. Takes precedence over onRowClick. */
    getRowHref?: (row: T) => string;
    /** Activate the row except for controls and interactive columns. */
    onRowClick?: (row: T) => void;
    rowActions?: (row: T) => ActionSpec[];
    variant?: TableProps["variant"];
    density?: TableProps["density"];
    headerAppearance?: TableProps["headerAppearance"];
    rowDividers?: TableProps["rowDividers"];
    striped?: TableProps["striped"];
    maxHeight?: string;
    pagination?: TablePagination;
    bulkActions?: ActionSpec[];
} & ({
    caption: string;
    "aria-label"?: string;
} | {
    caption?: never;
    "aria-label": string;
}) & ({
    data: T[];
    groups?: never;
} | {
    groups: TableGroup<T>[];
    data?: never;
}) & ({
    selection?: never;
    getRowId?: (row: T) => RowId;
} | {
    selection: {
        selected: ReadonlySet<RowId>;
        onChange: (selected: Set<RowId>) => void;
    };
    getRowId: (row: T) => RowId;
}) & ({
    sort?: never;
    onSortChange?: never;
} | {
    sort: TableSort | null;
    onSortChange: (next: TableSort) => void;
});
export declare function ResourceTable<T>(props: ResourceTableProps<T>): import("react/jsx-runtime").JSX.Element;
export {};
