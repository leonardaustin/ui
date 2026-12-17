import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type ResourceTableProps } from "../tables/ResourceTable";
import { type DetailPanelProps } from "./DetailPanel";
import { type PageProps } from "./Page";
import { type ToolbarSlots } from "./Toolbar";
type WithPageTitle<P> = P extends unknown ? Omit<P, "aria-label" | "caption"> & {
    caption?: string;
    "aria-label"?: string;
} : never;
export interface TablePageProps<T> extends DomProps<"div"> {
    title: string;
    description?: string;
    primaryAction?: ActionSpec;
    tabs?: PageProps["tabs"];
    toolbar?: ToolbarSlots;
    table: WithPageTitle<ResourceTableProps<T>>;
    detail?: DetailPanelProps | null | false;
}
export declare function TablePage<T>({ title, description, primaryAction, tabs, toolbar, table, detail, ...root }: TablePageProps<T>): import("react/jsx-runtime").JSX.Element | null;
export {};
