import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type ControlSize } from "../../providers/ControlSizeContext";
import { type ResourceTableProps } from "../tables/ResourceTable";
import { type DetailPanelProps } from "./DetailPanel";
import { type MetricGridProps } from "./MetricCard";
import { type PageProps } from "./Page";
import { type ToolbarSlots } from "./Toolbar";
type WithPageTitle<P> = P extends unknown ? Omit<P, "aria-label" | "caption"> & {
    caption?: string;
    "aria-label"?: string;
} : never;
export interface TablePageProps<T> extends DomProps<"div"> {
    title: string;
    titleRef?: PageProps["titleRef"];
    description?: PageProps["description"];
    crumbs?: PageProps["crumbs"];
    showTitle?: boolean;
    status?: PageProps["status"];
    primaryAction?: ActionSpec;
    tabs?: PageProps["tabs"];
    /** Summary figures between the page header and table controls. */
    metrics?: MetricGridProps;
    /** Override the inherited control size below 40rem. Log tables default to comfortable. */
    mobileSize?: ControlSize;
    toolbar?: ToolbarSlots;
    table: WithPageTitle<ResourceTableProps<T>>;
    detail?: DetailPanelProps | null | false;
}
export declare function TablePage<T>({ title, titleRef, description, crumbs, showTitle, status, primaryAction, tabs, metrics, mobileSize, toolbar, table, detail, ...root }: TablePageProps<T>): import("react/jsx-runtime").JSX.Element | null;
export {};
